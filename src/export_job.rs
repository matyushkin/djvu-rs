//! The export job: what one export run is asked to do.
//!
//! The PDF, EPUB, CBZ and TIFF writers all answer the same three questions
//! before they write a byte of their own format: which pages, at what size,
//! and how the run ends. [`ExportJob`] is the one place that answers them.
//!
//!  * **Which pages.** The job holds the page list: every page in order, or
//!    the caller's selection in the caller's order. [`ExportJob::new`] checks
//!    the list once, before any writer has touched its output: a selection
//!    that is empty, or that names a page outside the document, is an error.
//!  * **At what size.** The job turns the writer's `dpi` option into each
//!    page's [`RenderSize`] through one [`PageSize`] rule. A writer never
//!    upscales, and `0` means the resolution stored in the file.
//!  * **How the run ends.** A finished run ends in [`PageSink::finish`]. A
//!    cancelled run ends in [`PageSink::cancel`] and is always an error. A
//!    page that fails to build, or a sink that fails to write, ends the run
//!    with that error and calls neither.
//!
//! A sink starts its output lazily: it writes nothing until the first page
//! reaches it. A run cancelled before the first page therefore leaves the
//! output empty, and a run cancelled later leaves a complete file of the
//! pages written so far (see [`PageSink::cancel`]).
//!
//! A format writer is an adapter with two parts: a `build` function that
//! turns one page into the format's page value (it may run on a worker
//! thread), and a [`PageSink`] that writes the values in order. The loop
//! itself — bounded parallel batches, page-order emission, progress and
//! cancellation polling — is [`export_pages`]; the job drives it.
//!
//! Every page a job hands to `build` is a cold clone (#629): the decode
//! caches of the clone drop with it, so an export does not grow the
//! document's memory with each page.

use crate::djvu_document::{DjVuDocument, DjVuPage, DocError};
use crate::export_common::{PageRun, export_pages};
use crate::export_control::ExportObserver;
use crate::render_size::RenderSize;

/// How a writer's `dpi` option becomes the render size of one page.
///
/// One rule serves all four writers, so they cannot drift apart:
///
///  * `0` means the resolution stored in the file.
///  * A value at or above the page's own resolution also means the page's own
///    resolution. A writer never upscales.
///  * A value below the page's resolution is that resolution.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub(crate) struct PageSize {
    dpi: u32,
}

impl PageSize {
    /// The rule for a writer's `dpi` option.
    pub(crate) fn at_dpi(dpi: u32) -> Self {
        Self { dpi }
    }

    /// The resolution `page` is rendered at, in dots per inch.
    ///
    /// The page's own resolution, unless the option asks for less.
    pub(crate) fn page_dpi(self, page: &DjVuPage) -> u32 {
        let native = u32::from(page.dpi());
        if self.dpi == 0 || self.dpi >= native.max(1) {
            native
        } else {
            self.dpi
        }
    }

    /// The render size of `page` under this rule.
    pub(crate) fn resolve(self, page: &DjVuPage) -> RenderSize {
        let dpi = self.page_dpi(page);
        if dpi == u32::from(page.dpi()) {
            RenderSize::at_scale(page, 1.0)
        } else {
            RenderSize::at_dpi(page, dpi as f32)
        }
    }
}

/// One page of a job, handed to the writer's `build` function.
pub(crate) struct JobPage {
    /// The page's 0-based index in the document.
    #[allow(dead_code)] // read only by the fake adapter of the tests
    pub(crate) index: usize,
    /// The page's 0-based place in the output. It differs from `index` when
    /// the job has a page selection.
    #[allow(dead_code)] // read only by the EPUB writer
    pub(crate) position: usize,
    /// A cold clone of the page: its decode caches drop with it (#629).
    pub(crate) page: DjVuPage,
    /// The page's render size under the job's [`PageSize`] rule.
    #[allow(dead_code)] // the bilevel TIFF paths do not read it
    pub(crate) size: RenderSize,
    /// The resolution of that render, in dots per inch: the value a writer
    /// stores as the page's resolution.
    #[allow(dead_code)] // read only by the color TIFF writer
    pub(crate) dpi: u32,
}

