//! `djvu render --permissive` (#1051): strict stays the default, the flag
//! opts in to a best-effort image for a page with damaged chunks.

use assert_cmd::Command;
use predicates::prelude::*;
use std::path::{Path, PathBuf};

fn corpus(name: &str) -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("tests/corpus")
        .join(name)
}

fn djvu() -> Command {
    Command::cargo_bin("djvu").unwrap()
}

/// `tests/fixtures/boy.djvu` with its BG44 chunk cut to 4 bytes, so the IW44
/// background cannot decode. Same construction as `make_truncated_bg44_djvu`
/// in `tests/document_and_render.rs`.
fn write_damaged_boy(dir: &Path) -> PathBuf {
    let data =
        std::fs::read(PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("tests/fixtures/boy.djvu"))
            .unwrap();
    let pos = data
        .windows(4)
        .position(|w| w == b"BG44")
        .expect("boy.djvu must have a BG44 chunk");
    let chunk_len = u32::from_be_bytes(data[pos + 4..pos + 8].try_into().unwrap());
    let kept = 4u32;
    let form_len = u32::from_be_bytes(data[8..12].try_into().unwrap()) - (chunk_len - kept);

    let mut out = data[..8].to_vec();
    out.extend_from_slice(&form_len.to_be_bytes());
    out.extend_from_slice(&data[12..pos + 4]);
    out.extend_from_slice(&kept.to_be_bytes());
    out.extend_from_slice(&data[pos + 8..pos + 8 + kept as usize]);

    let path = dir.join("damaged.djvu");
    std::fs::write(&path, out).unwrap();
    path
}

fn png_size(path: &Path) -> (u32, u32) {
    let bytes = std::fs::read(path).unwrap();
    assert_eq!(&bytes[..4], b"\x89PNG", "{path:?} is not a PNG");
    let be = |i: usize| u32::from_be_bytes(bytes[i..i + 4].try_into().unwrap());
    (be(16), be(20))
}

#[test]
fn render_damaged_page_fails_by_default_and_writes_nothing() {
    let dir = tempfile::tempdir().unwrap();
    let file = write_damaged_boy(dir.path());
    let out = dir.path().join("page.png");

    djvu()
        .args([
            "render",
            file.to_str().unwrap(),
            "-o",
            out.to_str().unwrap(),
        ])
        .assert()
        .failure()
        .stderr(predicate::str::is_empty().not());
    assert!(!out.exists(), "a failed strict render must not write a PNG");
}

#[test]
fn render_permissive_writes_a_png_for_a_damaged_page() {
    let dir = tempfile::tempdir().unwrap();
    let file = write_damaged_boy(dir.path());
    let out = dir.path().join("page.png");

    djvu()
        .args([
            "render",
            file.to_str().unwrap(),
            "--permissive",
            "-o",
            out.to_str().unwrap(),
        ])
        .assert()
        .success();

    // Same size as the intact page renders at.
    let intact = dir.path().join("intact.png");
    djvu()
        .args([
            "render",
            PathBuf::from(env!("CARGO_MANIFEST_DIR"))
                .join("tests/fixtures/boy.djvu")
                .to_str()
                .unwrap(),
            "-o",
            intact.to_str().unwrap(),
        ])
        .assert()
        .success();
    assert_eq!(png_size(&out), png_size(&intact));
}

#[test]
fn render_permissive_honours_dpi_and_rotate() {
    let dir = tempfile::tempdir().unwrap();
    let file = write_damaged_boy(dir.path());
    let plain = dir.path().join("plain.png");
    let turned = dir.path().join("turned.png");

    for (extra, out) in [
        (&["--dpi", "72"][..], &plain),
        (&["--dpi", "72", "--rotate", "cw90"][..], &turned),
    ] {
        djvu()
            .args(["render", file.to_str().unwrap(), "--permissive"])
            .args(extra)
            .args(["-o", out.to_str().unwrap()])
            .assert()
            .success();
    }
    let (w, h) = png_size(&plain);
    assert_eq!(png_size(&turned), (h, w));
}

#[test]
fn render_permissive_all_renders_every_page() {
    let dir = tempfile::tempdir().unwrap();
    let file = write_damaged_boy(dir.path());
    let out = dir.path().join("pages");

    // `--all` takes the parallel path when the `parallel` feature is on; with
    // --permissive it must still honour the flag.
    djvu()
        .args([
            "render",
            file.to_str().unwrap(),
            "--all",
            "--permissive",
            "-o",
            out.to_str().unwrap(),
        ])
        .assert()
        .success();
    assert!(out.join("page_0001.png").exists());

    let strict = dir.path().join("strict_pages");
    djvu()
        .args([
            "render",
            file.to_str().unwrap(),
            "--all",
            "-o",
            strict.to_str().unwrap(),
        ])
        .assert()
        .failure();
}

#[test]
fn render_permissive_on_an_intact_page_matches_strict() {
    let dir = tempfile::tempdir().unwrap();
    let strict = dir.path().join("strict.png");
    let loose = dir.path().join("loose.png");
    for (extra, out) in [(&[][..], &strict), (&["--permissive"][..], &loose)] {
        djvu()
            .args(["render", corpus("watchmaker.djvu").to_str().unwrap()])
            .args(["--dpi", "72"])
            .args(extra)
            .args(["-o", out.to_str().unwrap()])
            .assert()
            .success();
    }
    assert_eq!(
        std::fs::read(strict).unwrap(),
        std::fs::read(loose).unwrap()
    );
}

/// Run a refused combination: non-zero exit, a message naming both options,
/// and no output file.
fn assert_refused(args: &[&str], needles: &[&str]) {
    let dir = tempfile::tempdir().unwrap();
    let file = write_damaged_boy(dir.path());
    let out = dir.path().join("out.bin");
    let mut assert = djvu()
        .args(["render", file.to_str().unwrap(), "--permissive"])
        .args(args)
        .args(["-o", out.to_str().unwrap()])
        .assert()
        .failure()
        .stderr(predicate::str::contains("unsupported option combination"));
    for needle in needles {
        assert = assert.stderr(predicate::str::contains(*needle));
    }
    assert!(!out.exists(), "a refused command must not write {out:?}");
}

#[test]
fn render_permissive_with_pdf_epub_or_cbz_is_refused() {
    for format in ["pdf", "epub", "cbz"] {
        assert_refused(
            &["--format", format],
            &["--permissive", &format!("--format {format}")],
        );
    }
}

#[test]
fn render_permissive_with_a_single_layer_is_refused() {
    for layer in ["mask", "foreground", "background"] {
        assert_refused(
            &["--layer", layer],
            &["--permissive", &format!("--layer {layer}")],
        );
    }
}

#[test]
fn render_help_describes_permissive() {
    djvu()
        .args(["render", "--help"])
        .assert()
        .success()
        .stdout(predicate::str::contains("--permissive"));
}
