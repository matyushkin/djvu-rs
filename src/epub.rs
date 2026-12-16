//! DjVu to EPUB 3 converter — preserves document structure.
//!
//! Converts DjVu documents to EPUB 3 while preserving:
//! - Page images as PNG (one per page)
//! - Invisible text overlay for search and copy
//! - NAVM bookmarks as EPUB navigation (`nav.xhtml`)
//! - ANTz/ANTa hyperlinks as `<a href>` overlays on each page
//!
//! # Example
//!
//! ```no_run
//! use djvu_rs::djvu_document::DjVuDocument;
//! use djvu_rs::epub::{djvu_to_epub, EpubOptions};
//!
//! let data = std::fs::read("book.djvu").unwrap();
//! let doc = DjVuDocument::parse(&data).unwrap();
//! let epub_bytes = djvu_to_epub(&doc, &EpubOptions::default()).unwrap();
//! std::fs::write("book.epub", epub_bytes).unwrap();
//! ```

use std::io::{Seek, Write};

use zip::{CompressionMethod, ZipWriter, write::SimpleFileOptions};

use crate::{
    annotation::MapArea,
    djvu_document::{DjVuBookmark, DjVuDocument, DjVuPage, DocError},
    djvu_render::RenderError,
    export_common::ScratchPool,
    export_control::{ExportObserver, NoOpObserver, ZipWriteError},
    export_job::{ExportJob, PageSink, PageSize},
    export_outline::{LinkTarget, OutlineItem, OutputPages, Target},
    render_size::RenderSize,
    text::Rect,
};

// ── Errors ────────────────────────────────────────────────────────────────────

/// Errors from EPUB conversion.
#[derive(Debug, thiserror::Error)]
#[non_exhaustive]
pub enum EpubError {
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
    /// Export was cancelled by its observer.
    #[error("export cancelled")]
    Cancelled,
}

/// Turn an error of the ZIP library into the public error type.
fn zip_error(error: zip::result::ZipError) -> EpubError {
    match ZipWriteError::split(error) {
        Ok(zip) => EpubError::Zip(zip),
        Err(io) => EpubError::Io(io),
    }
}

// ── Options ───────────────────────────────────────────────────────────────────

/// Options for EPUB conversion.
#[derive(Debug, Clone)]
#[non_exhaustive]
pub struct EpubOptions {
    /// Title embedded in the OPF metadata. Defaults to `"DjVu Document"`.
    pub title: String,
    /// Author embedded in the OPF metadata. Defaults to empty.
    pub author: String,
    /// DPI for page rendering. Defaults to 150.
    ///
    /// The writer never upscales: a value above the page's own resolution
    /// gives the page's own resolution, and `0` means the resolution stored
    /// in the file.
    pub dpi: u32,
    /// BCP-47 language tag for `<dc:language>`. Defaults to `"en"`.
    pub language: String,
    /// ISO 8601 timestamp for `dcterms:modified` (e.g. `"2026-04-14T00:00:00Z"`).
    /// When `None`, the current UTC time is used (computed from `std::time::SystemTime`).
    pub modified: Option<String>,
    /// Append a reflowable-text section after the page image on each page
    /// XHTML, populated from [`TextLayer::reflowable_text`](crate::text::TextLayer::reflowable_text). Defaults to
    /// `false` (existing fixed-layout behaviour, page image + invisible
    /// overlay text).
    ///
    /// When `true`, each page body gets an extra `<section class="djvu-reflowable">`
    /// containing one `<p>` per extracted paragraph. Reading apps that prefer
    /// flowable text (most e-readers) can render it; image-first viewers
    /// still get the bitmap above.
    pub reflowable_text: bool,
    /// JPEG quality (1–100) for page images. `None` (default) keeps the
    /// PNG-only behaviour. JPEG is core EPUB — every reader renders it — and
    /// wins heavily on photo/continuous-tone pages (#580).
    pub jpeg_quality: Option<u8>,
    /// With `jpeg_quality: Some(_)`, encode each page image *both* ways and
    /// keep the smaller (the PDF_ADAPTIVE_RASTER pattern; only one page's
    /// pair is ever live at once). Without it, `Some(q)` means JPEG always.
    pub adaptive_raster: bool,
    /// 0-based page indices to export; `None` = all pages in order.
    ///
    /// The pages come out in the order given, and a page may appear more than
    /// once. The files are numbered by place in the output, not by page
    /// index. The navigation document lists a bookmark only when its page is
    /// in the output, and links it to the first copy of the page; a
    /// bookmark without its page stays as a heading without a link when a
    /// bookmark nested under it stays. A link inside a page to a page that
    /// is not in the output is left out.
    ///
    /// A page number outside the document, and an empty list, are errors
    /// ([`EpubError::Doc`]) that the export reports before it writes a byte.
    pub pages: Option<Vec<usize>>,
}

impl EpubOptions {
    /// Sets [`title`](Self::title).
    #[must_use]
    pub fn with_title(mut self, title: String) -> Self {
        self.title = title;
        self
    }

    /// Sets [`author`](Self::author).
    #[must_use]
    pub fn with_author(mut self, author: String) -> Self {
        self.author = author;
        self
    }

    /// Sets [`dpi`](Self::dpi).
    #[must_use]
    pub fn with_dpi(mut self, dpi: u32) -> Self {
        self.dpi = dpi;
        self
    }

    /// Sets [`language`](Self::language).
    #[must_use]
    pub fn with_language(mut self, language: String) -> Self {
        self.language = language;
        self
    }

    /// Sets [`modified`](Self::modified).
    #[must_use]
    pub fn with_modified(mut self, modified: Option<String>) -> Self {
        self.modified = modified;
        self
    }

    /// Sets [`reflowable_text`](Self::reflowable_text).
    #[must_use]
    pub fn with_reflowable_text(mut self, reflowable_text: bool) -> Self {
        self.reflowable_text = reflowable_text;
        self
    }

    /// Sets [`jpeg_quality`](Self::jpeg_quality).
    #[must_use]
    pub fn with_jpeg_quality(mut self, jpeg_quality: Option<u8>) -> Self {
        self.jpeg_quality = jpeg_quality;
        self
    }

    /// Sets [`adaptive_raster`](Self::adaptive_raster).
    #[must_use]
    pub fn with_adaptive_raster(mut self, adaptive_raster: bool) -> Self {
        self.adaptive_raster = adaptive_raster;
        self
    }

    /// Sets [`pages`](Self::pages).
    #[must_use]
    pub fn with_pages(mut self, pages: Option<Vec<usize>>) -> Self {
        self.pages = pages;
        self
    }
}

impl Default for EpubOptions {
    fn default() -> Self {
        Self {
            title: "DjVu Document".to_owned(),
            author: String::new(),
            dpi: 150,
            language: "en".to_owned(),
            modified: None,
            reflowable_text: false,
            jpeg_quality: None,
            adaptive_raster: false,
            pages: None,
        }
    }
}

// ── Public API ────────────────────────────────────────────────────────────────

/// Convert a DjVu document to EPUB 3.
///
/// Returns the raw bytes of a valid EPUB file (ZIP archive).
///
/// # Errors
///
/// Returns [`EpubError`] if page rendering or ZIP writing fails. An empty or
/// out-of-range [`EpubOptions::pages`] gives [`EpubError::Doc`].
pub fn djvu_to_epub(doc: &DjVuDocument, opts: &EpubOptions) -> Result<Vec<u8>, EpubError> {
    let mut cursor = std::io::Cursor::new(Vec::new());
    djvu_to_epub_writer(doc, opts, &mut cursor)?;
    Ok(cursor.into_inner())
}