/// The serial half of a format writer: it takes built pages in order and
/// closes the output.
pub(crate) trait PageSink {
    /// What `build` makes from one page.
    type Page: Send;
    /// What a finished run returns.
    type Output;
    /// The writer's error type.
    type Error: Send + From<DocError>;

    /// Write one built page. `position` is the page's 0-based place in the
    /// output, which differs from its document index when the job has a page
    /// selection.
    ///
    /// The first call starts the output: a sink writes nothing before it.
    fn write_page(&mut self, position: usize, page: Self::Page) -> Result<(), Self::Error>;

    /// Close the output after the last page of a finished run. A document
    /// without pages gets no `write_page` call; the sink then starts and
    /// closes an output of no pages, as it did before the job existed.
    fn finish(self) -> Result<Self::Output, Self::Error>;

    /// End a cancelled run and return the error that reports it: the
    /// writer's `Cancelled` variant, or the failure of a last step the
    /// writer takes to leave its output readable.
    ///
    /// The output then holds a valid file of the writer's format with
    /// exactly the pages written so far, or nothing when no page was
    /// written.
    fn cancel(self) -> Self::Error;
}

/// What one export run is asked to do: which pages, and at what size.
pub(crate) struct ExportJob<'d> {
    doc: &'d DjVuDocument,
    pages: Vec<usize>,
    size: PageSize,
}

impl<'d> ExportJob<'d> {
    /// A job over `selection` (0-based document indices, in output order;
    /// repeats are kept), or over every page of `doc` in order when `None`.
    ///
    /// # Errors
    ///
    /// [`DocError::EmptyPageSelection`] for `Some` of an empty list, and
    /// [`DocError::PageOutOfRange`] for the first index in the list that is
    /// not a page of `doc`. A document without pages and no selection is not
    /// an error: its job has no pages, and a writer decides what an empty
    /// output is.
    pub(crate) fn new(
        doc: &'d DjVuDocument,
        selection: Option<&[usize]>,
        size: PageSize,
    ) -> Result<Self, DocError> {
        let count = doc.page_count();
        let pages = match selection {
            Some([]) => return Err(DocError::EmptyPageSelection),
            Some(indices) => {
                if let Some(&index) = indices.iter().find(|&&index| index >= count) {
                    return Err(DocError::PageOutOfRange { index, count });
                }
                indices.to_vec()
            }
            None => (0..count).collect(),
        };
        Ok(Self { doc, pages, size })
    }

    /// The document index of each page the job writes, in output order.
    #[cfg(any(test, feature = "pdf", feature = "epub"))]
    pub(crate) fn pages(&self) -> &[usize] {
        &self.pages
    }

    /// The number of pages the job writes.
    #[allow(dead_code)] // read only by the PDF and EPUB writers
    pub(crate) fn page_count(&self) -> usize {
        self.pages.len()
    }

    /// Run the job: `build` each page, write it into `sink` in order, then
    /// close the sink.
    ///
    /// After each written page the observer gets
    /// `on_progress(position + 1, page_count)`. Cancellation is polled as
    /// [`export_pages`] describes.
    ///
    /// # Errors
    ///
    /// The first error from `build` or the sink, in page order. A cancelled
    /// run returns [`PageSink::cancel`].
    pub(crate) fn run<S, B>(
        &self,
        observer: &mut dyn ExportObserver,
        build: B,
        mut sink: S,
    ) -> Result<S::Output, S::Error>
    where
        S: PageSink,
        B: Fn(JobPage) -> Result<S::Page, S::Error> + Sync,
    {
        // `export_pages` hands `build` the entries of the list it is given.
        // Giving it the positions lets `build` know both the position and the
        // document index of its page.
        let positions: Vec<usize> = (0..self.pages.len()).collect();
        let run = export_pages(
            &positions,
            observer,
            |position| {
                let index = self.pages[position];
                let page = self.doc.page(index)?.clone();
                let size = self.size.resolve(&page);
                let dpi = self.size.page_dpi(&page);
                build(JobPage {
                    index,
                    position,
                    page,
                    size,
                    dpi,
                })
            },
            |position, built| sink.write_page(position, built),
        )?;
        match run {
            PageRun::Finished => sink.finish(),
            PageRun::Cancelled => Err(sink.cancel()),
        }
    }

