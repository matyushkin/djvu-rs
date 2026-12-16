//! TDD tests for `djvu render --format pdf|cbz`.

use assert_cmd::Command;
use predicates::prelude::*;
use std::path::PathBuf;

fn corpus(name: &str) -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("tests/corpus")
        .join(name)
}

// ── PDF ───────────────────────────────────────────────────────────────────────

#[test]
fn render_pdf_single_page_has_pdf_magic() {
    let dir = tempfile::tempdir().unwrap();
    let out = dir.path().join("page.pdf");

    Command::cargo_bin("djvu")
        .unwrap()
        .args([
            "render",
            corpus("watchmaker.djvu").to_str().unwrap(),
            "--format",
            "pdf",
            "-o",
            out.to_str().unwrap(),
        ])
        .assert()
        .success();

    assert!(out.exists(), "PDF not created");
    let bytes = std::fs::read(&out).unwrap();
    assert!(bytes.starts_with(b"%PDF-"), "not a valid PDF (bad magic)");
}

#[test]
#[ignore = "renders all pages of conquete_paix.djvu — slow, run with --ignored"]
fn render_pdf_all_pages_has_page_count() {
    let dir = tempfile::tempdir().unwrap();
    let out = dir.path().join("all.pdf");

    Command::cargo_bin("djvu")
        .unwrap()
        .args([
            "render",
            corpus("conquete_paix.djvu").to_str().unwrap(),
            "--format",
            "pdf",
            "--all",
            "-o",
            out.to_str().unwrap(),
        ])
        .assert()
        .success();

    assert!(out.exists());
    let bytes = std::fs::read(&out).unwrap();
    // PDF page count is stored as /Count N in the Pages dict (ASCII in the header portion)
    assert!(
        bytes.windows(6).any(|w| w == b"/Count"),
        "PDF missing /Count entry"
    );
}

#[test]
fn render_pdf_output_is_not_empty() {
    let dir = tempfile::tempdir().unwrap();
    let out = dir.path().join("page.pdf");

    Command::cargo_bin("djvu")
        .unwrap()
        .args([
            "render",
            corpus("watchmaker.djvu").to_str().unwrap(),
            "--format",
            "pdf",
            "-o",
            out.to_str().unwrap(),
        ])
        .assert()
        .success();

    let len = std::fs::metadata(&out).unwrap().len();
    assert!(len > 1024, "PDF is suspiciously small ({len} bytes)");
}

// ── CBZ ───────────────────────────────────────────────────────────────────────

#[test]
fn render_cbz_single_page_has_zip_magic() {
    let dir = tempfile::tempdir().unwrap();
    let out = dir.path().join("page.cbz");

    Command::cargo_bin("djvu")
        .unwrap()
        .args([
            "render",
            corpus("watchmaker.djvu").to_str().unwrap(),
            "--format",
            "cbz",
            "-o",
            out.to_str().unwrap(),
        ])
        .assert()
        .success();

    assert!(out.exists(), "CBZ not created");
    let bytes = std::fs::read(&out).unwrap();
    // ZIP local file header magic: PK\x03\x04
    assert_eq!(&bytes[..4], b"PK\x03\x04", "not a valid ZIP/CBZ");
}

#[test]
#[ignore = "renders all pages of conquete_paix.djvu — slow, run with --ignored"]
fn render_cbz_all_pages_contains_multiple_entries() {
    let dir = tempfile::tempdir().unwrap();
    let out = dir.path().join("all.cbz");

    Command::cargo_bin("djvu")
        .unwrap()
        .args([
            "render",
            corpus("conquete_paix.djvu").to_str().unwrap(),
            "--format",
            "cbz",
            "--all",
            "-o",
            out.to_str().unwrap(),
        ])
        .assert()
        .success();

    assert!(out.exists());
    // Count PNG entries in the ZIP using the central directory signature PK\x01\x02
    let bytes = std::fs::read(&out).unwrap();
    let count = bytes.windows(4).filter(|w| *w == b"PK\x01\x02").count();
    assert!(
        count > 1,
        "CBZ should contain multiple entries, got {count}"
    );
}

#[test]
fn render_cbz_entry_is_valid_png() {
    let dir = tempfile::tempdir().unwrap();
    let out = dir.path().join("page.cbz");

    Command::cargo_bin("djvu")
        .unwrap()
        .args([
            "render",
            corpus("watchmaker.djvu").to_str().unwrap(),
            "--format",
            "cbz",
            "-o",
            out.to_str().unwrap(),
        ])
        .assert()
        .success();

    // Extract and verify the first PNG inside the ZIP
    let bytes = std::fs::read(&out).unwrap();
    // Find PNG magic \x89PNG after local file header (at offset ~30 + name len)
    let png_magic = b"\x89PNG";
    assert!(
        bytes.windows(4).any(|w| w == png_magic),
        "CBZ entry does not contain a valid PNG"
    );
}

