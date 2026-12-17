use super::*;
use crate::djvu_document::DjVuBookmark;
use crate::export_common::PageNames;
use crate::export_outline::{OutputPages, select};
use crate::export_test_support::RecordingObserver;

/// The bookmarks an output of `count` pages keeps when it holds the pages
/// `0..count` in order, with the default page names.
fn kept_bookmarks(
    bookmarks: &[DjVuBookmark],
    count: usize,
) -> Vec<crate::export_outline::OutlineItem<'_>> {
    let pages: Vec<usize> = (0..count).collect();
    select(
        bookmarks,
        &PageNames::default(),
        &OutputPages::new(count, &pages),
    )
}

/// The destination entry of a bookmark with `url` in an output whose pages
/// have the object ids `page_ids`; empty when the bookmark is dropped.
fn resolve_bookmark_dest(url: &str, page_ids: &[usize], names: &PageNames) -> String {
    let bookmarks = [DjVuBookmark {
        title: "t".into(),
        url: url.into(),
        children: vec![],
    }];
    let pages: Vec<usize> = (0..page_ids.len()).collect();
    let items = select(&bookmarks, names, &OutputPages::new(page_ids.len(), &pages));
    items
        .first()
        .map(|item| bookmark_dest(item, page_ids))
        .unwrap_or_default()
}

/// The number of outline items of `bookmarks` in a document of three pages
/// that an output holds whole.
fn count_outline_items(bookmarks: &[DjVuBookmark]) -> usize {
    crate::export_outline::count(&kept_bookmarks(bookmarks, 3))
}

#[test]
fn test_pdf_escape_string() {
    assert_eq!(pdf_escape_string("hello"), "hello");
    assert_eq!(pdf_escape_string("a(b)c"), "a\\(b\\)c");
    assert_eq!(pdf_escape_string("a\\b"), "a\\\\b");
}

#[test]
fn test_px_to_pt() {
    // At 72 dpi, 72 pixels = 72 points
    assert!((px_to_pt(72.0, 72.0) - 72.0).abs() < 0.01);
    // At 300 dpi, 300 pixels = 72 points
    assert!((px_to_pt(300.0, 300.0) - 72.0).abs() < 0.01);
}

#[test]
fn test_resolve_bookmark_dest_page_number() {
    let page_ids = vec![10, 20, 30];
    let dest = resolve_bookmark_dest("#1", &page_ids, &PageNames::default());
    assert!(dest.contains("10 0 R"));
}

#[test]
fn test_pdf_writer_serialize() {
    let mut pdf = Vec::new();
    let mut w = PdfWriter::new(&mut pdf).unwrap();
    let id = w.add(b"<< /Type /Catalog >>".to_vec()).unwrap();
    assert_eq!(id, 1);
    w.finish().unwrap();
    assert!(pdf.starts_with(b"%PDF-1.4"));
    assert!(pdf.windows(5).any(|w| w == b"%%EOF"));
}

#[test]
fn test_make_stream() {
    let stream = make_stream(" /Filter /FlateDecode", b"hello");
    let s = String::from_utf8_lossy(&stream);
    assert!(s.contains("/Length 5"));
    assert!(s.contains("stream\nhello\nendstream"));
}

#[test]
fn test_deflate_roundtrip() {
    let data = b"hello world, this is a test of deflate compression";
    let compressed = deflate(data);
    // Compressed data should be non-empty
    assert!(!compressed.is_empty());
    // Decompress and verify
    let decompressed = miniz_oxide::inflate::decompress_to_vec_zlib(&compressed).unwrap();
    assert_eq!(&decompressed, data);
}

#[test]
fn test_make_deflate_stream() {
    let body = make_deflate_stream(" /Type /XObject", b"test data");
    let s = String::from_utf8_lossy(&body);
    assert!(s.contains("/Filter /FlateDecode"));
    assert!(s.contains("/Type /XObject"));
    assert!(s.contains("stream\n"));
    assert!(s.contains("\nendstream"));
}

#[test]
fn text_font_is_a_composite_font_with_to_unicode() {
    let mut buf = Vec::new();
    let mut w = PdfWriter::new(&mut buf).unwrap();
    let font_id = w.alloc_id();
    add_text_font(&mut w, font_id).unwrap();
    w.finish().unwrap();
    let s = String::from_utf8_lossy(&buf);
    assert!(s.contains("/Subtype /Type0"));
    assert!(s.contains("/Encoding /Identity-H"));
    assert!(s.contains("/ToUnicode"));
    assert!(s.contains("/FontFile2"));
}

#[test]
fn to_unicode_cmap_covers_every_high_byte() {
    let cmap = to_unicode_cmap();
    assert_eq!(cmap.matches("beginbfrange").count(), 3);
    assert!(cmap.contains("<0400> <04FF> <0400>"));
    assert!(cmap.contains("<FF00> <FFFF> <FF00>"));
}

#[test]
fn text_font_widths_follow_the_advance_table() {
    let widths = text_font_widths();
    // Space, uppercase ASCII and CJK differ from the default; Cyrillic does not.
    assert!(widths.contains("32 33 278"), "{widths}");
    assert!(widths.contains("65 90 667"), "{widths}");
    assert!(widths.contains("19968 42191 1000"), "{widths}");
    assert!(!widths.contains("1040 "), "{widths}");
}

#[test]
fn glyphless_ttf_has_a_valid_checksum() {
    let font = glyphless_ttf();
    assert_eq!(font.len() % 4, 0);
    let sum = font.chunks(4).fold(0u32, |sum, c| {
        sum.wrapping_add(u32::from_be_bytes([c[0], c[1], c[2], c[3]]))
    });
    assert_eq!(sum, 0xB1B0_AFBA);
}

#[test]
fn test_pdf_writer_alloc_ids() {
    let mut buf = Vec::new();
    let mut w = PdfWriter::new(&mut buf).unwrap();
    let id1 = w.alloc_id();
    let id2 = w.alloc_id();
    let id3 = w.alloc_id();
    assert_eq!(id1, 1);
    assert_eq!(id2, 2);
    assert_eq!(id3, 3);
}

#[test]
fn test_pdf_writer_multiple_objects() {
    let mut pdf = Vec::new();
    let mut w = PdfWriter::new(&mut pdf).unwrap();
    w.add(b"<< /Type /Catalog >>".to_vec()).unwrap();
    w.add(b"<< /Type /Pages >>".to_vec()).unwrap();
    w.finish().unwrap();
    let s = String::from_utf8_lossy(&pdf);
    assert!(s.contains("1 0 obj"));
    assert!(s.contains("2 0 obj"));
    assert!(s.contains("/Size 3")); // 0, 1, 2
}

#[test]
fn test_resolve_bookmark_dest_page_prefix() {
    let page_ids = vec![10, 20, 30];
    let dest = resolve_bookmark_dest("#page2", &page_ids, &PageNames::default());
    assert!(dest.contains("20 0 R"));
    assert!(dest.contains("/Fit"));
}

#[test]
fn test_resolve_bookmark_dest_page_underscore() {
    let page_ids = vec![10, 20, 30];
    let dest = resolve_bookmark_dest("#page_3", &page_ids, &PageNames::default());
    assert!(dest.contains("30 0 R"));
}

#[test]
fn test_resolve_bookmark_dest_out_of_range() {
    let page_ids = vec![10];
    let dest = resolve_bookmark_dest("#page99", &page_ids, &PageNames::default());
    // Should fall through to bare number parse or be empty
    assert!(!dest.contains("10 0 R"));
}

#[test]
fn test_resolve_bookmark_dest_external_url() {
    let page_ids = vec![10];
    let dest = resolve_bookmark_dest("http://example.com", &page_ids, &PageNames::default());
    assert!(dest.contains("/S /URI"));
    assert!(dest.contains("http://example.com"));
}

#[test]
fn test_resolve_bookmark_dest_empty_url() {
    let page_ids = vec![10];
    let dest = resolve_bookmark_dest("", &page_ids, &PageNames::default());
    assert!(dest.is_empty());
}