    /// Run the job as a pass that writes no output: the observer's
    /// cancellation is honoured, but it gets no progress.
    ///
    /// A writer that must know every page's encoded size before it writes
    /// the first one (bilevel G4 TIFF) makes this pass first.
    #[allow(dead_code)] // only the TIFF writer has such a pass
    pub(crate) fn dry_run<S, B>(
        &self,
        observer: &mut dyn ExportObserver,
        build: B,
        sink: S,
    ) -> Result<S::Output, S::Error>
    where
        S: PageSink,
        B: Fn(JobPage) -> Result<S::Page, S::Error> + Sync,
    {
        self.run(&mut NoProgress(observer), build, sink)
    }
}

/// An observer that forwards cancellation and drops progress.
struct NoProgress<'a>(&'a mut dyn ExportObserver);

impl ExportObserver for NoProgress<'_> {
    fn cancelled(&self) -> bool {
        self.0.cancelled()
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::export_test_support::RecordingObserver;

    #[derive(Debug)]
    enum FakeError {
        Doc,
        Build(usize),
        Cancelled { written: usize },
    }

    impl From<DocError> for FakeError {
        fn from(_: DocError) -> Self {
            FakeError::Doc
        }
    }

    /// A sink that records what the job asks of it.
    #[derive(Default)]
    struct FakeSink {
        /// `(position, document index)` of each written page.
        written: Vec<(usize, usize)>,
    }

    impl PageSink for FakeSink {
        type Page = usize;
        type Output = Vec<(usize, usize)>;
        type Error = FakeError;

        fn write_page(&mut self, position: usize, index: usize) -> Result<(), FakeError> {
            self.written.push((position, index));
            Ok(())
        }

        fn finish(self) -> Result<Self::Output, FakeError> {
            Ok(self.written)
        }

        fn cancel(self) -> FakeError {
            FakeError::Cancelled {
                written: self.written.len(),
            }
        }
    }

    fn load_doc(name: &str) -> DjVuDocument {
        let data = std::fs::read(
            std::path::PathBuf::from(env!("CARGO_MANIFEST_DIR"))
                .join("tests/fixtures")
                .join(name),
        )
        .unwrap();
        DjVuDocument::parse(&data).unwrap()
    }

    fn index_of(page: JobPage) -> Result<usize, FakeError> {
        Ok(page.index)
    }

    #[test]
    fn a_job_without_a_selection_writes_every_page_in_order() {
        let doc = load_doc("DjVu3Spec_bundled.djvu");
        let count = doc.page_count();
        assert!(count > 3);
        let job = ExportJob::new(&doc, None, PageSize::at_dpi(0)).unwrap();
        assert_eq!(job.page_count(), count);

        let mut observer = RecordingObserver::default();
        let written = job
            .run(&mut observer, index_of, FakeSink::default())
            .unwrap();

        let expected: Vec<(usize, usize)> = (0..count).map(|i| (i, i)).collect();
        assert_eq!(written, expected);
        let progress: Vec<(usize, usize)> = (1..=count).map(|done| (done, count)).collect();
        assert_eq!(observer.progress, progress);
    }

    #[test]
    fn a_selection_keeps_its_order_and_its_repeats() {
        let doc = load_doc("DjVu3Spec_bundled.djvu");
        let job = ExportJob::new(&doc, Some(&[3, 0, 0, 2]), PageSize::at_dpi(0)).unwrap();
        assert_eq!(job.page_count(), 4);

        let mut observer = RecordingObserver::default();
        let written = job
            .run(&mut observer, index_of, FakeSink::default())
            .unwrap();

        assert_eq!(written, [(0, 3), (1, 0), (2, 0), (3, 2)]);
        assert_eq!(observer.progress.last(), Some(&(4, 4)));
    }

    fn job_error(doc: &DjVuDocument, selection: &[usize]) -> DocError {
        match ExportJob::new(doc, Some(selection), PageSize::at_dpi(0)) {
            Ok(_) => panic!("selection {selection:?} must be refused"),
            Err(error) => error,
        }
    }

    #[test]
    fn a_page_outside_the_document_is_refused_before_any_run() {
        let doc = load_doc("DjVu3Spec_bundled.djvu");
        let count = doc.page_count();

        // The first offending index is the one reported, wherever it stands.
        assert!(matches!(
            job_error(&doc, &[0, count, count + 7]),
            DocError::PageOutOfRange { index, count: c } if index == count && c == count
        ));
        assert!(matches!(
            job_error(&doc, &[count + 1]),
            DocError::PageOutOfRange { .. }
        ));
        // The last page itself is fine.
        assert!(ExportJob::new(&doc, Some(&[count - 1]), PageSize::at_dpi(0)).is_ok());
    }

    #[test]
    fn an_empty_selection_is_refused_before_any_run() {
        let doc = load_doc("DjVu3Spec_bundled.djvu");
        assert!(matches!(job_error(&doc, &[]), DocError::EmptyPageSelection));
    }

    #[test]
    fn a_cancelled_run_ends_in_cancel_with_the_pages_written_so_far() {
        let doc = load_doc("DjVu3Spec_bundled.djvu");
        let job = ExportJob::new(&doc, None, PageSize::at_dpi(0)).unwrap();
        let mut observer = RecordingObserver {
            cancel_after: Some(2),
            ..RecordingObserver::default()
        };

        let error = job
            .run(&mut observer, index_of, FakeSink::default())
            .unwrap_err();

        assert!(matches!(error, FakeError::Cancelled { written: 2 }));
        assert_eq!(observer.progress.len(), 2);
    }

    #[test]
    fn a_run_cancelled_before_the_first_page_calls_cancel_with_no_page_written() {
        let doc = load_doc("DjVu3Spec_bundled.djvu");
        let job = ExportJob::new(&doc, Some(&[2, 0]), PageSize::at_dpi(0)).unwrap();
        let mut observer = RecordingObserver {
            cancel_after: Some(0),
            ..RecordingObserver::default()
        };
        let built = std::sync::atomic::AtomicUsize::new(0);

        let error = job
            .run(
                &mut observer,
                |page| {
                    built.fetch_add(1, std::sync::atomic::Ordering::SeqCst);
                    index_of(page)
                },
                FakeSink::default(),
            )
            .unwrap_err();

        assert!(matches!(error, FakeError::Cancelled { written: 0 }));
        assert_eq!(built.load(std::sync::atomic::Ordering::SeqCst), 0);
        assert!(observer.progress.is_empty());
    }

    #[test]
    fn a_selection_cancelled_midway_keeps_the_pages_written_in_selection_order() {
        let doc = load_doc("DjVu3Spec_bundled.djvu");
        let job = ExportJob::new(&doc, Some(&[3, 0, 0, 2]), PageSize::at_dpi(0)).unwrap();
        let mut observer = RecordingObserver {
            cancel_after: Some(2),
            ..RecordingObserver::default()
        };

        let error = job
            .run(&mut observer, index_of, FakeSink::default())
            .unwrap_err();

        assert!(matches!(error, FakeError::Cancelled { written: 2 }));
        assert_eq!(job.pages(), [3, 0, 0, 2]);
    }

    #[test]
    fn each_page_knows_its_place_in_the_output_and_its_document_index() {
        let doc = load_doc("DjVu3Spec_bundled.djvu");
        let job = ExportJob::new(&doc, Some(&[3, 0, 0]), PageSize::at_dpi(0)).unwrap();
        let seen = std::sync::Mutex::new(Vec::new());

        job.run(
            &mut RecordingObserver::default(),
            |page| {
                seen.lock().unwrap().push((page.position, page.index));
                Ok(page.index)
            },
            FakeSink::default(),
        )
        .unwrap();

        let mut seen = seen.into_inner().unwrap();
        seen.sort_unstable();
        assert_eq!(seen, [(0, 3), (1, 0), (2, 0)]);
    }

    #[test]
    fn a_build_error_ends_the_run_without_finish_or_cancel() {
        let doc = load_doc("DjVu3Spec_bundled.djvu");
        let job = ExportJob::new(&doc, Some(&[0, 1, 2]), PageSize::at_dpi(0)).unwrap();

        let error = job
            .run(
                &mut RecordingObserver::default(),
                |page| {
                    if page.index == 1 {
                        Err(FakeError::Build(page.index))
                    } else {
                        Ok(page.index)
                    }
                },
                FakeSink::default(),
            )
            .unwrap_err();

        // `finish` would be `Ok`, `cancel` would be `Cancelled`.
        assert!(matches!(error, FakeError::Build(1)));
    }

    #[test]
    fn a_dry_run_reports_no_progress_and_honours_cancellation() {
        let doc = load_doc("DjVu3Spec_bundled.djvu");
        let job = ExportJob::new(&doc, Some(&[0, 1, 2]), PageSize::at_dpi(0)).unwrap();

        let mut observer = RecordingObserver::default();
        let written = job
            .dry_run(&mut observer, index_of, FakeSink::default())
            .unwrap();
        assert_eq!(written.len(), 3);
        assert!(observer.progress.is_empty());

        let mut cancelling = RecordingObserver {
            cancel_after: Some(0),
            ..RecordingObserver::default()
        };
        let error = job
            .dry_run(&mut cancelling, index_of, FakeSink::default())
            .unwrap_err();
        assert!(matches!(error, FakeError::Cancelled { written: 0 }));
    }

    #[test]
    fn each_page_gets_its_size_and_dpi_from_the_jobs_rule() {
        let doc = load_doc("DjVu3Spec_bundled.djvu");
        let page = doc.page(0).unwrap();
        let rule = PageSize::at_dpi(72);
        let job = ExportJob::new(&doc, Some(&[0]), rule).unwrap();

        let seen = std::sync::Mutex::new(Vec::new());
        job.run(
            &mut RecordingObserver::default(),
            |built| {
                seen.lock().unwrap().push((built.size, built.dpi));
                Ok(built.index)
            },
            FakeSink::default(),
        )
        .unwrap();

        assert_eq!(seen.into_inner().unwrap(), [(rule.resolve(page), 72)]);
    }

    #[test]
    fn zero_dpi_means_the_resolution_stored_in_the_file() {
        let doc = load_doc("DjVu3Spec_bundled.djvu");
        let page = doc.page(0).unwrap();
        let rule = PageSize::at_dpi(0);

        assert_eq!(rule.page_dpi(page), u32::from(page.dpi()));
        assert_eq!(rule.resolve(page), RenderSize::at_scale(page, 1.0));
    }

    #[test]
    fn a_dpi_above_the_pages_own_gives_the_pages_own_resolution() {
        let doc = load_doc("DjVu3Spec_bundled.djvu");
        let page = doc.page(0).unwrap();
        let native = RenderSize::at_scale(page, 1.0);
        let native_dpi = u32::from(page.dpi());
        assert!(native_dpi > 72);

        for dpi in [native_dpi, native_dpi + 1, native_dpi * 2, u32::MAX] {
            let rule = PageSize::at_dpi(dpi);
            assert_eq!(rule.page_dpi(page), native_dpi, "dpi {dpi}");
            assert_eq!(rule.resolve(page), native, "dpi {dpi}");
        }
    }

    #[test]
    fn a_dpi_below_the_pages_own_is_that_dpi() {
        let doc = load_doc("DjVu3Spec_bundled.djvu");
        let page = doc.page(0).unwrap();
        let native_dpi = u32::from(page.dpi());
        assert!(native_dpi > 72);

        for dpi in [1, 72, native_dpi / 2, native_dpi - 1] {
            let rule = PageSize::at_dpi(dpi);
            assert_eq!(rule.page_dpi(page), dpi);
            assert_eq!(rule.resolve(page), RenderSize::at_dpi(page, dpi as f32));
        }
        // Half the resolution gives about half the pixels.
        let half = PageSize::at_dpi(native_dpi / 2).resolve(page);
        let (width, height) = (page.width() as i64, page.height() as i64);
        assert!((half.native.0 as i64 * 2 - width).abs() <= 2);
        assert!((half.native.1 as i64 * 2 - height).abs() <= 2);
    }
}
