//! Shared document-to-export traversal primitives (#345).
//!
//! The PDF, EPUB, TIFF, and OCR exporters share one domain operation — walk a
//! document, render each page at a target size, and project the text layer —
//! that previously existed only as copy-paste across four modules. This module
//! is the single home for those pieces so each exporter is a thin map over a
//! common traversal:
//!
//!  * [`page_indices`] — the per-page loop, with optional single-page
//!    selection (the hOCR and ALTO text writers).
//!  * [`export_pages`] — the build-then-emit page loop the PDF, EPUB, CBZ and
//!    TIFF writers share: bounded parallel batches with the `parallel`
//!    feature, page-order emission, progress, cancellation, and one error
//!    policy (a page that fails to build fails the export).
//!  * Page sizing (DPI or scale → pixels, rotation-aware) is not here: it
//!    lives in the crate-internal `render_size` module.
//!  * [`word_spans`] — the leaf Word/Character descent the PDF and EPUB text
//!    layers both walk; callers map over it in their own coordinate units.
//!  * [`shape_bbox`] — the annotation [`Shape`] → bounding-rect projection the
//!    PDF and EPUB link writers both need, with one fold seed and one
//!    zero-area skip; callers add only their unit conversion.
//!  * [`flip_y_bottom`] — the vertical flip from bottom- to top-anchored
//!    coordinates that the EPUB link projection applies to annotation rects
//!    (text rects are top-left already; PDF does the equivalent in points).
//!
//! Streaming-eligibility is *not* here: it lives on
//! [`RenderOptions::can_stream`](crate::djvu_render::RenderOptions::can_stream)
//! in the render module, where callers ask instead of re-deriving the rule.

use crate::annotation::{AreaRect, Shape};
use crate::djvu_document::{DjVuDocument, DjVuPage};
use crate::export_control::ExportObserver;
use crate::text::{Rect, TextLayer, TextZone, TextZoneKind};

/// Iterate the page indices to export: just page `only` when `Some`, otherwise
/// every page `0..page_count`.
///
/// Centralizes the `Box<dyn Iterator>` range the hOCR and ALTO writers
/// duplicated verbatim.
pub(crate) fn page_indices(
    doc: &DjVuDocument,
    only: Option<usize>,
) -> Box<dyn Iterator<Item = usize>> {
    match only {
        Some(i) => Box::new(core::iter::once(i)),
        None => Box::new(0..doc.page_count()),
    }
}

/// How an [`export_pages`] run ended.
#[allow(dead_code)]
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub(crate) enum PageRun {
    /// Every page was built and emitted.
    Finished,
    /// The observer cancelled; pages emitted so far stay in the sink.
    Cancelled,
}

/// Export `pages` in order: `build` each page (decode, render, encode), then
/// `emit` it into the writer's serial sink.
///
/// `build` gets a page index and runs off the writer thread: with the
/// `parallel` feature, pages build in bounded rayon batches of
/// `8 × threads`, so at most one batch of built pages is held at a time. The
/// batch size trades that memory bound against idle threads at each batch
/// barrier; it measured within noise of an unbounded collect on a 504-page
/// document (#606). Without the feature, each page is built and emitted
/// before the next one starts.
///
/// `emit` gets the page's position in `pages` and the built value, always in
/// page order, so output bytes do not depend on the feature. After each emit
/// the observer gets `on_progress(position + 1, pages.len())`.
///
/// The observer's [`cancelled`](ExportObserver::cancelled) flag is polled
/// before each batch and before each emit. A cancelled run returns
/// [`PageRun::Cancelled`]; the caller picks its own cancellation result.
///
/// # Errors
///
/// The first error from `build` or `emit`, in page order. A page that cannot
/// be built fails the whole export; no exporter substitutes a placeholder.
#[allow(dead_code)]
pub(crate) fn export_pages<T, E, B, M>(
    pages: &[usize],
    observer: &mut dyn ExportObserver,
    build: B,
    mut emit: M,
) -> Result<PageRun, E>
where
    T: Send,
    E: Send,
    B: Fn(usize) -> Result<T, E> + Sync,
    M: FnMut(usize, T) -> Result<(), E>,
{
    let total = pages.len();

    #[cfg(feature = "parallel")]
    {
        use rayon::prelude::*;
        let chunk = rayon::current_num_threads().max(1) * 8;
        for (batch, indices) in pages.chunks(chunk).enumerate() {
            if observer.cancelled() {
                return Ok(PageRun::Cancelled);
            }
            // Not `collect::<Result<_, _>>()`: rayon returns whichever error
            // it meets first in time, not the first in page order.
            let built: Vec<Result<T, E>> = indices.par_iter().map(|&i| build(i)).collect();
            for (offset, value) in built.into_iter().enumerate() {
                if observer.cancelled() {
                    return Ok(PageRun::Cancelled);
                }
                let position = batch * chunk + offset;
                emit(position, value?)?;
                observer.on_progress(position + 1, total);
            }
        }
    }

    #[cfg(not(feature = "parallel"))]
    for (position, &i) in pages.iter().enumerate() {
        if observer.cancelled() {
            return Ok(PageRun::Cancelled);
        }
        emit(position, build(i)?)?;
        observer.on_progress(position + 1, total);
    }

    Ok(PageRun::Finished)
}

