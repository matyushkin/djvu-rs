"""Render → pixel sanity: dimensions, non-blank content, DPI scaling."""

from __future__ import annotations

import djvu_rs as djvu
import pytest


def _is_blank(data: bytes) -> bool:
    """True if every pixel is identical (e.g. all-white or all-zero)."""
    return len(set(data)) <= 1


def test_render_native_dpi_dimensions(boy_path):
    doc = djvu.Document.open(str(boy_path))
    page = doc.page(0)
    pix = page.render()
    assert pix.width == page.width
    assert pix.height == page.height


def test_render_data_length_matches_rgba(boy_path):
    doc = djvu.Document.open(str(boy_path))
    pix = doc.page(0).render()
    assert len(pix.data()) == pix.width * pix.height * 4


def test_render_not_blank(boy_path):
    doc = djvu.Document.open(str(boy_path))
    pix = doc.page(0).render()
    assert not _is_blank(pix.data())


def test_render_jb2_not_blank(boy_jb2_path):
    doc = djvu.Document.open(str(boy_jb2_path))
    pix = doc.page(0).render()
    assert not _is_blank(pix.data())
    # Bilevel JB2 content should render as more than just two literal bytes
    # (RGBA channels vary even for a black/white page).
    assert len(set(pix.data())) > 1


def test_render_with_target_dpi_scales(boy_path):
    doc = djvu.Document.open(str(boy_path))
    page = doc.page(0)
    native = page.render()
    half = page.render(dpi=page.dpi / 2)
    assert half.width == round(native.width / 2)
    assert half.height == round(native.height / 2)


def test_render_zero_dpi_is_the_page_resolution(boy_path):
    page = djvu.Document.open(str(boy_path)).page(0)
    native = page.render()
    zero = page.render(dpi=0)
    assert (zero.width, zero.height) == (native.width, native.height)
    assert zero.data() == native.data()


@pytest.mark.parametrize('dpi', [-1, float('nan'), float('-inf')])
def test_render_rejects_a_dpi_below_zero(boy_path, dpi):
    page = djvu.Document.open(str(boy_path)).page(0)
    with pytest.raises(ValueError, match='dpi must be 0 or more'):
        page.render(dpi=dpi)


def test_render_upscale(boy_path):
    doc = djvu.Document.open(str(boy_path))
    page = doc.page(0)
    native = page.render()
    doubled = page.render(dpi=page.dpi * 2)
    assert doubled.width == native.width * 2
    assert doubled.height == native.height * 2


def test_render_all_pages_multipage(multipage_path):
    doc = djvu.Document.open(str(multipage_path))
    for i in range(doc.page_count()):
        page = doc.page(i)
        pix = page.render()
        assert pix.width == page.width
        assert pix.height == page.height
        assert not _is_blank(pix.data())


def test_render_alpha_channel_opaque(boy_path):
    """RGBA output — alpha channel should be fully opaque (255) for a plain page."""
    doc = djvu.Document.open(str(boy_path))
    pix = doc.page(0).render()
    data = pix.data()
    alphas = data[3::4]
    assert set(alphas) == {255}


# ── permissive rendering of a damaged page ──────────────────────────────────


def test_render_strict_by_default_raises_on_damaged_page(damaged_boy_bytes):
    page = djvu.Document.from_bytes(damaged_boy_bytes).page(0)
    with pytest.raises(djvu.DecodeError):
        page.render()
    with pytest.raises(djvu.DecodeError):
        page.render(permissive=False)


def test_render_permissive_returns_an_image_for_a_damaged_page(
    damaged_boy_bytes, boy_path
):
    page = djvu.Document.from_bytes(damaged_boy_bytes).page(0)
    intact = djvu.Document.open(str(boy_path)).page(0)
    pix = page.render(permissive=True)
    assert (pix.width, pix.height) == (intact.width, intact.height)
    assert len(pix.data()) == pix.width * pix.height * 4


def test_render_permissive_honours_dpi_size_and_region(damaged_boy_bytes):
    page = djvu.Document.from_bytes(damaged_boy_bytes).page(0)
    half = page.render(dpi=page.dpi / 2, permissive=True)
    assert half.width == round(page.width / 2)
    exact = page.render(size=(64, 80), permissive=True)
    assert (exact.width, exact.height) == (64, 80)
    crop = page.render(region=(0, 0, 32, 40), permissive=True)
    assert (crop.width, crop.height) == (32, 40)
    with pytest.raises(djvu.DecodeError):
        page.render(size=(64, 80))


def test_render_permissive_is_identical_on_an_intact_page(boy_path):
    page = djvu.Document.open(str(boy_path)).page(0)
    assert page.render(permissive=True).data() == page.render().data()


def test_render_permissive_is_keyword_only(boy_path):
    page = djvu.Document.open(str(boy_path)).page(0)
    with pytest.raises(TypeError):
        page.render(None, None, None, None, True)  # type: ignore[call-arg]
