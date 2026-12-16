"""Shared pytest fixtures for the djvu-py test suite.

Corpus/fixture files live at the workspace root (``tests/corpus`` and
``tests/fixtures``), one level above the ``djvu-py`` crate — resolved
relative to this file so pytest can be invoked from any working directory.
"""

from __future__ import annotations

from pathlib import Path

import pytest

# djvu-py/tests/conftest.py -> djvu-py/ -> repo root
REPO_ROOT = Path(__file__).resolve().parents[2]
CORPUS_DIR = REPO_ROOT / "tests" / "corpus"
FIXTURES_DIR = REPO_ROOT / "tests" / "fixtures"


def _require(path: Path) -> Path:
    if not path.exists():
        pytest.skip(f"corpus file not found: {path}")
    return path


@pytest.fixture(scope="session")
def boy_path() -> Path:
    """Smallest fixture: 1 page, 192x256, no text layer."""
    return _require(FIXTURES_DIR / "boy.djvu")


@pytest.fixture(scope="session")
def navm_path() -> Path:
    """6 pages, bookmarks (NAVM), map areas on the first page."""
    return _require(FIXTURES_DIR / "navm_fgbz.djvu")


@pytest.fixture(scope="session")
def legacy_path() -> Path:
    """A legacy FORM:BM44 image file: one page with no editable layers."""
    return _require(FIXTURES_DIR / "legacy_bm44.djvu")


@pytest.fixture(scope="session")
def boy_jb2_path() -> Path:
    """1 page, JB2 (bilevel) encoded, no text layer."""
    return _require(FIXTURES_DIR / "boy_jb2.djvu")


@pytest.fixture(scope="session")
def multipage_path() -> Path:
    """2 pages, has an OCR text layer — small enough to be fast."""
    return _require(CORPUS_DIR / "cable_1973_100133.djvu")


@pytest.fixture(scope="session")
def watchmaker_path() -> Path:
    """12 pages, ~2550x3301 each — used for GIL-release timing."""
    return _require(CORPUS_DIR / "watchmaker.djvu")


@pytest.fixture(scope="session")
def boy_bytes(boy_path: Path) -> bytes:
    return boy_path.read_bytes()


@pytest.fixture(scope="session")
def damaged_boy_bytes(boy_path: Path) -> bytes:
    """``boy.djvu`` with its BG44 chunk cut to 4 bytes.

    The page still parses, but the IW44 background cannot decode: a strict
    render fails and a permissive one returns a best-effort image. The
    outer FORM length and the BG44 length are patched to match, so the file
    stays well formed. Mirrors ``make_truncated_bg44_djvu`` in
    ``tests/document_and_render.rs``.
    """
    data = boy_path.read_bytes()
    pos = data.index(b"BG44")
    chunk_len = int.from_bytes(data[pos + 4 : pos + 8], "big")
    kept = 4
    form_len = int.from_bytes(data[8:12], "big") - (chunk_len - kept)
    return (
        data[:8]
        + form_len.to_bytes(4, "big")
        + data[12 : pos + 4]
        + kept.to_bytes(4, "big")
        + data[pos + 8 : pos + 8 + kept]
    )