/// Page-sized byte buffers reused across the pages of one export (#965).
///
/// A 300 dpi Letter page is 33.6 MB of RGBA, above glibc's 32 MiB mmap
/// threshold, so a fresh buffer per page is mapped and page-faulted in again
/// every time. [`export_pages`] runs `build` in parallel under the `parallel`
/// feature, so each page in flight takes its own buffer: at most one per
/// worker thread, all freed when the pool drops at the end of the export.
///
/// `#[allow(dead_code)]`: only the `cbz`/`epub`-gated exporters use it.
#[allow(dead_code)]
#[derive(Default)]
pub(crate) struct ScratchPool(std::sync::Mutex<Vec<Vec<u8>>>);

#[allow(dead_code)]
impl ScratchPool {
    /// Run `f` with an empty buffer that keeps an earlier page's capacity.
    pub(crate) fn with<R>(&self, f: impl FnOnce(&mut Vec<u8>) -> R) -> R {
        let mut buf = self
            .0
            .lock()
            .ok()
            .and_then(|mut free| free.pop())
            .unwrap_or_default();
        buf.clear();
        let result = f(&mut buf);
        if let Ok(mut free) = self.0.lock() {
            free.push(buf);
        }
        result
    }
}

/// Append the RGB bytes of one RGBA scanline to `dst`, dropping the alpha.
///
/// The per-row strip both the PDF and TIFF streaming encoders build from their
/// [`RenderRequest::rows`](crate::djvu_render::RenderRequest::rows) callback.
///
/// `#[allow(dead_code)]`: only the `pdf`/`tiff`/`cbz`-gated exporters call it.
#[allow(dead_code)]
pub(crate) fn rgba_row_to_rgb(dst: &mut Vec<u8>, rgba_row: &[u8]) {
    for rgba in rgba_row.as_chunks::<4>().0 {
        dst.extend_from_slice(&rgba[..3]);
    }
}

/// Render `page` at `opts` and hand each RGBA scanline to `row_cb`, streaming
/// straight from the compositor when [`RenderOptions::can_stream`] allows it and
/// falling back to a fully-allocated pixmap (walked row by row) otherwise.
///
/// This is the single home for the "stream when streamable, else render a pixmap
/// and walk its rows" decision the raster exporters share. PDF and EPUB both
/// build a full buffer from the rows; TIFF keeps its own strip-incremental
/// encoder loop (it streams into the TIFF writer, not into a `Vec`), so it does
/// not route through here. Centralizing it means a streamable page can never be
/// silently full-allocated in one exporter but streamed in another.
///
/// `#[allow(dead_code)]`: only the `pdf`/`epub`-gated exporters call it, so
/// builds without those features compile it unused.
///
/// [`RenderOptions::can_stream`](crate::djvu_render::RenderOptions::can_stream)
#[allow(dead_code)]
pub(crate) fn render_rows_or_pixmap(
    page: &DjVuPage,
    opts: &crate::djvu_render::RenderOptions,
    mut row_cb: impl FnMut(&[u8]),
) -> Result<(), crate::djvu_render::RenderError> {
    if opts.can_stream(page) {
        crate::djvu_render::RenderRequest::new(opts.clone())
            .operation("render_streaming")
            .rows(page, |_, rgba_row| row_cb(rgba_row))
    } else {
        let pixmap = crate::djvu_render::render_pixmap(page, opts)?;
        let stride = pixmap.width as usize * 4;
        if stride > 0 {
            for row in pixmap.data.chunks_exact(stride) {
                row_cb(row);
            }
        }
        Ok(())
    }
}

