//! `djvu render`: PNG, PDF, EPUB and CBZ output.

use super::*;

pub(super) fn to_user_rotation(r: &RotateArg) -> djvu_rs::djvu_render::UserRotation {
    use djvu_rs::djvu_render::UserRotation;
    match r {
        RotateArg::None => UserRotation::None,
        RotateArg::Cw90 => UserRotation::Cw90,
        RotateArg::Rot180 => UserRotation::Rot180,
        RotateArg::Ccw90 => UserRotation::Ccw90,
    }
}

/// Name of a `clap::ValueEnum` value as the user types it on the command line.
fn value_name<T: clap::ValueEnum>(value: &T) -> String {
    value
        .to_possible_value()
        .map(|v| v.get_name().to_owned())
        .unwrap_or_default()
}

/// Option combinations `djvu render` cannot honour.
///
/// Every option must either take effect or be refused: a conversion tool that
/// exits 0 after silently dropping `--page`, `--dpi` or `--rotate` writes a
/// file that is not what the user asked for (#1050). `page` and `dpi` are
/// `None` when the user did not type them, so a default never counts as a
/// conflict.
///
/// `--permissive` (#1051) is a render option of the composite PNG path only:
/// the PDF, EPUB and CBZ writers and the layer extractors have no permissive
/// mode, so it is refused there too.
fn render_conflicts(
    page: Option<usize>,
    dpi: Option<u32>,
    format: &Format,
    layer: &Layer,
    rotate: &RotateArg,
    permissive: bool,
) -> Vec<String> {
    let mut conflicts = Vec::new();
    let format_name = value_name(format);
    let layer_name = value_name(layer);
    let single_layer = !matches!(layer, Layer::Composite);

    if single_layer && !matches!(format, Format::Png) {
        conflicts.push(format!(
            "--layer {layer_name} writes a PNG, so it cannot be combined with --format {format_name}"
        ));
    }
    if matches!(format, Format::Pdf | Format::Epub) {
        if page.is_some() {
            conflicts.push(format!(
                "--page cannot be used with --format {format_name}: {} output always holds the whole document",
                format_name.to_uppercase()
            ));
        }
        if !matches!(rotate, RotateArg::None) {
            conflicts.push(format!(
                "--rotate {} cannot be used with --format {format_name}: {} output has no rotation option",
                value_name(rotate),
                format_name.to_uppercase()
            ));
        }
    }
    if single_layer && dpi.is_some() {
        conflicts.push(format!(
            "--dpi cannot be used with --layer {layer_name}: a layer is written at its stored resolution"
        ));
    }
    if permissive {
        if !matches!(format, Format::Png) {
            conflicts.push(format!(
                "--permissive cannot be used with --format {format_name}: only PNG output can render a damaged page best-effort"
            ));
        }
        if single_layer {
            conflicts.push(format!(
                "--permissive cannot be used with --layer {layer_name}: layer extraction has no best-effort mode"
            ));
        }
    }
    conflicts
}

