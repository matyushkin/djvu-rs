//! A reduced render must keep the amount of ink of the page.
//!
//! Each output pixel is the average of the page area it covers, so the mean
//! darkness of a page does not depend on the scale. A 1/4-resolution mask that
//! painted a whole 4×4 block for one black pixel used to make text up to twice
//! as dark at scales below about 0.4.

use djvu_rs::DjVuDocument;
use djvu_rs::djvu_render::{RenderOptions, render_pixmap};

/// The mean of `255 - luma` over the page rendered at `scale`.
fn mean_ink(doc: &DjVuDocument, page: usize, scale: f64) -> f64 {
    let page = doc.page(page).unwrap();
    let width = (f64::from(page.width()) * scale).round() as u32;
    let opts = RenderOptions::fit_to_width(page, width);
    let pixmap = render_pixmap(page, &opts).unwrap();
    let (pixels, _) = pixmap.data.as_chunks::<4>();
    let total: u64 = pixels
        .iter()
        .map(|p| 3 * 255 - (u64::from(p[0]) + u64::from(p[1]) + u64::from(p[2])))
        .sum();
    total as f64 / (3 * pixels.len()) as f64
}

#[test]
fn a_reduced_render_keeps_the_ink_of_the_page() {
    // Bilevel pages and pages with a background, all without an FGbz palette:
    // the shapes that took the 1/4-resolution mask.
    for (file, page) in [
        ("DjVu3Spec_bundled.djvu", 0),
        ("boy_jb2.djvu", 0),
        ("colorbook.djvu", 0),
    ] {
        let path = std::path::Path::new(env!("CARGO_MANIFEST_DIR"))
            .join("tests/fixtures")
            .join(file);
        let doc = DjVuDocument::parse(&std::fs::read(path).unwrap()).unwrap();
        let full = mean_ink(&doc, page, 1.0);
        for scale in [0.5, 0.4, 1.0 / 3.0, 0.25, 0.125] {
            let reduced = mean_ink(&doc, page, scale);
            let change = reduced / full - 1.0;
            println!(
                "{file} {scale:.3}: {full:.2} -> {reduced:.2} ({:+.1} %)",
                change * 100.0
            );
            assert!(
                change.abs() < 0.03,
                "{file} at {scale:.3}: ink {reduced:.2}, page {full:.2} ({:+.1} %)",
                change * 100.0
            );
        }
    }
}
