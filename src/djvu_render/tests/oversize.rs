use super::*;
use crate::resource_limits::{ResourceLimitAxis, ResourceLimitExceeded};

/// The error a refused output pixmap must be: the render-output limit, at
/// the pixmap ceiling, never a panic and never an empty page (#815).
fn assert_pixmap_ceiling(result: Result<Pixmap, RenderError>) -> ResourceLimitExceeded {
    match result {
        Err(RenderError::ResourceLimit(x)) => {
            assert_eq!(x.axis, ResourceLimitAxis::RenderOutputPixels);
            assert_eq!(x.limit, Pixmap::MAX_PIXELS as u64);
            assert!(x.found > x.limit, "{x:?}");
            x
        }
        Err(other) => panic!("expected ResourceLimit, got {other:?}"),
        Ok(pm) => panic!(
            "expected ResourceLimit, got a {}x{} pixmap",
            pm.width, pm.height
        ),
    }
}

/// More pixels than `Pixmap::MAX_PIXELS` (64 MP) but fewer than the default
/// render ceiling (512 MP): the size `render_pixmap` used to panic on.
const OVER_W: u32 = 8008;
const OVER_H: u32 = 10805;

/// A whole-page render above the pixmap ceiling is an error, for every
/// rotation: the pixmap path cannot hold it, and used to panic indexing an
/// empty buffer.
#[test]
fn render_pixmap_above_pixmap_ceiling_is_a_limit_error() {
    let doc = load_doc("czech.djvu");
    let page = doc.page(0).unwrap();
    for rotation in [UserRotation::None, UserRotation::Rot180, UserRotation::Cw90] {
        let opts = RenderOptions {
            width: OVER_W,
            height: OVER_H,
            rotation,
            ..Default::default()
        };
        let x = assert_pixmap_ceiling(render_pixmap(page, &opts));
        assert_eq!((x.width, x.height), (Some(OVER_W), Some(OVER_H)));
        assert_eq!(x.found, u64::from(OVER_W) * u64::from(OVER_H));
    }
}

/// The same size in the other entry points that build a pixmap.
#[test]
fn pixmap_entry_points_above_ceiling_are_limit_errors() {
    let doc = load_doc("czech.djvu");
    let page = doc.page(0).unwrap();
    let opts = RenderOptions {
        width: OVER_W,
        height: OVER_H,
        ..Default::default()
    };
    assert_pixmap_ceiling(
        RenderRequest::new(opts.clone())
            .quality(Quality::Step(0))
            .pixmap(page),
    );
    // A coarse render needs a background layer.
    let doc = load_doc("chicken.djvu");
    assert_pixmap_ceiling(
        RenderRequest::new(opts.clone())
            .quality(Quality::Coarse)
            .pixmap(doc.page(0).unwrap()),
    );
    let page = doc.page(0).unwrap();
    // A caller's higher render-pixel limit does not lift the pixmap ceiling.
    let limits = crate::resource_limits::ResourceLimits {
        max_render_pixels: Some(u64::MAX),
        ..Default::default()
    };
    assert_pixmap_ceiling(render_pixmap_with_limits(page, &opts, Some(limits)));
}

/// Anti-aliasing composites the canvas, which is twice the output page on
/// each side: the canvas is the pixmap that must fit.
#[test]
fn aa_canvas_above_pixmap_ceiling_is_a_limit_error() {
    let doc = load_doc("czech.djvu");
    let page = doc.page(0).unwrap();
    let opts = RenderOptions {
        width: 10_000,
        height: 10_000,
        aa: true,
        ..Default::default()
    };
    assert_pixmap_ceiling(render_pixmap(page, &opts));
}

/// A region above the ceiling is refused whether or not it touches the
/// page; one wholly off the page used to come back as an empty 0x0 pixmap.
#[test]
fn region_above_pixmap_ceiling_is_a_limit_error() {
    let doc = load_doc("czech.djvu");
    let page = doc.page(0).unwrap();
    let opts = RenderOptions {
        width: 600,
        height: 800,
        ..Default::default()
    };
    for (x, y) in [(0, 0), (1_000_000, 1_000_000)] {
        for cached in [false, true] {
            let region = RenderRect {
                x,
                y,
                width: 10_000,
                height: 10_000,
            };
            assert_pixmap_ceiling(
                RenderRequest::new(opts.clone())
                    .region(region)
                    .cached(cached)
                    .pixmap(page),
            );
        }
    }
}

/// Under anti-aliasing a region within the ceiling composites a window twice
/// as wide and tall; when that window is over the ceiling the allocation
/// itself reports it.
#[test]
fn aa_region_window_above_pixmap_ceiling_is_a_limit_error() {
    let doc = load_doc("czech.djvu");
    let page = doc.page(0).unwrap();
    // Canvas 20000x6400 = 128 MP is refused up front, so keep the canvas at
    // the ceiling and the region just large enough that doubling overflows
    // it: region 4100x4100 = 16.8 MP, doubled 8200x8200 = 67.2 MP.
    let opts = RenderOptions {
        width: 8200,
        height: 8200,
        aa: true,
        ..Default::default()
    };
    let region = RenderRect {
        x: 0,
        y: 0,
        width: 4100,
        height: 4100,
    };
    let x = assert_pixmap_ceiling(RenderRequest::new(opts.clone()).region(region).pixmap(page));
    assert_eq!((x.width, x.height), (Some(8200), Some(8200)));
}

/// The streaming outputs have no pixmap, so they keep the render limit
/// alone: a size above the pixmap ceiling still streams.
#[test]
fn rows_above_pixmap_ceiling_still_stream() {
    let doc = load_doc("czech.djvu");
    let page = doc.page(0).unwrap();
    let opts = RenderOptions {
        width: OVER_W,
        height: OVER_H,
        ..Default::default()
    };
    let (mut rows, mut width) = (0usize, 0usize);
    RenderRequest::new(opts)
        .rows(page, |y, row| {
            assert_eq!(y, rows);
            rows += 1;
            width = row.len() / 4;
        })
        .expect("rows has no pixmap ceiling");
    assert_eq!((width, rows), (OVER_W as usize, OVER_H as usize));
}
