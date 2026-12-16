//! CLI coverage for the previously-untested `render` layer/rotation/CBZ paths
//! and the `text` format/output paths of the `djvu` binary.

use assert_cmd::Command;
use predicates::prelude::*;
use std::path::PathBuf;

fn corpus(name: &str) -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("tests/corpus")
        .join(name)
}

fn out(name: &str) -> PathBuf {
    PathBuf::from(env!("CARGO_TARGET_TMPDIR")).join(name)
}

fn djvu() -> Command {
    Command::cargo_bin("djvu").unwrap()
}

// ── render --layer ────────────────────────────────────────────────────────────

#[test]
fn render_layer_mask_writes_png() {
    let dst = out("layer_mask.png");
    djvu()
        .args([
            "render",
            corpus("cable_1973_100133.djvu").to_str().unwrap(),
            "--layer",
            "mask",
            "--output",
            dst.to_str().unwrap(),
        ])
        .assert()
        .success();
    assert!(dst.exists() && dst.metadata().unwrap().len() > 0);
}

#[test]
fn render_all_layer_mask_writes_directory() {
    let dir = out("layer_mask_all");
    djvu()
        .args([
            "render",
            corpus("conquete_paix.djvu").to_str().unwrap(),
            "--all",
            "--layer",
            "mask",
            "--output",
            dir.to_str().unwrap(),
        ])
        .assert()
        .success();
    let pngs = std::fs::read_dir(&dir).unwrap().count();
    assert!(pngs > 1, "expected multiple page PNGs, got {pngs}");
}

#[test]
fn render_layer_background_writes_png() {
    // conquete_paix page 3 carries a BG44 background layer.
    let dst = out("layer_bg.png");
    djvu()
        .args([
            "render",
            corpus("conquete_paix.djvu").to_str().unwrap(),
            "--page",
            "3",
            "--layer",
            "background",
            "--output",
            dst.to_str().unwrap(),
        ])
        .assert()
        .success();
    assert!(dst.exists() && dst.metadata().unwrap().len() > 0);
}

#[test]
fn render_layer_foreground_writes_png() {
    // conquete_paix page 1 carries an FGbz foreground layer.
    let dst = out("layer_fg.png");
    djvu()
        .args([
            "render",
            corpus("conquete_paix.djvu").to_str().unwrap(),
            "--page",
            "1",
            "--layer",
            "foreground",
            "--output",
            dst.to_str().unwrap(),
        ])
        .assert()
        .success();
    assert!(dst.exists() && dst.metadata().unwrap().len() > 0);
}

// ── render --layer with --rotate and --dpi (#1050) ───────────────────────────

/// Width and height from the IHDR chunk of a PNG file.
fn png_size(path: &std::path::Path) -> (u32, u32) {
    let bytes = std::fs::read(path).unwrap();
    assert_eq!(&bytes[..8], b"\x89PNG\r\n\x1a\n", "{path:?} is not a PNG");
    let be = |i: usize| u32::from_be_bytes(bytes[i..i + 4].try_into().unwrap());
    (be(16), be(20))
}

fn render_layer_png(file: &str, page: &str, layer: &str, rotate: &str, name: &str) -> PathBuf {
    let dst = out(name);
    djvu()
        .args([
            "render",
            corpus(file).to_str().unwrap(),
            "--page",
            page,
            "--layer",
            layer,
            "--rotate",
            rotate,
            "--output",
            dst.to_str().unwrap(),
        ])
        .assert()
        .success();
    dst
}

#[test]
fn render_layers_apply_rotation() {
    for (file, page, layer) in [
        ("cable_1973_100133.djvu", "1", "mask"),
        ("conquete_paix.djvu", "1", "foreground"),
        ("conquete_paix.djvu", "3", "background"),
    ] {
        let plain = render_layer_png(file, page, layer, "none", &format!("rot_{layer}_none.png"));
        let (w, h) = png_size(&plain);
        let mut bytes = Vec::new();
        for (rot, swapped) in [("cw90", true), ("ccw90", true), ("rot180", false)] {
            let dst = render_layer_png(file, page, layer, rot, &format!("rot_{layer}_{rot}.png"));
            let expected = if swapped { (h, w) } else { (w, h) };
            assert_eq!(png_size(&dst), expected, "{layer} rotated {rot}");
            bytes.push(std::fs::read(dst).unwrap());
        }
        // A turn must change the pixels, not only the header: opposite
        // quarter turns differ from each other and from the half turn.
        assert_ne!(bytes[0], bytes[1], "{layer}: cw90 equals ccw90");
        assert_ne!(
            bytes[0],
            std::fs::read(&plain).unwrap(),
            "{layer}: cw90 equals none"
        );
    }
}

