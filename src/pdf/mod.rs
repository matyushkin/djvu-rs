//! DjVu to PDF converter — preserves document structure.
//!
//! Converts DjVu documents to PDF while preserving:
//! - IW44 background as compressed RGB image (#2)
//! - JB2 foreground mask as 1-bit image (#3)
//! - Text layer as invisible selectable text (#4)
//! - NAVM bookmarks as PDF outline / table of contents (#5)
//! - ANTz hyperlinks as PDF link annotations (#6)
//!
//! # Example
//!
//! ```no_run
//! use djvu_rs::djvu_document::DjVuDocument;
//! use djvu_rs::pdf::djvu_to_pdf;
//!
//! let data = std::fs::read("input.djvu").unwrap();
//! let doc = DjVuDocument::parse(&data).unwrap();
//! let pdf_bytes = djvu_to_pdf(&doc).unwrap();
//! std::fs::write("output.pdf", pdf_bytes).unwrap();
//! ```

#[cfg(not(feature = "std"))]
use alloc::{format, string::String, sync::Arc, vec, vec::Vec};
#[cfg(feature = "std")]
use std::sync::Arc;

use crate::{
    annotation::Shape,
    djvu_document::{DjVuDocument, DjVuPage, DocError},
    djvu_render::{self, RenderOptions},
    export_control::{ExportObserver, NoOpObserver},
    export_job::{ExportJob, PageSink, PageSize},
    info::Rotation,
    render_size::RenderSize,
    text::Rect,
};

// One file per concern (#911). Every item a sibling needs is `pub(super)`:
// the same reach a private item had when this module was one file.

mod mask;
mod outline;
mod page;
mod text;
mod writer;

use mask::*;
use outline::*;
use page::*;
use text::*;
use writer::*;