/// Parse a DjVu bookmark URL to a 0-based target page index, if it points
/// inside the document.
///
/// Handles the union of internal-link spellings the PDF and EPUB outline writers
/// each parsed on their own — and disagreed on: `#page=N`, `#page_N`, `#pageN`
/// (all 1-based), a bare `#N`, and the `#+N` / `#-N` relative forms (resolved as
/// 1-based absolute, matching the long-standing PDF behavior). Returns `None`
/// for external URLs, bare anchors, and anything unparseable, leaving the caller
/// to decide how those render.
///
/// `#[allow(dead_code)]`: only the `pdf`/`epub`-gated exporters call it.
#[allow(dead_code)]
pub(crate) fn bookmark_page_index(url: &str) -> Option<usize> {
    let frag = url.strip_prefix('#')?;
    if let Some(rest) = frag.strip_prefix("page") {
        let digits = rest
            .strip_prefix('=')
            .or_else(|| rest.strip_prefix('_'))
            .unwrap_or(rest)
            .trim();
        if let Ok(n) = digits.parse::<usize>() {
            return Some(n.saturating_sub(1));
        }
    }
    if let Ok(n) = frag.trim().parse::<i64>() {
        return Some((n.max(1) - 1) as usize);
    }
    None
}

/// The names a `#name` link inside a document can refer to a page by.
///
/// DjVu links name a page by its component id or by its DIRM title, and
/// scanned books often title their pages with the printed page number. So
/// `#1` can mean the page titled `1`, which may be the 15th page after the
/// front matter (#1026).
///
/// `#[allow(dead_code)]`: only the `pdf`/`epub`-gated exporters use it.
#[allow(dead_code)]
#[derive(Debug, Default)]
pub(crate) struct PageNames {
    /// Component id of each page, in page order.
    ids: Vec<String>,
    /// DIRM title of each page, in page order (the id when it has none).
    titles: Vec<String>,
}

#[allow(dead_code)]
impl PageNames {
    /// Read the page ids and titles from the document's DIRM directory. A
    /// document without one (a single page) or with an unreadable one gives
    /// no names, and links then resolve as page numbers only.
    pub(crate) fn from_document(doc: &DjVuDocument) -> Self {
        let pages = doc
            .component_directory()
            .unwrap_or_default()
            .into_iter()
            .filter(|entry| entry.kind == 'P');
        let (ids, titles) = pages.map(|entry| (entry.id, entry.title)).unzip();
        Self { ids, titles }
    }

    /// Resolve an internal link to a 0-based page index, in the order the
    /// `djview` viewer uses: page id, then the `#+N` / `#-N` forms, then page
    /// title, then a page number (see [`bookmark_page_index`]), then the same
    /// with spaces removed. Returns `None` for external URLs and names no
    /// rule matches.
    pub(crate) fn resolve(&self, url: &str) -> Option<usize> {
        let name = url.strip_prefix('#')?;
        if let Some(i) = self.ids.iter().position(|id| id == name) {
            return Some(i);
        }
        let relative = name.len() > 1
            && name.starts_with(['+', '-'])
            && name[1..].bytes().all(|b| b.is_ascii_digit());
        if !relative && let Some(i) = self.titles.iter().position(|t| t == name) {
            return Some(i);
        }
        if let Some(i) = bookmark_page_index(url) {
            return Some(i);
        }
        if name.contains(' ') {
            return self.resolve(&url.replace(' ', ""));
        }
        None
    }

    #[cfg(test)]
    pub(crate) fn new(ids: &[&str], titles: &[&str]) -> Self {
        let owned = |v: &[&str]| v.iter().map(|s| (*s).to_string()).collect();
        Self {
            ids: owned(ids),
            titles: owned(titles),
        }
    }
}

