//! CBZ (comic book archive) export.
//!
//! A CBZ is a ZIP of page images. Pages are rendered to RGBA, PNG-encoded and
//! stored uncompressed (PNG is already deflated). Building a page's PNG is
//! independent per page and CPU-heavy; only the ZIP writing must be serial (a
//! single `ZipWriter`). With the `parallel` feature bounded batches of PNGs are
//! built concurrently via rayon and written in index order — the same
//! render-parallel/write-serial split as the EPUB and PDF exporters (#298,
//! #598). Output bytes are identical to the sequential path.

use std::io::{Seek, Write};

use zip::CompressionMethod;
use zip::ZipWriter;
use zip::write::SimpleFileOptions;

use crate::djvu_document::{DjVuDocument, DjVuPage, DocError};
use crate::djvu_render::{RenderError, UserRotation, render_pixmap};
use crate::export_common::ScratchPool;
use crate::export_control::{ExportObserver, NoOpObserver, ZipWriteError};
use crate::export_job::{ExportJob, PageSink, PageSize};
use crate::render_size::RenderSize;

/// Errors during CBZ conversion.
#[derive(Debug, thiserror::Error)]
#[non_exhaustive]
pub enum CbzError {
    /// Document model error.
    #[error("document error: {0}")]
    Doc(#[from] DocError),
    /// Render error.
    #[error("render error: {0}")]
    Render(#[from] RenderError),
    /// The ZIP writer failed for a reason other than the output sink.
    ///
    /// A failure of the sink is [`Self::Io`].
    #[error("zip error: {0}")]
    Zip(#[source] ZipWriteError),
    /// I/O error.
    #[error("io error: {0}")]
    Io(#[from] std::io::Error),
    /// The PNG encoder failed on a page image.
    #[error("PNG encoding error: {0}")]
    Encode(#[source] PngEncodeError),
    /// Export was cancelled by its observer.
    #[error("export cancelled")]
    Cancelled,
}

/// Turn an error of the ZIP library into the public error type.
fn zip_error(error: zip::result::ZipError) -> CbzError {
    match ZipWriteError::split(error) {
        Ok(zip) => CbzError::Zip(zip),
        Err(io) => CbzError::Io(io),
    }
}

/// The PNG encoder failed on a page image.
///
/// Carried by [`CbzError::Encode`]. The type is opaque so that the PNG
/// encoder the crate uses stays out of the public API: its
/// [`Display`](std::fmt::Display) gives the encoder's message, and
/// [`source`](std::error::Error::source) returns the encoder's own error.
#[derive(Debug)]
pub struct PngEncodeError(Box<dyn std::error::Error + Send + Sync + 'static>);

impl PngEncodeError {
    fn encoder<E>(error: E) -> Self
    where
        E: std::error::Error + Send + Sync + 'static,
    {
        Self(Box::new(error))
    }
}

impl std::fmt::Display for PngEncodeError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        std::fmt::Display::fmt(&self.0, f)
    }
}

impl std::error::Error for PngEncodeError {
    fn source(&self) -> Option<&(dyn std::error::Error + 'static)> {
        Some(&*self.0)
    }
}

/// Options for CBZ conversion.
#[derive(Debug, Clone)]
#[non_exhaustive]
pub struct CbzOptions {
    /// Output resolution in DPI. Defaults to 150.
    ///
    /// The writer never upscales: a value above the page's own resolution
    /// gives the page's own resolution, and `0` means the resolution stored
    /// in the file.
    pub dpi: u32,
    /// Extra user rotation applied on top of the INFO-chunk rotation.
    pub rotation: UserRotation,
    /// 0-based page indices to export; `None` = all pages in order.
    ///
    /// The pages come out in the order given, and a page may appear more than
    /// once. A page number outside the document, and an empty list, are
    /// errors ([`CbzError::Doc`]) that the export reports before it writes a
    /// byte.
    pub pages: Option<Vec<usize>>,
}

impl CbzOptions {
    /// Sets [`dpi`](Self::dpi).
    #[must_use]
    pub fn with_dpi(mut self, dpi: u32) -> Self {
        self.dpi = dpi;
        self
    }

    /// Sets [`rotation`](Self::rotation).
    #[must_use]
    pub fn with_rotation(mut self, rotation: UserRotation) -> Self {
        self.rotation = rotation;
        self
    }

    /// Sets [`pages`](Self::pages).
    #[must_use]
    pub fn with_pages(mut self, pages: Option<Vec<usize>>) -> Self {
        self.pages = pages;
        self
    }
}

impl Default for CbzOptions {
    fn default() -> Self {
        CbzOptions {
            dpi: 150,
            rotation: UserRotation::None,
            pages: None,
        }
    }
}

/// Convert a DjVu document to an in-memory CBZ archive.
pub fn djvu_to_cbz(doc: &DjVuDocument, opts: &CbzOptions) -> Result<Vec<u8>, CbzError> {
    let cursor = std::io::Cursor::new(Vec::new());
    Ok(write_cbz(doc, opts, cursor, &mut NoOpObserver)?.into_inner())
}

/// Convert a DjVu document to a CBZ archive written straight to `sink`.
///
/// The streaming counterpart of [`djvu_to_cbz`]: only the active page's PNG is
/// held, instead of the whole archive. `sink` must implement [`Seek`] because
/// ZIP writes its central directory after the entries.
///
/// # Errors
///
/// Returns [`CbzError`] if page rendering or ZIP writing fails. On error the
/// sink may contain a partial archive; the library does not clean it up or
/// provide atomic replacement (that policy belongs to the CLI/application
/// layer).
pub fn djvu_to_cbz_writer<W: Write + Seek>(
    doc: &DjVuDocument,
    opts: &CbzOptions,
    sink: W,
) -> Result<(), CbzError> {
    let mut observer = NoOpObserver;
    djvu_to_cbz_writer_with_observer(doc, opts, sink, &mut observer)
}

/// Convert a DjVu document to a CBZ archive written straight to `sink`, while
/// reporting progress through `observer`.
///
/// With the `parallel` feature, cancellation is polled before each bounded
/// render batch. Work already scheduled in the current batch may complete
/// before the cancellation is observed.
///
/// # Errors
///
/// Returns [`CbzError::Cancelled`] if the observer cancels the export. The
/// sink then holds a valid archive of the pages written before the
/// cancellation, or nothing when the observer cancelled before the first
/// page.
///
/// Returns [`CbzError::Doc`] for a page selection that names a page outside
/// the document or no page at all. The sink then holds nothing.
///
/// Returns another [`CbzError`] if page rendering or ZIP writing fails. The
/// sink may then contain a partial archive. The library does not clean it up
/// or provide atomic replacement (that policy belongs to the CLI/application
/// layer).
pub fn djvu_to_cbz_writer_with_observer<W: Write + Seek>(
    doc: &DjVuDocument,
    opts: &CbzOptions,
    sink: W,
    observer: &mut dyn ExportObserver,
) -> Result<(), CbzError> {
    write_cbz(doc, opts, sink, observer).map(drop)
}

/// Run the export job for `opts` into a ZIP over `sink`; a finished run
/// returns the sink.
///
/// With the `parallel` feature bounded batches of PNGs are built
/// concurrently. The ZIP writer is serial, so entries are written in page
/// order.
fn write_cbz<W: Write + Seek>(
    doc: &DjVuDocument,
    opts: &CbzOptions,
    sink: W,
    observer: &mut dyn ExportObserver,
) -> Result<W, CbzError> {
    let job = ExportJob::new(doc, opts.pages.as_deref(), PageSize::at_dpi(opts.dpi))?;
    let scratch = ScratchPool::default();
    job.run(
        observer,
        |page| scratch.with(|rgb| build_page_png(&page.page, page.size, opts.rotation, rgb)),
        CbzSink {
            archive: Archive::Idle(sink),
            entry_opts: SimpleFileOptions::default().compression_method(CompressionMethod::Stored),
        },
    )
}

/// The ZIP of a [`CbzSink`]: untouched until the first page arrives.
///
/// A [`ZipWriter`] writes its central directory when it drops, so the sink
/// holds the output itself until it has something to write.
enum Archive<W: Write + Seek> {
    /// Nothing has been written to the sink.
    Idle(W),
    Open(Box<ZipWriter<W>>),
    /// A write failed, which ends the run: the sink is not used again.
    Failed,
}

impl<W: Write + Seek> Archive<W> {
    fn open(&mut self) -> Result<&mut ZipWriter<W>, CbzError> {
        if let Archive::Idle(_) = self {
            let Archive::Idle(sink) = std::mem::replace(self, Archive::Failed) else {
                unreachable!("the archive was idle a line ago");
            };
            *self = Archive::Open(Box::new(ZipWriter::new(sink)));
        }
        match self {
            Archive::Open(zip) => Ok(&mut **zip),
            _ => Err(std::io::Error::other("the CBZ output failed earlier").into()),
        }
    }
}

/// The serial half of the CBZ writer: one `page_%04d.png` entry per page.
struct CbzSink<W: Write + Seek> {
    archive: Archive<W>,
    entry_opts: SimpleFileOptions,
}

impl<W: Write + Seek> PageSink for CbzSink<W> {
    type Page = Vec<u8>;
    type Output = W;
    type Error = CbzError;

    fn write_page(&mut self, position: usize, png: Vec<u8>) -> Result<(), CbzError> {
        let number = position + 1;
        let zip = self.archive.open()?;
        zip.start_file(format!("page_{number:04}.png"), self.entry_opts)
            .map_err(zip_error)?;
        zip.write_all(&png)?;
        Ok(())
    }

    /// A document without pages gives an empty archive.
    fn finish(mut self) -> Result<W, CbzError> {
        self.archive.open()?;
        match self.archive {
            Archive::Open(zip) => zip.finish().map_err(zip_error),
            _ => unreachable!("`open` succeeded"),
        }
    }

    /// Close the archive so the pages written before the cancellation form a
    /// valid ZIP file, as the EPUB writer does. Before the first page nothing
    /// was written and nothing is.
    fn cancel(self) -> CbzError {
        match self.archive {
            Archive::Open(zip) => match zip.finish() {
                Ok(_) => CbzError::Cancelled,
                Err(error) => zip_error(error),
            },
            _ => CbzError::Cancelled,
        }
    }
}

/// Render one page at the target DPI, apply user rotation, encode to PNG.
///
/// `rgb` is scratch for the page's pixels: empty, but it may keep the
/// capacity of an earlier page (#965).
fn build_page_png(
    page: &DjVuPage,
    size: RenderSize,
    rotation: UserRotation,
    rgb: &mut Vec<u8>,
) -> Result<Vec<u8>, CbzError> {
    let render_opts = size.options();
    // Pages are always opaque (alpha=255 inline — ALPHA_INL), so encode RGB:
    // 25% less raw data into deflate, smaller archives, identical pixels
    // (#599).
    let (width, height) = if matches!(rotation, UserRotation::None) {
        // No RGBA page buffer at all: rows go straight into `rgb` (#965).
        let (w, h) = size.display;
        rgb.reserve(w as usize * h as usize * 3);
        crate::export_common::render_rows_or_pixmap(page, &render_opts, |row| {
            crate::export_common::rgba_row_to_rgb(rgb, row);
        })?;
        (w, h)
    } else {
        let pixmap = render_pixmap(page, &render_opts)?;
        let pixmap = match rotation {
            UserRotation::Cw90 => pixmap.rotate_cw90(),
            UserRotation::Rot180 => pixmap.rotate_180(),
            UserRotation::Ccw90 => pixmap.rotate_ccw90(),
            UserRotation::None => pixmap,
        };
        rgb.reserve(pixmap.data.len() / 4 * 3);
        for px in pixmap.data.as_chunks::<4>().0 {
            rgb.extend_from_slice(&px[..3]);
        }
        (pixmap.width, pixmap.height)
    };
    let mut buf = Vec::new();
    {
        let mut enc = png::Encoder::new(std::io::Cursor::new(&mut buf), width, height);
        enc.set_color(png::ColorType::Rgb);
        enc.set_depth(png::BitDepth::Eight);
        let mut writer = enc
            .write_header()
            .map_err(|e| CbzError::Encode(PngEncodeError::encoder(e)))?;
        writer
            .write_image_data(rgb)
            .map_err(|e| CbzError::Encode(PngEncodeError::encoder(e)))?;
    }
    Ok(buf)
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::export_test_support::RecordingObserver;

    fn load_doc(name: &str) -> DjVuDocument {
        let data = std::fs::read(
            std::path::PathBuf::from(env!("CARGO_MANIFEST_DIR"))
                .join("tests/fixtures")
                .join(name),
        )
        .unwrap();
        DjVuDocument::parse(&data).unwrap()
    }

    /// The archive is a valid ZIP with one stored PNG entry per page, named
    /// `page_%04d.png` in order.
    #[test]
    fn cbz_has_one_png_entry_per_page() {
        let doc = load_doc("navm_fgbz.djvu");
        let cbz = djvu_to_cbz(&doc, &CbzOptions::default()).unwrap();
        let mut archive =
            zip::ZipArchive::new(std::io::Cursor::new(&cbz)).expect("valid zip archive");
        assert_eq!(archive.len(), doc.page_count());
        for i in 0..archive.len() {
            let entry = archive.by_index(i).unwrap();
            assert_eq!(entry.name().unwrap(), format!("page_{:04}.png", i + 1));
        }
        // PNG magic on the first entry
        use std::io::Read;
        let mut first = archive.by_index(0).unwrap();
        let mut magic = [0u8; 8];
        first.read_exact(&mut magic).unwrap();
        assert_eq!(&magic, b"\x89PNG\r\n\x1a\n");
    }

    /// Byte-determinism: two exports of the same document are identical (no
    /// wall-clock timestamps, no ordering nondeterminism from the parallel
    /// build).
    #[test]
    fn cbz_output_is_deterministic() {
        let doc = load_doc("boy.djvu");
        let a = djvu_to_cbz(&doc, &CbzOptions::default()).unwrap();
        let b = djvu_to_cbz(&doc, &CbzOptions::default()).unwrap();
        assert_eq!(a, b);
    }

    #[test]
    fn cbz_vec_and_writer_exports_are_byte_identical() {
        let doc = load_doc("boy.djvu");
        let opts = CbzOptions::default();
        let expected = djvu_to_cbz(&doc, &opts).unwrap();

        let mut actual = std::io::Cursor::new(Vec::new());
        djvu_to_cbz_writer(&doc, &opts, &mut actual).unwrap();

        assert_eq!(actual.into_inner(), expected);
    }

    #[test]
    fn cbz_writer_observer_reports_each_page_in_order() {
        let doc = load_doc("vega.djvu");
        let total = doc.page_count();
        let mut observer = RecordingObserver::default();
        let mut bytes = std::io::Cursor::new(Vec::new());

        djvu_to_cbz_writer_with_observer(&doc, &CbzOptions::default(), &mut bytes, &mut observer)
            .expect("observer export must succeed");

        assert_eq!(
            observer.progress,
            (1..=total).map(|done| (done, total)).collect::<Vec<_>>()
        );
    }

    /// The writer closes the archive when the observer cancels, so the pages
    /// written so far are a readable ZIP file.
    #[test]
    fn cbz_writer_cancellation_leaves_a_readable_archive_of_completed_pages() {
        let doc = load_doc("vega.djvu");
        assert!(doc.page_count() > 1, "fixture must contain multiple pages");
        let mut observer = RecordingObserver {
            cancel_after: Some(1),
            ..RecordingObserver::default()
        };
        let mut bytes = std::io::Cursor::new(Vec::new());

        let error = djvu_to_cbz_writer_with_observer(
            &doc,
            &CbzOptions::default(),
            &mut bytes,
            &mut observer,
        )
        .expect_err("observer must cancel the export");
        assert!(matches!(error, CbzError::Cancelled));
        assert_eq!(observer.progress.len(), 1);

        let archive = zip::ZipArchive::new(std::io::Cursor::new(bytes.into_inner()))
            .expect("partial archive must be readable");
        assert!(archive.len() <= 1, "no additional page may be written");
    }

    /// The public observer entry point writes the same bytes as `djvu_to_cbz`.
    #[test]
    fn cbz_public_writer_with_observer_matches_vec_export() {
        let doc = load_doc("vega.djvu");
        let opts = CbzOptions::default();
        let mut observer = RecordingObserver::default();
        let mut bytes = std::io::Cursor::new(Vec::new());

        djvu_to_cbz_writer_with_observer(&doc, &opts, &mut bytes, &mut observer).unwrap();

        assert_eq!(bytes.into_inner(), djvu_to_cbz(&doc, &opts).unwrap());
        assert_eq!(observer.progress.len(), doc.page_count());
    }

    /// A ZIP failure that is not an I/O failure becomes the opaque variant;
    /// an I/O failure becomes `Io`.
    #[test]
    fn zip_error_keeps_io_apart_from_the_opaque_variant() {
        let opaque = zip_error(zip::result::ZipError::FileNotFound);
        let CbzError::Zip(inner) = &opaque else {
            panic!("expected CbzError::Zip, got {opaque:?}");
        };
        assert!(!inner.to_string().is_empty());
        assert!(std::error::Error::source(inner).is_some());

        let io = zip_error(zip::result::ZipError::Io(std::io::Error::other("sink")));
        assert!(matches!(io, CbzError::Io(_)));
    }

    #[test]
    fn cbz_default_writer_delegates_to_noop_observer() {
        let doc = load_doc("vega.djvu");
        let opts = CbzOptions::default();

        let mut default_bytes = std::io::Cursor::new(Vec::new());
        djvu_to_cbz_writer(&doc, &opts, &mut default_bytes).unwrap();

        let mut observed_bytes = std::io::Cursor::new(Vec::new());
        djvu_to_cbz_writer_with_observer(&doc, &opts, &mut observed_bytes, &mut NoOpObserver)
            .unwrap();

        assert_eq!(observed_bytes.into_inner(), default_bytes.into_inner());
    }

    #[test]
    fn cbz_writer_failing_sink_returns_io_error() {
        let doc = load_doc("chicken.djvu");
        let sink = crate::export_test_support::FailingWriter::after(2);

        let error = djvu_to_cbz_writer(&doc, &CbzOptions::default(), sink)
            .expect_err("injected sink failure must be returned");

        assert!(matches!(
            error,
            CbzError::Io(ref error) if error.kind() == std::io::ErrorKind::Other
        ));
    }

    /// The width and height in a PNG's IHDR chunk.
    fn png_size(png: &[u8]) -> (u32, u32) {
        let field = |at: usize| u32::from_be_bytes(png[at..at + 4].try_into().unwrap());
        (field(16), field(20))
    }

    /// `dpi = 0` is the resolution stored in the file, not a 1x1 page, and a
    /// `dpi` above the page's own never upscales it.
    #[test]
    fn cbz_dpi_zero_and_above_the_pages_own_keep_the_pages_own_size() {
        let doc = load_doc("chicken.djvu");
        let page = doc.page(0).unwrap();
        let own = crate::djvu_render::display_dimensions(page);
        let native_dpi = u32::from(page.dpi());
        assert!(native_dpi >= 2);
        let first_page_size = |dpi| {
            let cbz = djvu_to_cbz(&doc, &CbzOptions::default().with_dpi(dpi)).unwrap();
            png_size(&entries(&cbz)[0].1)
        };

        assert_eq!(first_page_size(0), own);
        assert_eq!(first_page_size(native_dpi), own);
        assert_eq!(first_page_size(native_dpi * 2), own);
        // A lower value still scales down.
        let (half_w, half_h) = first_page_size(native_dpi / 2);
        assert!((i64::from(half_w) * 2 - i64::from(own.0)).abs() <= 2);
        assert!((i64::from(half_h) * 2 - i64::from(own.1)).abs() <= 2);
    }

    /// A rotated export builds the whole page as a pixmap, which holds at
    /// most `Pixmap::MAX_PIXELS`. This 9000x9000 page is 81 MP at its own
    /// resolution: the export reports the render-output limit, before
    /// decoding anything, instead of panicking. No writer upscales, so only a
    /// page this large on its own reaches the ceiling. (The unrotated export
    /// streams rows and has no such ceiling;
    /// `rows_above_pixmap_ceiling_still_stream` covers that path.)
    #[test]
    fn cbz_rotated_export_above_pixmap_ceiling_is_a_limit_error() {
        use crate::iff::{self, Chunk, DjvuFile};

        // INFO: width and height (big-endian), version 26.0, 300 dpi
        // (little-endian), gamma 2.2, no rotation. No image chunks.
        let mut info = Vec::new();
        info.extend_from_slice(&9000u16.to_be_bytes());
        info.extend_from_slice(&9000u16.to_be_bytes());
        info.extend_from_slice(&[26, 0]);
        info.extend_from_slice(&300u16.to_le_bytes());
        info.extend_from_slice(&[22, 1]);
        let bytes = iff::emit(&DjvuFile {
            root: Chunk::Form {
                secondary_id: *b"DJVU",
                length: 0,
                children: vec![Chunk::Leaf {
                    id: *b"INFO",
                    data: info,
                }],
            },
        });
        let doc = DjVuDocument::parse(&bytes).unwrap();
        assert_eq!(doc.page(0).unwrap().dpi(), 300);

        let rotated = CbzOptions::default()
            .with_dpi(0)
            .with_rotation(UserRotation::Rot180);
        match djvu_to_cbz(&doc, &rotated) {
            Err(CbzError::Render(RenderError::ResourceLimit(x))) => {
                assert_eq!(
                    x.axis,
                    crate::resource_limits::ResourceLimitAxis::RenderOutputPixels
                );
                assert_eq!(x.limit, crate::pixmap::Pixmap::MAX_PIXELS as u64);
                assert_eq!(x.found, 81_000_000);
            }
            other => panic!("expected a render-output limit error, got {other:?}"),
        }
    }

    /// Page subset and rotation options are honoured.
    #[test]
    fn cbz_page_subset_and_rotation() {
        let doc = load_doc("navm_fgbz.djvu");
        let opts = CbzOptions {
            pages: Some(vec![0, 2]),
            rotation: UserRotation::Cw90,
            ..CbzOptions::default()
        };
        let cbz = djvu_to_cbz(&doc, &opts).unwrap();
        let archive = zip::ZipArchive::new(std::io::Cursor::new(&cbz)).unwrap();
        assert_eq!(archive.len(), 2);
    }

    /// The bytes of each entry of a CBZ, by name.
    fn entries(cbz: &[u8]) -> Vec<(String, Vec<u8>)> {
        use std::io::Read;
        let mut archive = zip::ZipArchive::new(std::io::Cursor::new(cbz)).unwrap();
        (0..archive.len())
            .map(|i| {
                let mut entry = archive.by_index(i).unwrap();
                let mut bytes = Vec::new();
                entry.read_to_end(&mut bytes).unwrap();
                (entry.name().unwrap().to_string(), bytes)
            })
            .collect()
    }

    fn select(doc: &DjVuDocument, pages: &[usize]) -> Vec<(String, Vec<u8>)> {
        let opts = CbzOptions::default().with_pages(Some(pages.to_vec()));
        entries(&djvu_to_cbz(doc, &opts).unwrap())
    }

    /// A selection gives those pages, in that order, a page twice if asked.
    #[test]
    fn cbz_selection_keeps_its_order_and_repeats() {
        let doc = load_doc("DjVu3Spec_bundled.djvu");
        let got = select(&doc, &[2, 0, 0]);
        let names: Vec<&str> = got.iter().map(|(n, _)| n.as_str()).collect();
        assert_eq!(names, ["page_0001.png", "page_0002.png", "page_0003.png"]);

        let page = |index| select(&doc, &[index]).remove(0).1;
        assert_eq!(got[0].1, page(2));
        assert_eq!(got[1].1, page(0));
        assert_eq!(got[2].1, page(0));
    }

    #[test]
    fn cbz_bad_selection_writes_no_byte() {
        let doc = load_doc("DjVu3Spec_bundled.djvu");
        let count = doc.page_count();
        for pages in [vec![0, count], vec![]] {
            let mut sink = crate::export_test_support::CountingWriter::default();
            let opts = CbzOptions::default().with_pages(Some(pages.clone()));
            let error = djvu_to_cbz_writer(&doc, &opts, &mut sink).expect_err("must be refused");
            match (pages.is_empty(), error) {
                (false, CbzError::Doc(DocError::PageOutOfRange { index, count: c })) => {
                    assert_eq!((index, c), (count, count));
                }
                (true, CbzError::Doc(DocError::EmptyPageSelection)) => {}
                (_, other) => panic!("unexpected error: {other:?}"),
            }
            assert_eq!(sink.bytes_written(), 0);
        }
    }

    #[test]
    fn cbz_cancelled_before_the_first_page_writes_no_byte() {
        let doc = load_doc("vega.djvu");
        let mut sink = crate::export_test_support::CountingWriter::default();
        let mut observer = RecordingObserver {
            cancel_after: Some(0),
            ..RecordingObserver::default()
        };
        let error = djvu_to_cbz_writer_with_observer(
            &doc,
            &CbzOptions::default(),
            &mut sink,
            &mut observer,
        )
        .expect_err("must cancel");
        assert!(matches!(error, CbzError::Cancelled));
        assert_eq!(sink.bytes_written(), 0);
    }

    /// After a cancellation the archive opens and holds the pages written,
    /// which are the first of the selection.
    #[test]
    fn cbz_cancelled_midway_leaves_the_selected_pages_written() {
        let doc = load_doc("DjVu3Spec_bundled.djvu");
        let mut observer = RecordingObserver {
            cancel_after: Some(2),
            ..RecordingObserver::default()
        };
        let mut bytes = std::io::Cursor::new(Vec::new());
        let opts = CbzOptions::default().with_pages(Some(vec![3, 1, 4]));
        let error = djvu_to_cbz_writer_with_observer(&doc, &opts, &mut bytes, &mut observer)
            .expect_err("must cancel");
        assert!(matches!(error, CbzError::Cancelled));

        let got = entries(bytes.get_ref());
        let whole = select(&doc, &[3, 1, 4]);
        assert_eq!(got, whole[..2]);
    }

    /// A document without pages gives an archive without entries.
    #[test]
    fn cbz_document_without_pages_gives_an_empty_archive() {
        let doc = crate::export_test_support::document_without_pages().expect("empty bundle");
        let cbz = djvu_to_cbz(&doc, &CbzOptions::default()).unwrap();
        assert!(entries(&cbz).is_empty());
    }
}