#[allow(clippy::too_many_arguments)]
pub(super) fn cmd_render(
    path: &Path,
    page: Option<usize>,
    all: bool,
    dpi: Option<u32>,
    format: Format,
    layer: Layer,
    rotate: RotateArg,
    permissive: bool,
    output: &Path,
) -> Result<(), Box<dyn std::error::Error>> {
    let conflicts = render_conflicts(page, dpi, &format, &layer, &rotate, permissive);
    if !conflicts.is_empty() {
        return Err(format!(
            "unsupported option combination for `djvu render`:\n  - {}",
            conflicts.join("\n  - ")
        )
        .into());
    }
    // Unset means the documented defaults: page 1, 150 dpi.
    let page = page.unwrap_or(1);

    // PDF uses the new DjVuDocument API directly (preserves text, bookmarks, links)
    if matches!(format, Format::Pdf) {
        return render_pdf_structured(path, dpi, output);
    }

    // EPUB uses the new DjVuDocument API directly
    #[cfg(feature = "epub")]
    if matches!(format, Format::Epub) {
        return render_epub_structured(path, dpi, output);
    }
    #[cfg(not(feature = "epub"))]
    if matches!(format, Format::Epub) {
        return Err("epub feature not enabled; rebuild with --features epub".into());
    }

    // Layer extraction uses the DjVuDocument API
    if !matches!(layer, Layer::Composite) {
        return render_layer(path, page, all, layer, to_user_rotation(&rotate), output);
    }

    let dpi = dpi.unwrap_or(DEFAULT_DPI);

    // When the `parallel` feature is enabled and --all is requested for PNG,
    // use rayon-based parallel rendering via the DjVuDocument API. That
    // helper has no permissive mode, so --permissive takes the sequential
    // path below (which also reuses one pixmap for every page). So does
    // --dpi 0: the helper takes one DPI for all pages, not each page's own.
    #[cfg(feature = "parallel")]
    if all && !permissive && dpi != 0 && matches!(format, Format::Png) {
        return render_png_parallel(path, dpi, to_user_rotation(&rotate), output);
    }

    let doc = open(path)?;
    let count = doc.page_count();
    let user_rot = to_user_rotation(&rotate);

    match format {
        Format::Png => render_png(&doc, page, all, dpi, count, user_rot, permissive, output),
        Format::Pdf | Format::Epub => unreachable!(),
        Format::Cbz => render_cbz(path, page, all, dpi, count, user_rot, output),
    }
}

pub(super) fn render_layer(
    path: &Path,
    page: usize,
    all: bool,
    layer: Layer,
    rotate: djvu_rs::djvu_render::UserRotation,
    output: &Path,
) -> Result<(), Box<dyn std::error::Error>> {
    let data = std::fs::read(path)?;
    let doc = djvu_rs::djvu_document::DjVuDocument::parse(&data)?;
    let count = doc.page_count();

    let pages: Vec<usize> = if all {
        (0..count).collect()
    } else {
        vec![page_idx(page, count)?]
    };

    if all {
        std::fs::create_dir_all(output)?;
    } else if let Some(parent) = output.parent()
        && !parent.as_os_str().is_empty()
    {
        std::fs::create_dir_all(parent)?;
    }

    for idx in pages {
        let pg = doc.page(idx)?;
        let out_path = if all {
            output.join(format!("page_{:04}.png", idx + 1))
        } else {
            output.to_path_buf()
        };

        // Every layer becomes an RGBA pixmap first, so one code path applies
        // the user rotation (the same `apply_user_rotation` the composite PNG
        // path uses) and writes the file.
        let pixmap = match layer {
            Layer::Mask => {
                let bm = pg.extract_mask()?.ok_or("page has no JB2 mask layer")?;
                // Convert 1-bit bitmap to RGBA (black/white)
                let w = bm.width;
                let h = bm.height;
                let mut rgba = vec![255u8; (w * h * 4) as usize];
                for y in 0..h {
                    for x in 0..w {
                        if bm.get(x, y) {
                            let off = ((y * w + x) * 4) as usize;
                            rgba[off] = 0;
                            rgba[off + 1] = 0;
                            rgba[off + 2] = 0;
                        }
                    }
                }
                djvu_rs::Pixmap {
                    width: w,
                    height: h,
                    data: rgba,
                }
            }
            Layer::Foreground => pg
                .extract_foreground()?
                .ok_or("page has no foreground layer")?,
            Layer::Background => pg
                .extract_background()?
                .ok_or("page has no background layer")?,
            Layer::Composite => unreachable!(),
        };
        let pixmap = apply_user_rotation(pixmap, rotate);
        // Foreground and background pixmaps are written opaque.
        let rgba = pixmap_to_rgba(&pixmap);
        let file = std::fs::File::create(&out_path)?;
        let mut writer = std::io::BufWriter::new(file);
        encode_png(&mut writer, pixmap.width, pixmap.height, &rgba)?;
    }
    Ok(())
}