#[test]
fn render_layer_with_explicit_dpi_is_refused() {
    for layer in ["mask", "foreground", "background"] {
        let dst = out(&format!("layer_{layer}_dpi_refused.png"));
        let _ = std::fs::remove_file(&dst);
        djvu()
            .args([
                "render",
                corpus("conquete_paix.djvu").to_str().unwrap(),
                "--layer",
                layer,
                "--dpi",
                "72",
                "--output",
                dst.to_str().unwrap(),
            ])
            .assert()
            .failure()
            .stderr(predicate::str::contains("unsupported option combination"))
            .stderr(predicate::str::contains(format!(
                "--dpi cannot be used with --layer {layer}"
            )))
            .stderr(predicate::str::contains("stored resolution"));
        assert!(!dst.exists(), "a refused command must not write a file");
    }
}

#[test]
fn render_layer_with_dpi_and_wrong_format_lists_both_conflicts() {
    let dst = out("layer_two_conflicts.pdf");
    let _ = std::fs::remove_file(&dst);
    djvu()
        .args([
            "render",
            corpus("cable_1973_100133.djvu").to_str().unwrap(),
            "--layer",
            "mask",
            "--format",
            "pdf",
            "--dpi",
            "72",
            "--output",
            dst.to_str().unwrap(),
        ])
        .assert()
        .failure()
        .stderr(predicate::str::contains("--layer mask writes a PNG"))
        .stderr(predicate::str::contains("--dpi cannot be used"));
    assert!(!dst.exists());
}

// ── render --rotate ───────────────────────────────────────────────────────────

#[test]
fn render_rotations_write_png() {
    for rot in ["cw90", "rot180", "ccw90"] {
        let dst = out(&format!("rot_{rot}.png"));
        djvu()
            .args([
                "render",
                corpus("watchmaker.djvu").to_str().unwrap(),
                "--rotate",
                rot,
                "--dpi",
                "72",
                "--output",
                dst.to_str().unwrap(),
            ])
            .assert()
            .success();
        assert!(
            dst.exists() && dst.metadata().unwrap().len() > 0,
            "rotate {rot}"
        );
    }
}

// ── render --format cbz ───────────────────────────────────────────────────────

#[test]
fn render_all_cbz_writes_archive() {
    let dst = out("pages.cbz");
    djvu()
        .args([
            "render",
            corpus("conquete_paix.djvu").to_str().unwrap(),
            "--all",
            "--format",
            "cbz",
            "--dpi",
            "72",
            "--output",
            dst.to_str().unwrap(),
        ])
        .assert()
        .success();
    assert!(dst.exists() && dst.metadata().unwrap().len() > 0);
}

// ── text --format / --output ──────────────────────────────────────────────────

#[test]
fn text_hocr_format_emits_markup() {
    djvu()
        .args([
            "text",
            corpus("watchmaker.djvu").to_str().unwrap(),
            "--format",
            "hocr",
        ])
        .assert()
        .success()
        .stdout(predicate::str::contains("<"));
}

#[test]
fn text_alto_format_emits_markup() {
    djvu()
        .args([
            "text",
            corpus("watchmaker.djvu").to_str().unwrap(),
            "--format",
            "alto",
        ])
        .assert()
        .success()
        .stdout(predicate::str::contains("<"));
}

#[test]
fn text_output_to_file_writes_content() {
    let dst = out("text_out.txt");
    djvu()
        .args([
            "text",
            corpus("watchmaker.djvu").to_str().unwrap(),
            "--output",
            dst.to_str().unwrap(),
        ])
        .assert()
        .success();
    assert!(dst.exists());
    assert!(
        !std::fs::read_to_string(&dst).unwrap().trim().is_empty(),
        "text file should have content"
    );
}