/// Convert a DjVu document to EPUB 3 and write it directly to `sink`.
///
/// `sink` must implement [`Seek`] because ZIP writes its central directory
/// after the file entries. The generated EPUB is otherwise streamed directly
/// to the sink, retaining only the active page's artifacts (or one bounded
/// parallel batch) in memory.
///
/// # Errors
///
/// Returns [`EpubError`] if page rendering or ZIP writing fails. An empty or
/// out-of-range [`EpubOptions::pages`] gives [`EpubError::Doc`] before the
/// first byte is written. On error,
/// `sink` may contain a partial EPUB; the library does not clean it up or
/// provide atomic replacement (that policy belongs to the CLI/application
/// layer).
pub fn djvu_to_epub_writer<W: Write + Seek>(
    doc: &DjVuDocument,
    opts: &EpubOptions,
    sink: W,
) -> Result<(), EpubError> {
    let mut observer = NoOpObserver;
    djvu_to_epub_writer_with_observer(doc, opts, sink, &mut observer)
}

/// Convert a DjVu document to EPUB 3 while reporting progress through
/// `observer`.
///
/// With the `parallel` feature, cancellation is polled before each bounded
/// render batch. Work already scheduled in the current batch may complete
/// before the cancellation is observed.
///
/// # Errors
///
/// Returns [`EpubError::Cancelled`] if the observer cancels the export. The
/// sink then holds a valid EPUB of the pages written before the
/// cancellation, or nothing when the observer cancelled before the first
/// page.
///
/// On another error, `sink` may contain a partial EPUB; the library does not
/// clean it up or provide atomic replacement (that policy belongs to the
/// CLI/application layer).
pub fn djvu_to_epub_writer_with_observer<W: Write + Seek>(
    doc: &DjVuDocument,
    opts: &EpubOptions,
    sink: W,
    observer: &mut dyn ExportObserver,
) -> Result<(), EpubError> {
    // Page files are named by place in the output; the pages of the output
    // are known before the first one is built.
    let job = ExportJob::new(doc, opts.pages.as_deref(), PageSize::at_dpi(opts.dpi))?;

    // Per-page content comes first, then the navigation and package
    // documents. Building a page's artifacts (render → PNG encode → text
    // overlay → XHTML) is independent per page and CPU-heavy; only the ZIP
    // writing must be serial (a single `ZipWriter`, not `Send`).
    let names = crate::export_common::PageNames::from_document(doc);
    let output_pages = OutputPages::new(doc.page_count(), job.pages());
    let scratch = ScratchPool::default();
    job.run(
        observer,
        |page| {
            scratch.with(|rgba| {
                build_page_artifacts(
                    &page.page,
                    page.position,
                    page.size,
                    opts,
                    &names,
                    &output_pages,
                    rgba,
                )
            })
        },
        EpubSink {
            archive: Archive::Idle(sink),
            doc,
            opts,
            names: &names,
            pages: job.pages(),
            image_names: Vec::with_capacity(job.page_count()),
        },
    )
}

/// The ZIP of an [`EpubSink`]: untouched until the first page arrives.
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
    /// The open archive. The first call writes the `mimetype` entry, which
    /// the EPUB specification wants first and stored, and the container
    /// document.
    fn open(&mut self) -> Result<&mut ZipWriter<W>, EpubError> {
        if let Archive::Idle(_) = self {
            let Archive::Idle(sink) = std::mem::replace(self, Archive::Failed) else {
                unreachable!("the archive was idle a line ago");
            };
            let mut zip = ZipWriter::new(sink);

            // 1. mimetype — MUST be first and STORED (no compression), per EPUB spec
            zip.start_file(
                "mimetype",
                SimpleFileOptions::default().compression_method(CompressionMethod::Stored),
            )
            .map_err(zip_error)?;
            zip.write_all(b"application/epub+zip")?;

            // 2. META-INF/container.xml
            zip.start_file(
                "META-INF/container.xml",
                SimpleFileOptions::default().compression_method(CompressionMethod::Deflated),
            )
            .map_err(zip_error)?;
            zip.write_all(CONTAINER_XML.as_bytes())?;
            *self = Archive::Open(Box::new(zip));
        }
        match self {
            Archive::Open(zip) => Ok(&mut **zip),
            _ => Err(std::io::Error::other("the EPUB output failed earlier").into()),
        }
    }
}

/// The serial half of the EPUB writer: two entries per page, then the
/// navigation and package documents that list every page.
struct EpubSink<'a, W: Write + Seek> {
    archive: Archive<W>,
    doc: &'a DjVuDocument,
    opts: &'a EpubOptions,
    names: &'a crate::export_common::PageNames,
    /// The document index of each page of the job, in output order.
    pages: &'a [usize],
    /// Image file name of each written page, for the package document.
    image_names: Vec<String>,
}

impl<W: Write + Seek> EpubSink<'_, W> {
    /// Write the navigation and package documents for the pages written so
    /// far, then close the archive.
    fn close(&mut self) -> Result<(), EpubError> {
        let page_count = self.image_names.len();
        let written = OutputPages::new(self.doc.page_count(), &self.pages[..page_count]);
        let zip = self.archive.open()?;

        // 4. Navigation document
        let nav_xhtml = build_nav(self.doc.bookmarks(), page_count, self.names, &written);
        zip.start_file(
            "OEBPS/nav.xhtml",
            SimpleFileOptions::default().compression_method(CompressionMethod::Deflated),
        )
        .map_err(zip_error)?;
        zip.write_all(nav_xhtml.as_bytes())?;

        // 5. OPF package document
        let opf = build_opf(self.opts, page_count, &self.image_names);
        zip.start_file(
            "OEBPS/content.opf",
            SimpleFileOptions::default().compression_method(CompressionMethod::Deflated),
        )
        .map_err(zip_error)?;
        zip.write_all(opf.as_bytes())?;

        match std::mem::replace(&mut self.archive, Archive::Failed) {
            Archive::Open(zip) => zip.finish().map(drop).map_err(zip_error),
            _ => unreachable!("`open` succeeded"),
        }
    }
}

impl<W: Write + Seek> PageSink for EpubSink<'_, W> {
    type Page = PageArtifacts;
    type Output = ();
    type Error = EpubError;

    fn write_page(&mut self, _position: usize, art: PageArtifacts) -> Result<(), EpubError> {
        write_page_artifacts(self.archive.open()?, &art)?;
        self.image_names.push(art.img_name);
        Ok(())
    }

    fn finish(mut self) -> Result<(), EpubError> {
        self.close()
    }

    /// Write the navigation and package documents for the pages written so
    /// far and finish the ZIP central directory, so callers can open the
    /// valid partial EPUB produced before cancellation. Before the first page
    /// it writes nothing.
    fn cancel(mut self) -> EpubError {
        if !matches!(self.archive, Archive::Open(_)) {
            return EpubError::Cancelled;
        }
        match self.close() {
            Ok(()) => EpubError::Cancelled,
            Err(error) => error,
        }
    }
}

// ── Per-page writer ───────────────────────────────────────────────────────────

/// CPU-built, ZIP-ready artifacts for one page: the two entries a page
/// contributes (the PNG image and the XHTML document), each with its archive
/// path. Producing these is the parallelisable, `Send`-safe work; writing them
/// into the single `ZipWriter` is the serial tail.
struct PageArtifacts {
    img_path: String,
    /// Image file name (with extension) as referenced by the XHTML/OPF.
    img_name: String,
    png_bytes: Vec<u8>,
    xhtml_path: String,
    xhtml_bytes: Vec<u8>,
}