/// A leaf text span: a `Word` or `Character` zone with non-empty text.
///
/// Borrows from the source [`TextLayer`]; `rect` is in top-left-origin pixels
/// (see [`Rect`]). Callers apply their own unit conversion and vertical flip.
///
/// `#[allow(dead_code)]`: only the `pdf`/`epub`-gated exporters use it.
#[allow(dead_code)]
pub(crate) struct WordSpan<'a> {
    pub rect: &'a Rect,
    pub text: &'a str,
}

/// Collect a text layer's leaf word/character spans in document order, skipping
/// zones with empty text.
///
/// Mirrors the descent the PDF (`build_text_content`) and EPUB
/// (`build_text_overlay`) paths each open-coded: recurse through structural
/// zones (Page/Column/Region/Para/Line) and stop at the first Word/Character
/// zone, emitting it without descending into its children. An empty-text Word
/// therefore drops any Character children — exactly as both exporters did.
///
/// The hOCR/ALTO writers deliberately do *not* use this: they emit the full
/// zone hierarchy (block/par/line/word), a structurally different traversal.
///
/// `#[allow(dead_code)]`: only the `pdf`/`epub`-gated exporters call it.
#[allow(dead_code)]
pub(crate) fn word_spans(layer: &TextLayer) -> Vec<WordSpan<'_>> {
    fn walk<'a>(zones: &'a [TextZone], out: &mut Vec<WordSpan<'a>>) {
        for zone in zones {
            match zone.kind {
                TextZoneKind::Word | TextZoneKind::Character => {
                    if !zone.text.is_empty() {
                        out.push(WordSpan {
                            rect: &zone.rect,
                            text: &zone.text,
                        });
                    }
                }
                _ => walk(&zone.children, out),
            }
        }
    }
    let mut out = Vec::new();
    walk(&layer.zones, &mut out);
    out
}

/// Vertical flip of a span on a `total_h`-tall page: the gap from the page
/// bottom to the span's far edge, `total_h - (y + height)` (saturating at 0),
/// in **pixels**.
///
/// EPUB applies it to bottom-left-origin annotation rects (the [`shape_bbox`]
/// result) to land on a CSS top offset. Text rects are top-left origin
/// already and must not be flipped. Callers pass the rect's `y`/`height` and
/// then scale into their own units. PDF
/// performs the *equivalent* flip in point space (`pt_h − px_to_pt(top_edge)`)
/// rather than calling this, because reordering the `f32` operations would
/// perturb its `{:.4}`-formatted output.
///
/// `#[allow(dead_code)]`: the only current callers are the `epub`-gated
/// exporter paths, so std-only builds compile it unused.
#[allow(dead_code)]
pub(crate) fn flip_y_bottom(total_h: u32, y: u32, height: u32) -> u32 {
    total_h.saturating_sub(y.saturating_add(height))
}