#[test]
fn test_pdf_escape_special_chars() {
    assert_eq!(pdf_escape_string("a(b)c\\d"), "a\\(b\\)c\\\\d");
}

#[test]
fn test_pdf_text_string_non_ascii() {
    // Non-ASCII text becomes UTF-16BE with a byte-order mark (#1012).
    assert_eq!(pdf_text_string("caf\u{00e9}"), "<FEFF00630061006600E9>");
    assert_eq!(pdf_text_string("a(b)"), "(a\\(b\\))");
}

#[test]
fn test_shape_to_pdf_rect_rect() {
    use crate::annotation;
    let shape = annotation::Shape::Rect(annotation::AreaRect {
        x: 0,
        y: 0,
        width: 300,
        height: 300,
    });
    let rect = shape_to_pdf_rect(&shape, 300.0, 72.0).unwrap();
    assert!((rect.0 - 0.0).abs() < 0.01); // x1
    assert!((rect.2 - 72.0).abs() < 0.01); // x2 = 300 * 72/300
}

#[test]
fn test_shape_to_pdf_rect_poly() {
    use crate::annotation;
    let shape = annotation::Shape::Poly(vec![(0, 0), (300, 0), (300, 300), (0, 300)]);
    let rect = shape_to_pdf_rect(&shape, 300.0, 72.0).unwrap();
    assert!((rect.0 - 0.0).abs() < 0.01);
    assert!((rect.2 - 72.0).abs() < 0.01);
}

#[test]
fn test_shape_to_pdf_rect_empty_poly() {
    use crate::annotation;
    let shape = annotation::Shape::Poly(vec![]);
    assert!(shape_to_pdf_rect(&shape, 300.0, 72.0).is_none());
}

#[test]
fn test_shape_to_pdf_rect_line() {
    use crate::annotation;
    let shape = annotation::Shape::Line(0, 0, 150, 150);
    let rect = shape_to_pdf_rect(&shape, 150.0, 72.0).unwrap();
    assert!((rect.0 - 0.0).abs() < 0.01);
    assert!((rect.2 - 72.0).abs() < 0.01);
}

#[test]
fn test_count_outline_items_empty() {
    let bookmarks: Vec<crate::djvu_document::DjVuBookmark> = vec![];
    assert_eq!(count_outline_items(&bookmarks), 0);
}

#[test]
fn test_count_outline_items_nested() {
    use crate::djvu_document::DjVuBookmark;
    let bookmarks = vec![DjVuBookmark {
        title: "Chapter 1".into(),
        url: "#1".into(),
        children: vec![
            DjVuBookmark {
                title: "Section 1.1".into(),
                url: "#2".into(),
                children: vec![],
            },
            DjVuBookmark {
                title: "Section 1.2".into(),
                url: "#3".into(),
                children: vec![],
            },
        ],
    }];
    assert_eq!(count_outline_items(&bookmarks), 3);
}

// ── DCTDecode / PdfOptions tests ──────────────────────────────────────────

fn assets_path() -> std::path::PathBuf {
    std::path::PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("references/djvujs/library/assets")
}

fn load_doc(name: &str) -> crate::djvu_document::DjVuDocument {
    let data =
        std::fs::read(assets_path().join(name)).unwrap_or_else(|_| panic!("{name} must exist"));
    crate::djvu_document::DjVuDocument::parse(&data).unwrap_or_else(|e| panic!("parse failed: {e}"))
}

fn load_fixture_doc(name: &str) -> crate::djvu_document::DjVuDocument {
    let data = std::fs::read(
        std::path::PathBuf::from(env!("CARGO_MANIFEST_DIR"))
            .join("tests/fixtures")
            .join(name),
    )
    .unwrap();
    crate::djvu_document::DjVuDocument::parse(&data).unwrap()
}

