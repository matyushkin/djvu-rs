# CLI reference

The `djvu` binary is enabled by the `cli` feature:

```sh
cargo install djvu-rs --features cli
```

Every subcommand and long flag of `djvu --help` must appear on this page —
`tests/readme_sync.rs` fails otherwise. Run `djvu <subcommand> --help` for the
authoritative option list.

## Commands

```sh
# Document info (--json for machine-readable output, --count for page count only)
djvu info file.djvu

# Inspect IFF chunk identities, offsets, sizes, and bundled component relationships
djvu inspect book.djvu --json

# Layered validation: structural, dependency, codec, and resource findings with
# stable codes (--strict makes warnings fail the exit code; --decode-pages adds
# full codec decodes; --limits gates size/page/pixel/memory budgets before decode)
djvu validate book.djvu --strict --decode-pages --limits server.json --json

# Semantic comparison of two documents: pages, text, annotations, metadata,
# bookmarks, and the component graph (--plane filters the compared planes)
djvu diff a.djvu b.djvu --plane text --json

# Render page 1 to PNG at 200 DPI
djvu render file.djvu --dpi 200 --output page1.png

# Render all pages to a PDF, EPUB, or CBZ (--dpi sets the page image resolution;
# PDF and EPUB always hold the whole document, so --page and --rotate are refused)
djvu render file.djvu --all --format pdf --output out.pdf
djvu render file.djvu --format pdf --dpi 72 --output small.pdf
djvu render file.djvu --all --format epub --output out.epub
djvu render file.djvu --all --format cbz --output out.cbz

# Render a page with damaged chunks as a best-effort image (strict without the flag)
djvu render damaged.djvu --permissive --output page1.png

# Render page 3 to PNG, a quarter turn clockwise on top of the page's own rotation
djvu render file.djvu --page 3 --rotate cw90 --output page3.png

# Render a single layer (mask, foreground, background) as PNG, rotated.
# A layer keeps its stored resolution, so --dpi is refused with --layer.
djvu render file.djvu --layer mask --rotate cw90 --output mask.png

# Extract text from page 2 (plain), or from all pages as hOCR / ALTO XML
djvu text file.djvu --page 2
djvu text file.djvu --all --format hocr --output out.hocr

# Merge documents into a bundled DJVM / extract a page range
djvu merge a.djvu b.djvu --output merged.djvu
djvu split book.djvu --pages 10-25 --output chapter.djvu

# Preview safe cleanup as machine-readable JSON, or write an optimized copy
djvu optimize book.djvu --output optimized.djvu --preset lossless-cleanup --dry-run
djvu optimize book.djvu --output optimized.djvu --preset lossless-cleanup
# Archival re-encode: shrink each page background as far as an SSIM loss of
# 0.02 against the input allows; --lossy-text lets the JB2 text mask join in.
djvu optimize book.djvu --output optimized.djvu --preset archival --max-ssim-loss 0.02
# With a byte budget, search for the least loss (still within 0.02) that fits.
djvu optimize book.djvu --output optimized.djvu --preset archival --max-ssim-loss 0.02 --target-size 26214400
djvu optimize book.djvu --output optimized.djvu --preset archival --max-ssim-loss 0.02 --lossy-text

# Encode an image (PNG, JPEG, or TIFF) into a single-page DjVu (bilevel JB2, lossless)
# TIFF input requires building/installing with --features tiff (cli alone does not enable it).
djvu encode scan.png --output scan.djvu --dpi 300

# Opt into a DjVuLibre-compatible G4/MMR mask for fax/scanner workflows
djvu encode scan.png --quality lossless --bilevel-codec smmr --output scan.djvu

# Encode into a layered lossy DjVu (JB2 mask + IW44 background + FGbz foreground color)
djvu encode scan.jpg --quality quality --output scan.djvu --dpi 300

# Use the conservative archival color profile
djvu encode scan.png --quality archival --output scan.djvu --dpi 300

# Opt into adaptive mask segmentation for uneven scans
djvu encode scan.png --quality quality --binarization sauvola --bg-inpaint --output scan.djvu

# Cap the IW44 background at a bits-per-pixel budget (smaller file, lower quality)
djvu encode scan.jpg --quality quality --bg-bpp 0.8 --output scan.djvu

# Composite transparent PNG/TIFF pixels onto a solid colour (hex or white/black)
djvu encode logo.png --background white --output logo.djvu

# Refuse ICC-profiled input instead of silently dropping the profile
djvu encode scan.png --icc reject --output scan.djvu

# Encode a directory of images into a bundled DJVM with shared Djbz
djvu encode pages/ --output book.djvu --shared-dict-pages 2

# Embed TH44 color thumbnails while bundling (multi-page layered)
djvu encode pages/ --quality quality --thumbnails --output book.djvu

# Encode a photograph or grayscale scan as a mask-less page (INFO + BG44 only)
djvu encode photo.jpg --quality photo --output photo.djvu

# Let the encoder pick the profile from the image content
djvu encode scan.png --quality auto --output scan.djvu

# Add an OCR text layer and write a new file (needs the ocr-tesseract or
# ocr-onnx feature; the default backend is Tesseract)
djvu ocr scanned.djvu --lang rus+eng --output with-text.djvu
djvu ocr scanned.djvu --backend onnx --output with-text.djvu

# Raw BZZ compression utilities
djvu bzz-encode notes.txt --output notes.bzz
djvu bzz-decode notes.bzz --output notes.txt
```

## Render options

`djvu render` never ignores an option. Each option either takes effect or the
command fails, writes no output file, and prints a message that names the
unsupported combination. Several conflicts are listed together.