/// Errors from PDF conversion.
#[derive(Debug, thiserror::Error)]
#[non_exhaustive]
pub enum PdfError {
    /// Document model error.
    #[error("document error: {0}")]
    Doc(#[from] DocError),
    /// Render error.
    #[error("render error: {0}")]
    Render(#[from] djvu_render::RenderError),
    /// I/O error writing to the output sink (`djvu_to_pdf_to_writer`).
    #[error("io error: {0}")]
    Io(#[from] std::io::Error),
    /// Export was cancelled by its observer.
    #[error("export cancelled")]
    Cancelled,
}

/// Convert a DjVu document to PDF bytes.
///
/// Options for DjVu → PDF conversion.
///
/// Use `PdfOptions::default()` for sensible defaults:
/// - 150 DPI output (screen-quality, ~16× fewer pixels than native 600 DPI)
/// - DCTDecode (JPEG quality 80) for color backgrounds
/// - 1-bit FlateDecode for bilevel masks
/// - Bilevel-only pages skip RGB render entirely (direct 1-bit embed)
#[derive(Debug, Clone)]
#[non_exhaustive]
pub struct PdfOptions {
    /// JPEG quality for background image encoding (1–100).
    ///
    /// Higher values produce better quality at larger file sizes.
    /// Set to `None` to use lossless FlateDecode (PNG-like, larger output).
    pub jpeg_quality: Option<u8>,

    /// Output resolution in DPI.
    ///
    /// Controls the pixel dimensions of embedded images. Lower values produce
    /// smaller files and faster exports; higher values preserve more detail.
    ///
    /// - `150` — screen quality (default); ~16× fewer pixels than native 600 DPI
    /// - `300` — print quality
    /// - `0` — use native page DPI (maximum quality, slowest)
    pub output_dpi: u32,

    /// Opt-in per-page adaptive raster encoding (default `false`).
    ///
    /// When `jpeg_quality` is `Some`, the default behaviour always emits
    /// DCTDecode (JPEG). On near-flat/text-dominated colour pages this can be
    /// *larger* than plain FlateDecode at no quality gain — JPEG's DCT
    /// overhead doesn't pay for itself when there's little photographic
    /// detail to amortize it against (see `PDF_DCT_PROBE` in
    /// `PERF_EXPERIMENTS.md`).
    ///
    /// When `true`, each page's rendered RGB is encoded *both* ways and
    /// whichever stream is smaller is embedded — losslessly (FlateDecode) when
    /// Deflate wins, lossy (DCTDecode) when JPEG wins. Only one page's pair of
    /// encodings is ever held in memory at a time (the loser is dropped
    /// immediately), so this doesn't change the O(1)-per-page memory profile.
    /// Has no effect when `jpeg_quality` is `None` (already all-Deflate).
    pub adaptive_raster: bool,

    /// Opt-in CCITT Group 4 (T.6) encoding for JB2 bilevel masks (default `false`).
    ///
    /// Every page's mask (the bilevel-only `/Im0` fast path *and* the `/Mask0`
    /// overlay on mixed pages) is currently always emitted as Deflate of the
    /// raw 1-bit raster. For scanned/text-dominated bilevel content, Group 4
    /// (fax) run-length coding exploits row-to-row redundancy that Deflate's
    /// generic LZ77 window doesn't reliably catch, often 1.5-2x+ smaller.
    ///
    /// When `true`, each mask is encoded *both* ways (Deflate and G4 via
    /// [`crate::smmr::encode_g4`]) and whichever stream is smaller is
    /// embedded — this can never regress a page's mask size, the same
    /// "encode both, keep smaller" pattern as `adaptive_raster`. On
    /// halftone/dithered bilevel content (rare for JB2 masks, which are
    /// normally already-segmented text/line-art) G4's run-length model can
    /// lose to Deflate; the per-mask min guards against that.
    pub ccitt_g4: bool,

    /// Opt-in true-MRC layering (default `false`).
    ///
    /// The default mixed-page path embeds `/Im0` as the **composited** render
    /// (background WITH text) at `output_dpi`, then repaints the text via the
    /// stencils anyway — the raster layer wastes bits on high-frequency glyph
    /// edges (JPEG ringing halos) and is stored upsampled relative to the
    /// background's native BG44 resolution. With `mrc: true`, pages whose
    /// foreground is fully covered by stencils embed the **background layer
    /// only** (no composited text) at its native subsampled resolution; the
    /// stencils carry the text (coloured per the FGbz/uniform-FG44 policy).
    /// Pages where the stencil is skipped (multi-colour FG44), photo-only
    /// pages, and bilevel pages fall back to the default path unchanged.
    pub mrc: bool,

    /// 0-based page indices to export; `None` = all pages in order.
    ///
    /// The pages come out in the order given, and a page may appear more than
    /// once. Bookmarks point at the first copy of their page; a bookmark
    /// whose page is not in the output is dropped, unless a bookmark nested
    /// under it stays, when it stays as a heading without a link.
    ///
    /// A page number outside the document, and an empty list, are errors
    /// ([`PdfError::Doc`]) that the export reports before it writes a byte.
    pub pages: Option<Vec<usize>>,
}

impl PdfOptions {
    /// Sets [`jpeg_quality`](Self::jpeg_quality).
    #[must_use]
    pub fn with_jpeg_quality(mut self, jpeg_quality: Option<u8>) -> Self {
        self.jpeg_quality = jpeg_quality;
        self
    }

    /// Sets [`output_dpi`](Self::output_dpi).
    #[must_use]
    pub fn with_output_dpi(mut self, output_dpi: u32) -> Self {
        self.output_dpi = output_dpi;
        self
    }

    /// Sets [`adaptive_raster`](Self::adaptive_raster).
    #[must_use]
    pub fn with_adaptive_raster(mut self, adaptive_raster: bool) -> Self {
        self.adaptive_raster = adaptive_raster;
        self
    }

    /// Sets [`ccitt_g4`](Self::ccitt_g4).
    #[must_use]
    pub fn with_ccitt_g4(mut self, ccitt_g4: bool) -> Self {
        self.ccitt_g4 = ccitt_g4;
        self
    }

    /// Sets [`mrc`](Self::mrc).
    #[must_use]
    pub fn with_mrc(mut self, mrc: bool) -> Self {
        self.mrc = mrc;
        self
    }

    /// Sets [`pages`](Self::pages).
    #[must_use]
    pub fn with_pages(mut self, pages: Option<Vec<usize>>) -> Self {
        self.pages = pages;
        self
    }
}

impl Default for PdfOptions {
    fn default() -> Self {
        PdfOptions {
            jpeg_quality: Some(80),
            output_dpi: 150,
            adaptive_raster: false,
            ccitt_g4: false,
            mrc: false,
            pages: None,
        }
    }
}

impl PdfOptions {
    /// High-quality archival preset: native DPI, JPEG quality 90.
    pub fn archival() -> Self {
        PdfOptions {
            jpeg_quality: Some(90),
            output_dpi: 0,
            adaptive_raster: false,
            ccitt_g4: false,
            mrc: false,
            pages: None,
        }
    }
}

/// Convert a DjVu document to PDF bytes using custom options.
///
/// See [`PdfOptions`] for available settings.
pub fn djvu_to_pdf_with_options(
    doc: &DjVuDocument,
    opts: &PdfOptions,
) -> Result<Vec<u8>, PdfError> {
    let mut buf = Vec::new();
    djvu_to_pdf_to_writer(doc, opts, &mut buf)?;
    Ok(buf)
}

/// Convert a DjVu document to PDF, streaming the output to `sink` (#606).
///
/// Object bodies are written as they are produced and dropped immediately, so
/// peak memory stays O(1 page) plus the xref bookkeeping instead of holding
/// every object body *and* a second full serialization buffer. Output bytes
/// are identical to [`djvu_to_pdf_with_options`] (which now wraps this with a
/// `Vec` sink). Wrap `sink` in a [`std::io::BufWriter`] for file output.
///
/// # Errors
///
/// Returns `PdfError` if page rendering, text layer parsing, or writing to
/// `sink` fails. A page selection in [`PdfOptions::pages`] that is empty or
/// names a page past the end gives [`PdfError::Doc`] before the first byte is
/// written. On error the sink may contain a partial PDF; the library does
/// not clean it up or provide atomic replacement (that policy belongs to the
/// CLI/application layer).
pub fn djvu_to_pdf_to_writer<W: std::io::Write>(
    doc: &DjVuDocument,
    opts: &PdfOptions,
    sink: W,
) -> Result<(), PdfError> {
    let mut observer = NoOpObserver;
    djvu_to_pdf_to_writer_with_observer(doc, opts, sink, &mut observer)
}

/// Convert a DjVu document to PDF while reporting progress through `observer`.
///
/// With the `parallel` feature, cancellation is polled before each bounded
/// render batch. Work already scheduled in the current batch may complete
/// before the cancellation is observed.
///
/// # Errors
///
/// An empty or out-of-range [`PdfOptions::pages`] gives [`PdfError::Doc`]
/// before the first byte is written. If `observer` cancels the run, the
/// function returns [`PdfError::Cancelled`]. The sink then holds nothing when
/// no page was written yet, and otherwise a complete PDF of the pages written
/// (page tree, catalog, outline, cross-reference table and trailer). Any other
/// error may leave a partial PDF in `sink`; the library does not clean it up or
/// provide atomic replacement (that policy belongs to the CLI/application
/// layer).
pub fn djvu_to_pdf_to_writer_with_observer<W: std::io::Write>(
    doc: &DjVuDocument,
    opts: &PdfOptions,
    sink: W,
    observer: &mut dyn ExportObserver,
) -> Result<(), PdfError> {
    djvu_to_pdf_impl(doc, opts, sink, observer)
}

/// This produces a PDF 1.4 file with:
/// - Rasterized page images (IW44 background + JB2 mask composite)
/// - Invisible text layer for search and selection
/// - Bookmarks (PDF outline) from NAVM
/// - Hyperlink annotations from ANTz
///
/// Background images are encoded as DCTDecode (JPEG at quality 80) by default,
/// producing significantly smaller files than the legacy FlateDecode path.
/// Use [`djvu_to_pdf_with_options`] with `jpeg_quality: None` for lossless output.
///
/// # Errors
///
/// Returns `PdfError` if page rendering or text layer parsing fails.
pub fn djvu_to_pdf(doc: &DjVuDocument) -> Result<Vec<u8>, PdfError> {
    djvu_to_pdf_with_options(doc, &PdfOptions::default())
}

fn djvu_to_pdf_impl<W: std::io::Write>(
    doc: &DjVuDocument,
    opts: &PdfOptions,
    sink: W,
    observer: &mut dyn ExportObserver,
) -> Result<(), PdfError> {
    let job = ExportJob::new(
        doc,
        opts.pages.as_deref(),
        PageSize::DpiNoUpscale(opts.output_dpi),
    )?;
    // PdfWriter is not Send, so only rendering runs in parallel; objects are
    // emitted in page order.
    job.run(
        observer,
        |page| render_page_data(&page.page, page.size, opts),
        PdfSink {
            doc,
            pages: job.pages(),
            output: Output::Idle(sink),
        },
    )
}

/// A PDF writer that has written its first objects, with the ids it reserved
/// for the objects that come last.
struct OpenPdf<W: std::io::Write> {
    w: PdfWriter<W>,
    catalog_id: usize,
    pages_id: usize,
    font_id: usize,
    /// Object id of each written page, in page order.
    page_obj_ids: Vec<usize>,
}

/// The output of a [`PdfSink`]: untouched until the first page arrives.
enum Output<W: std::io::Write> {
    /// Nothing has been written to the sink.
    Idle(W),
    Open(OpenPdf<W>),
    /// A write failed, which ends the run: the sink is not used again.
    Failed,
}

impl<W: std::io::Write> Output<W> {
    /// The open writer. The first call writes the header and the font.
    fn open(&mut self) -> Result<&mut OpenPdf<W>, PdfError> {
        if let Output::Idle(_) = self {
            let Output::Idle(sink) = std::mem::replace(self, Output::Failed) else {
                unreachable!("the output was idle a line ago");
            };
            let mut w = PdfWriter::new(sink)?;
            // Reserve the ids of the catalog, the page tree and the font.
            let catalog_id = w.alloc_id(); // 1
            let pages_id = w.alloc_id(); // 2
            let font_id = w.alloc_id(); // 3
            add_text_font(&mut w, font_id)?;
            *self = Output::Open(OpenPdf {
                w,
                catalog_id,
                pages_id,
                font_id,
                page_obj_ids: Vec::new(),
            });
        }
        match self {
            Output::Open(open) => Ok(open),
            _ => Err(std::io::Error::other("the PDF output failed earlier").into()),
        }
    }

    /// Take the open writer out of the output.
    fn into_open(mut self) -> Result<OpenPdf<W>, PdfError> {
        self.open()?;
        match self {
            Output::Open(open) => Ok(open),
            _ => unreachable!("`open` succeeded"),
        }
    }
}

/// The serial half of the PDF writer: the objects of each page, then the
/// outline, the page tree, the catalog and the cross-reference table.
struct PdfSink<'a, W: std::io::Write> {
    doc: &'a DjVuDocument,
    /// The document index of each page of the job, in output order.
    pages: &'a [usize],
    output: Output<W>,
}

impl<W: std::io::Write> PdfSink<'_, W> {
    /// Write the outline, the page tree, the catalog and the cross-reference
    /// table for the pages written so far.
    fn close(doc: &DjVuDocument, pages: &[usize], open: OpenPdf<W>) -> Result<(), PdfError> {
        let OpenPdf {
            mut w,
            catalog_id,
            pages_id,
            page_obj_ids,
            ..
        } = open;

        // Build outline from the bookmarks whose page is in the output
        let names = crate::export_common::PageNames::from_document(doc);
        let written =
            crate::export_outline::OutputPages::new(doc.page_count(), &pages[..page_obj_ids.len()]);
        let items = crate::export_outline::select(doc.bookmarks(), &names, &written);
        let outline_id = build_outline(&mut w, &items, &page_obj_ids)?;

        // Pages object
        let kids = page_obj_ids
            .iter()
            .map(|id| format!("{id} 0 R"))
            .collect::<Vec<_>>()
            .join(" ");
        let n = page_obj_ids.len();
        w.add_obj(
            pages_id,
            format!("<< /Type /Pages /Kids [{kids}] /Count {n} >>").into_bytes(),
        )?;

        // Catalog
        let outline_ref = match outline_id {
            Some(oid) => format!(" /Outlines {oid} 0 R /PageMode /UseOutlines"),
            None => String::new(),
        };
        w.add_obj(
            catalog_id,
            format!("<< /Type /Catalog /Pages {pages_id} 0 R{outline_ref} >>").into_bytes(),
        )?;

        w.finish()
    }
}

impl<W: std::io::Write> PageSink for PdfSink<'_, W> {
    type Page = RenderedPage;
    type Output = ();
    type Error = PdfError;

    fn write_page(&mut self, _position: usize, rendered: RenderedPage) -> Result<(), PdfError> {
        let open = self.output.open()?;
        let id = emit_page_objects(&mut open.w, rendered, open.pages_id, open.font_id)?;
        open.page_obj_ids.push(id);
        Ok(())
    }

    fn finish(self) -> Result<(), PdfError> {
        Self::close(self.doc, self.pages, self.output.into_open()?)
    }

    /// Close the PDF over the pages written so far, so the output is a
    /// readable file of those pages. Before the first page it writes
    /// nothing.
    fn cancel(self) -> PdfError {
        match self.output {
            Output::Open(open) => match Self::close(self.doc, self.pages, open) {
                Ok(()) => PdfError::Cancelled,
                Err(error) => error,
            },
            Output::Idle(_) | Output::Failed => PdfError::Cancelled,
        }
    }
}

#[cfg(test)]
mod tests;