// ── error cases ───────────────────────────────────────────────────────────────

#[test]
fn render_unknown_format_exits_nonzero() {
    let dir = tempfile::tempdir().unwrap();
    let out = dir.path().join("page.xyz");

    Command::cargo_bin("djvu")
        .unwrap()
        .args([
            "render",
            corpus("watchmaker.djvu").to_str().unwrap(),
            "--format",
            "xyz",
            "-o",
            out.to_str().unwrap(),
        ])
        .assert()
        .failure()
        .stderr(predicate::str::is_empty().not());
}

// ── options that PDF and EPUB cannot honour (#1050) ───────────────────────────
//
// Every option either takes effect or the command fails naming the unsupported
// combination. A refused command writes no output file and exits non-zero.

fn djvu() -> Command {
    Command::cargo_bin("djvu").unwrap()
}

/// Run `djvu render` on `file` with `args` and expect a refusal whose stderr
/// holds every fragment in `needles`; the output file must not exist.
fn assert_refused(file: &str, args: &[&str], needles: &[&str]) {
    let dir = tempfile::tempdir().unwrap();
    let out = dir.path().join("out.bin");
    let mut cmd = djvu();
    cmd.args(["render", corpus(file).to_str().unwrap()])
        .args(args)
        .args(["-o", out.to_str().unwrap()]);
    let mut assert = cmd
        .assert()
        .failure()
        .stderr(predicate::str::contains("unsupported option combination"));
    for needle in needles {
        assert = assert.stderr(predicate::str::contains(*needle));
    }
    assert!(!out.exists(), "a refused command must not write {out:?}");
}

#[test]
fn render_pdf_dpi_takes_effect() {
    let dir = tempfile::tempdir().unwrap();
    let render = |extra: &[&str], name: &str| {
        let out = dir.path().join(name);
        djvu()
            .args(["render", corpus("map_atlas_sample.djvu").to_str().unwrap()])
            .args(["--format", "pdf"])
            .args(extra)
            .args(["-o", out.to_str().unwrap()])
            .assert()
            .success();
        std::fs::read(out).unwrap()
    };
    let default = render(&[], "default.pdf");
    let explicit_150 = render(&["--dpi", "150"], "dpi150.pdf");
    let low = render(&["--dpi", "72"], "dpi72.pdf");
    assert_eq!(default, explicit_150, "the default dpi must stay 150");
    assert!(
        low.len() < default.len() / 2,
        "--dpi 72 must shrink the page image: {} vs {} bytes",
        low.len(),
        default.len()
    );
}

#[test]
fn render_epub_dpi_takes_effect() {
    let dir = tempfile::tempdir().unwrap();
    let render = |extra: &[&str], name: &str| {
        let out = dir.path().join(name);
        djvu()
            .args(["render", corpus("map_atlas_sample.djvu").to_str().unwrap()])
            .args(["--format", "epub"])
            .args(extra)
            .args(["-o", out.to_str().unwrap()])
            .assert()
            .success();
        std::fs::metadata(out).unwrap().len()
    };
    let default = render(&[], "default.epub");
    let low = render(&["--dpi", "72"], "dpi72.epub");
    assert!(
        low < default / 2,
        "--dpi 72 must shrink the page images: {low} vs {default} bytes"
    );
}

#[test]
fn render_pdf_with_explicit_page_is_refused() {
    assert_refused(
        "watchmaker.djvu",
        &["--format", "pdf", "--page", "2"],
        &["--page", "pdf", "whole document"],
    );
}

#[test]
fn render_epub_with_explicit_page_is_refused() {
    // `--page 1` is explicit too: it must not pass as "the default".
    assert_refused(
        "watchmaker.djvu",
        &["--format", "epub", "-p", "1"],
        &["--page", "epub", "whole document"],
    );
}

#[test]
fn render_pdf_with_rotate_is_refused() {
    assert_refused(
        "watchmaker.djvu",
        &["--format", "pdf", "--rotate", "cw90"],
        &["--rotate cw90", "pdf"],
    );
}

#[test]
fn render_epub_with_rotate_is_refused() {
    assert_refused(
        "watchmaker.djvu",
        &["--format", "epub", "--rotate", "ccw90"],
        &["--rotate ccw90", "epub"],
    );
}

#[test]
fn render_pdf_refusal_lists_every_conflict() {
    assert_refused(
        "watchmaker.djvu",
        &["--format", "pdf", "--page", "2", "--rotate", "rot180"],
        &["--page", "--rotate rot180"],
    );
}

#[test]
fn render_single_layer_with_non_png_format_is_refused() {
    for format in ["pdf", "epub", "cbz"] {
        assert_refused(
            "cable_1973_100133.djvu",
            &["--layer", "mask", "--format", format],
            &["--layer mask", &format!("--format {format}")],
        );
    }
}