| Output | `--page` | `--all` | `--dpi` | `--rotate` |
|--------|----------|---------|---------|------------|
| PNG (default) | page N, default 1 | one PNG per page into a directory | yes, default 150 | yes |
| `--format cbz` | page N, default 1 | whole archive | yes, default 150 | yes |
| `--format pdf` | refused | whole document (also without `--all`) | yes, default 150 | refused |
| `--format epub` | refused | whole document (also without `--all`) | yes, default 150 | refused |
| `--layer mask`, `foreground` or `background` (PNG only) | page N, default 1 | one PNG per page into a directory | refused (stored resolution) | yes |

`--permissive` takes effect for composite PNG output, single page or `--all`.
It is refused with `--format pdf`, `epub` or `cbz` and with a single `--layer`,
because those writers have no best-effort mode.

`--layer` other than `composite` writes PNG only, so it is refused together with
`--format pdf`, `epub` or `cbz`. `--page` is never combined with `--all`.
In every format, `--dpi 0` means the resolution stored in the file. PDF, EPUB
and CBZ never upscale: a `--dpi` above the page's own resolution gives the
page's own resolution. PNG renders at the DPI you give.

`--rotate none` and the default `--dpi 150` are always accepted. PDF and EPUB
have no page selection or rotation yet, so those two options are refused there
instead of being dropped.

### Damaged pages: strict or permissive

`djvu render` is strict by default. When a page has a damaged chunk (for
example a truncated background), the command prints the decode error, exits
non-zero and writes no file. A conversion tool must not turn a damaged page
into a partial image without being asked. `--permissive` is the opt-in: the
background keeps what decoded before the first error (it can be blurry or
blank), and a mask that fails to decode is left out. Nothing reports what was
skipped. On an intact page the output is identical with or without the flag.

The channels differ on purpose. The CLI and the Python bindings
(`page.render(permissive=True)`, see the
[Python guide](../djvu-py/GUIDE.md#damaged-pages-strict-or-permissive)) are
strict by default and take permissive as an opt-in. The WebAssembly bindings
and the C FFI are permissive by default, because they feed viewers, where a
partial page is better than a blank one. Rust callers choose with
`RenderOptions::with_permissive`; the default there is strict.

## Encoding profiles

For single image input (PNG, JPEG, or TIFF), `--quality lossless`
luminance-thresholds the image into a JB2 mask and writes `INFO + Sjbz`.
`--bilevel-codec smmr` is an explicit single-image opt-in that writes a
DjVuLibre-compatible `Smmr` G4/MMR mask instead; it preserves the default JB2
path and is not available for directory bundles. The Smmr path is intended for
fax/scanner interoperability and is usually larger than JB2.
`--quality quality` uses the layered encoder (`INFO + Sjbz + BG44...` plus
`FGbz` when colored foreground is detected) for color input. `--quality
archival` uses the same layered shape with a denser background sample grid.
`--quality photo` writes a mask-less continuous-tone page (`INFO + BG44` only)
for photographs and grayscale scans. `--quality auto` looks at each input and
picks the profile itself: bilevel text, a layered document or a photo. For a
directory or a multi-page TIFF the choice is made for the whole bundle:
lossless if every page is bilevel, otherwise `quality`.
Directory input supports `lossless`, `quality`, `archival` and `auto`, and both directory paths share a
Djbz symbol dictionary across pages: `lossless` uses the shared-Djbz
multi-page JB2 path, while `quality` / `archival` bundle layered pages that
keep their own `Sjbz`, `BG44`, and optional `FGbz` chunks on top of the shared
dictionary. `--shared-dict-pages` sets the page-count threshold for promoting
a symbol into the shared dictionary on either path.

Layered `quality` / `archival` encodes default to fixed BT.601 thresholding.
`--binarization sauvola` opts into adaptive local thresholding for mixed or
uneven lighting; tune it with `--sauvola-window` and `--sauvola-k`.
`--bg-inpaint` fills fully masked background blocks from neighbouring unmasked
pixels, which can reduce dark boxes under heavy text strokes.
`--block-classify` routes photo and halftone blocks wholly to the background
layer instead of shredding them into mask speckle (mixed text+photo layouts);
pair it with `--adaptive-bg-subsample`, which densifies the background grid
where unmasked detail warrants it, so routed photos keep their detail. These
knobs are opt-in, only affect layered profiles, and do not change lossless
JB2 defaults.
Library callers can use the same controls with `PageEncoder::with_segment_options`.
For newly encoded pages, `PageEncoder::with_metadata` emits the metadata in an
`ANTz` annotation chunk, where DjVuLibre reads it; for existing documents,
`DjVuDocumentMut::set_metadata(...)` and `page_mut(...).set_metadata(...)`
perform a mutation while preserving untouched chunks. These are deliberately
separate fresh-encode and mutation APIs.

## OCR

`djvu ocr` runs OCR on the pages of a file and writes a new DjVu file with the
text layer embedded. The subcommand exists only when `djvu` is built with the
`ocr-tesseract` or `ocr-onnx` feature (`cargo install djvu-rs --features
cli,ocr-tesseract`).

| Flag | Default | Meaning |
|------|---------|---------|
| `--backend` (`-b`) | `tesseract` | `tesseract` (system Tesseract, the supported backend) or `onnx` (experimental neural pipeline, models from the pinned manifest) |
| `--lang` (`-l`) | `eng` | Recognition languages, for example `rus+eng` |
| `--model` | none | Unused. `--backend onnx` loads its models from the pinned manifest; the flag stays for CLI-shape stability |
| `--output` (`-o`) | required | Output DjVu file with the OCR text layer |

See [OCR recognition backends](guide.md#ocr-recognition-backends) for model
fetching and the quality figures.