/// Write one page's pre-built artifacts into the ZIP, in the same order and with
/// the same compression methods the old inline writer used.
fn write_page_artifacts<W: Write + Seek>(
    zip: &mut ZipWriter<W>,
    art: &PageArtifacts,
) -> Result<(), EpubError> {
    zip.start_file(
        &art.img_path,
        SimpleFileOptions::default().compression_method(CompressionMethod::Stored),
    )
    .map_err(zip_error)?;
    zip.write_all(&art.png_bytes)?;

    zip.start_file(
        &art.xhtml_path,
        SimpleFileOptions::default().compression_method(CompressionMethod::Deflated),
    )
    .map_err(zip_error)?;
    zip.write_all(&art.xhtml_bytes)?;
    Ok(())
}

/// `rgba` is scratch for the page's pixels: empty, but it may keep the
/// capacity of an earlier page (#965).
#[allow(clippy::too_many_arguments)]
fn build_page_artifacts(
    page: &DjVuPage,
    position: usize,
    size: RenderSize,
    opts: &EpubOptions,
    names: &crate::export_common::PageNames,
    output_pages: &OutputPages,
    rgba: &mut Vec<u8>,
) -> Result<PageArtifacts, EpubError> {
    // `size` is the page scaled to the requested output DPI. The image comes
    // out in display orientation (after the INFO rotation), so `w × h` is the
    // display size.
    let (w, h) = size.display;
    let render_opts = size.options();
    // Stream the RGBA scanlines when the page allows it, else fall back to a
    // full pixmap — the shared raster seam every exporter routes through.
    rgba.reserve(w as usize * h as usize * 4);
    crate::export_common::render_rows_or_pixmap(page, &render_opts, |row| {
        rgba.extend_from_slice(row);
    })?;

    // Encode the page image (#580): PNG (Gray8 when the render is pure
    // grayscale — 3× less raw data into deflate, pixel-identical), optionally
    // JPEG, or both with keep-smaller (`adaptive_raster`, the PDF_ADAPTIVE_RASTER
    // pattern — only one page's pair of encodings is ever live at once).
    let gray = rgba
        .as_chunks::<4>()
        .0
        .iter()
        .all(|px| px[0] == px[1] && px[1] == px[2]);
    let make_png = || encode_rgba_to_png(rgba, w, h, gray);
    let make_jpeg = |q: u8| encode_rgba_to_jpeg(rgba, w, h, q, gray);
    let (img_bytes, is_jpeg) = match (opts.jpeg_quality, opts.adaptive_raster) {
        (None, _) => (make_png(), false),
        (Some(q), false) => {
            let j = make_jpeg(q);
            if j.is_empty() {
                (make_png(), false)
            } else {
                (j, true)
            }
        }
        (Some(q), true) => {
            let p = make_png();
            let j = make_jpeg(q);
            if !j.is_empty() && j.len() < p.len() {
                (j, true)
            } else {
                (p, false)
            }
        }
    };
    let png_bytes = img_bytes;

    let page_num = position + 1;
    let ext = if is_jpeg { "jpg" } else { "png" };
    let img_name = format!("page_{page_num:04}.{ext}");
    let img_path = format!("OEBPS/images/{img_name}");

    // Text overlay (invisible selectable text)
    let text_overlay = build_text_overlay(page);

    // Hyperlink overlays from ANTz/ANTa annotations
    let hyperlinks = page.hyperlinks().unwrap_or_default();

    // Optional reflowable paragraphs (#228) — extracted from the same text
    // layer that feeds the overlay, but joined with reading-order rules.
    let reflowable: Vec<String> = if opts.reflowable_text {
        page.text_layer()
            .ok()
            .flatten()
            .map(|tl| {
                tl.reflowable_text()
                    .into_iter()
                    .map(|p| p.text)
                    .collect::<Vec<_>>()
            })
            .unwrap_or_default()
    } else {
        Vec::new()
    };

    // Build XHTML page
    let xhtml = build_page_xhtml(
        &img_name,
        w,
        h,
        page_frame(page),
        &text_overlay,
        &hyperlinks,
        names,
        output_pages,
        &reflowable,
    );
    let xhtml_path = format!("OEBPS/pages/page_{page_num:04}.xhtml");

    Ok(PageArtifacts {
        img_path,
        img_name,
        png_bytes,
        xhtml_path,
        xhtml_bytes: xhtml.into_bytes(),
    })
}

// ── PNG encoder ───────────────────────────────────────────────────────────────

fn encode_rgba_to_png(rgba: &[u8], width: u32, height: u32, gray: bool) -> Vec<u8> {
    // Pages are always opaque (the compositor writes alpha=255 inline —
    // ALPHA_INL), so encode RGB — 25% less raw data into deflate for zero
    // information loss (#599) — or Gray8 when the render is pure grayscale
    // (a further 3×, pixel-identical; #580).
    let data: Vec<u8> = if gray {
        rgba.as_chunks::<4>().0.iter().map(|px| px[0]).collect()
    } else {
        rgba_to_rgb(rgba)
    };
    let mut buf = Vec::new();
    {
        let mut enc = png::Encoder::new(std::io::Cursor::new(&mut buf), width, height);
        enc.set_color(if gray {
            png::ColorType::Grayscale
        } else {
            png::ColorType::Rgb
        });
        enc.set_depth(png::BitDepth::Eight);
        if let Ok(mut writer) = enc.write_header() {
            let _ = writer.write_image_data(&data);
        }
    }
    buf
}

/// Encode the page as JPEG (`quality` 1–100); empty `Vec` on encoder failure
/// (the caller falls back to PNG).
fn encode_rgba_to_jpeg(rgba: &[u8], width: u32, height: u32, quality: u8, gray: bool) -> Vec<u8> {
    use jpeg_encoder::{ColorType, Encoder};
    let mut out = Vec::new();
    let (data, ct): (Vec<u8>, ColorType) = if gray {
        (
            rgba.as_chunks::<4>().0.iter().map(|px| px[0]).collect(),
            ColorType::Luma,
        )
    } else {
        (rgba_to_rgb(rgba), ColorType::Rgb)
    };
    let enc = Encoder::new(&mut out, quality);
    if enc.encode(&data, width as u16, height as u16, ct).is_err() {
        return Vec::new();
    }
    out
}

/// Strip the constant alpha channel from packed RGBA rows.
fn rgba_to_rgb(rgba: &[u8]) -> Vec<u8> {
    let mut rgb = Vec::with_capacity(rgba.len() / 4 * 3);
    for px in rgba.as_chunks::<4>().0 {
        rgb.extend_from_slice(&px[..3]);
    }
    rgb
}

// ── Text overlay ─────────────────────────────────────────────────────────────

/// Returns `(x_pct, y_pct, w_pct, h_pct, text)` for word/char zones.
///
/// Coordinates are CSS percentages of the rendered image dimensions.
/// DjVu text zones use bottom-left origin; the y-axis is inverted for CSS.
fn build_text_overlay(page: &DjVuPage) -> Vec<(f32, f32, f32, f32, String)> {
    let text_layer = match page.text_layer() {
        Ok(Some(tl)) => tl,
        _ => return Vec::new(),
    };
    let frame = page_frame(page);

    // Map each leaf word/character zone (shared zone-walk) to a CSS-percentage
    // overlay rect. Text rects are already top-left origin, so they need no
    // vertical flip — only the page rotation.
    crate::export_common::word_spans(&text_layer)
        .into_iter()
        .filter_map(|span| {
            let (x, y, w, h) = frame.to_css(span.rect)?;
            Some((x, y, w, h, xml_escape(span.text)))
        })
        .collect()
}

