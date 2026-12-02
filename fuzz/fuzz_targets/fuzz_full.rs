#![no_main]
use djvu_rs::djvu_render::{render_pixmap, RenderOptions};
use libfuzzer_sys::fuzz_target;

/// Longest side of a fuzz render, in pixels.
///
/// A page that fits is rendered at its native size; a larger page is scaled
/// down to fit, which keeps the composite cheap enough for the per-input
/// timeout of the Fuzz workflow.
const MAX_RENDER_SIDE: u32 = 256;

/// Native pixels one input may spend on renders, summed over its pages: one
/// Letter page at 300 dpi. A page past the budget is not rendered.
///
/// The decoders work at the native size whatever the output size is, and one
/// input can hold any number of pages. The budget sets the replay time of
/// the corpus: 3 s without renders, 80 s with this budget and 118 s with
/// twice this budget, for 588 inputs under ASan on an Apple M1 (#1029).
const RENDER_PIXEL_BUDGET: u64 = 8_500_000;

/// The size to render a `width` x `height` page at: the native size when it
/// fits in [`MAX_RENDER_SIDE`], else the page scaled down to fit. `None` for
/// a page with a zero side, which the renderer rejects anyway.
fn render_size(width: u16, height: u16) -> Option<(u32, u32)> {
    let (w, h) = (u32::from(width), u32::from(height));
    if w == 0 || h == 0 {
        return None;
    }
    let longest = w.max(h);
    if longest <= MAX_RENDER_SIDE {
        return Some((w, h));
    }
    let scale = |side: u32| (side * MAX_RENDER_SIDE / longest).max(1);
    Some((scale(w), scale(h)))
}

fuzz_target!(|data: &[u8]| {
    let Ok(doc) = djvu_rs::DjVuDocument::parse(data) else {
        return;
    };
    let mut budget = RENDER_PIXEL_BUDGET;
    for i in 0..doc.page_count() {
        let Ok(page) = doc.page(i) else { continue };
        let _ = page.thumbnail();
        let _ = page.text_layer();
        let _ = page.annotations();
        // Exercise the render pipeline — must never panic, only return Err.
        // `RenderOptions::default()` is 0 x 0, which the renderer rejects
        // before it decodes anything (#1029), so the size comes from the page.
        let Some((w, h)) = render_size(page.width(), page.height()) else {
            continue;
        };
        let pixels = u64::from(page.width()) * u64::from(page.height());
        let Some(left) = budget.checked_sub(pixels) else {
            continue;
        };
        budget = left;
        let _ = render_pixmap(page, &RenderOptions::new(w, h));
    }
});