/// Apply user-requested rotation to a rendered pixmap (post-render, on top of INFO rotation).
pub(super) fn apply_user_rotation(
    src: djvu_rs::Pixmap,
    rot: djvu_rs::djvu_render::UserRotation,
) -> djvu_rs::Pixmap {
    use djvu_rs::djvu_render::UserRotation;
    match rot {
        UserRotation::None => src,
        UserRotation::Cw90 => src.rotate_cw90(),
        UserRotation::Rot180 => src.rotate_180(),
        UserRotation::Ccw90 => src.rotate_ccw90(),
    }
}

/// Convert an RGB Pixmap to RGBA bytes.
pub(super) fn pixmap_to_rgba(pm: &djvu_rs::Pixmap) -> Vec<u8> {
    let mut rgba = Vec::with_capacity((pm.width * pm.height * 4) as usize);
    for y in 0..pm.height {
        for x in 0..pm.width {
            let (r, g, b) = pm.get_rgb(x, y);
            rgba.extend_from_slice(&[r, g, b, 255]);
        }
    }
    rgba
}

#[allow(clippy::too_many_arguments)]
pub(super) fn render_png(
    doc: &Document,
    page: usize,
    all: bool,
    dpi: u32,
    count: usize,
    rotate: djvu_rs::djvu_render::UserRotation,
    permissive: bool,
    output: &Path,
) -> Result<(), Box<dyn std::error::Error>> {
    // One pixmap for every page: a 300 dpi Letter page is 33.6 MB, and a
    // fresh one per page is mmap'd and page-faulted in again on Linux (#965).
    let mut pixmap = djvu_rs::Pixmap::default();
    if all {
        std::fs::create_dir_all(output)?;
        for i in 0..count {
            let out = output.join(format!("page_{:04}.png", i + 1));
            render_page_png(doc, i, dpi, rotate, permissive, &out, &mut pixmap)?;
        }
    } else {
        let idx = page_idx(page, count)?;
        if let Some(parent) = output.parent()
            && !parent.as_os_str().is_empty()
        {
            std::fs::create_dir_all(parent)?;
        }
        render_page_png(doc, idx, dpi, rotate, permissive, output, &mut pixmap)?;
    }
    Ok(())
}

pub(super) fn render_pdf_structured(
    path: &Path,
    dpi: Option<u32>,
    output: &Path,
) -> Result<(), Box<dyn std::error::Error>> {
    let data = std::fs::read(path)?;
    let doc = djvu_rs::djvu_document::DjVuDocument::parse(&data)?;
    let mut opts = djvu_rs::pdf::PdfOptions::default();
    if let Some(dpi) = dpi {
        opts = opts.with_dpi(dpi);
    }
    // Stream straight to a sibling temp file (#606), then atomically commit
    // only a complete PDF — the whole document is never buffered.
    write_atomic_with(output, |file| {
        let mut writer = std::io::BufWriter::new(file);
        djvu_rs::pdf::djvu_to_pdf_writer(&doc, &opts, &mut writer)?;
        use std::io::Write;
        writer.flush()?;
        writer
            .into_inner()
            .map_err(|error| error.into_error())?
            .sync_all()?;
        Ok(())
    })
}

#[cfg(feature = "epub")]
pub(super) fn render_epub_structured(
    path: &Path,
    dpi: Option<u32>,
    output: &Path,
) -> Result<(), Box<dyn std::error::Error>> {
    let data = std::fs::read(path)?;
    let doc = djvu_rs::djvu_document::DjVuDocument::parse(&data)?;
    let mut opts = djvu_rs::epub::EpubOptions::default();
    if let Some(dpi) = dpi {
        opts = opts.with_dpi(dpi);
    }
    // Stream straight to a sibling temp file, then atomically commit only a
    // complete EPUB — the whole document is never buffered.
    write_atomic_with(output, |file| {
        let mut writer = std::io::BufWriter::new(file);
        djvu_rs::epub::djvu_to_epub_writer(&doc, &opts, &mut writer)?;
        use std::io::Write;
        writer.flush()?;
        writer
            .into_inner()
            .map_err(|error| error.into_error())?
            .sync_all()?;
        Ok(())
    })
}

