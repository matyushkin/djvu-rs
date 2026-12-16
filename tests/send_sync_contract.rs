//! Compile-time `Send`/`Sync` contract for the public API (#695).
//!
//! These assertions encode the thread-safety table in
//! `docs/api-compatibility.md` §5. They compile to nothing, but a regression
//! (e.g. adding a `Rc`/`Cell` field to a type documented as `Send + Sync`)
//! makes this test file fail to compile — turning the documented contract into
//! an enforced one.

#![allow(dead_code)]

fn assert_send<T: Send>() {}
fn assert_sync<T: Sync>() {}
fn assert_send_sync<T: Send + Sync>() {}

/// Owned, shareable data model and its re-exports.
#[test]
fn document_model_is_send_sync() {
    assert_send_sync::<djvu_rs::Document>();
    assert_send_sync::<djvu_rs::djvu_document::DjVuDocument>();
    assert_send_sync::<djvu_rs::djvu_document::DjVuPage>();
    assert_send_sync::<djvu_rs::DjVuBookmark>();
    assert_send_sync::<djvu_rs::PageInfo>();
    assert_send_sync::<djvu_rs::Rotation>();
}

/// Borrowed page handle: `Send + Sync` for any borrow lifetime.
#[test]
fn borrowed_page_is_send_sync() {
    assert_send_sync::<djvu_rs::Page<'static>>();
}

/// Pixel buffers and render parameters are plain owned data.
#[test]
fn pixel_and_render_types_are_send_sync() {
    assert_send_sync::<djvu_rs::Pixmap>();
    assert_send_sync::<djvu_rs::GrayPixmap>();
    assert_send_sync::<djvu_rs::Bitmap>();
    assert_send_sync::<djvu_rs::djvu_render::RenderOptions>();
}

/// Parsed content models.
#[test]
fn content_models_are_send_sync() {
    assert_send_sync::<djvu_rs::text::TextLayer>();
    assert_send_sync::<djvu_rs::annotation::Annotation>();
    assert_send_sync::<djvu_rs::metadata::DjVuMetadata>();
}

/// Error types must cross thread boundaries (they routinely travel out of
/// `spawn_blocking`/rayon closures).
#[test]
fn error_types_are_send_sync() {
    assert_send_sync::<djvu_rs::Error>();
    assert_send_sync::<djvu_rs::ComponentResolveError>();
    assert_send_sync::<djvu_rs::djvu_mut::MutError>();
    assert_send_sync::<djvu_rs::IffError>();
    assert_send_sync::<djvu_rs::Jb2Error>();
    assert_send_sync::<djvu_rs::Iw44Error>();
    assert_send_sync::<djvu_rs::BzzError>();
    assert_send_sync::<djvu_rs::djvu_document::DocError>();
    assert_send_sync::<djvu_rs::djvu_render::RenderError>();
}

/// The `png_io` decoders return `Box<dyn Error + Send + Sync>`, so their
/// errors cross thread boundaries. Each coercion below fails to compile if a
/// function goes back to a plain `Box<dyn Error>`.
#[test]
fn png_io_errors_are_send_sync() {
    use djvu_rs::ingest::IngestPolicy;
    use djvu_rs::png_io;
    use std::path::Path;

    type SendSyncError = Box<dyn std::error::Error + Send + Sync>;

    let _: fn(&Path) -> Result<djvu_rs::Pixmap, SendSyncError> = png_io::decode_png_to_pixmap;
    let _: fn(&Path, IngestPolicy) -> Result<djvu_rs::Pixmap, SendSyncError> =
        png_io::decode_png_to_pixmap_with_policy;
    let _: fn(&Path) -> Result<djvu_rs::Pixmap, SendSyncError> = png_io::decode_jpeg_file_to_pixmap;
    let _: fn(&Path, IngestPolicy) -> Result<djvu_rs::Pixmap, SendSyncError> =
        png_io::decode_jpeg_file_to_pixmap_with_policy;
    let _: fn(&Path) -> Result<djvu_rs::Pixmap, SendSyncError> = png_io::decode_image_to_pixmap;
    let _: fn(&Path, IngestPolicy) -> Result<djvu_rs::Pixmap, SendSyncError> =
        png_io::decode_image_to_pixmap_with_policy;
}

/// The TIFF half of `png_io` (needs the `tiff` feature).
#[cfg(feature = "tiff")]
#[test]
fn png_io_tiff_errors_are_send_sync() {
    use djvu_rs::ingest::IngestPolicy;
    use djvu_rs::png_io;
    use std::path::Path;

    type SendSyncError = Box<dyn std::error::Error + Send + Sync>;

    let _: fn(&Path) -> Result<djvu_rs::Pixmap, SendSyncError> = png_io::decode_tiff_file_to_pixmap;
    let _: fn(&Path, IngestPolicy) -> Result<djvu_rs::Pixmap, SendSyncError> =
        png_io::decode_tiff_file_to_pixmap_with_policy;
    let _: fn(&Path, IngestPolicy) -> Result<Vec<djvu_rs::Pixmap>, SendSyncError> =
        png_io::decode_tiff_file_to_pixmaps;
    let _: fn(&Path) -> Result<Option<u16>, SendSyncError> = png_io::tiff_file_dpi;
    let _: fn(&[u8], &Path) -> Result<usize, SendSyncError> = png_io::tiff_file_page_count;
}

/// The mutable editor is `Send` (it can move between threads); its borrowed
/// `PageMut` enforces exclusivity via `&mut`, so `Send` is the guarantee we
/// document, not `Sync` sharing.
#[test]
fn mutable_editor_is_send() {
    assert_send::<djvu_rs::djvu_mut::DjVuDocumentMut>();
    assert_send::<djvu_rs::djvu_mut::PageMut<'static>>();
}

/// The async lazy document inherits thread-safety from the caller-supplied
/// reader `R`: it is `Send + Sync` whenever `R` is. Proven generically so the
/// assertion does not pin a concrete reader type.
#[cfg(feature = "async")]
#[test]
fn lazy_document_inherits_reader_thread_safety() {
    fn lazy_is_send_sync<R: Send + Sync + 'static>() {
        assert_send_sync::<djvu_rs::djvu_async::LazyDocument<R>>();
    }
    lazy_is_send_sync::<std::io::Cursor<Vec<u8>>>();
}

/// The lazy indirect document is `Send + Sync` whenever its resolver is.
#[cfg(feature = "async")]
#[test]
fn lazy_indirect_document_inherits_resolver_thread_safety() {
    fn lazy_is_send_sync<Res: Send + Sync + 'static>() {
        assert_send_sync::<djvu_rs::djvu_async::LazyIndirectDocument<Res>>();
    }
    lazy_is_send_sync::<fn(djvu_rs::ComponentId) -> std::future::Ready<Vec<u8>>>();
}

/// Every OCR backend is `Send + Sync` (the trait has the supertraits), so a
/// `Box<dyn OcrBackend>` can cross threads.
#[test]
fn ocr_backend_trait_objects_are_send_sync() {
    fn backend_is_send_sync<T: ?Sized + djvu_rs::ocr::OcrBackend>() {
        fn needs_send_sync<U: ?Sized + Send + Sync>() {}
        needs_send_sync::<T>();
    }
    backend_is_send_sync::<dyn djvu_rs::ocr::OcrBackend>();
}
