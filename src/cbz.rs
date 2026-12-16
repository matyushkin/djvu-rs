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
use crate::export_common::{PageRun, ScratchPool, export_pages};
use crate::export_control::{ExportObserver, NoOpObserver, ZipWriteError};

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
    /// Output resolution in DPI (pages are scaled from their native DPI).
    pub dpi: u32,
    /// Extra user rotation applied on top of the INFO-chunk rotation.
    pub rotation: UserRotation,
    /// 0-based page indices to export; `None` = all pages in order.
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
    let mut zip = ZipWriter::new(cursor);
    write_pages(&mut zip, doc, opts)?;
    Ok(zip.finish().map_err(zip_error)?.into_inner())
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
/// cancellation.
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
    let mut zip = ZipWriter::new(sink);
    let written = write_pages_with_observer(&mut zip, doc, opts, observer);
    if matches!(written, Err(CbzError::Cancelled)) {
        // Close the archive so the pages written before the cancellation
        // form a valid ZIP file, as the EPUB writer does.
        zip.finish().map_err(zip_error)?;
        return Err(CbzError::Cancelled);
    }
    written?;
    zip.finish().map_err(zip_error)?;
    Ok(())
}

/// Write every requested page into `zip` as `page_%04d.png` entries.
///
/// On error, the ZIP sink may contain a partial archive; the library does not
/// clean it up or provide atomic replacement (that policy belongs to the
/// CLI/application layer).
fn write_pages<W: Write + Seek>(
    zip: &mut ZipWriter<W>,
    doc: &DjVuDocument,
    opts: &CbzOptions,
) -> Result<(), CbzError> {
    let mut observer = NoOpObserver;
    write_pages_with_observer(zip, doc, opts, &mut observer)
}

/// Write every requested page into `zip` while reporting progress through
/// `observer`.
///
/// With the `parallel` feature, cancellation is polled before each bounded
/// render batch. Work already scheduled in the current batch may complete
/// before the cancellation is observed.
///
/// On error, the ZIP's inner sink may contain a partial archive; the library
/// does not clean it up or provide atomic replacement (that policy belongs to
/// the CLI/application layer).
fn write_pages_with_observer<W: Write + Seek>(
    zip: &mut ZipWriter<W>,
    doc: &DjVuDocument,
    opts: &CbzOptions,
    observer: &mut dyn ExportObserver,
) -> Result<(), CbzError> {
    let entry_opts = SimpleFileOptions::default().compression_method(CompressionMethod::Stored);
    let pages: Vec<usize> = match &opts.pages {
        Some(indices) => indices.clone(),
        None => (0..doc.page_count()).collect(),
    };

    // #629: pages render on cold clones so decode caches drop per page
    // instead of accumulating O(pages) on the document. The ZIP writer is
    // serial, so entries are written in page order.
    let scratch = ScratchPool::default();
    let run = export_pages(
        &pages,
        observer,
        |i| scratch.with(|rgb| build_page_png(&doc.page(i)?.clone(), opts, rgb)),
        |position, png| write_page_png(zip, position + 1, &png, entry_opts),
    )?;
    match run {
        PageRun::Finished => Ok(()),
        PageRun::Cancelled => Err(CbzError::Cancelled),
    }
}

fn write_page_png<W: Write + Seek>(
    zip: &mut ZipWriter<W>,
    number: usize,
    png: &[u8],
    entry_opts: SimpleFileOptions,
) -> Result<(), CbzError> {
    zip.start_file(format!("page_{number:04}.png"), entry_opts)
        .map_err(zip_error)?;
    zip.write_all(png)?;
    Ok(())
}