pub(super) fn render_cbz(
    path: &Path,
    page: usize,
    all: bool,
    dpi: u32,
    count: usize,
    rotate: djvu_rs::djvu_render::UserRotation,
    output: &Path,
) -> Result<(), Box<dyn std::error::Error>> {
    let pages = if all {
        None
    } else {
        Some(vec![page_idx(page, count)?])
    };

    let data = std::fs::read(path)?;
    let doc = djvu_rs::djvu_document::DjVuDocument::parse(&data)?;
    let opts = djvu_rs::cbz::CbzOptions::default()
        .with_dpi(dpi)
        .with_rotation(rotate)
        .with_pages(pages);

    write_atomic_with(output, |file| {
        djvu_rs::cbz::djvu_to_cbz_writer(&doc, &opts, &file)?;
        file.sync_all()?;
        Ok(())
    })
}

/// Parallel PNG rendering: renders all pages concurrently using rayon, then
/// writes PNGs sequentially.
#[cfg(feature = "parallel")]
pub(super) fn render_png_parallel(
    path: &Path,
    dpi: u32,
    rotate: djvu_rs::djvu_render::UserRotation,
    output: &Path,
) -> Result<(), Box<dyn std::error::Error>> {
    let data = std::fs::read(path)?;
    let doc = djvu_rs::djvu_document::DjVuDocument::parse(&data)?;
    std::fs::create_dir_all(output)?;

    let pixmaps = djvu_rs::djvu_render::render_pages_parallel(&doc, dpi);

    for (i, result) in pixmaps.into_iter().enumerate() {
        let pixmap = apply_user_rotation(result?, rotate);
        let out = output.join(format!("page_{:04}.png", i + 1));
        let file = std::fs::File::create(&out)?;
        let mut writer = std::io::BufWriter::new(file);
        encode_png(&mut writer, pixmap.width, pixmap.height, &pixmap.data)?;
    }

    Ok(())
}

pub(super) fn render_page_png(
    doc: &Document,
    idx: usize,
    dpi: u32,
    rotate: djvu_rs::djvu_render::UserRotation,
    permissive: bool,
    out: &Path,
    pixmap: &mut djvu_rs::Pixmap,
) -> Result<(), Box<dyn std::error::Error>> {
    let page = doc.page(idx)?;
    // 0 is the page's own resolution, as in the PDF, EPUB and CBZ writers.
    let dpi = if dpi == 0 { u32::from(page.dpi()) } else { dpi };
    let (w, h) = page.size_at_dpi(dpi as f32);
    // Strict unless the user opted in: a conversion tool must not turn a
    // damaged page into a partial image without being asked (#1051).
    let options = page.options_for_size(w, h).with_permissive(permissive);
    djvu_rs::djvu_render::RenderRequest::new(options)
        .pixmap_into(doc.inner().page(idx)?, pixmap)?;
    let rotated;
    let pixmap = if matches!(rotate, djvu_rs::djvu_render::UserRotation::None) {
        &*pixmap
    } else {
        rotated = apply_user_rotation(std::mem::take(pixmap), rotate);
        &rotated
    };
    let file = std::fs::File::create(out)?;
    let mut writer = std::io::BufWriter::new(file);
    encode_png(&mut writer, pixmap.width, pixmap.height, &pixmap.data)?;
    Ok(())
}

pub(super) fn encode_png(
    out: &mut impl std::io::Write,
    width: u32,
    height: u32,
    rgba: &[u8],
) -> Result<(), Box<dyn std::error::Error>> {
    let mut encoder = png::Encoder::new(out, width, height);
    encoder.set_color(png::ColorType::Rgba);
    encoder.set_depth(png::BitDepth::Eight);
    let mut writer = encoder.write_header()?;
    writer.write_image_data(rgba)?;
    Ok(())
}