/// The native page size and INFO rotation: maps native top-left-origin rects
/// onto the displayed (rotated) page image as CSS percentages.
#[derive(Clone, Copy)]
struct PageFrame {
    width: u32,
    height: u32,
    rotation: crate::info::Rotation,
}

fn page_frame(page: &DjVuPage) -> PageFrame {
    PageFrame {
        width: page.width() as u32,
        height: page.height() as u32,
        rotation: page.rotation(),
    }
}

impl PageFrame {
    /// `rect` (native, top-left origin) as `(left, top, width, height)`
    /// percentages of the displayed page; `None` when it has no area.
    fn to_css(self, rect: &Rect) -> Option<(f32, f32, f32, f32)> {
        let r = rect.rotate(self.width, self.height, self.rotation);
        let (dw, dh) = match self.rotation {
            crate::info::Rotation::Cw90 | crate::info::Rotation::Ccw90 => (self.height, self.width),
            _ => (self.width, self.height),
        };
        if dw == 0 || dh == 0 || r.width == 0 || r.height == 0 {
            return None;
        }
        Some((
            r.x as f32 / dw as f32 * 100.0,
            r.y as f32 / dh as f32 * 100.0,
            r.width as f32 / dw as f32 * 100.0,
            r.height as f32 / dh as f32 * 100.0,
        ))
    }
}

// ── XHTML page ────────────────────────────────────────────────────────────────

#[allow(clippy::too_many_arguments)]
fn build_page_xhtml(
    img_name: &str,
    w: u32,
    h: u32,
    frame: PageFrame,
    text_overlay: &[(f32, f32, f32, f32, String)],
    hyperlinks: &[MapArea],
    names: &crate::export_common::PageNames,
    output_pages: &OutputPages,
    reflowable: &[String],
) -> String {
    let mut html = String::new();
    html.push_str(
        r#"<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops">
<head>
<meta charset="UTF-8"/>
<title>Page</title>
<style>
body { margin: 0; padding: 0; }
.djvu-page { position: relative; display: block; }
.djvu-page img { display: block; width: 100%; height: auto; }
.djvu-text {
  position: absolute;
  color: transparent;
  background: transparent;
  white-space: pre;
  overflow: hidden;
  pointer-events: none;
}
.djvu-link {
  position: absolute;
  display: block;
}
</style>
</head>
<body>
"#,
    );

    html.push_str(&format!(
        r#"<div class="djvu-page" style="width:{w}px; height:{h}px;">"#
    ));
    html.push_str(&format!(
        r#"<img src="../images/{img_name}" alt="page" width="{w}" height="{h}"/>"#
    ));

    for (x, y, ww, hh, text) in text_overlay {
        html.push_str(&format!(
            r#"<span class="djvu-text" aria-hidden="true" style="left:{x:.3}%;top:{y:.3}%;width:{ww:.3}%;height:{hh:.3}%;">{text}</span>"#
        ));
    }

    for ma in hyperlinks {
        if let Some((x, y, ww, hh)) = map_area_to_css(ma, frame) {
            // A link to a page that is not in the output has nowhere to go.
            let Some(href) = link_href(&ma.url, names, output_pages) else {
                continue;
            };
            let title = xml_escape(&ma.description);
            html.push_str(&format!(
                r#"<a class="djvu-link" href="{href}" title="{title}" style="left:{x:.3}%;top:{y:.3}%;width:{ww:.3}%;height:{hh:.3}%;"></a>"#
            ));
        }
    }

    html.push_str("</div>\n");

    if !reflowable.is_empty() {
        html.push_str(r#"<section class="djvu-reflowable">"#);
        html.push('\n');
        for para in reflowable {
            html.push_str("  <p>");
            html.push_str(&xml_escape(para));
            html.push_str("</p>\n");
        }
        html.push_str("</section>\n");
    }

    html.push_str("</body>\n</html>\n");
    html
}

/// Convert a `MapArea` shape to CSS percentage coordinates `(left, top, width, height)`.
///
/// Returns `None` for empty or degenerate (zero-area) shapes. The bounding box
/// and that skip are the shared [`crate::export_common::shape_bbox`]; here we
/// flip the bottom-left-origin box to top-left via
/// [`crate::export_common::flip_y_bottom`], then let the page frame rotate and
/// scale it.
fn map_area_to_css(ma: &MapArea, frame: PageFrame) -> Option<(f32, f32, f32, f32)> {
    let rect = crate::export_common::shape_bbox(&ma.shape)?;
    // The origin is signed: an area may start left of or below the page. Clip
    // that part away (in `i64`, so `x + width` cannot overflow), because the
    // overlay is a percentage box inside the page image. An area that lies
    // wholly outside the page gives no link.
    let (x0, y0) = (i64::from(rect.x).max(0), i64::from(rect.y).max(0));
    let x1 = i64::from(rect.x) + i64::from(rect.width);
    let y1 = i64::from(rect.y) + i64::from(rect.height);
    if x1 <= x0 || y1 <= y0 {
        return None;
    }
    let clip = |v: i64| u32::try_from(v).unwrap_or(u32::MAX);
    let (y, height) = (clip(y0), clip(y1 - y0));
    let top_left = Rect {
        x: clip(x0),
        y: crate::export_common::flip_y_bottom(frame.height, y, height),
        width: clip(x1 - x0),
        height,
    };
    frame.to_css(&top_left)
}

// ── OPF package ──────────────────────────────────────────────────────────────

fn build_opf(opts: &EpubOptions, page_count: usize, image_names: &[String]) -> String {
    let title = xml_escape(&opts.title);
    let author = xml_escape(&opts.author);
    let language = xml_escape(&opts.language);
    let modified = opts
        .modified
        .as_deref()
        .map(str::to_owned)
        .unwrap_or_else(current_timestamp);

    let mut manifest_items = String::new();
    let mut spine_items = String::new();

    // nav document
    manifest_items.push_str(
        r#"    <item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>
"#,
    );

    let media_type = |name: &str| {
        if name.ends_with(".jpg") {
            "image/jpeg"
        } else {
            "image/png"
        }
    };
    let img = |i: usize| -> String {
        image_names
            .get(i - 1)
            .cloned()
            .unwrap_or_else(|| format!("page_{i:04}.png"))
    };

    // cover image (first page)
    if page_count > 0 {
        let name = img(1);
        manifest_items.push_str(&format!(
            "    <item id=\"cover-image\" href=\"images/{name}\" media-type=\"{}\" properties=\"cover-image\"/>\n",
            media_type(&name)
        ));
    }

    for i in 1..=page_count {
        let pid = format!("page_{i:04}");
        // skip the cover-image item (already added above) but still add the page entry
        if i > 1 {
            let name = img(i);
            manifest_items.push_str(&format!(
                "    <item id=\"img_{pid}\" href=\"images/{name}\" media-type=\"{}\"/>\n",
                media_type(&name)
            ));
        }
        manifest_items.push_str(&format!(
            "    <item id=\"{pid}\" href=\"pages/page_{i:04}.xhtml\" media-type=\"application/xhtml+xml\"/>\n"
        ));
        spine_items.push_str(&format!("    <itemref idref=\"{pid}\"/>\n"));
    }

    format!(
        r#"<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" epub:type="book"
         xmlns:epub="http://www.idpf.org/2007/ops" unique-identifier="uid">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:title>{title}</dc:title>
    <dc:creator>{author}</dc:creator>
    <dc:language>{language}</dc:language>
    <dc:identifier id="uid">djvu-rs-export</dc:identifier>
    <meta property="dcterms:modified">{modified}</meta>
  </metadata>
  <manifest>
{manifest_items}  </manifest>
  <spine>
{spine_items}  </spine>
</package>
"#
    )
}

/// Return an ISO 8601 UTC timestamp for the current time.
///
/// Uses only `std::time::SystemTime` — no external crate dependency.
fn current_timestamp() -> String {
    use std::time::{SystemTime, UNIX_EPOCH};
    let secs = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_secs())
        .unwrap_or(0);

    // Compute Y/M/D H:M:S from Unix timestamp (no leap seconds, Gregorian)
    let (y, mo, d, hh, mm, ss) = unix_secs_to_parts(secs);
    format!("{y:04}-{mo:02}-{d:02}T{hh:02}:{mm:02}:{ss:02}Z")
}