/// Render one page at the target DPI, apply user rotation, encode to PNG.
///
/// `rgb` is scratch for the page's pixels: empty, but it may keep the
/// capacity of an earlier page (#965).
fn build_page_png(
    page: &DjVuPage,
    opts: &CbzOptions,
    rgb: &mut Vec<u8>,
) -> Result<Vec<u8>, CbzError> {
    let size = crate::render_size::RenderSize::at_dpi(page, opts.dpi as f32);
    let render_opts = size.options();
    // Pages are always opaque (alpha=255 inline — ALPHA_INL), so encode RGB:
    // 25% less raw data into deflate, smaller archives, identical pixels
    // (#599).
    let (width, height) = if matches!(opts.rotation, UserRotation::None) {
        // No RGBA page buffer at all: rows go straight into `rgb` (#965).
        let (w, h) = size.display;
        rgb.reserve(w as usize * h as usize * 3);
        crate::export_common::render_rows_or_pixmap(page, &render_opts, |row| {
            crate::export_common::rgba_row_to_rgb(rgb, row);
        })?;
        (w, h)
    } else {
        let pixmap = render_pixmap(page, &render_opts)?;
        let pixmap = match opts.rotation {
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

    #[derive(Default)]
    struct RecordingObserver {
        progress: Vec<(usize, usize)>,
        cancel_after: Option<usize>,
    }

    impl ExportObserver for RecordingObserver {
        fn on_progress(&mut self, done: usize, total: usize) {
            self.progress.push((done, total));
        }

        fn cancelled(&self) -> bool {
            self.cancel_after
                .is_some_and(|after| self.progress.len() >= after)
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

        let cursor = std::io::Cursor::new(Vec::new());
        let mut zip = ZipWriter::new(cursor);
        write_pages(&mut zip, &doc, &opts).unwrap();
        let actual = zip.finish().unwrap().into_inner();

        assert_eq!(actual, expected);
    }

    #[test]
    fn cbz_writer_observer_reports_each_page_in_order() {
        let doc = load_doc("vega.djvu");
        let total = doc.page_count();
        let mut observer = RecordingObserver::default();
        let cursor = std::io::Cursor::new(Vec::new());
        let mut zip = ZipWriter::new(cursor);

        write_pages_with_observer(&mut zip, &doc, &CbzOptions::default(), &mut observer)
            .expect("observer export must succeed");

        assert_eq!(
            observer.progress,
            (1..=total).map(|done| (done, total)).collect::<Vec<_>>()
        );
    }

    #[test]
    fn cbz_writer_cancellation_leaves_only_completed_pages() {
        let doc = load_doc("vega.djvu");
        assert!(doc.page_count() > 1, "fixture must contain multiple pages");
        let mut observer = RecordingObserver {
            cancel_after: Some(1),
            ..RecordingObserver::default()
        };
        let cursor = std::io::Cursor::new(Vec::new());
        let mut zip = ZipWriter::new(cursor);

        let error =
            write_pages_with_observer(&mut zip, &doc, &CbzOptions::default(), &mut observer)
                .expect_err("observer must cancel the export");
        assert!(matches!(error, CbzError::Cancelled));
        assert_eq!(observer.progress.len(), 1);

        let bytes = zip
            .finish()
            .expect("partial archive must finish")
            .into_inner();
        let archive = zip::ZipArchive::new(std::io::Cursor::new(bytes))
            .expect("partial archive must remain readable");
        assert!(archive.len() <= 1, "no additional page may be written");
    }

    /// The public observer entry point closes the archive when the observer
    /// cancels, so the pages written so far are a readable ZIP file.
    #[test]
    fn cbz_public_writer_cancellation_leaves_a_readable_archive() {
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

        let default_cursor = std::io::Cursor::new(Vec::new());
        let mut default_zip = ZipWriter::new(default_cursor);
        write_pages(&mut default_zip, &doc, &opts).unwrap();
        let default_bytes = default_zip.finish().unwrap().into_inner();

        let observed_cursor = std::io::Cursor::new(Vec::new());
        let mut observed_zip = ZipWriter::new(observed_cursor);
        let mut observer = NoOpObserver;
        write_pages_with_observer(&mut observed_zip, &doc, &opts, &mut observer).unwrap();
        let observed_bytes = observed_zip.finish().unwrap().into_inner();

        assert_eq!(observed_bytes, default_bytes);
    }

    #[test]
    fn cbz_writer_failing_sink_returns_io_error() {
        let doc = load_doc("chicken.djvu");
        let mut zip = ZipWriter::new(crate::export_test_support::FailingWriter::after(2));

        let error = write_pages(&mut zip, &doc, &CbzOptions::default())
            .expect_err("injected sink failure must be returned");

        assert!(matches!(
            error,
            CbzError::Io(ref error) if error.kind() == std::io::ErrorKind::Other
        ));
    }

    /// A rotated export builds the whole page as a pixmap, which holds at
    /// most `Pixmap::MAX_PIXELS`. At 300 dpi this 6780x9148 page is 86 MP: the
    /// export reports the render-output limit, before decoding anything,
    /// instead of panicking. (The unrotated export streams rows and has no such
    /// ceiling; `rows_above_pixmap_ceiling_still_stream` covers that path.)
    #[test]
    fn cbz_rotated_export_above_pixmap_ceiling_is_a_limit_error() {
        let doc = load_doc("big-scanned-page.djvu");
        let rotated = CbzOptions::default()
            .with_dpi(300)
            .with_rotation(UserRotation::Rot180);
        match djvu_to_cbz(&doc, &rotated) {
            Err(CbzError::Render(RenderError::ResourceLimit(x))) => {
                assert_eq!(
                    x.axis,
                    crate::resource_limits::ResourceLimitAxis::RenderOutputPixels
                );
                assert_eq!(x.limit, crate::pixmap::Pixmap::MAX_PIXELS as u64);
                assert!(x.found > x.limit);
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
}