/// Bounding box of an annotation [`Shape`] in DjVu pixel space (bottom-left
/// origin), or `None` when the shape encloses no area.
///
/// One fold seed for every variant: the box starts at the shape's first point
/// and grows to cover the rest, so there is a single rule for the empty and
/// degenerate cases — a shape whose bounding box has zero width or zero height
/// (an empty polygon, a single repeated point, an axis-aligned line, a
/// zero-size rect) maps to `None`. The PDF and EPUB link writers previously
/// each re-derived this with different fold seeds — `f32::MAX/f32::MIN` (pdf)
/// vs `u32::MAX/0` (epub) — which disagreed on a polygon whose maximum
/// coordinate is the origin: pdf returned a degenerate `Some`, epub returned
/// `None`. Centralizing the fold resolves that divergence (both now skip it)
/// and lets the projection be unit-tested without emitting a document.
///
/// The origin is signed (a maparea may start outside the page), so the box can
/// reach past `i32::MAX`. Callers add `x + width` in `i64`, never in `i32`.
/// `abs_diff` gives the exact size of a polygon or line whose points span the
/// whole `i32` range.
///
/// Exporters add only their own unit conversion: PDF maps each edge to points
/// with no flip (it shares DjVu's bottom-left origin), EPUB scales to
/// percentages and flips to CSS top-left via [`flip_y_bottom`].
///
/// `#[allow(dead_code)]`: the only callers are the `pdf`/`epub`-gated
/// exporters, so builds without either feature compile it unused.
#[allow(dead_code)]
pub(crate) fn shape_bbox(shape: &Shape) -> Option<AreaRect> {
    let (x, y, width, height) = match shape {
        Shape::Rect(r) | Shape::Oval(r) | Shape::Text(r) => (r.x, r.y, r.width, r.height),
        Shape::Poly(points) => {
            let (&(fx, fy), rest) = points.split_first()?;
            let (min_x, min_y, max_x, max_y) =
                rest.iter()
                    .fold((fx, fy, fx, fy), |(mnx, mny, mxx, mxy), &(px, py)| {
                        (mnx.min(px), mny.min(py), mxx.max(px), mxy.max(py))
                    });
            (min_x, min_y, max_x.abs_diff(min_x), max_y.abs_diff(min_y))
        }
        Shape::Line(x1, y1, x2, y2) => {
            let min_x = (*x1).min(*x2);
            let min_y = (*y1).min(*y2);
            let max_x = (*x1).max(*x2);
            let max_y = (*y1).max(*y2);
            (min_x, min_y, max_x.abs_diff(min_x), max_y.abs_diff(min_y))
        }
    };
    if width == 0 || height == 0 {
        return None;
    }
    Some(AreaRect {
        x,
        y,
        width,
        height,
    })
}