/// Decompose a Unix timestamp (seconds since 1970-01-01 00:00:00 UTC) into
/// `(year, month, day, hour, min, sec)`.
fn unix_secs_to_parts(secs: u64) -> (u32, u32, u32, u32, u32, u32) {
    let ss = (secs % 60) as u32;
    let mins = secs / 60;
    let mm = (mins % 60) as u32;
    let hours = mins / 60;
    let hh = (hours % 24) as u32;
    let days = (hours / 24) as u32;

    // Days since 1970-01-01 → Gregorian date (algorithm by Henry Fliegel)
    let z = days + 719468;
    let era = z / 146097;
    let doe = z - era * 146097;
    let yoe = (doe - doe / 1460 + doe / 36524 - doe / 146096) / 365;
    let y = yoe + era * 400;
    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp = (5 * doy + 2) / 153;
    let d = doy - (153 * mp + 2) / 5 + 1;
    let mo = if mp < 10 { mp + 3 } else { mp - 9 };
    let y = if mo <= 2 { y + 1 } else { y };
    (y, mo, d, hh, mm, ss)
}

// ── Navigation document ───────────────────────────────────────────────────────

fn build_nav(
    bookmarks: &[DjVuBookmark],
    page_count: usize,
    names: &crate::export_common::PageNames,
    written: &OutputPages,
) -> String {
    let items = crate::export_outline::select(bookmarks, names, written);
    let toc_items = if items.is_empty() {
        build_default_nav_items(page_count)
    } else {
        build_bookmark_nav_items(&items, names)
    };

    format!(
        r#"<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops">
<head><meta charset="UTF-8"/><title>Navigation</title></head>
<body>
<nav epub:type="toc" id="toc">
  <h1>Contents</h1>
  <ol>
{toc_items}  </ol>
</nav>
</body>
</html>
"#
    )
}

fn build_default_nav_items(page_count: usize) -> String {
    let mut s = String::new();
    for i in 1..=page_count {
        s.push_str(&format!(
            "    <li><a href=\"pages/page_{i:04}.xhtml\">Page {i}</a></li>\n"
        ));
    }
    s
}

