# Migration guide

This guide is for a crate that depends on djvu-rs 0.30 or later and moves to
a newer release. It lists the breaking changes of each release, with the code
before and after.

Cargo treats each `0.x` minor as its own compatibility line: a requirement
of `djvu-rs = "0.33"` never selects 0.34, and no `0.x` requirement selects
1.0. Fixes, security fixes included, go into the latest `1.x` release only
([`SECURITY.md`](../SECURITY.md)). From 1.0.0 only a major release breaks the
API, so a requirement of `djvu-rs = "1"` selects every later `1.x` release.

## How to read it

1. Find the release you depend on.
2. Read every section for a later release, oldest first. A release without a
   section has no breaking change.
3. Read [Fixes that change results](#fixes-that-change-results). These are
   bug fixes, so the changelog does not mark them as breaking, but your
   output can change.

| Release | It concerns code that |
|---------|-----------------------|
| [0.31.0](#0310) | matches on `djvu_encode::EncodeError` |
| [0.32.0](#0320) | matches on any djvu-rs error enum without a `_` arm |
| [0.33.0](#0330) | stores the reference returned by `DjVuPage::decoded_bg44`, `decoded_mask` or `decoded_fg44` |
| [0.34.0](#0340) | builds optimizer types with struct literals, or matches on `RewriteAction` |
| [0.36.0](#0360) | builds `MapArea` or `Annotation` with struct literals, or uses `Border::style` |
| [0.38.0](#0380) | renders pages that carry a rotation, uses `render_into` or `render_region`, writes metadata, exports PDF, or matches on `DjvmError` |
| [0.45.0](#0450) | builds with Rust older than 1.89 |
| [0.46.0](#0460) | enables the feature `ocr-neural` or `ocr-neural-candle`, or runs `djvu ocr --backend candle` |
| [1.0.0](#100) | calls an item with a deprecation note: a `render_*` function other than `render_pixmap`, `RenderOptions::scale`, `Pixmap::new` or `OcrExportError`; in the Python and npm packages, a render method other than `render` and `render_request`; builds an options struct such as `RenderOptions` with a struct literal; builds `Annotation` or `MapArea` with a struct literal; copies `ParseOptions`, `IngestPolicy` or another options struct that lost `Copy`; passes an `f32` to `with_max_ssim_loss`; implements `OcrBackend` for a type that is not `Send + Sync`; matches on an options enum without a `_` arm; uses the module name `bzz_new` or `iw44_new`; calls a PDF export function, or sets the size of a PDF, EPUB, CBZ or TIFF export (`output_dpi`, `scale`, `adaptive`); enables the `image` feature; calls `semantic_diff`; matches on `MutError::ComponentResolve` or `ComponentMalformed`, passes a resolver to `from_indirect_resolved`, or returns the error of a `png_io` function as `Box<dyn Error>`; names `annotation::Rect`, or reads the coordinates of a `Shape` or `AreaRect` as `u32` |

The calls below did not change between 0.30 and 0.45. Code that uses nothing
else compiles after the version bump alone:

- `DjVuDocument::parse`, `parse_from_dir`, `page_count`, `page`, `bookmarks`,
  `metadata`, `component_directory`;
- `DjVuPage::width`, `height`, `dpi`, `rotation`, `text_layer`;
- `TextLayer::transform` and the `TextLayer`, `TextZone`, `TextZoneKind` and
  `text::Rect` types;
- `djvu_render::render_pixmap` and `RenderOptions::fit_to_box` (the result
  on a rotated page changed in [0.38.0](#0380));
- `DocumentEditor::apply` with `EditRequest` and `EditOperation::SetBookmarks`;
- the legacy `Document::open` and `Document::bookmarks`.

The three crates that depended on djvu-rs on crates.io in November 2026 use
exactly these calls. Each of them compiled against 0.45.0 with only the
version requirement changed
([#992](https://github.com/matyushkin/djvu-rs/issues/992)).

## 0.31.0

`djvu_encode::EncodeError` is `#[non_exhaustive]` and has a new variant,
`PageSource`. A `match` on it needs a `_` arm.

Before:

```rust,compile_fail
use djvu_rs::djvu_encode::EncodeError;

fn describe(error: &EncodeError) -> &'static str {
    match error {
        EncodeError::Unsupported(_) => "this input is not supported",
    }
}
```

After:

```rust
use djvu_rs::djvu_encode::EncodeError;

fn describe(error: &EncodeError) -> &'static str {
    match error {
        EncodeError::Unsupported(_) => "this input is not supported",
        EncodeError::PageSource(_) => "the page source failed",
        _ => "another encode error",
    }
}
```

## 0.32.0

Every public error enum is `#[non_exhaustive]`: `DocError`, `RenderError`,
`DjvmError`, `MutError`, `EditError`, `MetadataError` and the others. A
`match` that lists every variant needs a `_` arm. The variant names, their
data and the error messages did not change.

Before:

```rust,compile_fail
use djvu_rs::metadata::MetadataError;

fn describe(error: &MetadataError) -> &'static str {
    match error {
        MetadataError::InvalidUtf8 => "the metadata is not valid UTF-8",
    }
}
```

After:

```rust
use djvu_rs::metadata::MetadataError;

fn describe(error: &MetadataError) -> &'static str {
    match error {
        MetadataError::InvalidUtf8 => "the metadata is not valid UTF-8",
        _ => "another metadata error",
    }
}
```

## 0.33.0

`DjVuPage::decoded_bg44`, `decoded_bg44_partial`, `decoded_mask` and
`decoded_fg44` return `Option<Arc<T>>`. Before, they returned `Option<&T>`.
A call that only reads through the value compiles unchanged, because
`Arc<T>` dereferences to `T`. Only code that names the reference type has to
change.

Before:

```rust,compile_fail
use djvu_rs::{Bitmap, DjVuPage};

fn mask(page: &DjVuPage) -> Option<&Bitmap> {
    page.decoded_mask()
}
```

After:

```rust
use std::sync::Arc;

use djvu_rs::{Bitmap, DjVuPage};

fn mask(page: &DjVuPage) -> Option<Arc<Bitmap>> {
    page.decoded_mask()
}

// Reading through the value needs no change.
fn mask_width(page: &DjVuPage) -> Option<u32> {
    page.decoded_mask().map(|mask| mask.width)
}
```

## 0.34.0

The optimizer types `OptimizationRequest`, `RewriteAction`,
`RewrittenComponent`, `OptimizationPlan` and `OptimizationReport` are
`#[non_exhaustive]`:

- Build an `OptimizationRequest` with its constructors, not with a struct
  literal.
- Give a `match` on `RewriteAction` a `_` arm. The enum has two new
  variants, `ReencodeBackground` and `ReencodeMask`.
- `RewrittenComponent` no longer implements `Eq`. It still implements
  `PartialEq`.
- The JSON report has a new `"quality"` field per component and a new
  `"min_ssim"` field at the top level.

Before:

```rust,compile_fail
use djvu_rs::optimizer::{OptimizationPreset, OptimizationRequest};

fn request() -> OptimizationRequest {
    OptimizationRequest {
        preset: OptimizationPreset::LosslessCleanup,
        target_size: Some(1_000_000),
        max_ssim_loss: None,
    }
}
```

After:

```rust
use djvu_rs::optimizer::{OptimizationRequest, RewriteAction};

fn request() -> OptimizationRequest {
    OptimizationRequest::lossless_cleanup().with_target_size(1_000_000)
}

fn describe(action: RewriteAction) -> &'static str {
    match action {
        RewriteAction::RemoveFreeChunk => "removes a padding chunk",
        RewriteAction::ReencodeBackground => "re-encodes the background",
        RewriteAction::ReencodeMask => "re-encodes the mask",
        _ => "another rewrite",
    }
}
```

## 0.36.0

`MapArea` has two new public fields, `target` and `extra`. `Annotation` has
one new public field, `extra`. A struct literal must set them. (From 1.0.0
both structs are `#[non_exhaustive]`, and a struct literal no longer compiles
outside djvu-rs: build them with the methods in
[`Annotation` and `MapArea` are built with methods](#annotation-and-maparea-are-built-with-methods).
The "After" code below is the form for 0.36.0 to 0.46.)

Before:

```rust,compile_fail
use djvu_rs::annotation::{MapArea, Rect, Shape};

fn link() -> MapArea {
    MapArea {
        url: "#12".to_string(),
        description: String::new(),
        shape: Shape::Rect(Rect { x: 10, y: 10, width: 200, height: 40 }),
        border: None,
        highlight: None,
    }
}
```

After:

```rust,ignore
use djvu_rs::annotation::{Annotation, MapArea, Rect, Shape};

fn link() -> MapArea {
    MapArea {
        url: "#12".to_string(),
        target: None,
        description: String::new(),
        shape: Shape::Rect(Rect { x: 10, y: 10, width: 200, height: 40 }),
        border: None,
        highlight: None,
        extra: Vec::new(),
    }
}

// `Annotation` implements `Default`; use it for the fields you do not set.
fn zoomed() -> Annotation {
    Annotation { zoom: Some(100), ..Annotation::default() }
}
```

`Border::style` now holds the whole DjVuLibre border option without its
parentheses. This compiles unchanged, so check each place that reads or
writes the field:

| Border in the file | `style` before 0.36.0 | `style` from 0.36.0 |
|--------------------|-----------------------|---------------------|
| `(border #FF0000)` | `#FF0000` | `border #FF0000` |
| `(xor)` | no border was read | `xor` |
| `(shadow_in 4)` | no border was read | `shadow_in 4` |

```rust
use djvu_rs::annotation::Border;

fn red_border() -> Border {
    // Before 0.36.0 this was `style: "#FF0000"`.
    Border { style: "border #FF0000".to_string() }
}
```

## 0.38.0

This release made a rotated page behave in one way everywhere. A page is
rotated when its `INFO` chunk carries a rotation, which
`DjVuPage::rotation` returns. If none of your documents has such a page,
only the metadata, `DjvmError` and PDF items below concern you.

### Fitted render size on a rotated page

On a page with a rotation of 90° or 270°, `RenderOptions::fit_to_width`,
`fit_to_height` and `fit_to_box` now fit the page as the reader sees it,
after the rotation. The `width` and `height` fields of the returned options
hold the size before the rotation, so their sides are swapped against the
output. Take the output size from the pixmap.

A page of 192 × 256 pixels with a 90° rotation, fitted into a box of
300 × 300, gives a pixmap of 225 × 300 before 0.38.0 and of 300 × 225 from
0.38.0.

```rust
use djvu_rs::DjVuPage;
use djvu_rs::djvu_render::{RenderError, RenderOptions, render_pixmap};

fn thumbnail_size(page: &DjVuPage) -> Result<(u32, u32), RenderError> {
    let options = RenderOptions::fit_to_box(page, 300, 300);
    let pixmap = render_pixmap(page, &options)?;
    // Not `(options.width, options.height)`: on a page with a 90° or 270°
    // rotation these two are swapped against the pixmap.
    Ok((pixmap.width, pixmap.height))
}
```

The same release changed these sizes for the same pages:

- `Page::size_at_dpi` (legacy API) and the WebAssembly `width_at` and
  `height_at` return the size after the rotation.
- A PDF page of a rotated DjVu page carries `/Rotate`.
- The `image` crate decoder `DjVuDecoder` decodes the page after the
  rotation. Its default size and `with_size` are sizes after the rotation.

A target of 0 dpi is the page's own resolution in `Page::size_at_dpi`, in the
WebAssembly methods, in `djvu_page_render` of the C API and in Python
`Page.render`. It used to give an image of 1 x 1 pixels. A negative or NaN dpi is
an error in the C API and in Python.

### `render_into` refuses options that need the whole page

`render_into`, `render_into_with_limits` and `DjVuPage::render_into` return
`RenderError::UnsupportedOption` for anti-aliasing, for Lanczos-3 at a scaled
size, and for a rotation. Before, they ignored these options and wrote a
buffer without them. `RenderOptions::can_stream` tells in advance.

The example uses `RenderRequest::write_rgba`, which follows the same rule.
It replaces the two free functions, which [1.0.0](#100) removes.

```rust
use djvu_rs::DjVuPage;
use djvu_rs::djvu_render::{RenderError, RenderOptions, RenderRequest, render_pixmap};

fn rgba(page: &DjVuPage, options: &RenderOptions) -> Result<Vec<u8>, RenderError> {
    if options.can_stream(page) {
        let mut buffer = vec![0; options.width as usize * options.height as usize * 4];
        RenderRequest::new(options.clone()).write_rgba(page, &mut buffer)?;
        Ok(buffer)
    } else {
        // The pixmap can have another size than `options` asks for:
        // anti-aliasing halves it and a 90° rotation swaps its sides.
        Ok(render_pixmap(page, options)?.data)
    }
}
```

### Page regions

- `djvu_render::render_region` with `RenderOptions::aa` returns a crop of
  the anti-aliased page. That page is `width / 2 × height / 2`, and the
  region addresses it. Before, the function returned a crop of the full-size
  page without anti-aliasing.
- On a rotated page, the `x`, `y`, `w` and `h` arguments of the legacy
  `Page::render_region` (and of the Python `Page.render_region`) address the
  page after the rotation. Before, they addressed the page before the
  rotation.

A region of `RenderRequest` always addresses the page as `render_pixmap`
returns it, so it needs no special case:

```rust
use djvu_rs::{DjVuPage, Pixmap};
use djvu_rs::djvu_render::{RenderError, RenderOptions, RenderRect, RenderRequest};

fn top_left_tile(page: &DjVuPage, options: RenderOptions) -> Result<Pixmap, RenderError> {
    RenderRequest::new(options)
        .region(RenderRect { x: 0, y: 0, width: 256, height: 256 })
        .pixmap(page)
}
```

Anti-aliasing also halves progressive frames, `ProgressiveDecoder` frames
and the coarse render (`render_coarse`). The coarse render applies
Lanczos-3.

### Metadata setters return a `Result`

`DjVuDocumentMut::set_metadata` and `remove_metadata`, and the same two
methods of `PageMut`, return `Result<(), MutError>`. Before, they returned
nothing. They fail when the existing annotation chunk cannot be parsed
(`MutError::Annotation`), for an indirect multi-file document, and for a
legacy single-image file. A call that ignores the result still compiles,
with an `unused_must_use` warning, and loses the error.

```rust
use djvu_rs::djvu_mut::{DjVuDocumentMut, MutError};
use djvu_rs::metadata::DjVuMetadata;

fn set_title(bytes: &[u8], title: &str) -> Result<Vec<u8>, MutError> {
    let mut document = DjVuDocumentMut::from_bytes(bytes)?;
    let metadata = DjVuMetadata {
        title: Some(title.to_string()),
        ..DjVuMetadata::default()
    };
    // Before 0.38.0: `document.set_metadata(&metadata);`
    document.set_metadata(&metadata)?;
    Ok(document.into_bytes())
}
```

### `DjvmError::ComponentDescriptorCountMismatch` is removed

No writer can produce this error any more. Delete the `match` arm that
names it.

Before:

```rust,compile_fail
use djvu_rs::djvm::DjvmError;

fn is_caller_mistake(error: &DjvmError) -> bool {
    matches!(
        error,
        DjvmError::EmptyMerge | DjvmError::ComponentDescriptorCountMismatch { .. }
    )
}
```

After:

```rust
use djvu_rs::djvm::DjvmError;

fn is_caller_mistake(error: &DjvmError) -> bool {
    matches!(error, DjvmError::EmptyMerge)
}
```

`DjvmStreamWriter::add_component` now ignores the name bit (`0x80`) and the
title bit (`0x40`) of the component flags, and writes an unknown component
type as a shared component.

### PDF export fails on a page that cannot be rendered

`djvu_to_pdf` and the other PDF export functions return an error for a
document with a page that cannot be rendered. Before, they wrote a blank
page in its place and returned `Ok`. If a partial PDF is what you want,
export the good pages yourself.

## 0.45.0

The minimum supported Rust version is 1.89. Before, it was 1.88. Build with
Rust 1.89 or newer. If your crate declares `rust-version`, raise it to at
least `1.89`.

## 0.46.0

The features `ocr-neural` and `ocr-neural-candle` are removed, together with
the module `ocr_neural` and its type `CandleBackend`. They were a
placeholder: `CandleBackend::load` always returned `OcrError::InitFailed`,
so no working code can depend on them.

Remove the feature from your `Cargo.toml`. Cargo refuses a requirement that
names a feature the crate does not have.

Before:

```toml
djvu-rs = { version = "0.45", features = ["ocr-neural"] }
```

After:

```toml
djvu-rs = { version = "0.46", features = ["ocr-tesseract"] }
```

`ocr-tesseract` is the supported OCR backend; it needs a system Tesseract
installation. `ocr-onnx` is the experimental neural backend; it needs Rust
1.91 and the models that `scripts/fetch_ocr_models.sh` fetches.

The `djvu ocr` command no longer accepts `--backend candle`. That value
only printed an error. Use `--backend tesseract` or `--backend onnx`.

## 1.0.0

This release makes three kinds of change.

**Removals.** It removes every item that carried a deprecation note. Each
Rust replacement shipped in 0.39.0 or earlier, and each replacement in the
Python and npm packages in 0.42.0 or earlier, so you can make the change
before the upgrade. Build your crate against 0.46 first: each deprecation
warning names the call that replaces the old one.

**Types that can grow.** It marks the options structs, the report structs
and the options enums `#[non_exhaustive]`, so that a later 1.x release can
add a field or a variant without a break. No warning in 0.46 announces this
change. The sections
[Options structs are built with `with_*` methods](#options-structs-are-built-with-with_-methods)
and [A `match` on an options enum needs a `_` arm](#a-match-on-an-options-enum-needs-a-_-arm)
give a form that compiles on both 0.46 and 1.0. The same release also
marks `Annotation`, `MapArea`, `AlignedRefine` and `TesseractBackend`
`#[non_exhaustive]` and removes `Copy` from the options structs that can
grow: see the last sections of this release.

**Surface outside the stable API.** The review of the public surface
before the freeze ([`api-review-1.0.md`](api-review-1.0.md)) moves the C
API behind an `ffi` feature, hides the `wasm` module, removes the empty
`jpeg` feature, renames the `image` feature to `image-0_25` and takes
internal helpers out of the stable API. It also gives every error that held
a formatted message a typed source, replaces `djvu_rs::Error` with a
djvu-rs-owned enum, removes error variants that nothing returned, and makes
the errors of `png_io` `Send + Sync`. Last, it removes names that only
repeat another name, a conversion that exposed the `tiff` crate, and two
options that did nothing. The sections at the end of this release say what
to change.

### The `render_*` variants are removed

`djvu_render::RenderRequest` replaces ten functions of `djvu_render`. A
request holds the options, an optional region, the quality, the resource
limits and a cancel token. One of its methods then picks the output.
`render_pixmap`, `render_gray8`, `render_progressive_all` and the method
`DjVuPage::render_into` stay.

| Removed | Replacement |
|---------|-------------|
| `render_into(page, &opts, buf)` | `RenderRequest::new(opts).write_rgba(page, buf)` |
| `render_into_with_limits(page, &opts, limits, buf)` | `RenderRequest::new(opts).limits(limits).write_rgba(page, buf)` |
| `render_pixmap_with_limits(page, &opts, limits)` | `RenderRequest::new(opts).limits(limits).pixmap(page)` |
| `render_pixmap_with_report(page, &opts)` | `RenderRequest::new(opts).pixmap_with_report(page)` |
| `render_streaming(page, &opts, sink)` | `RenderRequest::new(opts).rows(page, sink)` |
| `render_region(page, region, &opts)` | `RenderRequest::new(opts).region(region).pixmap(page)` |
| `render_region_tiled(page, region, &opts)` | `RenderRequest::new(opts).region(region).cached(true).pixmap(page)` |
| `render_coarse(page, &opts)` | `RenderRequest::new(opts).quality(Quality::Coarse).pixmap(page)` |
| `render_progressive(page, &opts, n)` | `RenderRequest::new(opts).quality(Quality::Step(n)).pixmap(page)` |
| `render_progressive_step(page, &opts, n)` | `RenderRequest::new(opts).quality(Quality::Step(n)).pixmap(page)` |

`RenderRequest::new` takes the options by value: clone them if you need
them again. The request methods take `&self`, so one request can render
many pages.

The pixels are the same. Four details differ:

- **A region on a rotated page.** The removed `render_region` and
  `render_region_tiled` took a rectangle on the page before its rotation.
  `RenderRequest::region` takes a rectangle on the page as `render_pixmap`
  returns it, after the rotation. On a page without a rotation the two are
  equal. Otherwise convert the rectangle with the table below.
- **A coarse render of a page without a background.** `render_coarse`
  returned `Ok(None)`. The request returns `Err(RenderError::NoBackground)`.
- **A progressive step on a page without background chunks.**
  `render_progressive` and `render_progressive_step` returned the full
  render for every step. `Quality::Step` accepts step 0 only there, and
  returns `RenderError::ChunkOutOfRange` for a larger step. Take the number
  of steps from `progressive_steps(page)`.
- **The operation name in a resource-limit error.** The field
  `ResourceLimitExceeded::operation` holds `"render"` for every request.
  Before, it held the name of the function, for example `"render_into"`.

The rotation in this table is the rotation of the output: the rotation of
the `INFO` chunk plus `RenderOptions::rotation`. `W` and `H` are the width
and height of the page before the rotation. The old rectangle is
`(x, y, w, h)`.

| Rotation of the output | Rectangle for `RenderRequest::region` |
|------------------------|----------------------------------------|
| none | `(x, y, w, h)` |
| 90° clockwise | `(H − y − h, x, h, w)` |
| 180° | `(W − x − w, H − y − h, w, h)` |
| 90° counter-clockwise | `(y, W − x − w, h, w)` |

Before:

```rust,compile_fail
use djvu_rs::djvu_render::{render_coarse, render_progressive, render_region};
```

After:

```rust
use djvu_rs::{DjVuPage, Pixmap};
use djvu_rs::djvu_render::{
    Quality, RenderError, RenderOptions, RenderRect, RenderRequest, progressive_steps,
};

/// A fast blurry preview; `None` for a page without a background.
fn preview(page: &DjVuPage, options: &RenderOptions) -> Result<Option<Pixmap>, RenderError> {
    let request = RenderRequest::new(options.clone()).quality(Quality::Coarse);
    match request.pixmap(page) {
        Ok(pixmap) => Ok(Some(pixmap)),
        Err(RenderError::NoBackground) => Ok(None),
        Err(error) => Err(error),
    }
}

/// Every progressive frame, the least detailed first.
fn frames(page: &DjVuPage, options: &RenderOptions) -> Result<Vec<Pixmap>, RenderError> {
    (0..progressive_steps(page))
        .map(|step| {
            RenderRequest::new(options.clone())
                .quality(Quality::Step(step))
                .pixmap(page)
        })
        .collect()
}

/// A part of the page, as a viewer shows it while the reader pans.
fn viewport(page: &DjVuPage, options: &RenderOptions, part: RenderRect) -> Result<Pixmap, RenderError> {
    RenderRequest::new(options.clone())
        .region(part)
        .cached(true)
        .pixmap(page)
}
```

### `RenderOptions::scale` is removed

The renderer ignored this field since 0.20.1: it takes the scale from
`width` and the width of the page. Do not set it. Code that uses
`RenderOptions::fit_to_width`, `fit_to_height` or `fit_to_box` needs no
change. A `RenderOptions` literal changes in any case: see
[Options structs are built with `with_*` methods](#options-structs-are-built-with-with_-methods).

```rust
use djvu_rs::djvu_render::RenderOptions;

fn options() -> RenderOptions {
    // Before 1.0.0 a literal could also carry `scale: 1.0`.
    RenderOptions::new(800, 1000)
}
```

### `Pixmap::new` is removed

`Pixmap::new` returned an empty pixmap of 0 × 0 when the requested size was
too large. `Pixmap::try_new` (since 0.34.0) takes the same arguments and
reports that case as a `PixmapError`. `Pixmap::white` stays.

```rust
use djvu_rs::{Pixmap, PixmapError};

fn red_canvas(width: u32, height: u32) -> Result<Pixmap, PixmapError> {
    // Before: `Pixmap::new(width, height, 255, 0, 0, 255)`.
    Pixmap::try_new(width, height, 255, 0, 0, 255)
}
```

The same holds for the crate `djvu-pixmap`, which defines the type.

### `OcrExportError` is removed

`text_serialize::OcrExportError` was an alias of
`text_serialize::TextSerializeError` since 0.21.0. Use the name
`TextSerializeError`.

### The old render methods of the Python and npm packages are removed

The Python package and the npm (WebAssembly) package each keep one render
call that takes a region and a quality. The older methods are removed. In
0.46 the Python methods emit a `DeprecationWarning`, and the JavaScript
methods carry a `@deprecated` note.

Python, where `page` is a `djvu_rs.Page`. The replacement shipped in 0.40.0.

| Removed | Replacement |
|---------|-------------|
| `page.render_region(x, y, w, h)` | `page.render(region=(x, y, w, h))` |
| `page.render_region(x, y, w, h, full_width=fw, full_height=fh)` | `page.render(size=(fw, fh), region=(x, y, w, h))` |
| `page.render_coarse(dpi)` | `page.render(dpi, quality="coarse")` |
| `page.render_progressive(n, dpi)` | `page.render(dpi, quality=n)` |

`render_coarse` returned `None` for a page without a background.
`render(quality="coarse")` raises `DecodeError` for such a page. Read
`page.bg44_chunk_count` first when your code handles bilevel pages:

```python
if page.bg44_chunk_count > 0:
    preview = page.render(dpi=72, quality="coarse")
else:
    preview = page.render(dpi=72)
```

JavaScript, where `page` is a `WasmPage`. `WasmRenderRequest` is in the npm
package since 0.42.0.

| Removed | Replacement |
|---------|-------------|
| `page.render_coarse(dpi)` | `req.set_coarse(); page.render_request(req, pm)` |
| `page.render_progressive(dpi, n)` | `req.set_step(n); page.render_request(req, pm)` |
| `page.render_into_pixmap(dpi, pm)` | `page.render_request(new WasmRenderRequest(dpi), pm)` |
| `page.render_progressive_into_pixmap(dpi, n, pm)` | `req.set_step(n); page.render_request(req, pm)` |

```js
const req = new WasmRenderRequest(150);
const pm = new WasmPixmap();
req.set_coarse();
page.render_request(req, pm);
const pixels = pm.to_bytes(); // Uint8ClampedArray, as render_coarse returned
```

`render_coarse` and `render_progressive` returned a `Uint8ClampedArray`.
`render_request` fills a `WasmPixmap`: `pm.to_bytes()` gives an owned copy,
and `pm.view()` gives a view without a copy. `render_coarse` returned
`undefined` for a page without a background. `render_request` throws for
such a page; read `page.bg44_chunk_count()` first. `page.render(dpi)` and the
tile methods did not change.

### Options structs are built with `with_*` methods

These structs are `#[non_exhaustive]`. Rust refuses a struct literal of such
a type outside the crate that defines it, and it also refuses
`..Default::default()`:

| Crate | Structs |
|-------|---------|
| `djvu-rs` | `RenderOptions`, `PdfOptions`, `EpubOptions`, `CbzOptions`, `TiffOptions`, `SegmentOptions`, `ResourceLimits`, `ParseOptions`, `ValidateOptions`, `IngestPolicy`, `TileRenderControls`, `HocrOptions`, `AltoOptions`, `OcrOptions`, `CacheBudgetOptions` |
| `djvu-jb2` | `Jb2EncodeOptions`, `AlignedRefine` |
| `djvu-iw44` | `Iw44EncodeOptions` |

Each of them has a `Default` value and one `with_<field>` method per field.
The method takes the value of the field and returns the struct, so the calls
chain. `RenderOptions::new(width, height)` sets the two fields that every
render needs. Reading a field did not change, and neither did assigning to
one (`options.aa = true`).

Before:

```rust,compile_fail
use djvu_rs::djvu_render::{RenderOptions, Resampling};

fn options() -> RenderOptions {
    RenderOptions {
        width: 800,
        height: 1000,
        aa: true,
        resampling: Resampling::Lanczos3,
        ..Default::default()
    }
}
```

After:

```rust
use djvu_rs::djvu_render::{RenderOptions, Resampling};
use djvu_rs::pdf::PdfOptions;

fn options() -> RenderOptions {
    RenderOptions::new(800, 1000)
        .with_aa(true)
        .with_resampling(Resampling::Lanczos3)
}

fn pdf_options() -> PdfOptions {
    PdfOptions::default().with_dpi(150)
}
```

This form compiles on 0.46 and on 1.0, if you want one source for both:

```rust
use djvu_rs::djvu_render::RenderOptions;

fn options() -> RenderOptions {
    let mut options = RenderOptions::default();
    options.width = 800;
    options.height = 1000;
    options.aa = true;
    options
}
```

Two methods of `Jb2EncodeOptions` had these names already, as constructors.
They are now methods on a value, like the others, and `with_despeckle` takes
the `Option` that the field holds:

| Before | After |
|--------|-------|
| `Jb2EncodeOptions::with_lossy_threshold(0.04)` | `Jb2EncodeOptions::default().with_lossy_threshold(0.04)` |
| `Jb2EncodeOptions::with_despeckle(2)` | `Jb2EncodeOptions::default().with_despeckle(Some(2))` |

```rust
use djvu_rs::jb2_encode::Jb2EncodeOptions;

fn options() -> Jb2EncodeOptions {
    Jb2EncodeOptions::default()
        .with_lossy_threshold(0.04)
        .with_despeckle(Some(2))
}
```

### Report structs cannot be built outside the crate

These structs are results that djvu-rs returns. They are `#[non_exhaustive]`
too, so your code can read their fields but cannot build one with a struct
literal, and a pattern that names their fields needs `..`:

| Crate | Structs |
|-------|---------|
| `djvu-rs` | `RenderReport`, `RenderRecovery`, `ValidationReport`, `ValidationSummary`, `Finding`, `ResourceEstimate`, `QualityReport`, `ColorQualityReport`, `ResourceLimitExceeded`, `SavePatchStats`, `RewriteItem`, `TileCacheUsage`, `OptimizationResult`, `PlaneDiff`, `SemanticDiff`, `EditPlan`, `PlannedEdit`, `ComponentNode`, `ComponentDedup`, `PageRemoval`, `IndirectDocument`, `SegmentedPage` |
| `djvu-jb2` | `CcStats`, `EncodedBlit`, `SymbolBox` |
| `djvu-iff` | `ChunkRecord` |

If a test of yours builds one of them by hand, get the value from the
function that returns it.

The data structs stay as they were, and a struct literal still builds them:
`Rect`, `Color`, `RenderRect`, `TileRect`, `Pixmap`, `GrayPixmap`, `Bitmap`,
`FgbzColor`, `PageInfo`, `TextLayer`, `TextZone`, `Paragraph`,
`DjVuBookmark`, `DjVuMetadata`, `Highlight`, `Border`, `EditRequest`,
`ComponentId`, `ComponentDirectoryEntry`, `EncodedChunk`, `InfoChunk` and
`DjvuFile`. (`MapArea` and `Annotation` are not on this list: they became
`#[non_exhaustive]` and gained constructors in 1.0.0. See
[`Annotation` and `MapArea` are built with methods](#annotation-and-maparea-are-built-with-methods).)

### A `match` on an options enum needs a `_` arm

These enums are `#[non_exhaustive]`. (`ComponentKind` and `PlaneStatus` joined
the list after 1.0.0-rc.2: DIRM has a shared-annotation kind that
`ComponentKind` does not name yet.) A `match` on one of them outside its
crate needs a `_` arm. Naming a variant to build a value did not change.

| Module | Enums |
|--------|-------|
| `djvu_render` | `Resampling`, `RecoveredLayer` |
| `djvu_encode` | `EncodeQuality`, `BilevelCodec`, `FgbzPaletteOptions` |
| `iw44_encode` (crate `djvu-iw44`) | `Iw44Target` |
| `segment` | `Binarization` |
| `ingest` | `AlphaCompositing`, `IccHandling`, `DepthDownconversion` |
| `tiff_export` | `TiffMode`, `TiffBilevelCompression` |
| `validate` | `Severity`, `Layer` |
| `resource_limits` | `ResourceLimitAxis` |
| `optimizer` | `OptimizationPreset` |
| `editor` | `EditOperation`, `EditOperationKind`, `EditTarget` |
| `djvm` | `UnreachablePolicy`, `DjvmSpool` |
| crate root | `ComponentNodeKind`, `ThumbnailStrategy`, `ComponentKind` |
| `semantic_diff` | `Plane`, `PlaneStatus` |

Before:

```rust,compile_fail
use djvu_rs::validate::Severity;

fn label(severity: Severity) -> &'static str {
    match severity {
        Severity::Error => "error",
        Severity::Warning => "warning",
        Severity::Tolerated => "tolerated",
        Severity::Recovery => "recovery",
    }
}
```

After (this form also compiles on 0.46, with a warning about an arm that
cannot be reached):

```rust
use djvu_rs::validate::Severity;

fn label(severity: Severity) -> &'static str {
    match severity {
        Severity::Error => "error",
        Severity::Warning => "warning",
        Severity::Tolerated => "tolerated",
        Severity::Recovery => "recovery",
        _ => "other",
    }
}
```

These enums stay exhaustive, because the DjVu format or plain geometry
closes them: `TextZoneKind`, `Rotation`, `UserRotation`,
`annotation::Shape` and `iff::Chunk`.

### The module names `bzz_new` and `iw44_new` are removed

`djvu_rs::bzz_new` and `djvu_rs::iw44_new` were second names of the modules
`djvu_rs::bzz` and `djvu_rs::iw44` since 0.23.0. Use the short name; the
items in the module did not change.

```rust
// Before: `use djvu_rs::iw44_new::Iw44Image;`
use djvu_rs::iw44::Iw44Image;

fn empty() -> Iw44Image {
    Iw44Image::new()
}
```

### The C API moves behind the `ffi` feature

`djvu_rs::ffi` and its `extern "C"` functions (`djvu_doc_open`,
`djvu_page_render`, …) were compiled into every build with the `std`
feature. They are now behind the `ffi` feature, which is off by default and
experimental: no C header ships yet, so the functions and the `DjvuError`
layout can still change. A crate that calls them, or builds a `cdylib` for
C callers, turns the feature on:

```toml
[dependencies]
djvu-rs = { version = "1", features = ["ffi"] }
```

### `MmapDocument::open` and `open_indirect` are `unsafe`

These functions map the file into memory. If any process changes or
truncates the file while the mapping is alive, the behaviour is undefined.
The compiler cannot check that, so the two functions are now `unsafe`: the
caller makes the promise. The mapping lives as long as the `MmapDocument`,
and as long as a `DjVuDocument` taken out of it with `into_document`.

Before:

```rust,ignore
let doc = MmapDocument::open("book.djvu")?;
```

After:

```rust
# #[cfg(feature = "mmap")]
# mod after {
use djvu_rs::{DocError, djvu_document::MmapDocument};

pub fn open_book() -> Result<MmapDocument, DocError> {
    // SAFETY: nothing writes to book.djvu while the document is open.
    unsafe { MmapDocument::open("book.djvu") }
}
# }
```

If you cannot make that promise, read the file into memory. This needs no
`unsafe` and no `mmap` feature:

```rust
use djvu_rs::DjVuDocument;

pub fn open_book() -> Result<DjVuDocument, Box<dyn std::error::Error>> {
    let data = std::fs::read("book.djvu")?;
    Ok(DjVuDocument::parse(&data)?)
}
```

### The `zip` crate is out of the CBZ and EPUB API

`CbzError::Zip` and `EpubError::Zip` carried `zip::result::ZipError`, and
`cbz::write_pages` and `cbz::write_pages_with_observer` took a
`zip::ZipWriter`. Both tied djvu-rs to one major version of the `zip` crate.

- `CbzError::Zip` and `EpubError::Zip` now carry
  `export_control::ZipWriteError`. The type is opaque: read its message with
  `to_string()` and the cause with `source()`.
- `From<zip::result::ZipError>` is no longer implemented for `CbzError` and
  `EpubError`.
- A failure of the output sink is now always the `Io` variant. Before, it
  could also arrive as `Zip(ZipError::Io(_))`.
- `cbz::write_pages` and `cbz::write_pages_with_observer` are removed. Pass
  the sink itself to `cbz::djvu_to_cbz_writer` or to the new
  `cbz::djvu_to_cbz_writer_with_observer`. They write the central directory
  of the ZIP file themselves.

Before:

```rust,ignore
let mut zip = zip::ZipWriter::new(file);
djvu_rs::cbz::write_pages_with_observer(&mut zip, &doc, &opts, &mut observer)?;
zip.finish()?;
```

After:

```rust
# #[cfg(feature = "cbz")]
# mod after {
use djvu_rs::cbz::{CbzError, CbzOptions, djvu_to_cbz_writer_with_observer};
use djvu_rs::{DjVuDocument, ExportObserver};

pub fn export(
    doc: &DjVuDocument,
    file: std::fs::File,
    observer: &mut dyn ExportObserver,
) -> Result<(), CbzError> {
    djvu_to_cbz_writer_with_observer(doc, &CbzOptions::default(), file, observer)
}

pub fn describe(error: &CbzError) -> String {
    match error {
        CbzError::Io(io) => format!("could not write the archive: {io}"),
        CbzError::Zip(zip) => format!("the ZIP writer failed: {zip}"),
        _ => error.to_string(),
    }
}
# }
```

### Exports check the page selection first and write nothing before the first page

`PdfOptions`, `EpubOptions` and `TiffOptions` now have the `pages` field
that `CbzOptions` already had. Adding it needs no change in your code. Three
results of the PDF, EPUB, CBZ and TIFF writers did change:

- An empty page selection is an error. `CbzOptions::pages` set to
  `Some(vec![])` gave an empty archive; it now gives
  `CbzError::Doc(DocError::EmptyPageSelection)`. Pass `None` to export every
  page.
- The writers check the selection before they write. A page number outside
  the document gave `DocError::PageOutOfRange` only after the pages in front
  of it were written; the output sink now stays empty.
- An export that stops before its first page is ready writes nothing. Such a
  stop is a cancel or an error on the first page. Before, the sink could hold
  a PDF header, an 8-byte TIFF header, an empty ZIP archive or the first
  entries of an EPUB. Code that looked at the sink after such an error must
  now expect zero bytes.

An export cancelled after one or more pages still returns the `Cancelled`
error of its format. The sink then holds a complete file with the pages
written so far. Before, a cancelled PDF had no cross-reference table, a
cancelled EPUB had no navigation document and a cancelled G4 TIFF ended in a
link to a page that was never written.

### The four export writers share one set of names and one `dpi` rule

The PDF, EPUB, CBZ and TIFF writers named their entry points and their size
option in four ways. They now use one set of names and one rule.

| Before | After |
|--------|-------|
| `djvu_to_pdf(&doc)` | `djvu_to_pdf(&doc, &PdfOptions::default())` |
| `djvu_to_pdf_with_options(&doc, &opts)` | `djvu_to_pdf(&doc, &opts)` |
| `djvu_to_pdf_to_writer` | `djvu_to_pdf_writer` |
| `djvu_to_pdf_to_writer_with_observer` | `djvu_to_pdf_writer_with_observer` |
| `djvu_to_pdf_to_async_writer` | `djvu_to_pdf_async_writer` |
| `PdfOptions::output_dpi`, `with_output_dpi` | `PdfOptions::dpi`, `with_dpi` |
| `TiffOptions::scale: f32`, `with_scale` | `TiffOptions::dpi: u32`, `with_dpi` |
| `EpubOptions::adaptive`, `with_adaptive` | `EpubOptions::adaptive_raster`, `with_adaptive_raster` |

The names `djvu_to_epub`, `djvu_to_cbz`, `djvu_to_tiff` and their `_writer`
and `_writer_with_observer` forms did not change. The Python keyword
`adaptive` did not change either.

`dpi` is a `u32` in all four options structs, and it follows one rule:

- `0` means the resolution stored in the file.
- A value above the resolution of the page also gives the resolution of the
  page. No writer upscales.
- A value below it gives a smaller page.

What this changes for you:

- **CBZ and EPUB no longer upscale.** `CbzOptions::dpi` and
  `EpubOptions::dpi` made a page larger when the value was above the
  resolution of the page. They now stop at the resolution of the page. The
  CBZ and EPUB files of a page at 300 dpi with `dpi` set to 600 are now
  the same as with `dpi` set to 300. The defaults (150 for CBZ and EPUB) do
  not change. A page stored below 150 dpi is no longer upscaled to 150 dpi
  by default.
- **`dpi = 0` is no longer a page of 1 by 1 pixel** in CBZ and EPUB. It is
  the resolution stored in the file.
- **TIFF takes `dpi`, not `scale`.** `scale` was a factor of the page
  resolution. The default `TiffOptions::default()` still gives the page at
  its stored resolution (`dpi = 0` is the old `scale = 1.0`), so its output
  does not change. To keep a smaller `scale`, convert it:
  `dpi = round(scale * page dpi)`. There is no replacement for a `scale`
  above `1.0`: the TIFF writer no longer upscales. The resolution tag of a
  reduced color TIFF is now the `dpi` you passed. Before, it was
  `round(page dpi * scale)`.
- **`dpi` applies to color TIFF only.** In `TiffMode::Bilevel` the writer
  stores the mask at the resolution of the file, as before. A bilevel page
  of a PDF is the same.
- **PDF** already stopped at the resolution of the page. Only its names
  change.
- **Python.** `to_tiff` and `write_tiff` take `dpi: int = 0` in place of
  `scale: float = 1.0`. There is no alias: `scale=` raises `TypeError`.
  `to_pdf`, `to_epub` and `to_cbz` keep their names and defaults.

Before:

```rust,ignore
use djvu_rs::pdf::{PdfOptions, djvu_to_pdf, djvu_to_pdf_with_options};
use djvu_rs::tiff_export::{TiffOptions, djvu_to_tiff};

let pdf = djvu_to_pdf(&doc)?;
let pdf = djvu_to_pdf_with_options(&doc, &PdfOptions::default().with_output_dpi(150))?;
// Half the resolution of the page.
let tiff = djvu_to_tiff(&doc, &TiffOptions::default().with_scale(0.5))?;
```

After:

```rust
# #[cfg(all(feature = "pdf", feature = "tiff", feature = "epub"))]
# mod after {
use djvu_rs::DjVuDocument;
use djvu_rs::epub::EpubOptions;
use djvu_rs::pdf::{PdfError, PdfOptions, djvu_to_pdf};
use djvu_rs::tiff_export::{TiffError, TiffOptions, djvu_to_tiff};

pub fn pdf(doc: &DjVuDocument) -> Result<Vec<u8>, PdfError> {
    djvu_to_pdf(doc, &PdfOptions::default().with_dpi(150))
}

/// Half the resolution of a page that is stored at 300 dpi: `scale = 0.5`
/// becomes `dpi = round(0.5 * 300)`.
pub fn tiff(doc: &DjVuDocument) -> Result<Vec<u8>, TiffError> {
    djvu_to_tiff(doc, &TiffOptions::default().with_dpi(150))
}

pub fn epub_options() -> EpubOptions {
    EpubOptions::default().with_adaptive_raster(true)
}
# }
```

### The `jpeg` feature is removed

The feature enabled nothing that `std` does not already enable: JPEG
backgrounds are decoded with the default features, as before. Remove
`"jpeg"` from the feature list.

### The `image` feature is now `image-0_25`

The module `image_compat` implements traits of the `image` crate, so the
version of that crate is part of the djvu-rs API. The feature name now says
which version: `image` 0.25. A later breaking release of `image` gets its
own feature next to this one, and `image-0_25` keeps its types.

Nothing in the module changed. Rename the feature in your `Cargo.toml`:

```toml
# Before
djvu-rs = { version = "0.46", features = ["image"] }

# After
djvu-rs = { version = "1", features = ["image-0_25"] }
```

### `djvu_zp::ZpDecoder` registers are private

This change is for code that uses the `djvu-zp` crate directly. The
fields of `ZpDecoder` (`a`, `c`, `fence`, `bit_buf`, `bit_count`, `data`,
`pos`) were public, so that the JB2, IW44 and BZZ decode loops could keep
them in local variables. They are now private: a wrong value written to
one of them made the decoder return wrong bits without an error.

Decode through the methods: `decode_bit`, `decode_passthrough` and
`decode_passthrough_iw44`. Read the position through `is_exhausted` and
`synthetic_bytes`.

`djvu_zp::tables`, `ZpEncoder::encode_bit_inline`, `ZpEncoder::encode_run`
and `ZpEncoder::bytes_written` are now `#[doc(hidden)]`. They still
compile, but they are internal to the workspace and can change in any
release (see "Hidden items" in [API compatibility](api-compatibility.md)).
Use `ZpEncoder::encode_bit`: it writes the same bytes.

### The `wasm` module is hidden from the Rust API

`djvu_rs::wasm` exists to be compiled by `wasm-bindgen` into the npm
package. It is now `#[doc(hidden)]`, and its contract is the npm package's
TypeScript declarations, not the Rust items. The JavaScript API does not
change. Rust code that used `WasmDocument` and the other `Wasm*` types
directly uses `DjVuDocument` and `RenderRequest` instead.

### `Iw44Image` width and height are methods

`Iw44Image::width` and `Iw44Image::height` were public fields. Code could
write to them, and `to_rgb` then used a size that did not match the decoded
planes. They are now private, and two methods of the same names read them.
Add `()` to each read. The size cannot be set: the first chunk passed to
`decode_chunk` defines it.

Before:

```rust,ignore
let (w, h) = (img.width, img.height);
```

After:

```rust
use djvu_rs::iw44::Iw44Image;

fn size(img: &Iw44Image) -> (u32, u32) {
    (img.width(), img.height())
}
```

### `djvu_rs::Error` is a typed enum owned by djvu-rs

`djvu_rs::Error` (the error of `Document` and `Page`) was an alias of
`djvu_iff::LegacyError`, and every failure arrived as
`FormatError(String)`. It is now a `#[non_exhaustive]` enum defined in
djvu-rs that carries the typed error of the layer that failed:

| Variant | When |
|---------|------|
| `Io(std::io::Error)` | reading the file or reader failed |
| `Doc(DocError)` | parsing the document or decoding a page component failed |
| `Render(RenderError)` | rendering failed |
| `NoThumbnail { page }` | `ThumbnailStrategy::Th44Only` on a page without `TH44` |

`Doc` and `Render` are transparent: `Display` and `source()` are those of
the wrapped error, so messages lose the old `format error: ` prefix. The
type is no longer `Clone`/`PartialEq`/`Eq`. A configured resource limit is
reachable as a value instead of a string, through `Error::resource_limit()`.
Code that only uses the type, `?` or `Display` keeps compiling.

Before:

```rust,ignore
match doc.page(0) {
    Err(djvu_rs::Error::FormatError(msg)) => eprintln!("{msg}"),
    _ => {}
}
```

After:

```rust
use djvu_rs::{DocError, Document, Error};

fn pages(path: &str) -> Result<usize, Error> {
    Ok(Document::open(path)?.page_count())
}

match pages("no-such-file.djvu") {
    Ok(n) => println!("{n} pages"),
    Err(Error::Io(e)) => eprintln!("cannot read: {e}"),
    Err(Error::Doc(DocError::PageOutOfRange { index, count })) => {
        eprintln!("page {index} of {count}")
    }
    Err(e) if e.resource_limit().is_some() => eprintln!("over budget: {e}"),
    Err(e) => eprintln!("{e}"),
}
```

`djvu_rs::error::Error` and `djvu_rs::error::LegacyError` are removed.

### `djvu_iff::LegacyError` is removed; `iff::parse` returns `IffError`

The owned chunk-tree parser `djvu_iff::parse` (also `djvu_rs::iff::parse`)
now reports `IffError`, the same error as `parse_form`. `LegacyError`, its
alias `djvu_iff::Error`, and its never-constructed `InvalidMagic` variant
are gone.

| Was (`LegacyError`) | Is (`IffError`) |
|---------------------|-----------------|
| `UnexpectedEof` (input shorter than 4 bytes) | `TooShort` |
| `UnexpectedEof` (chunk header cut off) | `Truncated` |
| `UnexpectedEof` (payload past the end of the input) | `ChunkTooLong { id, claimed, available }` |
| `InvalidLength` (`FORM` shorter than its type) | `Truncated` |
| `InvalidLength` (nesting deeper than 64) | `DepthLimitExceeded { max: 64 }` |

```rust
use djvu_rs::iff::{self, IffError};

assert!(matches!(iff::parse(b"AT"), Err(IffError::TooShort)));
```

### `IffError::UnknownFormType` is removed

No parser ever returned it. A `match` on `IffError` drops the arm.

### `DjVuError` and `fgbz_encode::decode_fgbz` are removed

`DjVuError` was returned only by `fgbz_encode::decode_fgbz`, a decoder in
an encoder module. The function is now test-only inside the crate and
`DjVuError` is gone; the typed errors of the document model are
`DocError` and `RenderError`. To read the palette size of an FGbz chunk,
read its header (byte 0: version, bit 7 = an index table follows; bytes
1–2: big-endian palette size):

```rust
fn fgbz_palette_len(fgbz: &[u8]) -> Option<usize> {
    let n = fgbz.get(1..3)?;
    Some(u16::from_be_bytes([n[0], n[1]]) as usize)
}
assert_eq!(fgbz_palette_len(&[0x00, 0x00, 0x02]), Some(2));
```

### `DocError` keeps the sources it used to stringify

- `DocError::Smmr(String)` is `DocError::Smmr(SmmrError)`; `SmmrError`
  now implements `std::error::Error`.
- `DocError::IndirectResolve(String)` is
  `DocError::IndirectResolve { name, source: Box<DocError> }`: the
  component name plus the error the resolver returned (a `DocError::Io`
  from `parse_from_dir`).
- `DocError::InvalidUtf8` is removed; nothing produced it since #524.

A `parse_with_resolver` callback that returned
`DocError::IndirectResolve(name)` for a missing component returns any other
`DocError`; the parser wraps it with the name:

```rust
use djvu_rs::DocError;

let resolver = |name: &str| -> Result<Vec<u8>, DocError> {
    std::fs::read(name).map_err(DocError::Io)
};
# let _ = resolver;
```

### `ComponentResolveError::Failed` carries a typed source and is not `Clone`

`Failed { component, reason: String }` is
`Failed { component, source: Box<dyn Error + Send + Sync> }`. Any error
converts with `.into()`, and so does a message:

```rust
use djvu_rs::{ComponentId, ComponentResolveError};

fn fetch(component: &ComponentId) -> Result<Vec<u8>, ComponentResolveError> {
    std::fs::read(&component.name).map_err(|e| ComponentResolveError::Failed {
        component: component.clone(),
        source: e.into(), // was: reason: e.to_string()
    })
}
# let _ = fetch;
```

`ComponentResolveError` no longer derives `Clone`.

### `MutError` variants are named after what they hold

| Was | Is |
|-----|----|
| `MutError::Parse(LegacyError)` | `MutError::Iff(IffError)` |
| `MutError::InfoParse(IffError)` | `MutError::Iff(IffError)` |
| `MutError::SaveIo(io::Error)` | `MutError::Io(io::Error)` |
| `MutError::RewriteIo { name, message: String }` | `MutError::RewriteIo { name, source: io::Error }` |

`From<IffError>` and `From<io::Error>` stay; they now land in variants
whose names say what they carry.

### `chunk_encode::EncodeError` is now `ChunkEncodeError`

It shared a name with `djvu_encode::EncodeError`. The variants and
messages are unchanged.

```rust
use djvu_rs::chunk_encode::ChunkEncodeError;

fn describe(e: &ChunkEncodeError) -> String {
    match e {
        ChunkEncodeError::PaletteOverflow { found } => format!("{found} colours"),
        other => other.to_string(),
    }
}
```

### `djvu_encode::EncodeError` has typed variants

`Unsupported` used to carry every failure. It now means only a missing
encoder capability: a nonzero JB2 `lossy_threshold` on the streaming
bundle path. The other failures have their own variants:

- `InvalidProfile { quality, .. }`: the input kind does not fit the
  profile or option.
- `DimensionsTooLarge { width, height }`: a page side is over 65 535 px.
- `MaskSizeMismatch { page, .. }` and `MaskCountMismatch { masks, pages }`.
- `Djvm(DjvmError)`: the bundle is over the DIRM or 4 GiB limit, with the
  original error as its source.

```rust
use djvu_rs::Pixmap;
use djvu_rs::djvu_encode::{EncodeError, EncodeQuality, PageEncoder};

let pixmap = Pixmap::white(70_000, 1);
match PageEncoder::from_pixmap(&pixmap)
    .with_quality(EncodeQuality::Quality)
    .encode()
{
    Err(EncodeError::DimensionsTooLarge { width, height }) => {
        assert_eq!((width, height), (70_000, 1))
    }
    other => panic!("unexpected: {other:?}"),
}
```

### Component graph: `GraphError` for parse failures, `GraphIssue` for findings

`ComponentGraph::validate` returns `Vec<GraphIssue>`. `GraphIssue` keeps
`MissingTarget`, `DuplicateIdentity`, `InvalidComponentType` and `Cycle`,
and adds `LimitExceeded`. `GraphError` is only what
`ComponentGraph::parse` returns: `Iff(IffError)`, `NotBundled`,
`Malformed { reason, .. }` or `LimitExceeded`. It implements
`std::error::Error` and is no longer `Clone`, `PartialEq` or `Eq`.

```rust
use djvu_rs::{ComponentGraph, GraphError, GraphIssue};

fn report(bytes: &[u8]) {
    match ComponentGraph::parse(bytes) {
        Ok(graph) => {
            for issue in graph.validate() {
                if let GraphIssue::MissingTarget { source, target } = &issue {
                    eprintln!("{source} includes missing {target}");
                }
            }
        }
        Err(GraphError::NotBundled) => eprintln!("not a bundled document"),
        Err(error) => eprintln!("{error}"),
    }
}
```

### `DjvmError::ComponentGraph` carries the `GraphError`

It used to hold a `{:?}` string. It now holds the `GraphError`, which is
also its `source()`.

```rust
fn graph_failure(e: &djvu_rs::djvm::DjvmError) -> Option<&djvu_rs::GraphError> {
    match e {
        djvu_rs::djvm::DjvmError::ComponentGraph(inner) => Some(inner),
        _ => None,
    }
}
```

### `OptimizeError`: `Parse` and `Rewrite`, a typed `Verification`

- `From<MutError> for OptimizeError` is removed.
- `Parse` now means that the input did not parse.
- A failure to apply or serialise a rewrite is the new `Rewrite`.
- `Verification(String)` is now `Verification { reason: VerificationFailure, .. }`.
  When the output does not parse again, the `MutError` is the `source()`.
  The Display text is unchanged.

```rust
use djvu_rs::optimizer::{OptimizeError, VerificationFailure};

fn stage(e: &OptimizeError) -> &'static str {
    match e {
        OptimizeError::Parse(_) => "input does not parse",
        OptimizeError::Rewrite(_) => "rewrite failed",
        OptimizeError::Verification {
            reason: VerificationFailure::PageCountChanged { .. },
            ..
        } => "page count changed",
        OptimizeError::Verification { .. } => "output does not verify",
        _ => "other",
    }
}

fn open(bytes: &[u8]) -> Result<djvu_rs::djvu_mut::DjVuDocumentMut, OptimizeError> {
    djvu_rs::djvu_mut::DjVuDocumentMut::from_bytes(bytes).map_err(OptimizeError::Parse)
}
```

### Errors that carried a `String` now carry a typed error

Five error variants held a formatted message and dropped the error behind
it. They now hold a djvu-rs type whose `Display` gives the message and
whose `std::error::Error::source` returns the underlying error. The JPEG
decoder and the TIFF and PNG encoders stay out of the public API.

| Before | After |
|--------|-------|
| `djvu_render::RenderError::Jpeg(String)` | `RenderError::Jpeg(djvu_render::JpegError)` |
| `tiff_export::TiffError::Encode(String)` | `TiffError::Encode(tiff_export::TiffEncodeError)`, and `TiffError::Io(std::io::Error)` for a failed write to the output |
| `cbz::CbzError::Png(String)` | `CbzError::Encode(cbz::PngEncodeError)` |
| `export_async::AsyncPdfError::Join(String)`, `AsyncDjvmError::Join(String)` | `Join(djvu_async::JoinFailure)` |
| `djvu_async::AsyncRenderError::Join(String)`, `AsyncTileError::Join(String)` | `AsyncRenderError::Join(djvu_async::JoinFailure)` |

A write to the TIFF output that failed was `TiffError::Encode`, with the
I/O message in the string. It is now `TiffError::Io`, which keeps the
`std::io::Error` and its `kind()`.

Before:

```rust,compile_fail
use djvu_rs::tiff_export::TiffError;

fn describe(error: &TiffError) -> String {
    match error {
        TiffError::Encode(message) => message.clone(),
        _ => error.to_string(),
    }
}
```

After:

```rust
# #[cfg(feature = "tiff")]
# mod after {
use djvu_rs::tiff_export::TiffError;

pub fn describe(error: &TiffError) -> String {
    match error {
        TiffError::Io(io) => format!("could not write the TIFF: {io}"),
        TiffError::Encode(encode) => encode.to_string(),
        _ => error.to_string(),
    }
}
# }
```

For the other variants, call `to_string()` on the new payload where the
code read the `String`.

`JoinFailure` replaces the message of a blocking task that panicked or was
cancelled. Ask it which with `is_panic()` and `is_cancelled()`:

```rust
# #[cfg(feature = "async")]
# mod after {
use djvu_rs::djvu_async::AsyncRenderError;

pub fn task_panicked(error: &AsyncRenderError) -> bool {
    matches!(error, AsyncRenderError::Join(failure) if failure.is_panic())
}
# }
```

### `AsyncTileError` is merged into `AsyncRenderError`

`djvu_async::AsyncTileError` and `AsyncRenderError` differed in one
variant. `render_tile_async` and `render_tile_progressive_stream` now return
`AsyncRenderError`, which gained the variant `Tile(TileError)`. Replace the
type name; the variant name `Tile` stays.

Before:

```rust,compile_fail
use djvu_rs::djvu_async::AsyncTileError;
use djvu_rs::djvu_tile::TileError;

fn was_cancelled(error: &AsyncTileError) -> bool {
    matches!(error, AsyncTileError::Tile(TileError::Cancelled))
}
```

After:

```rust
# #[cfg(feature = "async")]
# mod after {
use djvu_rs::djvu_async::AsyncRenderError;
use djvu_rs::djvu_tile::TileError;

pub fn was_cancelled(error: &AsyncRenderError) -> bool {
    matches!(error, AsyncRenderError::Tile(TileError::Cancelled))
}
# }
```

### Error variants that nothing returned are removed

No code path built these variants, so a `match` arm on them never ran.
Delete the arm.

- `djvu_bzz::BzzError::ZpError` and `BzzError::InvalidBwtIndex`. A ZP
  coder that cannot start is reported as `BzzError::TooShort`, as before.
- `text_serialize::TextSerializeError::Text`. A text layer that does not
  decode arrives as `TextSerializeError::Doc(DocError::Text(_))`, as
  before.
- `text_serialize::TextSerializeError::Fmt`. `to_hocr` and `to_alto`
  format into a `String`, which cannot fail. `TextSerializeError` now has
  one variant, `Doc`.

### `OcrError::ManifestInvalid` is removed

The `ocr-onnx` model manifest is built into the crate, and tests cover its
parse. A malformed manifest now returns `OcrError::InitFailed`, with a
message that starts with `model manifest invalid:`.
`OcrError::ModelVerificationFailed { name, detail }` stays: any backend
that checks its model files returns it.

### `PixmapError` is no longer `Copy` or `Hash`

`djvu_rs::PixmapError` (from `djvu-pixmap`) keeps `Clone`, `PartialEq` and
`Eq`. Where the code copied the error out of a reference, call `.clone()`.
A later 1.x release can then add a variant that holds data which is not
`Copy`.

### `ComponentDirectoryEntry` has a `title` field and is `#[non_exhaustive]`

`DjVuDocument::component_directory` gives each entry its DIRM title: the
page name a viewer shows, which `#<title>` links refer to, or the id when the
directory gives none. Like the report structs, `ComponentDirectoryEntry` is
now `#[non_exhaustive]`: your code can read its fields but cannot build one
with a struct literal, and a pattern that names its fields needs `..`.

### Internal helpers leave the stable API

These items were public, but they are plumbing or research code. Nothing in
the public API needs them. Hiding an item now costs nothing; removing a
public item after 1.0.0 would be a break. Two groups exist.

Items that are now `pub(crate)` no longer compile outside djvu-rs:

| Item | Use instead |
|------|-------------|
| `optimizer::ProgressHook` and `optimizer::CancelHook` | Pass a closure to `Optimizer::with_progress` or `Optimizer::with_cancel`. Neither method named these aliases in its signature. |
| `validate::check_document_limits` | Set `ParseOptions::limits` and call `DjVuDocument::parse_with_options`. It returns the same typed error. |
| `AlphaCompositing::apply` | Set the policy with `IngestPolicy::with_alpha` and decode with `png_io::decode_png_to_pixmap_with_policy` or `decode_image_to_pixmap_with_policy`. They apply it. |
| `IngestPolicy::downsample_u16` and `IngestPolicy::downsample_u16_be` | Decode through the same `png_io` functions. They reduce 16-bit samples as the policy says. |

Items that are now `#[doc(hidden)]` still compile, but they are internal to
the workspace and can change in any release (see "Hidden items" in
[API compatibility](api-compatibility.md)):

| Item | Use instead |
|------|-------------|
| `DjVuPage::extract_mask_indexed` and `djvu_jb2::decode_indexed` | `DjVuPage::extract_mask` gives the mask without the per-pixel blit map. |
| `djvu_iff::emitted_size`, `framed_size`, `partial_emit`, `partial_emit_with_offsets` and `EmitPart` | `djvu_iff::emit` writes a whole file. It stays public and visible. |
| `djvu_jb2::encode_jb2_dict_with_symbols`, `encode_jb2_dict_with_symbols_refined`, `encode_jb2_dict_with_blits`, `encode_jb2_dict_with_blits_refined`, `symbol_boxes_in_emission_order`, `SymbolBox` and `EncodedBlit` | `encode_jb2_dict` and the other encoders listed in `jb2_encode`. |
| `djvu_jb2::cluster_shared_symbols_tunable` | `cluster_shared_symbols`. The tunable form ignored one of its parameters. |
| `djvu_jb2::analyze_jb2_cc_stats` and `CcStats` | None. They served corpus measurements. |
| `DjVuPage::downgrade_render_cache`, `DjVuDocument::downgrade_render_caches`, `DjVuDocument::enforce_cache_budget_with` and `CacheBudgetOptions` | `evict_render_cache`, `retain_render_caches` and `enforce_cache_budget` stay stable. |

```rust,ignore
// Before: apply the alpha policy to pixels you decoded yourself
let policy = IngestPolicy::default()
    .with_alpha(AlphaCompositing::CompositeOnBackground { red: 255, green: 255, blue: 255 });
policy.alpha.apply(&mut rgba);

// After: let the decoder apply the policy
let pixmap = djvu_rs::png_io::decode_png_to_pixmap_with_policy(path, policy)?;
```

### `From<tiff::TiffError> for TiffError` is removed

The `tiff` feature implemented `From<tiff::TiffError>` for
`tiff_export::TiffError`. That put the `tiff` crate in the public API, so a
major release of `tiff` would have forced a major release of djvu-rs. The
conversion is now a private function. `TiffError::Encode` still carries a
`TiffEncodeError` whose `source()` returns the `tiff` error.

Code that used `?` or `.into()` on a `tiff::TiffError` to get a djvu-rs
`TiffError` must convert it itself. Match on the encoder error and choose
the variant you want.

```rust,ignore
// Before
let error: djvu_rs::tiff_export::TiffError = tiff_error.into();
```

### `Page::render_with_limits` is removed

`Page::render_with_limits` repeated `Page::render_request`. Put the limit
override in a `RenderRequest`. `Page::render_with` still renders with the
limits of the document.

Before:

```rust,ignore
let pixmap = page.render_with_limits(&opts, Some(limits))?;
```

After:

```rust
use djvu_rs::djvu_render::RenderRequest;
use djvu_rs::resource_limits::ResourceLimits;
use djvu_rs::djvu_render::RenderOptions;
use djvu_rs::{Error, Page, Pixmap};

fn render(page: &Page, opts: RenderOptions, limits: ResourceLimits) -> Result<Pixmap, Error> {
    page.render_request(&RenderRequest::new(opts).limits(Some(limits)))
}
```

### `bzz::decode` is removed

`djvu_rs::bzz::decode` and `djvu_bzz::decode` were second names of
`bzz_decode`. Call `bzz_decode`.

```rust
use djvu_rs::bzz::bzz_decode;

fn unpack(data: &[u8]) -> Result<Vec<u8>, djvu_rs::error::BzzError> {
    bzz_decode(data)
}
```

### `validate` no longer re-exports the resource limit types

`validate::{DEFAULT_MAX_RENDER_PIXELS, ParseOptions, ResourceLimitAxis,
ResourceLimitExceeded, ResourceLimits}` were a third path to types that
`resource_limits` and the crate root already export. Use one of those.

```rust
// Before: `use djvu_rs::validate::ResourceLimits;`
use djvu_rs::ResourceLimits;
// or: `use djvu_rs::resource_limits::ResourceLimits;`

fn limits() -> ResourceLimits {
    ResourceLimits::default()
}
```

### Two options that did nothing are removed

- `Iw44EncodeOptions::chroma_half` had no effect: the encoder
  always writes full-resolution chroma, as DjVuLibre reads it. Delete the
  assignment to the field. The decoder method `Iw44Image::chroma_half`
  stays, because it reports what a stream holds.
- `ValidateOptions::strict` and `ValidateOptions::with_strict` had no
  effect: the library always records a warning as a warning. Delete the
  call. A tool that fails on warnings, like `djvu validate --strict`, checks
  `report.summary().warnings` itself.

```rust
use djvu_rs::validate::{ValidateOptions, validate};

fn is_clean(data: &[u8]) -> bool {
    // Before: `ValidateOptions::default().with_strict(true)`
    let report = validate(data, &ValidateOptions::default());
    report.is_valid() && report.summary().warnings == 0
}
```

### `Annotation` and `MapArea` are built with methods

Both structs grew a field in 0.36.0, and a later 1.x release can add another.
They are now `#[non_exhaustive]`: your code can still read and assign their
fields, but a struct literal, with or without `..Default::default()`, no
longer compiles outside djvu-rs. The constructors that the 0.36.0 section of
earlier guides promised did not exist. They exist now:

- `MapArea::new(shape)` sets the shape. The link, description, target,
  border, highlight and extra forms start empty. `with_url`, `with_target`,
  `with_description`, `with_shape`, `with_border`, `with_highlight` and
  `with_extra` set one field each.
- `Annotation::new()` is the same as `Annotation::default()`. `with_background`,
  `with_zoom`, `with_mode` and `with_extra` set one field each.

The serde form of both structs did not change.

`ocr_tesseract::TesseractBackend` (feature `ocr-tesseract`) and
`djvu_jb2::encode::AlignedRefine` are `#[non_exhaustive]` for the same
reason. Keep building a `TesseractBackend` with `TesseractBackend::new()` or
`TesseractBackend::with_tessdata(path)`; its `tessdata_dir` field stays
public. `AlignedRefine` has a `Default` (the settings of
`AlignedRefine::LOSSLESS`) and the methods `with_max_dim_delta`,
`with_max_hamming_fraction` and `with_add_to_dict`.

Before:

```rust,compile_fail
use djvu_rs::annotation::{Annotation, AreaRect, MapArea, Shape};

fn link() -> MapArea {
    MapArea {
        url: "#12".to_string(),
        target: None,
        description: String::new(),
        shape: Shape::Rect(AreaRect { x: 10, y: 10, width: 200, height: 40 }),
        border: None,
        highlight: None,
        extra: Vec::new(),
    }
}

fn zoomed() -> Annotation {
    Annotation { zoom: Some(100), ..Annotation::default() }
}
```

After:

```rust
use djvu_rs::annotation::{Annotation, AreaRect, MapArea, Shape};

fn link() -> MapArea {
    MapArea::new(Shape::Rect(AreaRect { x: 10, y: 10, width: 200, height: 40 }))
        .with_url("#12".to_string())
}

fn zoomed() -> Annotation {
    Annotation::new().with_zoom(Some(100))
}
```

### Options structs that can grow are no longer `Copy`

`ParseOptions`, `CacheBudgetOptions`, `IngestPolicy`, `ValidateOptions`,
`Iw44EncodeOptions` and `Jb2EncodeOptions` keep `Clone`, `Debug` and, where
they had them, `Default`, `PartialEq` and `Eq`. They lose `Copy`. A later 1.x
release can then add a field that is not `Copy`, such as a hook or a `Vec`,
without a break.

Where your code copied one of them, borrow it or call `.clone()`. Most
functions already take these structs by reference (`&ParseOptions`,
`&ValidateOptions`, `&Jb2EncodeOptions`). The `png_io` functions that end in
`_with_policy`, `png_io::decode_tiff_file_to_bitmaps` and
`LazyTiffPages::new` take an `IngestPolicy` by value, so a loop that reuses
one policy clones it.

Before:

```rust,compile_fail
use djvu_rs::ingest::IngestPolicy;
use djvu_rs::png_io::decode_image_to_pixmap_with_policy;

fn decode_all(paths: &[std::path::PathBuf], policy: IngestPolicy) {
    for path in paths {
        let _ = decode_image_to_pixmap_with_policy(path, policy);
    }
}
```

After:

```rust
use djvu_rs::ingest::IngestPolicy;
use djvu_rs::png_io::decode_image_to_pixmap_with_policy;

fn decode_all(paths: &[std::path::PathBuf], policy: &IngestPolicy) {
    for path in paths {
        let _ = decode_image_to_pixmap_with_policy(path, policy.clone());
    }
}
```

### `OptimizationRequest::max_ssim_loss` is an `f64`

The field and `with_max_ssim_loss` held an `f32`, but every value the
optimizer reports (`ssim`, `ssim_loss`, `min_ssim`) is an `f64`. A limit of
`0.02f32` widened to `0.019999999552965164`, so a loss equal to the limit you
typed could fail the check. The limit is now an `f64` and the check is exact.
The command line option `--max-ssim-loss` reads an `f64` as well.

Before:

```rust,compile_fail
use djvu_rs::optimizer::OptimizationRequest;

fn request(limit: f32) -> OptimizationRequest {
    OptimizationRequest::archival().with_max_ssim_loss(limit)
}
```

After:

```rust
use djvu_rs::optimizer::OptimizationRequest;

fn request(limit: f64) -> OptimizationRequest {
    OptimizationRequest::archival().with_max_ssim_loss(limit)
}
```

### `OcrBackend` requires `Send + Sync`

The trait is now `pub trait OcrBackend: Send + Sync`. A caller can share one
backend between threads, or hold a `Box<dyn OcrBackend>` in a type that
crosses threads. Adding the bound after 1.0.0 would break every implementor,
so it is part of the trait now. All backends in djvu-rs already satisfy it.
If your own backend holds a handle that is not thread-safe, wrap the handle in
a `Mutex`.

Before:

```rust,compile_fail
use std::cell::RefCell;
use djvu_rs::ocr::{OcrBackend, OcrError, OcrOptions};
use djvu_rs::{Pixmap, text::TextLayer};

struct Counting {
    calls: RefCell<u32>,
}

impl OcrBackend for Counting {
    fn recognize(&self, _: &Pixmap, _: &OcrOptions) -> Result<TextLayer, OcrError> {
        *self.calls.borrow_mut() += 1;
        Ok(TextLayer { text: String::new(), zones: Vec::new() })
    }
}
```

After:

```rust
use std::sync::Mutex;
use djvu_rs::ocr::{OcrBackend, OcrError, OcrOptions};
use djvu_rs::{Pixmap, text::TextLayer};

struct Counting {
    calls: Mutex<u32>,
}

impl OcrBackend for Counting {
    fn recognize(&self, _: &Pixmap, _: &OcrOptions) -> Result<TextLayer, OcrError> {
        *self.calls.lock().unwrap() += 1;
        Ok(TextLayer { text: String::new(), zones: Vec::new() })
    }
}
```

### `MutError::ComponentResolve` and `ComponentMalformed` carry their source

`DjVuDocumentMut::from_indirect_resolved` and
`IndirectRewritePlan::from_indirect_resolved` dropped the error of the
resolver and the IFF parse error. Both variants now keep them as their
`source`, so `Error::source()` shows the cause. Both variants are also
`#[non_exhaustive]`, so a later 1.x release can add a field without a break.

A pattern that names the fields needs `..`:

```rust,ignore
// 0.46
match err {
    MutError::ComponentResolve { name } => eprintln!("no bytes for {name}"),
    MutError::ComponentMalformed { name, reason } => eprintln!("{name}: {reason}"),
    _ => {}
}

// 1.0
match err {
    MutError::ComponentResolve { name, .. } => eprintln!("no bytes for {name}"),
    MutError::ComponentMalformed { name, reason, .. } => eprintln!("{name}: {reason}"),
    _ => {}
}
```

The resolver's error type `E` now needs `E: Into<Box<dyn Error + Send + Sync>>`.
This is the same rule as for `ComponentResolveError::Failed::source`.
`std::io::Error`, any other `Error + Send + Sync` type, `String` and `&str`
all satisfy it. An error type that is not `Send + Sync` does not: wrap it in
a type that is, or pass its message:

```rust
use djvu_rs::djvu_mut::DjVuDocumentMut;

# fn index() -> Vec<u8> { Vec::new() }
let resolver = |name: &str| std::fs::read(name); // io::Error: fine
let result = DjVuDocumentMut::from_indirect_resolved(&index(), resolver);
# let _ = result;
```

### `png_io` errors are `Send + Sync`

Every `png_io` function returned `Box<dyn Error>`. They now return
`Box<dyn Error + Send + Sync>`, so an error can leave a worker thread. This
includes `LazyTiffPages::new` and `LazyTiffPages::next_page`. The `?`
operator cannot turn the new box into a `Box<dyn Error>`, because the box
does not implement `Error` itself:

```rust,ignore
// 0.46
fn load(path: &std::path::Path) -> Result<djvu_rs::Pixmap, Box<dyn std::error::Error>> {
    Ok(djvu_rs::png_io::decode_image_to_pixmap(path)?)
}

// 1.0: change the return type of the function that uses `?` ...
fn load(path: &std::path::Path) -> Result<djvu_rs::Pixmap, Box<dyn std::error::Error + Send + Sync>> {
    Ok(djvu_rs::png_io::decode_image_to_pixmap(path)?)
}

// ... or convert at the call
fn load(path: &std::path::Path) -> Result<djvu_rs::Pixmap, Box<dyn std::error::Error>> {
    djvu_rs::png_io::decode_image_to_pixmap(path).map_err(|e| e as Box<dyn std::error::Error>)
}
```

Two messages no longer name a CLI flag. The ICC message names
`IccHandling::Reject` and `IccHandling::Ignore`. The message for a TIFF
input without the feature names the `tiff` Cargo feature. The `djvu` command
adds the `--icc reject` hint to its own output.

### `semantic_diff` names its planes with an enum

`semantic_diff` named the compared planes (the layers of a document) with
strings. A typo compiled and was ignored. It now takes a `Plane` enum, and
the filter lives in a `SemanticDiffOptions` struct, built like the other
options structs.

| Before | After |
|--------|-------|
| `semantic_diff(a, b, None)` | `semantic_diff(a, b, &SemanticDiffOptions::default())` |
| `semantic_diff(a, b, Some(&planes))`, `planes: Vec<String>` | `semantic_diff(a, b, &options)`, `options.with_planes(Some(planes))`, `planes: Vec<Plane>` |
| `PlaneDiff::plane: &'static str` | `PlaneDiff::plane: Plane` |
| `semantic_diff::PLANES` | `Plane::ALL` |

`Plane` is `#[non_exhaustive]`: a `match` on it needs a `_` arm. Its names did
not change. `Plane::as_str`, `Display` and `FromStr` give and read the same
strings as before (`pages`, `text`, `annotations`, `metadata`, `bookmarks`,
`component_graph`). `FromStr` returns a `ParsePlaneError` for any other name.
The old function skipped an unknown name without a word.

Before:

```rust,compile_fail
use djvu_rs::semantic_diff::semantic_diff;

fn compare(a: &[u8], b: &[u8]) -> Result<(), Box<dyn std::error::Error>> {
    let planes = vec!["text".to_string(), "metadata".to_string()];
    let diff = semantic_diff(a, b, Some(&planes))?;
    for plane in &diff.planes {
        println!("{}: {:?}", plane.plane, plane.status);
    }
    Ok(())
}
```

After:

```rust
use djvu_rs::semantic_diff::{Plane, SemanticDiffOptions, semantic_diff};

fn compare(a: &[u8], b: &[u8]) -> Result<(), Box<dyn std::error::Error>> {
    let options = SemanticDiffOptions::default()
        .with_planes(Some(vec![Plane::Text, Plane::Metadata]));
    let diff = semantic_diff(a, b, &options)?;
    for plane in &diff.planes {
        // `Display` prints the same name as before.
        println!("{}: {:?}", plane.plane, plane.status);
    }
    Ok(())
}
# let _ = compare;
```

The result still lists the planes in canonical order, each at most once.

The `djvu diff` command accepts the same plane names and prints them the same
way, in text and in JSON. `djvu diff --plane layout` used to compare nothing
and exit with 0. It now fails with exit code 2 and lists the known names.

### `annotation::Rect` is `AreaRect` and its origin is signed

`annotation::Rect` and `text::Rect` had the same name and opposite `y` axes:
the annotation rectangle starts at the bottom-left corner, the text rectangle
at the top-left. The annotation type is now `annotation::AreaRect`, and its
`x` and `y` are `i32`. DjVuLibre stores maparea coordinates as signed
integers, so a file can hold a negative one, and a `u32` could not.
`text::Rect` does not change.

| Before | After |
|--------|-------|
| `annotation::Rect` | `annotation::AreaRect` (no alias for the old name) |
| `Rect { x: u32, y: u32, width: u32, height: u32 }` | `AreaRect { x: i32, y: i32, width: u32, height: u32 }` |
| `Shape::Line(u32, u32, u32, u32)` | `Shape::Line(i32, i32, i32, i32)` |
| `Shape::Poly(Vec<(u32, u32)>)` | `Shape::Poly(Vec<(i32, i32)>)` |

`width` and `height` stay `u32`. The serde field names did not change, only
the number type. In the Python package and in JSON, a negative `x` or `y`
now comes through as a negative number.

The parser changed with the type. A negative `x` or `y` (and a negative point
of a `line` or `poly`) in an `ANTa` or `ANTz` chunk used to fail the whole
annotation parse with `AnnotationError::InvalidNumber`. It now reads into the
signed field. A value outside `i32`, and a negative width or height, still
fail with the same error. `encode_annotations` writes a negative coordinate
as a plain signed number, and `parse_annotations` reads it back.

Code that does arithmetic on these fields needs a wider type for a sum of
a signed origin and an unsigned size: add them in `i64`.

Before:

```rust,compile_fail
use djvu_rs::annotation::{MapArea, Rect, Shape};

fn link() -> MapArea {
    MapArea::new(Shape::Rect(Rect { x: 10, y: 10, width: 200, height: 40 }))
}

fn right_edge(r: &Rect) -> u32 {
    r.x + r.width
}
```

After:

```rust
use djvu_rs::annotation::{AreaRect, MapArea, Shape};

fn link() -> MapArea {
    MapArea::new(Shape::Rect(AreaRect { x: 10, y: 10, width: 200, height: 40 }))
}

fn right_edge(r: &AreaRect) -> i64 {
    i64::from(r.x) + i64::from(r.width)
}
# let _ = (link, right_edge);
```

The PDF writer keeps a link that starts at a negative coordinate: PDF allows
it. The EPUB writer clips the link to the page and drops a link that lies
wholly outside it.

## Fixes that change results

These releases have no breaking change in the API. They fix decoding
errors, so the same file can give another result. Update stored reference
images, hashes and expected texts after the upgrade.

| Release | What changed | Who sees it |
|---------|--------------|-------------|
| 0.35.1 | Background and foreground images decode as in DjVuLibre: half-resolution chroma, small images, the scaling of a low-resolution background. | Pixel values of some rendered pages. In a thumbnail render of the test corpus of this repository, 2 files of 54. |
| 0.35.2 | `TextZone::text` of a zone that follows another zone on the same level is correct. Before, such zones had the wrong text or none, mostly in files written by DjVuLibre. | Code that reads `TextZone::text`. In the test corpus, 723 pages in 14 files of 54. `TextLayer::text` and the zone rectangles of these files did not change. |
| 0.35.2 | The text layer encoder writes version 1, which DjVuLibre accepts. Files that an older djvu-rs wrote carry version 0 and the old zone offsets. | Save the text layer again to repair such a file. |
| 0.35.2 | `DjVuDocument::metadata` also reads the shared annotation of a multi-page file, where DjVuLibre stores the metadata. | A file that gave `Ok(None)` can now give `Ok(Some(_))`. |

## Keeping this guide current

A change that breaks the API adds a section here in the same pull request,
under the release it will ship in: the next major release.
The test `tests/migration_sync.rs` fails when `CHANGELOG.md` lists breaking
changes for a release that has no section here, so a release cannot ship
without one. Every `rust` code block in this file is compiled as a doctest:
a block marked `compile_fail` must fail to build, every other block must
build.