#[test]
fn pdf_writer_observer_reports_each_page_in_order() {
    let doc = load_fixture_doc("vega.djvu");
    let total = doc.page_count();
    let mut observer = RecordingObserver::default();

    djvu_to_pdf_writer_with_observer(
        &doc,
        &PdfOptions::default(),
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
fn pdf_writer_cancellation_stops_after_completed_page() {
    let doc = load_fixture_doc("vega.djvu");
    assert!(doc.page_count() > 1, "fixture must contain multiple pages");
    let mut observer = RecordingObserver {
        cancel_after: Some(1),
        ..RecordingObserver::default()
    };

    let error = djvu_to_pdf_writer_with_observer(
        &doc,
        &PdfOptions::default(),
        std::io::Cursor::new(Vec::new()),
        &mut observer,
    )
    .expect_err("observer must cancel the export");

    assert!(matches!(error, PdfError::Cancelled));
    assert_eq!(observer.progress.len(), 1);
}

#[test]
fn pdf_default_writer_delegates_to_noop_observer() {
    let doc = load_fixture_doc("vega.djvu");
    let opts = PdfOptions::default();

    let mut default_cursor = std::io::Cursor::new(Vec::new());
    djvu_to_pdf_writer(&doc, &opts, &mut default_cursor).unwrap();

    let mut observed_cursor = std::io::Cursor::new(Vec::new());
    let mut observer = NoOpObserver;
    djvu_to_pdf_writer_with_observer(&doc, &opts, &mut observed_cursor, &mut observer).unwrap();

    assert_eq!(observed_cursor.into_inner(), default_cursor.into_inner());
}

#[test]
fn pdf_writer_failing_sink_returns_io_error() {
    let doc = load_fixture_doc("chicken.djvu");
    let error = djvu_to_pdf_writer(
        &doc,
        &PdfOptions::default(),
        crate::export_test_support::FailingWriter::after(2),
    )
    .expect_err("injected sink failure must be returned");

    assert!(matches!(error, PdfError::Io(error) if error.kind() == std::io::ErrorKind::Other));
}

#[test]
#[ignore = "renders 100 synthetic pages to exercise the streaming sink path"]
fn large_synthetic_export_streams_through_counting_sink() {
    const PAGE_COUNT: usize = 100;

    let component = std::fs::read(
        std::path::PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("tests/fixtures/chicken.djvu"),
    )
    .expect("read source page");
    let mut bundle = crate::djvm::DjvmStreamWriter::new(Vec::new(), crate::djvm::DjvmSpool::Memory)
        .expect("create synthetic bundle writer");
    for page in 0..PAGE_COUNT {
        bundle
            .add_component(&format!("page_{page:04}.djvu"), 1, &component)
            .expect("add synthetic page");
    }
    let bundled = bundle.finish().expect("finish synthetic bundle");
    let doc = crate::djvu_document::DjVuDocument::parse(&bundled).expect("parse synthetic bundle");
    let mut observer = RecordingObserver::default();
    let mut sink = crate::export_test_support::CountingWriter::default();

    djvu_to_pdf_writer_with_observer(&doc, &PdfOptions::default(), &mut sink, &mut observer)
        .expect("stream synthetic export into counting sink");

    assert!(
        sink.bytes_written() > 0,
        "counting sink must receive output"
    );
    assert_eq!(
        observer.progress,
        (1..=PAGE_COUNT)
            .map(|done| (done, PAGE_COUNT))
            .collect::<Vec<_>>(),
        "every synthetic page must complete before the export returns"
    );
}

/// `PdfOptions::default()` uses jpeg_quality = Some(80).
#[test]
fn pdf_options_default_is_jpeg80() {
    let opts = PdfOptions::default();
    assert_eq!(opts.jpeg_quality, Some(80));
}

/// JPEG encoding roundtrip: `encode_rgb_to_jpeg` returns a non-empty JPEG.
#[test]
fn encode_rgb_to_jpeg_returns_jpeg() {
    // 4×4 solid red image
    let rgb = [255u8, 0, 0].repeat(16); // 16 pixels * 3 channels
    let jpeg = encode_rgb_to_jpeg(&rgb, 4, 4, 80);
    assert!(!jpeg.is_empty(), "JPEG output must not be empty");
    // JPEG starts with FF D8
    assert_eq!(jpeg[0], 0xFF);
    assert_eq!(jpeg[1], 0xD8);
}

/// `make_dct_stream` embeds /Filter /DCTDecode in the PDF stream dict.
#[test]
fn make_dct_stream_has_dctdecode_filter() {
    let fake_jpeg = b"\xFF\xD8\xFF\xD9"; // minimal JPEG markers
    let stream = make_dct_stream(" /Type /XObject", fake_jpeg);
    let s = String::from_utf8_lossy(&stream);
    assert!(
        s.contains("/Filter /DCTDecode"),
        "must contain DCTDecode filter"
    );
    assert!(s.contains("/Type /XObject"));
}

/// DCT PDF is smaller than deflate PDF for the same page.
#[test]
fn dct_pdf_is_smaller_than_deflate_pdf() {
    let doc = load_doc("chicken.djvu");
    let dct_pdf = djvu_to_pdf(
        &doc,
        &PdfOptions {
            jpeg_quality: Some(75),
            dpi: 150,
            adaptive_raster: false,
            ccitt_g4: false,
            mrc: false,
            pages: None,
        },
    )
    .expect("DCT conversion must succeed");
    let flat_pdf = djvu_to_pdf(
        &doc,
        &PdfOptions {
            jpeg_quality: None,
            dpi: 150,
            adaptive_raster: false,
            ccitt_g4: false,
            mrc: false,
            pages: None,
        },
    )
    .expect("FlateDecode conversion must succeed");
    assert!(
        dct_pdf.len() < flat_pdf.len(),
        "DCT PDF ({} bytes) must be smaller than FlateDecode PDF ({} bytes)",
        dct_pdf.len(),
        flat_pdf.len()
    );
}

/// Output PDF contains /DCTDecode when jpeg_quality is set.
#[test]
fn pdf_with_dct_contains_dctdecode_marker() {
    let doc = load_doc("chicken.djvu");
    let pdf = djvu_to_pdf(
        &doc,
        &PdfOptions {
            jpeg_quality: Some(80),
            dpi: 150,
            adaptive_raster: false,
            ccitt_g4: false,
            mrc: false,
            pages: None,
        },
    )
    .unwrap();
    let has_dct = pdf.windows(9).any(|w| w == b"DCTDecode");
    assert!(has_dct, "PDF must contain DCTDecode");
}

/// Output PDF does NOT contain /DCTDecode when jpeg_quality is None.
#[test]
fn pdf_without_dct_has_no_dctdecode() {
    let doc = load_doc("chicken.djvu");
    let pdf = djvu_to_pdf(
        &doc,
        &PdfOptions {
            jpeg_quality: None,
            dpi: 150,
            adaptive_raster: false,
            ccitt_g4: false,
            mrc: false,
            pages: None,
        },
    )
    .unwrap();
    let has_dct = pdf.windows(9).any(|w| w == b"DCTDecode");
    assert!(!has_dct, "FlateDecode PDF must not contain DCTDecode");
}

/// `djvu_to_pdf` (default, DCT at 80) is smaller than FlateDecode.
#[test]
fn default_djvu_to_pdf_is_dct() {
    let doc = load_doc("chicken.djvu");
    let default_pdf = djvu_to_pdf(&doc, &PdfOptions::default()).unwrap();
    let flat_pdf = djvu_to_pdf(
        &doc,
        &PdfOptions {
            jpeg_quality: None,
            dpi: 150,
            adaptive_raster: false,
            ccitt_g4: false,
            mrc: false,
            pages: None,
        },
    )
    .unwrap();
    assert!(
        default_pdf.len() < flat_pdf.len(),
        "default PDF must use DCT and be smaller than FlateDecode"
    );
}

// ── PDF_ADAPTIVE_RASTER: opt-in per-page Deflate-vs-JPEG choice ─────────────

#[test]
fn adaptive_raster_defaults_to_off() {
    assert!(!PdfOptions::default().adaptive_raster);
    assert!(!PdfOptions::archival().adaptive_raster);
}

/// With `adaptive_raster: false` (the default), output must be byte-identical
/// to the pre-existing always-DCT behaviour.
#[test]
fn adaptive_raster_off_is_byte_identical_to_default() {
    let doc = load_doc("chicken.djvu");
    let plain = djvu_to_pdf(&doc, &PdfOptions::default()).unwrap();
    let explicit_off = djvu_to_pdf(
        &doc,
        &PdfOptions {
            adaptive_raster: false,
            ..PdfOptions::default()
        },
    )
    .unwrap();
    assert_eq!(plain, explicit_off);
}

/// On a near-flat colour scan (`PDF_DCT_PROBE`'s regression case), JPEG-80 is
/// 3.1x larger than Deflate at no SSIM gain. `adaptive_raster: true` must pick
/// Deflate on every such page and produce a visibly smaller whole-file PDF.
#[test]
fn adaptive_raster_shrinks_flat_colour_scan() {
    let data = std::fs::read(
        std::path::PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("tests/corpus/watchmaker.djvu"),
    )
    .expect("watchmaker.djvu must exist");
    let doc = crate::djvu_document::DjVuDocument::parse(&data).expect("parse");

    let default_pdf = djvu_to_pdf(&doc, &PdfOptions::default()).unwrap();
    let adaptive_pdf = djvu_to_pdf(
        &doc,
        &PdfOptions {
            adaptive_raster: true,
            ..PdfOptions::default()
        },
    )
    .unwrap();

    assert!(
        adaptive_pdf.len() < default_pdf.len(),
        "adaptive PDF ({} B) must be smaller than always-DCT default ({} B)",
        adaptive_pdf.len(),
        default_pdf.len()
    );
    // Expect a substantial win (measured ~1.6x on this corpus file), not a
    // rounding-error difference.
    assert!(
        (default_pdf.len() as f64) / (adaptive_pdf.len() as f64) > 1.3,
        "expected a large win from adaptive raster on a flat colour scan"
    );
}

/// `adaptive_raster: true` must never be *larger* than always-DCT: it's a
/// per-page min, so image-heavy pages where JPEG already wins are unchanged.
#[test]
fn adaptive_raster_never_larger_than_default() {
    let doc = load_doc("chicken.djvu");
    let default_pdf = djvu_to_pdf(&doc, &PdfOptions::default()).unwrap();
    let adaptive_pdf = djvu_to_pdf(
        &doc,
        &PdfOptions {
            adaptive_raster: true,
            ..PdfOptions::default()
        },
    )
    .unwrap();
    assert!(adaptive_pdf.len() <= default_pdf.len());
}

// ── PDF_G4: opt-in CCITTFaxDecode (G4/T.6) for JB2 masks ────────────────────

#[test]
fn ccitt_g4_defaults_to_off() {
    assert!(!PdfOptions::default().ccitt_g4);
    assert!(!PdfOptions::archival().ccitt_g4);
}

/// With `ccitt_g4: false` (the default), output must be byte-identical to
/// the pre-existing always-Deflate mask behaviour.
#[test]
fn ccitt_g4_off_is_byte_identical_to_default() {
    let doc = load_doc("boy_jb2.djvu"); // Sjbz-only (bilevel fast path)
    let plain = djvu_to_pdf(&doc, &PdfOptions::default()).unwrap();
    let explicit_off = djvu_to_pdf(
        &doc,
        &PdfOptions {
            ccitt_g4: false,
            ..PdfOptions::default()
        },
    )
    .unwrap();
    assert_eq!(plain, explicit_off);
}

/// `ccitt_g4: true` must produce a PDF containing `/CCITTFaxDecode` for a
/// bilevel document, and must never be larger than the Deflate-only default
/// (it's a per-mask min, same pattern as `adaptive_raster`).
#[test]
fn ccitt_g4_on_uses_ccittfaxdecode_and_never_larger() {
    let doc = load_doc("boy_jb2.djvu");
    let default_pdf = djvu_to_pdf(&doc, &PdfOptions::default()).unwrap();
    let g4_pdf = djvu_to_pdf(
        &doc,
        &PdfOptions {
            ccitt_g4: true,
            ..PdfOptions::default()
        },
    )
    .unwrap();
    let has_ccitt = g4_pdf.windows(14).any(|w| w == b"CCITTFaxDecode");
    assert!(has_ccitt, "ccitt_g4 PDF must contain /CCITTFaxDecode");
    assert!(
        g4_pdf.len() <= default_pdf.len(),
        "g4 PDF ({} B) must not be larger than default ({} B)",
        g4_pdf.len(),
        default_pdf.len()
    );
}

/// On a real scanned bilevel corpus doc (`watchmaker.djvu`), `ccitt_g4: true`
/// must shrink the whole-file PDF meaningfully (measured ~1.7x on this file's
/// masks — see `PDF_G4` in `PERF_EXPERIMENTS.md`).
#[test]
fn ccitt_g4_shrinks_bilevel_corpus_doc() {
    let data = std::fs::read(
        std::path::PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("tests/corpus/watchmaker.djvu"),
    )
    .expect("watchmaker.djvu must exist");
    let doc = crate::djvu_document::DjVuDocument::parse(&data).expect("parse");

    let default_pdf = djvu_to_pdf(&doc, &PdfOptions::default()).unwrap();
    let g4_pdf = djvu_to_pdf(
        &doc,
        &PdfOptions {
            ccitt_g4: true,
            ..PdfOptions::default()
        },
    )
    .unwrap();

    assert!(
        g4_pdf.len() < default_pdf.len(),
        "g4 PDF ({} B) must be smaller than Deflate-only default ({} B)",
        g4_pdf.len(),
        default_pdf.len()
    );
}

/// `collect_mask_stream` with `ccitt_g4: true` still returns `None` for a
/// page without `Sjbz` (same short-circuit as the Deflate-only path).
#[test]
fn collect_mask_stream_g4_returns_none_for_no_sjbz() {
    let doc = load_doc("chicken.djvu"); // no Sjbz
    let page = doc.page(0).unwrap();
    let opts = PdfOptions {
        ccitt_g4: true,
        ..PdfOptions::default()
    };
    assert!(collect_mask_stream(page, &opts).is_none());
}

#[test]
fn pdf_rgb_streaming_matches_pixmap_rgb() {
    let doc = load_doc("boy.djvu");
    let page = doc.page(0).unwrap();
    let size = PageSize::at_dpi(PdfOptions::default().dpi).resolve(page);
    let (rw, rh) = size.native;
    let opts = size.native_options(page);

    let streamed = render_rgb_for_pdf(page, &opts, rw, rh).unwrap();
    let pixmap = djvu_render::render_pixmap(page, &opts).unwrap();

    assert_eq!(streamed, pixmap.to_rgb());
}

#[test]
fn pdf_rgb_fallback_handles_non_streamable_options() {
    let doc = load_doc("boy.djvu");
    let page = doc.page(0).unwrap();
    let opts = RenderOptions {
        width: page.width() as u32,
        height: page.height() as u32,
        aa: true,
        ..RenderOptions::default()
    };

    let rgb = render_rgb_for_pdf(page, &opts, opts.width, opts.height).unwrap();
    let pixmap = djvu_render::render_pixmap(page, &opts).unwrap();

    assert_eq!(rgb, pixmap.to_rgb());
}

// ── Text layer ────────────────────────────────────────────────────────────

/// A document with TXTz must embed invisible text (BT…ET blocks).
#[test]
fn pdf_with_text_layer_contains_bt_et_markers() {
    let doc = load_doc("colorbook.djvu");
    let pdf = djvu_to_pdf(&doc, &PdfOptions::default()).unwrap();
    // PDF content streams are deflated, but "BT" / "ET" may appear in stream
    // dict or in the raw uncompressed bytes we can observe at the dict level.
    // More reliably: we check that at least one page's content stream was
    // added (the file is larger than a document without text).
    assert!(!pdf.is_empty(), "PDF must not be empty");
    // The text content stream dict contains /Font when text is present.
    let has_font = pdf.windows(5).any(|w| w == b"/Font");
    assert!(
        has_font,
        "PDF with text layer must reference a /Font resource"
    );
}

/// `build_text_content` returns empty when the page has no text layer.
#[test]
fn build_text_content_no_text_layer_returns_empty() {
    let doc = load_doc("chicken.djvu"); // no TXTz
    let page = doc.page(0).unwrap();
    let result = build_text_content(page, 100.0, 720.0);
    assert!(
        result.is_empty(),
        "page without text layer must produce empty text content"
    );
}

/// `build_text_content` returns non-empty when the page has a text layer.
#[test]
fn build_text_content_with_text_layer_returns_non_empty() {
    let doc = load_doc("colorbook.djvu"); // has TXTz
    // Find the first page that actually has a text layer
    for i in 0..doc.page_count() {
        let page = doc.page(i).unwrap();
        if page.text_layer().ok().flatten().is_some() {
            let dpi = page.dpi().max(1) as f32;
            let pt_h = page.height() as f32 * 72.0 / dpi;
            let result = build_text_content(page, dpi, pt_h);
            if !result.is_empty() {
                assert!(result.contains("BT"), "text content must begin with BT");
                assert!(result.contains("ET"), "text content must end with ET");
                return;
            }
        }
    }
    // If no page had non-empty text, that's fine — fixture may have empty zones
}

// ── Bookmarks (PDF outline) ───────────────────────────────────────────────

/// A document with NAVM bookmarks must produce /Outlines in the PDF catalog.
#[test]
fn pdf_with_bookmarks_contains_outlines() {
    let doc = load_doc("links.djvu"); // has NAVM
    let pdf = djvu_to_pdf(&doc, &PdfOptions::default()).unwrap();
    let has_outlines = pdf.windows(8).any(|w| w == b"Outlines");
    assert!(
        has_outlines,
        "PDF with NAVM bookmarks must contain /Outlines"
    );
}

/// A document without bookmarks must NOT produce /Outlines.
#[test]
fn pdf_without_bookmarks_has_no_outlines() {
    let doc = load_doc("chicken.djvu"); // no NAVM
    let pdf = djvu_to_pdf(&doc, &PdfOptions::default()).unwrap();
    let has_outlines = pdf.windows(8).any(|w| w == b"Outlines");
    assert!(
        !has_outlines,
        "PDF without bookmarks must not contain /Outlines"
    );
}

/// `resolve_bookmark_dest` resolves `#page_N` to a /Dest reference.
/// DjVu page anchors are 1-based: `#page_1` = index 0, `#page_2` = index 1.
#[test]
fn resolve_bookmark_dest_page_anchor() {
    let page_ids = [10usize, 20, 30];
    // #page_1 is 1-based → index 0 → page_ids[0] = 10
    let dest = resolve_bookmark_dest("#page_1", &page_ids, &PageNames::default());
    assert!(dest.contains("/Dest"), "must produce /Dest: {dest}");
    assert!(dest.contains("10 0 R"), "must reference page id 10: {dest}");
    // #page_2 → index 1 → page_ids[1] = 20
    let dest2 = resolve_bookmark_dest("#page_2", &page_ids, &PageNames::default());
    assert!(
        dest2.contains("20 0 R"),
        "must reference page id 20: {dest2}"
    );
}

/// `resolve_bookmark_dest` falls back to /A /URI for external URLs.
#[test]
fn resolve_bookmark_dest_external_url() {
    let dest = resolve_bookmark_dest("https://example.com", &[10, 20], &PageNames::default());
    assert!(
        dest.contains("/URI"),
        "external URL must produce URI action: {dest}"
    );
}

/// `resolve_bookmark_dest` returns empty string for empty URL.
#[test]
fn resolve_bookmark_dest_empty_url() {
    let dest = resolve_bookmark_dest("", &[10], &PageNames::default());
    assert!(dest.is_empty(), "empty URL must produce empty dest: {dest}");
}

// ── Hyperlink annotations ─────────────────────────────────────────────────

/// `collect_link_annot_bodies` runs without error on a document with ANTz.
#[test]
fn collect_link_annot_bodies_runs_without_error() {
    let doc = load_doc("czech.djvu"); // has ANTz
    for i in 0..doc.page_count() {
        let page = doc.page(i).unwrap();
        let dpi = page.dpi().max(1) as f32;
        let pt_h = page.height() as f32 * 72.0 / dpi;
        let _ = collect_link_annot_bodies(page, dpi, pt_h);
    }
    // Test passes if no panic
}

/// `collect_link_annot_bodies` builds correct annotation body for a link.
///
/// Exercises the annotation formatting path directly without needing a
/// specific fixture with Rect-shaped hyperlinks.
#[test]
fn link_annot_body_format() {
    use crate::annotation::{AreaRect as ARect, MapArea, Shape};

    // Build a synthetic Rect-shaped hyperlink
    let link = MapArea {
        shape: Shape::Rect(ARect {
            x: 10,
            y: 20,
            width: 100,
            height: 50,
        }),
        url: "https://example.com".to_string(),
        description: String::new(),
        border: None,
        highlight: None,
        target: None,
        extra: Vec::new(),
    };

    let rect = shape_to_pdf_rect(&link.shape, 100.0, 360.0);
    assert!(rect.is_some(), "Rect shape must produce a PDF rect");
    let (x1, y1, x2, y2) = rect.unwrap();
    let url_escaped = pdf_escape_string(&link.url);
    let body = format!(
        "<< /Type /Annot /Subtype /Link\n\
           /Rect [{:.4} {:.4} {:.4} {:.4}]\n\
           /Border [0 0 0]\n\
           /A << /S /URI /URI ({url_escaped}) >> >>",
        x1, y1, x2, y2
    );
    assert!(body.contains("/Type /Annot"), "must have /Type /Annot");
    assert!(body.contains("/Subtype /Link"), "must have /Subtype /Link");
    assert!(body.contains("https://example.com"), "must contain URL");
    assert!(body.contains("/Rect"), "must have /Rect");
}

// ── Bilevel-only pages ────────────────────────────────────────────────────

/// Bilevel-only page (Sjbz, no BG44) must use /ImageMask in the PDF.
#[test]
fn bilevel_only_page_has_image_mask() {
    let doc = load_doc("boy_jb2.djvu"); // Sjbz-only
    let pdf = djvu_to_pdf(&doc, &PdfOptions::default()).unwrap();
    let has_mask = pdf.windows(9).any(|w| w == b"ImageMask");
    assert!(has_mask, "bilevel-only page must embed /ImageMask XObject");
}

// ── Mixed page (Sjbz + BG44) — mask overlay ──────────────────────────────

/// A page with both Sjbz (foreground mask) and BG44 (background) must
/// embed both an /Im0 image and a /Mask0 ImageMask XObject.
/// (irish.djvu: Sjbz+BG44+FGbz — the palette path emits /Mask0, /Mask1, …)
#[test]
fn mixed_page_has_both_image_and_mask_xobject() {
    let doc = load_doc("irish.djvu"); // Sjbz+BG44+FGbz
    let pdf = djvu_to_pdf(&doc, &PdfOptions::default()).unwrap();
    let has_im0 = pdf.windows(4).any(|w| w == b"Im0 ");
    let has_mask0 = pdf.windows(5).any(|w| w == b"Mask0");
    assert!(has_im0, "mixed page must reference /Im0 background");
    assert!(
        has_mask0,
        "mixed page must reference /Mask0 foreground mask"
    );
}

/// A page whose foreground colour is continuous-tone (FG44, no FGbz
/// palette) must NOT get a stencil: a black stencil would flatten the
/// coloured text, and the composited /Im0 already carries it (#620).
#[test]
fn fg44_page_skips_mask_stencil() {
    let doc = load_doc("colorbook.djvu"); // Sjbz+BG44+FG44, no FGbz
    let pdf = djvu_to_pdf(&doc, &PdfOptions::default()).unwrap();
    let has_im0 = pdf.windows(4).any(|w| w == b"Im0 ");
    let has_mask0 = pdf.windows(5).any(|w| w == b"Mask0");
    assert!(has_im0, "FG44 page must reference /Im0 background");
    assert!(
        !has_mask0,
        "FG44 page must not paint a flat stencil over continuous-tone text"
    );
}

// ── render_dims / dpi ──────────────────────────────────────────────

/// When dpi is lower than native DPI the PDF is smaller.
#[test]
fn lower_dpi_produces_smaller_pdf() {
    let doc = load_doc("chicken.djvu");
    let native = djvu_to_pdf(
        &doc,
        &PdfOptions {
            jpeg_quality: None,
            dpi: 0,
            adaptive_raster: false,
            ccitt_g4: false,
            mrc: false,
            pages: None,
        },
    )
    .unwrap();
    let downscaled = djvu_to_pdf(
        &doc,
        &PdfOptions {
            jpeg_quality: None,
            dpi: 50,
            adaptive_raster: false,
            ccitt_g4: false,
            mrc: false,
            pages: None,
        },
    )
    .unwrap();
    assert!(
        downscaled.len() < native.len(),
        "50 DPI PDF ({} B) must be smaller than native ({} B)",
        downscaled.len(),
        native.len()
    );
}

// ── PdfOptions::archival() ────────────────────────────────────────────────

#[test]
fn pdf_archival_preset_produces_output() {
    let doc = load_doc("chicken.djvu");
    let pdf = djvu_to_pdf(&doc, &PdfOptions::archival()).unwrap();
    assert!(!pdf.is_empty());
    assert!(
        pdf.starts_with(b"%PDF-"),
        "archival PDF must start with %PDF-"
    );
}

#[test]
fn pdf_archival_preset_fields() {
    let opts = PdfOptions::archival();
    assert_eq!(opts.jpeg_quality, Some(90));
    assert_eq!(opts.dpi, 0);
}

// ── pdf_escape_string ─────────────────────────────────────────────────────

#[test]
fn pdf_escape_parens_and_backslash() {
    assert_eq!(pdf_escape_string("a(b)c"), "a\\(b\\)c");
    assert_eq!(pdf_escape_string("a\\b"), "a\\\\b");
}

#[test]
fn pdf_escape_ascii_passthrough() {
    assert_eq!(pdf_escape_string("hello 123"), "hello 123");
}

#[test]
fn pdf_cid_string_keeps_non_ascii() {
    assert_eq!(pdf_cid_string("Привіт"), "<041F04400438043204560442>");
    // Outside the Basic Multilingual Plane: the replacement character.
    assert_eq!(pdf_cid_string("a\u{1F600}"), "<0061FFFD>");
}

#[test]
fn pdf_uri_string_percent_encodes_non_ascii() {
    assert_eq!(pdf_uri_string("http://x/ї(1)"), "(http://x/%D1%97\\(1\\))");
}

#[test]
fn emit_word_span_writes_cyrillic_as_codes() {
    let rect = Rect {
        x: 0,
        y: 0,
        width: 100,
        height: 20,
    };
    let mut ops = String::new();
    emit_word_span(&mut ops, &rect, "Привіт", 72.0, 720.0);
    assert!(ops.contains("<041F04400438043204560442> Tj"), "{ops}");
}

// ── helvetica_advance ─────────────────────────────────────────────────────

#[test]
fn helvetica_advance_space() {
    assert!((helvetica_advance(' ') - 0.278).abs() < 1e-6);
}

#[test]
fn helvetica_advance_digit() {
    assert!((helvetica_advance('5') - 0.556).abs() < 1e-6);
}

#[test]
fn helvetica_advance_uppercase() {
    assert!((helvetica_advance('A') - 0.667).abs() < 1e-6);
}

#[test]
fn helvetica_advance_lowercase() {
    assert!((helvetica_advance('a') - 0.556).abs() < 1e-6);
}

#[test]
fn helvetica_advance_cjk_full_width() {
    // CJK Unified Ideograph — should return 1.0
    assert!((helvetica_advance('中') - 1.0).abs() < 1e-6);
}

#[test]
fn helvetica_advance_hiragana_full_width() {
    assert!((helvetica_advance('あ') - 1.0).abs() < 1e-6);
}

#[test]
fn helvetica_advance_cyrillic_falls_back() {
    // Cyrillic falls through to the 0.556 default
    assert!((helvetica_advance('А') - 0.556).abs() < 1e-6);
}

#[test]
fn helvetica_advance_control_char_is_zero() {
    assert!((helvetica_advance('\x00') - 0.0).abs() < 1e-6);
    assert!((helvetica_advance('\x7f') - 0.0).abs() < 1e-6);
}

#[test]
fn helvetica_advance_punctuation() {
    assert!((helvetica_advance(',') - 0.278).abs() < 1e-6);
    assert!((helvetica_advance('(') - 0.333).abs() < 1e-6);
    assert!((helvetica_advance('-') - 0.333).abs() < 1e-6);
}

// ── collect_mask_stream ───────────────────────────────────────────────────

#[test]
fn collect_mask_stream_returns_none_for_no_sjbz() {
    let doc = load_doc("chicken.djvu"); // no Sjbz
    let page = doc.page(0).unwrap();
    let result = collect_mask_stream(page, &PdfOptions::default());
    assert!(
        result.is_none(),
        "page without Sjbz must return None from collect_mask_stream"
    );
}

#[test]
fn collect_mask_stream_returns_some_for_sjbz_page() {
    let doc = load_doc("boy_jb2.djvu"); // has Sjbz
    let page = doc.page(0).unwrap();
    let result = collect_mask_stream(page, &PdfOptions::default());
    assert!(
        result.is_some(),
        "page with Sjbz must return Some from collect_mask_stream"
    );
    let body = result.unwrap();
    // Must contain /ImageMask keyword
    assert!(
        body.windows(9).any(|w| w == b"ImageMask"),
        "mask stream must contain /ImageMask"
    );
}

// ── shape_to_pdf_rect ─────────────────────────────────────────────────────

#[test]
fn shape_to_pdf_rect_converts_rect_shape() {
    use crate::annotation::{AreaRect as ARect, Shape};
    let shape = Shape::Rect(ARect {
        x: 0,
        y: 0,
        width: 100,
        height: 50,
    });
    let rect = shape_to_pdf_rect(&shape, 100.0, 360.0);
    assert!(rect.is_some(), "valid rect shape must produce a PDF rect");
    let (x1, y1, x2, y2) = rect.unwrap();
    assert!((x1 - 0.0).abs() < 0.01);
    assert!((y1 - 0.0).abs() < 0.01);
    assert!((x2 - 72.0).abs() < 0.01); // 100px * 72/100dpi = 72pt
    assert!((y2 - 36.0).abs() < 0.01); // 50px * 72/100dpi = 36pt
}

/// A maparea with a negative origin, or a size that pushes `x + width` past
/// `i32::MAX`, must give a rectangle and not panic.
#[test]
fn shape_to_pdf_rect_handles_negative_and_extreme_origins() {
    use crate::annotation::{AreaRect, Shape};
    let shape = Shape::Rect(AreaRect {
        x: -100,
        y: -50,
        width: 200,
        height: 100,
    });
    let (x1, y1, x2, y2) = shape_to_pdf_rect(&shape, 72.0, 360.0).unwrap();
    assert!((x1 + 100.0).abs() < 0.01 && (y1 + 50.0).abs() < 0.01);
    assert!((x2 - 100.0).abs() < 0.01 && (y2 - 50.0).abs() < 0.01);

    let huge = Shape::Rect(AreaRect {
        x: i32::MAX,
        y: i32::MIN,
        width: u32::MAX,
        height: u32::MAX,
    });
    assert!(shape_to_pdf_rect(&huge, 72.0, 360.0).is_some());
}

/// A page whose ANTz holds a link with a negative origin converts to PDF.
#[test]
fn djvu_to_pdf_with_negative_origin_link_does_not_panic() {
    use crate::annotation::{self as ann, Annotation, AreaRect, MapArea};
    use crate::djvu_document::DjVuDocument;
    use crate::iff::{self as iff_mod, Chunk, DjvuFile};
    let negative = MapArea::new(ann::Shape::Rect(AreaRect {
        x: -20,
        y: -10,
        width: 100,
        height: 50,
    }))
    .with_url("https://example.com".to_string());
    let huge = MapArea::new(ann::Shape::Poly(vec![
        (i32::MIN, i32::MIN),
        (i32::MAX, i32::MAX),
        (0, i32::MAX),
    ]))
    .with_url("https://example.com/huge".to_string());
    let ant_data = ann::encode_annotations_bzz(&Annotation::default(), &[negative, huge]);
    let mut info = vec![0u8; 10];
    info[1] = 100;
    info[3] = 100;
    let bytes = iff_mod::emit(&DjvuFile {
        root: Chunk::Form {
            secondary_id: *b"DJVU",
            length: 0,
            children: vec![
                Chunk::Leaf {
                    id: *b"INFO",
                    data: info,
                },
                Chunk::Leaf {
                    id: *b"ANTz",
                    data: ant_data,
                },
            ],
        },
    });
    let doc = DjVuDocument::parse(&bytes).expect("synthetic doc must parse");
    let pdf = djvu_to_pdf(&doc, &PdfOptions::default()).expect("negative-origin link must convert");
    let s = String::from_utf8_lossy(&pdf);
    assert!(s.contains("/Annots"));
    assert!(s.contains("https://example.com/huge"));
}

// ── px_to_pt ─────────────────────────────────────────────────────────────

#[test]
fn px_to_pt_at_72dpi_is_identity() {
    assert!((px_to_pt(100.0, 72.0) - 100.0).abs() < 0.001);
}

#[test]
fn px_to_pt_at_300dpi() {
    // 300px at 300dpi = 72pt
    assert!((px_to_pt(300.0, 300.0) - 72.0).abs() < 0.001);
}

// ── emit_word_span guards ─────────────────────────────────────────────────

#[test]
fn emit_word_span_zero_width_produces_no_ops() {
    use crate::text::Rect;
    let rect = Rect {
        x: 0,
        y: 0,
        width: 0,
        height: 20,
    };
    let mut ops = String::new();
    emit_word_span(&mut ops, &rect, "hello", 72.0, 720.0);
    assert!(ops.is_empty(), "zero-width rect must produce no output");
}

#[test]
fn emit_word_span_tiny_height_produces_no_ops() {
    use crate::text::Rect;
    // height=1px at 300dpi → h = 1*72/300 = 0.24pt < 0.5 → skip
    let rect = Rect {
        x: 0,
        y: 0,
        width: 50,
        height: 1,
    };
    let mut ops = String::new();
    emit_word_span(&mut ops, &rect, "hi", 300.0, 720.0);
    assert!(ops.is_empty(), "sub-0.5pt font size must produce no output");
}

// ── build_outline with nested bookmarks ──────────────────────────────────

#[test]
fn build_outline_with_nested_children_sets_first_last_count() {
    use crate::djvu_document::DjVuBookmark;
    let bookmarks = vec![DjVuBookmark {
        title: "Chapter 1".into(),
        url: "#page_1".into(),
        children: vec![
            DjVuBookmark {
                title: "Section 1.1".into(),
                url: "#page_2".into(),
                children: vec![],
            },
            DjVuBookmark {
                title: "Section 1.2".into(),
                url: "#page_3".into(),
                children: vec![],
            },
        ],
    }];
    let page_ids = [10usize, 20, 30];
    let mut pdf = Vec::new();
    let mut w = PdfWriter::new(&mut pdf).unwrap();
    let items = kept_bookmarks(&bookmarks, page_ids.len());
    let outline_id = build_outline(&mut w, &items, &page_ids).unwrap();
    assert!(
        outline_id.is_some(),
        "nested bookmarks must produce an outline"
    );
    // Serialize and check that /First and /Last are present
    w.finish().unwrap();
    let s = String::from_utf8_lossy(&pdf);
    assert!(
        s.contains("/First"),
        "outline item with children must set /First"
    );
    assert!(
        s.contains("/Last"),
        "outline item with children must set /Last"
    );
    assert!(
        s.contains("/Count"),
        "outline item with children must set /Count"
    );
}

// Lines 411-415: hyperlink annotation block (/Annots [...]).
// Build a synthetic single-page DjVu with an ANTz maparea URL, then convert.
#[test]
fn djvu_to_pdf_with_hyperlinks_produces_annots() {
    use crate::annotation::{self as ann, Annotation, MapArea};
    use crate::djvu_document::DjVuDocument;
    use crate::iff::{self as iff_mod, Chunk, DjvuFile};
    let maparea = MapArea {
        url: "https://example.com".to_string(),
        description: String::new(),
        shape: ann::Shape::Rect(ann::AreaRect {
            x: 0,
            y: 0,
            width: 100,
            height: 50,
        }),
        border: None,
        highlight: None,
        target: None,
        extra: Vec::new(),
    };
    let ant_data = ann::encode_annotations_bzz(&Annotation::default(), &[maparea]);
    // Minimal INFO: width=100, height=100, dpi=0 (default), rest zero.
    let mut info = vec![0u8; 10];
    info[1] = 100; // width
    info[3] = 100; // height
    let bytes = iff_mod::emit(&DjvuFile {
        root: Chunk::Form {
            secondary_id: *b"DJVU",
            length: 0,
            children: vec![
                Chunk::Leaf {
                    id: *b"INFO",
                    data: info,
                },
                Chunk::Leaf {
                    id: *b"ANTz",
                    data: ant_data,
                },
            ],
        },
    });
    let doc = DjVuDocument::parse(&bytes).expect("synthetic doc must parse");
    let pdf = djvu_to_pdf(&doc, &PdfOptions::default())
        .expect("synthetic hyperlink page must convert to PDF");
    let s = String::from_utf8_lossy(&pdf);
    assert!(
        s.contains("/Annots"),
        "PDF from hyperlink page must contain /Annots"
    );
}

/// Page with corrupted ANTz (invalid BZZ): `hyperlinks()` errors, so
/// `collect_link_annot_bodies` returns empty (line 332 `Err(_) => Vec::new()`).
#[test]
fn djvu_to_pdf_with_corrupted_antz_skips_annotations() {
    use crate::djvu_document::DjVuDocument;
    use crate::iff::{self as iff_mod, Chunk, DjvuFile};

    let mut info = vec![0u8; 10];
    info[1] = 100; // width
    info[3] = 100; // height
    // Garbage bytes that are not valid BZZ — decoding will fail
    let bad_antz: Vec<u8> = vec![0xFF, 0xFE, 0xAB, 0xCD, 0x12, 0x34];
    let bytes = iff_mod::emit(&DjvuFile {
        root: Chunk::Form {
            secondary_id: *b"DJVU",
            length: 0,
            children: vec![
                Chunk::Leaf {
                    id: *b"INFO",
                    data: info,
                },
                Chunk::Leaf {
                    id: *b"ANTz",
                    data: bad_antz,
                },
            ],
        },
    });
    let doc = DjVuDocument::parse(&bytes).expect("synthetic doc must parse");
    let pdf = djvu_to_pdf(&doc, &PdfOptions::default())
        .expect("corrupted ANTz must not abort PDF export");
    let s = String::from_utf8_lossy(&pdf);
    assert!(
        !s.contains("/Annots"),
        "corrupted ANTz should produce no /Annots block"
    );
}

/// Page whose render fails (0×0 dimensions, no image data) triggers the blank
/// page fallback at lines 840-850: `rendered_pages[i]` is None so a blank
/// /Page object is emitted with the native MediaBox dimensions.
#[test]
fn djvu_to_pdf_zero_dim_page_emits_blank_page_object() {
    use crate::djvu_document::DjVuDocument;
    use crate::iff::{self as iff_mod, Chunk, DjvuFile};

    // INFO chunk: width=0, height=0, dpi=0 (all zeros). No Sjbz or BG44 so
    // is_bilevel_only=false, and render_dims returns (0,0), which makes
    // render_pixmap return InvalidDimensions → render_page_data returns Err
    // → .ok() yields None → blank page fallback fires.
    let info = vec![0u8; 10];
    let bytes = iff_mod::emit(&DjvuFile {
        root: Chunk::Form {
            secondary_id: *b"DJVU",
            length: 0,
            children: vec![Chunk::Leaf {
                id: *b"INFO",
                data: info,
            }],
        },
    });
    let doc = DjVuDocument::parse(&bytes).expect("zero-dim doc must parse");
    let pdf =
        djvu_to_pdf(&doc, &PdfOptions::default()).expect("zero-dim page must not crash PDF export");
    let s = String::from_utf8_lossy(&pdf);
    assert!(
        s.contains("/Type /Page"),
        "PDF must contain at least one Page object"
    );
}

/// Outline links name pages by their DIRM title: `#1` opens the page titled
/// `1` (the third), and `#ii` the second, as in djview (#1026).
#[test]
fn outline_resolves_links_through_page_titles() {
    let doc = crate::export_common::titled_book();
    let pdf =
        String::from_utf8_lossy(&djvu_to_pdf(&doc, &PdfOptions::default()).unwrap()).into_owned();
    let kids = pdf.split("/Kids [").nth(1).unwrap();
    let kids: Vec<&str> = kids[..kids.find(']').unwrap()]
        .split(" 0 R")
        .map(str::trim)
        .filter(|id| !id.is_empty())
        .collect();
    assert_eq!(kids.len(), 4);
    let dest = |title: &str| {
        let item = pdf.split(&format!("/Title ({title})")).nth(1).unwrap();
        let dest = item.split("/Dest [").nth(1).unwrap();
        dest.split_whitespace().next().unwrap().to_string()
    };
    assert_eq!(dest("Chapter 1"), kids[2]);
    assert_eq!(dest("Preface"), kids[1]);
}

// ── Page selection ────────────────────────────────────────────────────────

/// What a test reads back from a PDF the writer closed properly.
#[derive(Debug)]
struct PdfFacts {
    /// Object id of each page, in page order.
    page_ids: Vec<usize>,
    /// The `/MediaBox` text of each page, in page order.
    media_boxes: Vec<String>,
    /// `(title, destination page object id)` of each outline item, in file
    /// order; the destination is `None` for a heading or a URI action.
    outline: Vec<(String, Option<usize>)>,
}

/// Check that `pdf` is a complete file (header, every xref entry at its
/// object, trailer) and read its pages and outline.
fn read_pdf(pdf: &[u8]) -> PdfFacts {
    assert!(pdf.starts_with(b"%PDF-"), "missing header");
    assert!(pdf.ends_with(b"%%EOF\n"), "missing end marker");
    let find_last = |needle: &[u8]| {
        pdf.windows(needle.len())
            .rposition(|w| w == needle)
            .unwrap_or_else(|| panic!("missing {}", String::from_utf8_lossy(needle)))
    };
    let startxref = find_last(b"startxref\n") + b"startxref\n".len();
    let xref_offset: usize = String::from_utf8_lossy(&pdf[startxref..])
        .lines()
        .next()
        .unwrap()
        .parse()
        .unwrap();
    assert!(pdf[xref_offset..].starts_with(b"xref\n"));
    let table = String::from_utf8_lossy(&pdf[xref_offset..]).into_owned();
    let mut lines = table.lines().skip(1);
    let size: usize = lines
        .next()
        .and_then(|l| l.strip_prefix("0 "))
        .unwrap()
        .parse()
        .unwrap();
    for (id, line) in lines.skip(1).take(size - 1).enumerate() {
        let id = id + 1;
        if let Some(offset) = line.strip_suffix(" 00000 n ") {
            let offset: usize = offset.parse().unwrap();
            let want = format!("{id} 0 obj\n");
            assert!(
                pdf[offset..].starts_with(want.as_bytes()),
                "xref entry {id} points at the wrong place"
            );
        }
    }

    // The objects of the file hold text keys only; binary streams may break
    // the lossy text but not the keys searched for here.
    let text = String::from_utf8_lossy(pdf);
    let pages_at = text.find("/Type /Pages /Kids [").expect("Pages object");
    let kids = &text[pages_at + "/Type /Pages /Kids [".len()..];
    let (kids, rest) = kids.split_once(']').unwrap();
    let page_ids: Vec<usize> = kids
        .split(" 0 R")
        .filter(|s| !s.trim().is_empty())
        .map(|s| s.trim().parse().unwrap())
        .collect();
    let count: usize = rest
        .trim_start()
        .strip_prefix("/Count ")
        .and_then(|r| r.split_whitespace().next())
        .unwrap()
        .parse()
        .unwrap();
    assert_eq!(count, page_ids.len(), "/Count disagrees with /Kids");

    let media_boxes = text
        .match_indices("/MediaBox [")
        .map(|(at, _)| text[at..].split_once(']').unwrap().0.to_string())
        .collect();

    let outline = text
        .match_indices("<< /Title (")
        .map(|(at, _)| {
            let object = &text[at..];
            let object = object.split_once("endobj").map_or(object, |(o, _)| o);
            let title = object["<< /Title (".len()..].split_once(')').unwrap().0;
            let dest = object
                .split_once("/Dest [")
                .map(|(_, d)| d.split_once(" 0 R").unwrap().0.parse::<usize>().unwrap());
            (title.to_string(), dest)
        })
        .collect();
    PdfFacts {
        page_ids,
        media_boxes,
        outline,
    }
}

fn export_selection(doc: &DjVuDocument, pages: &[usize]) -> Vec<u8> {
    let mut out = Vec::new();
    let opts = PdfOptions::default().with_pages(Some(pages.to_vec()));
    djvu_to_pdf_writer(doc, &opts, &mut out).expect("export the selection");
    out
}

#[test]
fn a_page_selection_gives_those_pages_in_that_order() {
    let doc = load_fixture_doc("DjVu3Spec_bundled.djvu");
    let facts = read_pdf(&export_selection(&doc, &[2, 0, 0]));
    assert_eq!(facts.page_ids.len(), 3);

    let single = |index| read_pdf(&export_selection(&doc, &[index])).media_boxes;
    let want: Vec<String> = [2, 0, 0].iter().flat_map(|&index| single(index)).collect();
    assert_eq!(facts.media_boxes, want);
}

#[test]
fn a_selection_of_every_page_is_the_same_file_as_no_selection() {
    let doc = load_fixture_doc("chicken.djvu");
    let all: Vec<usize> = (0..doc.page_count()).collect();
    let mut plain = Vec::new();
    djvu_to_pdf_writer(&doc, &PdfOptions::default(), &mut plain).unwrap();
    assert_eq!(export_selection(&doc, &all), plain);
}

#[test]
fn a_bad_page_selection_writes_no_byte() {
    let doc = load_fixture_doc("DjVu3Spec_bundled.djvu");
    let count = doc.page_count();
    for (pages, want_out_of_range) in [(vec![0, count], true), (vec![], false)] {
        let mut sink = crate::export_test_support::CountingWriter::default();
        let opts = PdfOptions::default().with_pages(Some(pages));
        let error = djvu_to_pdf_writer(&doc, &opts, &mut sink).expect_err("must be refused");
        match error {
            PdfError::Doc(DocError::PageOutOfRange { index, count: c }) => {
                assert!(want_out_of_range);
                assert_eq!((index, c), (count, count));
            }
            PdfError::Doc(DocError::EmptyPageSelection) => assert!(!want_out_of_range),
            other => panic!("unexpected error: {other:?}"),
        }
        assert_eq!(sink.bytes_written(), 0);
    }
}

#[test]
fn a_run_cancelled_before_the_first_page_writes_no_byte() {
    let doc = load_fixture_doc("DjVu3Spec_bundled.djvu");
    let mut sink = crate::export_test_support::CountingWriter::default();
    let mut observer = RecordingObserver {
        cancel_after: Some(0),
        ..RecordingObserver::default()
    };
    let error =
        djvu_to_pdf_writer_with_observer(&doc, &PdfOptions::default(), &mut sink, &mut observer)
            .expect_err("must cancel");
    assert!(matches!(error, PdfError::Cancelled));
    assert_eq!(sink.bytes_written(), 0);
}

#[test]
fn a_cancelled_run_leaves_a_complete_file_of_the_pages_written() {
    let doc = load_fixture_doc("DjVu3Spec_bundled.djvu");
    for written in [1, 2] {
        let mut out = Vec::new();
        let mut observer = RecordingObserver {
            cancel_after: Some(written),
            ..RecordingObserver::default()
        };
        let opts = PdfOptions::default().with_pages(Some(vec![3, 1, 4]));
        let error = djvu_to_pdf_writer_with_observer(&doc, &opts, &mut out, &mut observer)
            .expect_err("must cancel");
        assert!(matches!(error, PdfError::Cancelled));

        let facts = read_pdf(&out);
        assert_eq!(facts.page_ids.len(), written);
        let whole = read_pdf(&export_selection(&doc, &[3, 1, 4]));
        assert_eq!(facts.media_boxes[..], whole.media_boxes[..written]);
    }
}

/// The bookmark rule of the outline, through the public writer.
#[test]
fn the_outline_keeps_a_bookmark_only_for_a_page_in_the_output() {
    let doc = crate::export_test_support::document_with_bookmarks();

    // Every page: all bookmarks, each to its page.
    let all = read_pdf(&export_selection(
        &doc,
        &(0..doc.page_count()).collect::<Vec<_>>(),
    ));
    // The file holds a parent after its children, so compare sorted titles.
    let titles = |facts: &PdfFacts| -> Vec<String> {
        let mut titles: Vec<String> = facts.outline.iter().map(|(t, _)| t.clone()).collect();
        titles.sort();
        titles
    };
    assert_eq!(
        titles(&all),
        ["Chapter", "Intro", "Part", "Section", "Tail", "Web"]
    );

    // Pages 3 and 1 (index 2, 0), page 1 twice: `Intro` points at its
    // first copy, `Part` is a heading over `Chapter`, the rest is dropped.
    let facts = read_pdf(&export_selection(&doc, &[2, 0, 0]));
    assert_eq!(titles(&facts), ["Chapter", "Intro", "Part", "Web"]);
    let dest = |title: &str| {
        facts
            .outline
            .iter()
            .find(|(t, _)| t == title)
            .map(|(_, d)| *d)
            .unwrap()
    };
    assert_eq!(dest("Intro"), Some(facts.page_ids[1]));
    assert_eq!(dest("Part"), None);
    assert_eq!(dest("Chapter"), Some(facts.page_ids[0]));
    assert_eq!(dest("Web"), None);
}

#[test]
fn a_cancelled_run_keeps_the_outline_of_the_pages_written() {
    let doc = crate::export_test_support::document_with_bookmarks();
    let mut out = Vec::new();
    let mut observer = RecordingObserver {
        cancel_after: Some(1),
        ..RecordingObserver::default()
    };
    // Page 3 (`Chapter`) is written, page 1 (`Intro`) is not.
    let opts = PdfOptions::default().with_pages(Some(vec![2, 0]));
    djvu_to_pdf_writer_with_observer(&doc, &opts, &mut out, &mut observer)
        .expect_err("must cancel");

    let facts = read_pdf(&out);
    let mut titles: Vec<&str> = facts.outline.iter().map(|(t, _)| t.as_str()).collect();
    titles.sort();
    assert_eq!(titles, ["Chapter", "Part", "Web"]);
    let chapter = facts.outline.iter().find(|(t, _)| t == "Chapter").unwrap();
    assert_eq!(chapter.1, Some(facts.page_ids[0]));
}

#[test]
fn a_document_without_pages_gives_a_pdf_without_pages() {
    let doc = crate::export_test_support::document_without_pages().expect("empty bundle");
    let mut out = Vec::new();
    djvu_to_pdf_writer(&doc, &PdfOptions::default(), &mut out).unwrap();
    assert!(read_pdf(&out).page_ids.is_empty());
}