fn build_bookmark_nav_items(
    items: &[OutlineItem<'_>],
    names: &crate::export_common::PageNames,
) -> String {
    let mut s = String::new();
    for item in items {
        s.push_str(&format!("    <li>{}", nav_label(item, names)));
        if !item.children.is_empty() {
            s.push_str("\n    <ol>\n");
            s.push_str(&build_bookmark_nav_items_inner(&item.children, 2, names));
            s.push_str("    </ol>");
        }
        s.push_str("</li>\n");
    }
    s
}

fn build_bookmark_nav_items_inner(
    items: &[OutlineItem<'_>],
    depth: usize,
    names: &crate::export_common::PageNames,
) -> String {
    let indent = "  ".repeat(depth + 1);
    let mut s = String::new();
    for item in items {
        s.push_str(&format!("{indent}<li>{}", nav_label(item, names)));
        if !item.children.is_empty() {
            s.push_str(&format!("\n{indent}<ol>\n"));
            s.push_str(&build_bookmark_nav_items_inner(
                &item.children,
                depth + 1,
                names,
            ));
            s.push_str(&format!("{indent}</ol>"));
        }
        s.push_str("</li>\n");
    }
    s
}

/// The title of a navigation entry: a link, or a plain `span` for a heading
/// whose own page is not in the output.
fn nav_label(item: &OutlineItem<'_>, names: &crate::export_common::PageNames) -> String {
    let title = xml_escape(&item.bookmark.title);
    match item.target {
        Target::Page(position) => {
            let page_num = position + 1;
            format!("<a href=\"pages/page_{page_num:04}.xhtml\">{title}</a>")
        }
        Target::Other => {
            let href = bookmark_href(&item.bookmark.url, names);
            format!("<a href=\"{href}\">{title}</a>")
        }
        Target::Heading => format!("<span>{title}</span>"),
    }
}

/// Convert a DjVu bookmark URL to an EPUB relative href.
/// DjVu bookmarks name a page by id, title or number; see
/// [`PageNames::resolve`](crate::export_common::PageNames::resolve).
///
/// The page file is named by the page's index in the document, so an export
/// of a page selection uses this only for a URL that names no page of the
/// document: an external URL, a plain anchor or a number past the last page.
fn bookmark_href(url: &str, names: &crate::export_common::PageNames) -> String {
    // Resolve internal `#page=N` / `#page_N` / `#N` references through the
    // shared bookmark parser the PDF exporter also uses (#364).
    if let Some(idx) = names.resolve(url) {
        let page_num = idx + 1;
        return format!("pages/page_{page_num:04}.xhtml");
    }
    if url.starts_with('#') {
        // plain anchor — link to page 1 with anchor
        return format!("pages/page_0001.xhtml{}", xml_escape(url));
    }
    // External URL — keep as-is
    xml_escape(url)
}

/// The href of a link inside a page: to the first copy of its page in the
/// output, or `None` for a page the output does not hold.
fn link_href(
    url: &str,
    names: &crate::export_common::PageNames,
    output_pages: &OutputPages,
) -> Option<String> {
    match output_pages.link(names, url) {
        LinkTarget::Page(position) => {
            let page_num = position + 1;
            Some(format!("pages/page_{page_num:04}.xhtml"))
        }
        LinkTarget::Missing => None,
        LinkTarget::Other => Some(bookmark_href(url, names)),
    }
}

// ── Helpers ───────────────────────────────────────────────────────────────────

fn xml_escape(s: &str) -> String {
    s.replace('&', "&amp;")
        .replace('<', "&lt;")
        .replace('>', "&gt;")
        .replace('"', "&quot;")
        .replace('\'', "&apos;")
}

const CONTAINER_XML: &str = r#"<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf"
              media-type="application/oebps-package+xml"/>
  </rootfiles>
</container>
"#;

#[cfg(test)]
mod tests {
    use super::*;
    use crate::export_common::PageNames;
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

    #[test]
    fn epub_writer_observer_reports_each_page_in_order() {
        let doc = load_doc("vega.djvu");
        let total = doc.page_count();
        let opts = EpubOptions {
            modified: Some("2026-01-01T00:00:00Z".to_owned()),
            ..EpubOptions::default()
        };
        let mut observer = RecordingObserver::default();

        djvu_to_epub_writer_with_observer(
            &doc,
            &opts,
            std::io::Cursor::new(Vec::new()),
            &mut observer,
        )
        .expect("observer export must succeed");

        assert_eq!(
            observer.progress,
            (1..=total).map(|done| (done, total)).collect::<Vec<_>>()
        );
    }

    #[test]
    fn epub_writer_cancellation_leaves_only_completed_pages() {
        let doc = load_doc("vega.djvu");
        assert!(doc.page_count() > 1, "fixture must contain multiple pages");
        let opts = EpubOptions {
            modified: Some("2026-01-01T00:00:00Z".to_owned()),
            ..EpubOptions::default()
        };
        let mut observer = RecordingObserver {
            cancel_after: Some(1),
            ..RecordingObserver::default()
        };
        let mut cursor = std::io::Cursor::new(Vec::new());

        let error = djvu_to_epub_writer_with_observer(&doc, &opts, &mut cursor, &mut observer)
            .expect_err("observer must cancel the export");
        assert!(matches!(error, EpubError::Cancelled));
        assert_eq!(observer.progress.len(), 1);

        let archive = zip::ZipArchive::new(std::io::Cursor::new(cursor.into_inner()))
            .expect("partial archive must remain readable");
        let page_images = archive
            .file_names()
            .filter(|name| name.as_ref().unwrap().starts_with("OEBPS/images/"))
            .count();
        assert!(page_images <= 1, "no additional page may be written");
    }

    /// The EPUB table of contents resolves `#1` and `#ii` through the page
    /// titles, as the PDF outline does (#1026).
    #[test]
    fn nav_resolves_links_through_page_titles() {
        use std::io::Read as _;
        let doc = crate::export_common::titled_book();
        let epub = djvu_to_epub(&doc, &EpubOptions::default()).unwrap();
        let mut archive = zip::ZipArchive::new(std::io::Cursor::new(epub)).unwrap();
        let mut nav = String::new();
        (archive.by_name("OEBPS/nav.xhtml").unwrap())
            .read_to_string(&mut nav)
            .unwrap();
        assert!(
            nav.contains(r#"<a href="pages/page_0003.xhtml">Chapter 1</a>"#),
            "{nav}"
        );
        assert!(
            nav.contains(r#"<a href="pages/page_0002.xhtml">Preface</a>"#),
            "{nav}"
        );
    }

    #[test]
    fn epub_default_writer_delegates_to_noop_observer() {
        let doc = load_doc("vega.djvu");
        let opts = EpubOptions {
            modified: Some("2026-01-01T00:00:00Z".to_owned()),
            ..EpubOptions::default()
        };

        let mut default_cursor = std::io::Cursor::new(Vec::new());
        djvu_to_epub_writer(&doc, &opts, &mut default_cursor).unwrap();

        let mut observed_cursor = std::io::Cursor::new(Vec::new());
        let mut observer = NoOpObserver;
        djvu_to_epub_writer_with_observer(&doc, &opts, &mut observed_cursor, &mut observer)
            .unwrap();

        assert_eq!(observed_cursor.into_inner(), default_cursor.into_inner());
    }

    #[test]
    fn epub_writer_failing_sink_returns_io_error() {
        let doc = load_doc("chicken.djvu");
        let opts = EpubOptions {
            modified: Some("2026-01-01T00:00:00Z".to_owned()),
            ..EpubOptions::default()
        };

        let error = djvu_to_epub_writer(
            &doc,
            &opts,
            crate::export_test_support::FailingWriter::after(2),
        )
        .expect_err("injected sink failure must be returned");

        assert!(matches!(
            error,
            EpubError::Io(ref error) if error.kind() == std::io::ErrorKind::Other
        ));
    }

    #[test]
    fn xml_escape_basic() {
        assert_eq!(
            xml_escape("a&b<c>d\"e'f"),
            "a&amp;b&lt;c&gt;d&quot;e&apos;f"
        );
    }

    #[test]
    fn bookmark_href_page_number() {
        assert_eq!(
            bookmark_href("#page=3", &PageNames::default()),
            "pages/page_0003.xhtml"
        );
        assert_eq!(
            bookmark_href("#page=1", &PageNames::default()),
            "pages/page_0001.xhtml"
        );
    }

    #[test]
    fn bookmark_href_external() {
        assert_eq!(
            bookmark_href("https://example.com", &PageNames::default()),
            "https://example.com"
        );
    }

    #[test]
    fn nav_has_toc_for_empty_bookmarks() {
        let nav = build_nav(&[], 2, &PageNames::default(), &OutputPages::new(2, &[0, 1]));
        assert!(nav.contains("epub:type=\"toc\""));
        assert!(nav.contains("page_0001.xhtml"));
        assert!(nav.contains("page_0002.xhtml"));
    }

    #[test]
    fn current_timestamp_looks_like_iso8601() {
        let ts = current_timestamp();
        // e.g. "2026-04-14T12:34:56Z"
        assert_eq!(ts.len(), 20);
        assert!(ts.ends_with('Z'));
        assert_eq!(&ts[4..5], "-");
        assert_eq!(&ts[7..8], "-");
        assert_eq!(&ts[10..11], "T");
    }

    #[test]
    fn unix_secs_epoch() {
        let (y, mo, d, hh, mm, ss) = unix_secs_to_parts(0);
        assert_eq!((y, mo, d, hh, mm, ss), (1970, 1, 1, 0, 0, 0));
    }

    #[test]
    fn unix_secs_known_date() {
        // 2026-04-14T00:00:00Z = 1776124800
        let (y, mo, d, hh, mm, ss) = unix_secs_to_parts(1_776_124_800);
        assert_eq!((y, mo, d, hh, mm, ss), (2026, 4, 14, 0, 0, 0));
    }

    #[test]
    fn epub_options_default_language_is_en() {
        assert_eq!(EpubOptions::default().language, "en");
    }

    #[test]
    fn epub_options_default_modified_is_none() {
        assert!(EpubOptions::default().modified.is_none());
    }

    #[test]
    fn epub_options_default_reflowable_text_is_off() {
        assert!(!EpubOptions::default().reflowable_text);
    }

    const UPRIGHT_800X1000: PageFrame = PageFrame {
        width: 800,
        height: 1000,
        rotation: crate::info::Rotation::None,
    };

    fn rect(x: u32, y: u32, width: u32, height: u32) -> Rect {
        Rect {
            x,
            y,
            width,
            height,
        }
    }

    /// A maparea may start outside the page (negative origin). The overlay
    /// clips to the page, and an area wholly outside gives no link. No input
    /// may overflow or panic.
    #[test]
    fn map_area_to_css_clips_negative_origin() {
        use crate::annotation::{AreaRect, MapArea, Shape};
        let area = |x, y, width, height| {
            MapArea::new(Shape::Rect(AreaRect {
                x,
                y,
                width,
                height,
            }))
        };
        // Box x -100..100, y -200..300 on an 800 x 1000 page: the visible part
        // is x 0..100, y 0..300, which sits 700 px below the CSS top.
        let (x, y, w, h) = map_area_to_css(&area(-100, -200, 200, 500), UPRIGHT_800X1000).unwrap();
        assert!((x - 0.0).abs() < 1e-4 && (w - 12.5).abs() < 1e-4, "{x} {w}");
        assert!(
            (y - 70.0).abs() < 1e-4 && (h - 30.0).abs() < 1e-4,
            "{y} {h}"
        );
        // Wholly left of the page, wholly below it.
        assert!(map_area_to_css(&area(-500, 0, 100, 100), UPRIGHT_800X1000).is_none());
        assert!(map_area_to_css(&area(0, -500, 100, 100), UPRIGHT_800X1000).is_none());
        // Extreme values do not overflow.
        let huge = area(i32::MAX, i32::MIN, u32::MAX, u32::MAX);
        let _ = map_area_to_css(&huge, UPRIGHT_800X1000);
        let _ = map_area_to_css(
            &area(i32::MIN, i32::MAX, u32::MAX, u32::MAX),
            UPRIGHT_800X1000,
        );
    }

    /// Text rects are top-left origin already: a word at the top of the
    /// page stays at the top of the overlay.
    #[test]
    fn page_frame_keeps_top_left_rects_on_top() {
        let frame = PageFrame {
            width: 100,
            height: 200,
            rotation: crate::info::Rotation::None,
        };
        assert_eq!(
            frame.to_css(&rect(0, 0, 10, 20)),
            Some((0.0, 0.0, 10.0, 10.0))
        );
    }

    /// On a quarter-turned page the overlay follows the rotated image: the
    /// native top-left corner lands at the displayed top-right.
    #[test]
    fn page_frame_rotates_rects_with_the_page() {
        let frame = PageFrame {
            width: 100,
            height: 200,
            rotation: crate::info::Rotation::Cw90,
        };
        // Display space is 200 × 100; (0,0,10,20) → (180,0,20,10).
        assert_eq!(
            frame.to_css(&rect(0, 0, 10, 20)),
            Some((90.0, 0.0, 10.0, 10.0))
        );
        assert_eq!(frame.to_css(&rect(5, 5, 0, 10)), None);
    }

    /// A rotated page's image is encoded at its display (rotated) size.
    #[test]
    fn rotated_page_image_has_display_size() {
        let doc = load_doc("boy_jb2_rotate90.djvu");
        let page = doc.page(0).unwrap();
        let opts = EpubOptions::default();
        let size = RenderSize::at_dpi(page, opts.dpi as f32);
        let art = build_page_artifacts(
            page,
            0,
            size,
            &opts,
            &PageNames::default(),
            &OutputPages::new(1, &[0]),
            &mut Vec::new(),
        )
        .unwrap();
        let decoder = png::Decoder::new(std::io::Cursor::new(&art.png_bytes));
        let info = decoder.read_info().unwrap().info().clone();
        let want = size.display;
        assert_eq!((info.width, info.height), want);
        assert!(
            want.0 > want.1,
            "the fixture page is portrait before rotation"
        );
    }

    #[test]
    fn build_page_xhtml_omits_reflowable_when_empty() {
        let html = build_page_xhtml(
            "p_0001.png",
            800,
            1000,
            UPRIGHT_800X1000,
            &[],
            &[],
            &PageNames::default(),
            &OutputPages::new(1, &[0]),
            &[],
        );
        assert!(!html.contains("djvu-reflowable"));
    }

    #[test]
    fn build_page_xhtml_emits_reflowable_paragraphs() {
        let paras = vec!["First paragraph.".to_string(), "Second & last.".to_string()];
        let html = build_page_xhtml(
            "p_0001.png",
            800,
            1000,
            UPRIGHT_800X1000,
            &[],
            &[],
            &PageNames::default(),
            &OutputPages::new(1, &[0]),
            &paras,
        );
        assert!(html.contains(r#"<section class="djvu-reflowable">"#));
        assert!(html.contains("<p>First paragraph.</p>"));
        // XML-escapes ampersand
        assert!(html.contains("<p>Second &amp; last.</p>"));
    }

    #[test]
    fn opf_contains_cover_image_for_nonempty_doc() {
        let opf = build_opf(&EpubOptions::default(), 3, &[]);
        assert!(opf.contains("cover-image"));
        assert!(opf.contains("properties=\"cover-image\""));
    }

    #[test]
    fn opf_no_cover_image_for_empty_doc() {
        let opf = build_opf(&EpubOptions::default(), 0, &[]);
        assert!(!opf.contains("cover-image"));
    }

    #[test]
    fn opf_uses_custom_language() {
        let opts = EpubOptions {
            language: "ru".to_owned(),
            ..Default::default()
        };
        let opf = build_opf(&opts, 1, &[]);
        assert!(opf.contains("<dc:language>ru</dc:language>"));
    }

    #[test]
    fn opf_uses_custom_modified() {
        let opts = EpubOptions {
            modified: Some("2025-01-01T00:00:00Z".to_owned()),
            ..Default::default()
        };
        let opf = build_opf(&opts, 1, &[]);
        assert!(opf.contains("2025-01-01T00:00:00Z"));
    }

    /// The entries of an EPUB, by name, in archive order. Reading the
    /// archive also proves its central directory is complete.
    fn entries(epub: &[u8]) -> Vec<(String, Vec<u8>)> {
        use std::io::Read as _;
        let mut archive = zip::ZipArchive::new(std::io::Cursor::new(epub)).unwrap();
        (0..archive.len())
            .map(|i| {
                let mut entry = archive.by_index(i).unwrap();
                let mut bytes = Vec::new();
                entry.read_to_end(&mut bytes).unwrap();
                (entry.name().unwrap().to_string(), bytes)
            })
            .collect()
    }

    fn entry_text(entries: &[(String, Vec<u8>)], name: &str) -> String {
        let (_, bytes) = entries
            .iter()
            .find(|(n, _)| n == name)
            .unwrap_or_else(|| panic!("{name} is missing"));
        String::from_utf8(bytes.clone()).unwrap()
    }

    fn names_under(entries: &[(String, Vec<u8>)], dir: &str) -> Vec<String> {
        entries
            .iter()
            .filter(|(n, _)| n.starts_with(dir))
            .map(|(n, _)| n.clone())
            .collect()
    }

    fn fixed_options() -> EpubOptions {
        EpubOptions {
            modified: Some("2026-01-01T00:00:00Z".to_owned()),
            ..EpubOptions::default()
        }
    }

    fn select(doc: &DjVuDocument, pages: &[usize]) -> Vec<(String, Vec<u8>)> {
        let opts = fixed_options().with_pages(Some(pages.to_vec()));
        entries(&djvu_to_epub(doc, &opts).unwrap())
    }

    /// `dpi = 0` is the resolution stored in the file, not a 1x1 page, and a
    /// `dpi` above the page's own never upscales it.
    #[test]
    fn epub_dpi_zero_and_above_the_pages_own_keep_the_pages_own_size() {
        let doc = load_doc("chicken.djvu");
        let page = doc.page(0).unwrap();
        let own = crate::djvu_render::display_dimensions(page);
        let native_dpi = u32::from(page.dpi());
        assert!(native_dpi >= 2);
        let first_image_size = |dpi| {
            let epub = djvu_to_epub(&doc, &fixed_options().with_dpi(dpi)).unwrap();
            let got = entries(&epub);
            let name = &names_under(&got, "OEBPS/images/")[0];
            let png = &got.iter().find(|(n, _)| n == name).unwrap().1;
            let info = png::Decoder::new(std::io::Cursor::new(png))
                .read_info()
                .unwrap()
                .info()
                .clone();
            (info.width, info.height)
        };

        assert_eq!(first_image_size(0), own);
        assert_eq!(first_image_size(native_dpi), own);
        assert_eq!(first_image_size(native_dpi * 2), own);
        // A lower value still scales down.
        let (half_w, half_h) = first_image_size(native_dpi / 2);
        assert!((i64::from(half_w) * 2 - i64::from(own.0)).abs() <= 2);
        assert!((i64::from(half_h) * 2 - i64::from(own.1)).abs() <= 2);
    }

    /// A selection gives those pages, in that order, a page twice if asked;
    /// the files are numbered by place in the output.
    #[test]
    fn epub_selection_keeps_its_order_and_repeats() {
        let doc = load_doc("DjVu3Spec_bundled.djvu");
        let got = select(&doc, &[2, 0, 0]);

        let pages = names_under(&got, "OEBPS/pages/");
        assert_eq!(
            pages,
            [
                "OEBPS/pages/page_0001.xhtml",
                "OEBPS/pages/page_0002.xhtml",
                "OEBPS/pages/page_0003.xhtml"
            ]
        );
        let images = names_under(&got, "OEBPS/images/");
        assert_eq!(images.len(), 3);

        // Each image is what a one-page export of that page holds.
        let image_of = |entries: &[(String, Vec<u8>)]| {
            let name = &names_under(entries, "OEBPS/images/")[0];
            entries.iter().find(|(n, _)| n == name).unwrap().1.clone()
        };
        let bytes = |name: &String| got.iter().find(|(n, _)| n == name).unwrap().1.clone();
        assert_eq!(bytes(&images[0]), image_of(&select(&doc, &[2])));
        assert_eq!(bytes(&images[1]), image_of(&select(&doc, &[0])));
        assert_eq!(bytes(&images[2]), image_of(&select(&doc, &[0])));

        let opf = entry_text(&got, "OEBPS/content.opf");
        assert_eq!(opf.matches("<itemref ").count(), 3, "{opf}");
    }

    #[test]
    fn epub_bad_selection_writes_no_byte() {
        let doc = load_doc("DjVu3Spec_bundled.djvu");
        let count = doc.page_count();
        for pages in [vec![0, count], vec![]] {
            let mut sink = crate::export_test_support::CountingWriter::default();
            let opts = EpubOptions::default().with_pages(Some(pages.clone()));
            let error = djvu_to_epub_writer(&doc, &opts, &mut sink).expect_err("must be refused");
            match (pages.is_empty(), error) {
                (false, EpubError::Doc(DocError::PageOutOfRange { index, count: c })) => {
                    assert_eq!((index, c), (count, count));
                }
                (true, EpubError::Doc(DocError::EmptyPageSelection)) => {}
                (_, other) => panic!("unexpected error: {other:?}"),
            }
            assert_eq!(sink.bytes_written(), 0);
        }
    }

    #[test]
    fn epub_cancelled_before_the_first_page_writes_no_byte() {
        let doc = load_doc("vega.djvu");
        let mut sink = crate::export_test_support::CountingWriter::default();
        let mut observer = RecordingObserver {
            cancel_after: Some(0),
            ..RecordingObserver::default()
        };
        let error = djvu_to_epub_writer_with_observer(
            &doc,
            &EpubOptions::default(),
            &mut sink,
            &mut observer,
        )
        .expect_err("must cancel");
        assert!(matches!(error, EpubError::Cancelled));
        assert_eq!(sink.bytes_written(), 0);
    }

    /// After a cancellation the file is a whole EPUB: its navigation and
    /// package documents list the pages written and no more.
    #[test]
    fn epub_cancelled_midway_is_a_whole_epub_of_the_pages_written() {
        let doc = load_doc("DjVu3Spec_bundled.djvu");
        let mut observer = RecordingObserver {
            cancel_after: Some(2),
            ..RecordingObserver::default()
        };
        let mut bytes = std::io::Cursor::new(Vec::new());
        let opts = fixed_options().with_pages(Some(vec![3, 1, 4]));
        let error = djvu_to_epub_writer_with_observer(&doc, &opts, &mut bytes, &mut observer)
            .expect_err("must cancel");
        assert!(matches!(error, EpubError::Cancelled));

        let got = entries(bytes.get_ref());
        assert_eq!(got[0].0, "mimetype");
        assert_eq!(names_under(&got, "OEBPS/pages/").len(), 2);
        assert_eq!(names_under(&got, "OEBPS/images/").len(), 2);
        let opf = entry_text(&got, "OEBPS/content.opf");
        assert_eq!(opf.matches("<itemref ").count(), 2, "{opf}");
        let nav = entry_text(&got, "OEBPS/nav.xhtml");
        assert!(!nav.contains("page_0003.xhtml"), "{nav}");

        // Its entries are those of the same export run to the end.
        let whole = select(&doc, &[3, 1, 4]);
        for name in names_under(&got, "OEBPS/images/") {
            let of = |entries: &[(String, Vec<u8>)]| {
                entries.iter().find(|(n, _)| *n == name).unwrap().1.clone()
            };
            assert_eq!(of(&got), of(&whole));
        }
    }

    /// The bookmark rule of the navigation document, through the public
    /// writer: a bookmark stays for a page in the output (a link to its
    /// first copy), stays as a heading for the sake of a bookmark under it,
    /// and goes otherwise.
    #[test]
    fn nav_keeps_a_bookmark_only_for_a_page_in_the_output() {
        let doc = crate::export_test_support::document_with_bookmarks();

        let nav = entry_text(&select(&doc, &[2, 0, 0]), "OEBPS/nav.xhtml");
        assert!(
            nav.contains(r#"<a href="pages/page_0002.xhtml">Intro</a>"#),
            "{nav}"
        );
        assert!(nav.contains("<span>Part</span>"), "{nav}");
        assert!(
            nav.contains(r#"<a href="pages/page_0001.xhtml">Chapter</a>"#),
            "{nav}"
        );
        assert!(
            nav.contains(r#"<a href="https://example.com/">Web</a>"#),
            "{nav}"
        );
        assert!(!nav.contains("Section") && !nav.contains("Tail"), "{nav}");

        // With no bookmark of the document left, the default list stands.
        let nav = entry_text(&select(&doc, &[10]), "OEBPS/nav.xhtml");
        assert!(!nav.contains("Part"), "{nav}");
    }

    #[test]
    fn nav_after_a_cancellation_lists_only_the_pages_written() {
        let doc = crate::export_test_support::document_with_bookmarks();
        let mut observer = RecordingObserver {
            cancel_after: Some(1),
            ..RecordingObserver::default()
        };
        let mut bytes = std::io::Cursor::new(Vec::new());
        // `Chapter` is written, `Intro` is not.
        let opts = fixed_options().with_pages(Some(vec![2, 0]));
        djvu_to_epub_writer_with_observer(&doc, &opts, &mut bytes, &mut observer)
            .expect_err("must cancel");

        let nav = entry_text(&entries(bytes.get_ref()), "OEBPS/nav.xhtml");
        assert!(
            nav.contains(r#"<a href="pages/page_0001.xhtml">Chapter</a>"#),
            "{nav}"
        );
        assert!(nav.contains("<span>Part</span>"), "{nav}");
        assert!(!nav.contains("Intro"), "{nav}");
    }

    /// A link inside a page goes to the first copy of its page in the
    /// output, and is left out when the page is not there.
    #[test]
    fn page_links_follow_the_pages_of_the_output() {
        let names = PageNames::default();
        let output = OutputPages::new(5, &[4, 1, 1]);
        assert_eq!(
            link_href("#page_5", &names, &output).as_deref(),
            Some("pages/page_0001.xhtml")
        );
        assert_eq!(
            link_href("#page_2", &names, &output).as_deref(),
            Some("pages/page_0002.xhtml")
        );
        assert_eq!(link_href("#page_1", &names, &output), None);
        assert_eq!(
            link_href("https://example.com/", &names, &output).as_deref(),
            Some("https://example.com/")
        );
    }

    /// A document without pages gives an EPUB without pages.
    #[test]
    fn epub_document_without_pages_gives_an_epub_without_pages() {
        let doc = crate::export_test_support::document_without_pages().expect("empty bundle");
        let got = entries(&djvu_to_epub(&doc, &fixed_options()).unwrap());
        assert!(names_under(&got, "OEBPS/pages/").is_empty());
        assert!(entry_text(&got, "OEBPS/content.opf").contains("<spine"));
    }
}