/// A four-page book whose DIRM titles its pages `i`, `ii`, `1`, `2`, with
/// bookmarks `#1` (to the third page) and `#ii` (to the second), for the
/// exporters' outline tests (#1026). Each page is `chicken.djvu`.
#[cfg(test)]
pub(crate) fn titled_book() -> DjVuDocument {
    use crate::dirm::DirmPayload;
    use crate::djvu_document::DjVuBookmark;
    use crate::iff::{Chunk, EmitPart};
    let assets = std::path::Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("references/djvujs/library/assets/chicken.djvu");
    let chicken = std::fs::read(assets).expect("chicken.djvu");
    // DIRM metadata: sizes (3 bytes each), flags (0x41: page with a title),
    // then id and title per page.
    let mut meta = vec![0u8; 12];
    meta.extend_from_slice(&[0x41; 4]);
    for (id, title) in [("p1", "i"), ("p2", "ii"), ("p3", "1"), ("p4", "2")] {
        meta.extend_from_slice(format!("{id}.djvu\0{title}\0").as_bytes());
    }
    let dirm = DirmPayload {
        flags: 0x01,
        nfiles: 4,
        offsets: Vec::new(),
        metadata: crate::bzz_encode::bzz_encode(&meta),
    };
    let bookmark = |title: &str, url: &str| DjVuBookmark {
        title: title.to_string(),
        url: url.to_string(),
        children: Vec::new(),
    };
    let navm =
        crate::navm_encode::encode_navm(&[bookmark("Chapter 1", "#1"), bookmark("Preface", "#ii")])
            .expect("two bookmarks fit");
    let dirm = Chunk::Leaf {
        id: *b"DIRM",
        data: dirm.encode(),
    };
    let navm = Chunk::Leaf {
        id: *b"NAVM",
        data: navm,
    };
    let djvm =
        crate::iff::partial_emit(*b"DJVM", &[EmitPart::Chunk(&dirm), EmitPart::Chunk(&navm)])
            .expect("fits within u32");
    DjVuDocument::parse_with_resolver(
        &djvm,
        Some(|_: &str| Ok::<_, crate::djvu_document::DocError>(chicken.clone())),
    )
    .expect("indirect book parses")
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::text::{Rect, TextZone, TextZoneKind};

    fn zone(kind: TextZoneKind, text: &str, children: Vec<TextZone>) -> TextZone {
        TextZone {
            kind,
            rect: Rect {
                x: 1,
                y: 2,
                width: 3,
                height: 4,
            },
            text: text.to_string(),
            children,
        }
    }

    /// Records emits and progress; cancels once `cancel_after` pages are out.
    struct Recorder {
        progress: Vec<(usize, usize)>,
        cancel_after: Option<usize>,
    }

    impl ExportObserver for Recorder {
        fn on_progress(&mut self, done: usize, total: usize) {
            self.progress.push((done, total));
        }
        fn cancelled(&self) -> bool {
            self.cancel_after.is_some_and(|n| self.progress.len() >= n)
        }
    }

    #[test]
    fn export_pages_emits_in_order_with_progress() {
        let pages: Vec<usize> = (0..50).rev().collect();
        let mut obs = Recorder {
            progress: Vec::new(),
            cancel_after: None,
        };
        let mut emitted = Vec::new();
        let run = export_pages(
            &pages,
            &mut obs,
            |i| Ok::<_, ()>(i * 10),
            |position, v| {
                emitted.push((position, v));
                Ok(())
            },
        )
        .unwrap();
        assert_eq!(run, PageRun::Finished);
        let want: Vec<(usize, usize)> = pages
            .iter()
            .enumerate()
            .map(|(p, &i)| (p, i * 10))
            .collect();
        assert_eq!(emitted, want);
        let progress: Vec<(usize, usize)> = (1..=50).map(|d| (d, 50)).collect();
        assert_eq!(obs.progress, progress);
    }

    #[test]
    fn export_pages_stops_on_cancel_and_on_first_error() {
        let pages: Vec<usize> = (0..50).collect();
        let mut obs = Recorder {
            progress: Vec::new(),
            cancel_after: Some(3),
        };
        let mut emitted = 0;
        let run = export_pages(&pages, &mut obs, Ok::<_, ()>, |_, _| {
            emitted += 1;
            Ok(())
        })
        .unwrap();
        assert_eq!((run, emitted), (PageRun::Cancelled, 3));

        let mut obs = Recorder {
            progress: Vec::new(),
            cancel_after: None,
        };
        let mut emitted = Vec::new();
        let err = export_pages(
            &pages,
            &mut obs,
            |i| if i % 7 == 5 { Err(i) } else { Ok(i) },
            |_, v| {
                emitted.push(v);
                Ok(())
            },
        );
        // Pages 5, 12, 19, … fail; the export reports page 5 and emits
        // exactly the pages before it, with or without `parallel`.
        assert_eq!(err, Err(5));
        assert_eq!(emitted, [0, 1, 2, 3, 4]);
    }

    #[test]
    fn word_spans_collects_leaf_words_in_order_skipping_empty() {
        // Page → Line → [Word "a", Word "" (dropped), Word "b"]; plus a
        // Character leaf under a second line.
        let layer = TextLayer {
            text: String::new(),
            zones: vec![zone(
                TextZoneKind::Page,
                "",
                vec![
                    zone(
                        TextZoneKind::Line,
                        "",
                        vec![
                            zone(TextZoneKind::Word, "a", vec![]),
                            zone(TextZoneKind::Word, "", vec![]),
                            zone(TextZoneKind::Word, "b", vec![]),
                        ],
                    ),
                    zone(
                        TextZoneKind::Line,
                        "",
                        vec![zone(TextZoneKind::Character, "c", vec![])],
                    ),
                ],
            )],
        };
        let spans = word_spans(&layer);
        let texts: Vec<&str> = spans.iter().map(|s| s.text).collect();
        assert_eq!(texts, ["a", "b", "c"]);
    }

    #[test]
    fn word_spans_does_not_descend_into_an_emitted_word() {
        // A Word with Character children: the Word is emitted, its children are
        // not visited (matches PDF/EPUB behavior).
        let layer = TextLayer {
            text: String::new(),
            zones: vec![zone(
                TextZoneKind::Word,
                "word",
                vec![
                    zone(TextZoneKind::Character, "w", vec![]),
                    zone(TextZoneKind::Character, "o", vec![]),
                ],
            )],
        };
        let spans = word_spans(&layer);
        let texts: Vec<&str> = spans.iter().map(|s| s.text).collect();
        assert_eq!(texts, ["word"]);
    }

    #[test]
    fn word_spans_empty_word_drops_its_character_children() {
        let layer = TextLayer {
            text: String::new(),
            zones: vec![zone(
                TextZoneKind::Word,
                "",
                vec![zone(TextZoneKind::Character, "x", vec![])],
            )],
        };
        assert!(word_spans(&layer).is_empty());
    }

    #[test]
    fn flip_y_bottom_saturates_and_matches_formula() {
        // y = 10, height = 20.
        // 100 - (10 + 20) = 70.
        assert_eq!(flip_y_bottom(100, 10, 20), 70);
        // Span reaching past the page top saturates to 0 instead of underflowing.
        assert_eq!(flip_y_bottom(15, 10, 20), 0);
    }

    fn arect(x: i32, y: i32, width: u32, height: u32) -> AreaRect {
        AreaRect {
            x,
            y,
            width,
            height,
        }
    }

    #[test]
    fn shape_bbox_rect_oval_text_pass_through_when_non_degenerate() {
        let r = arect(3, 7, 11, 13);
        assert_eq!(shape_bbox(&Shape::Rect(r.clone())), Some(r.clone()));
        assert_eq!(shape_bbox(&Shape::Oval(r.clone())), Some(r.clone()));
        assert_eq!(shape_bbox(&Shape::Text(r.clone())), Some(r));
    }

    #[test]
    fn shape_bbox_zero_area_rect_is_none() {
        // Zero width or zero height encloses no area.
        assert!(shape_bbox(&Shape::Rect(arect(5, 5, 0, 10))).is_none());
        assert!(shape_bbox(&Shape::Rect(arect(5, 5, 10, 0))).is_none());
    }

    #[test]
    fn shape_bbox_poly_is_the_point_cloud_bounding_box() {
        let s = Shape::Poly(vec![(10, 4), (2, 20), (8, 1), (5, 12)]);
        assert_eq!(shape_bbox(&s), Some(arect(2, 1, 8, 19)));
    }

    #[test]
    fn shape_bbox_empty_poly_is_none() {
        assert!(shape_bbox(&Shape::Poly(vec![])).is_none());
    }

    #[test]
    fn shape_bbox_degenerate_poly_resolves_the_pdf_epub_divergence() {
        // A polygon whose maximum coordinate is the origin: the historical
        // divergence (pdf returned a degenerate Some, epub returned None).
        // The single fold seed makes both skip it.
        assert!(shape_bbox(&Shape::Poly(vec![(0, 0)])).is_none());
        // A single non-origin point and any repeated point are likewise empty.
        assert!(shape_bbox(&Shape::Poly(vec![(9, 9)])).is_none());
        assert!(shape_bbox(&Shape::Poly(vec![(4, 6), (4, 6)])).is_none());
    }

    #[test]
    fn shape_bbox_diagonal_line_is_the_endpoint_bounding_box() {
        // Order-independent: the box spans both endpoints regardless of direction.
        assert_eq!(
            shape_bbox(&Shape::Line(2, 3, 12, 18)),
            Some(arect(2, 3, 10, 15))
        );
        assert_eq!(
            shape_bbox(&Shape::Line(12, 18, 2, 3)),
            Some(arect(2, 3, 10, 15))
        );
    }

    #[test]
    fn shape_bbox_axis_aligned_line_is_none() {
        // Horizontal (zero height) and vertical (zero width) lines enclose no area.
        assert!(shape_bbox(&Shape::Line(2, 5, 20, 5)).is_none());
        assert!(shape_bbox(&Shape::Line(5, 2, 5, 20)).is_none());
    }

    #[test]
    fn shape_bbox_signed_origin_and_full_i32_span() {
        // A negative origin is kept as is.
        assert_eq!(
            shape_bbox(&Shape::Rect(arect(-4, -6, 10, 20))),
            Some(arect(-4, -6, 10, 20))
        );
        // Points that span the whole `i32` range give the exact `u32` size,
        // with no overflow.
        let s = Shape::Poly(vec![(i32::MIN, i32::MIN), (i32::MAX, i32::MAX)]);
        assert_eq!(
            shape_bbox(&s),
            Some(arect(i32::MIN, i32::MIN, u32::MAX, u32::MAX))
        );
        let l = Shape::Line(i32::MAX, i32::MIN, i32::MIN, i32::MAX);
        assert_eq!(
            shape_bbox(&l),
            Some(arect(i32::MIN, i32::MIN, u32::MAX, u32::MAX))
        );
    }

    #[test]
    fn flip_y_bottom_does_not_overflow() {
        assert_eq!(flip_y_bottom(100, u32::MAX, 5), 0);
    }

    // ── PageNames ────────────────────────────────────────────────────────────

    /// A book with two front-matter pages: titles `i`, `ii`, then `1`, `2`.
    fn book() -> PageNames {
        PageNames::new(
            &["p0001.djvu", "p0002.djvu", "p0003.djvu", "p0004.djvu"],
            &["i", "ii", "1", "2"],
        )
    }

    #[test]
    fn page_names_resolve_a_number_through_the_title_first() {
        // `#1` is the page titled `1`, the third page, not the first.
        assert_eq!(book().resolve("#1"), Some(2));
        assert_eq!(book().resolve("#ii"), Some(1));
    }

    #[test]
    fn page_names_resolve_an_id_before_a_title() {
        let names = PageNames::new(&["a", "b"], &["b", "a"]);
        assert_eq!(names.resolve("#b"), Some(1));
        assert_eq!(book().resolve("#p0004.djvu"), Some(3));
    }

    #[test]
    fn page_names_fall_back_to_page_numbers() {
        // No title `3`: a plain number is the page number, as before.
        assert_eq!(book().resolve("#3"), Some(2));
        assert_eq!(book().resolve("#page=4"), Some(3));
        // `#+N` / `#-N` keep their old meaning even when a title matches.
        let names = PageNames::new(&["a", "b"], &["+1", "b"]);
        assert_eq!(names.resolve("#+1"), Some(0));
    }

    #[test]
    fn page_names_retry_without_spaces() {
        assert_eq!(book().resolve("#p0002 .djvu"), Some(1));
    }

    #[test]
    fn page_names_read_ids_and_titles_from_the_document() {
        let doc = titled_book();
        let names = PageNames::from_document(&doc);
        assert_eq!(names.resolve("#1"), Some(2));
        assert_eq!(names.resolve("#ii"), Some(1));
        assert_eq!(names.resolve("#p4.djvu"), Some(3));
        let urls: Vec<_> = doc.bookmarks().iter().map(|b| b.url.as_str()).collect();
        assert_eq!(urls, ["#1", "#ii"]);
    }

    #[test]
    fn page_names_without_a_directory_resolve_numbers_only() {
        let names = PageNames::default();
        assert_eq!(names.resolve("#1"), Some(0));
        assert_eq!(names.resolve("#ii"), None);
        assert_eq!(names.resolve("https://example.com"), None);
    }

    // ── bookmark_page_index ──────────────────────────────────────────────────

    #[test]
    fn bookmark_page_index_unparseable_returns_none() {
        assert_eq!(bookmark_page_index("not-a-page-url"), None);
        assert_eq!(bookmark_page_index("#pageXYZ"), None);
        assert_eq!(bookmark_page_index(""), None);
    }

    #[test]
    fn bookmark_page_index_page_underscore_form() {
        assert_eq!(bookmark_page_index("#page_1"), Some(0));
        assert_eq!(bookmark_page_index("#page_3"), Some(2));
    }

    #[test]
    fn bookmark_page_index_numeric_fragment() {
        assert_eq!(bookmark_page_index("#1"), Some(0));
        assert_eq!(bookmark_page_index("#5"), Some(4));
    }

    // ── word_spans with Character leaf zone ─────────────────────────────────

    #[test]
    fn word_spans_character_leaf_outside_word_is_emitted() {
        let layer = TextLayer {
            text: String::new(),
            zones: vec![TextZone {
                kind: TextZoneKind::Line,
                rect: Rect {
                    x: 0,
                    y: 0,
                    width: 100,
                    height: 20,
                },
                text: String::new(),
                children: vec![TextZone {
                    kind: TextZoneKind::Character,
                    rect: Rect {
                        x: 0,
                        y: 0,
                        width: 10,
                        height: 20,
                    },
                    text: "A".to_string(),
                    children: vec![],
                }],
            }],
        };
        let spans = word_spans(&layer);
        assert_eq!(spans.len(), 1);
        assert_eq!(spans[0].text, "A");
    }
}
