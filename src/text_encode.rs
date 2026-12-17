//! TXTa/TXTz text layer encoder.
//!
//! Serializes a [`TextLayer`] back into the DjVu binary text chunk format.
//! The encoded data can be embedded as a TXTa chunk (uncompressed) or
//! compressed with BZZ and written as TXTz.

use crate::text::{TextLayer, TextZone, TextZoneKind};

/// Text-layer format version written after the text (`DjVuTXT::Zone::version`).
const TEXT_VERSION: u8 = 1;

/// Encode a [`TextLayer`] to TXTa binary format (uncompressed).
///
/// The binary format is:
/// - u24be: text length
/// - UTF-8 text bytes
/// - u8: version (1, DjVuLibre `DjVuTXT::Zone::version`; it rejects others)
/// - zone tree (recursive)
///
/// Coordinates are converted from top-left origin (as stored in `TextZone`)
/// back to DjVu bottom-left origin using `page_height`.
///
/// # Size limits
///
/// The text length is an unsigned 24-bit field. A zone's text length and child
/// count are signed 24-bit fields, and each zone box value and offset is a
/// 16-bit field. A text above 16 777 215 bytes (8 388 607 for one zone), or a
/// box value outside -32 768..=32 767, is truncated. The function does not
/// report this.
pub fn encode_text_layer(layer: &TextLayer, page_height: u32) -> Vec<u8> {
    let text_bytes = layer.text.as_bytes();
    let text_len = text_bytes.len();

    // Estimate capacity: header + text + version + zones
    let mut buf = Vec::with_capacity(text_len + 128);

    // u24be text length
    write_u24(&mut buf, text_len as u32);

    // UTF-8 text
    buf.extend_from_slice(text_bytes);

    // Version byte. DjVuLibre throws "Text version unexpected" on anything
    // but 1.
    buf.push(TEXT_VERSION);

    // Encode zone tree
    if let Some(root) = layer.zones.first() {
        let _ = encode_zone(&mut buf, root, None, None, &layer.text, page_height);
    }

    buf
}

/// Encode a zone and its children recursively.
fn encode_zone(
    buf: &mut Vec<u8>,
    zone: &TextZone,
    parent: Option<&ZoneCtx>,
    prev: Option<&ZoneCtx>,
    full_text: &str,
    page_height: u32,
) -> ZoneCtx {
    // Type byte
    let type_byte = match zone.kind {
        TextZoneKind::Page => 1u8,
        TextZoneKind::Column => 2,
        TextZoneKind::Region => 3,
        TextZoneKind::Para => 4,
        TextZoneKind::Line => 5,
        TextZoneKind::Word => 6,
        TextZoneKind::Character => 7,
    };
    buf.push(type_byte);

    // Convert from top-left to bottom-left coordinates
    // bl_y = page_height - (tl_y + height)
    // i64 holds every sum and difference of the u32 box values below.
    let abs_x = i64::from(zone.rect.x);
    let width = i64::from(zone.rect.width);
    let height = i64::from(zone.rect.height);
    let abs_y = i64::from(page_height) - (i64::from(zone.rect.y) + height);

    // Find text_start: byte offset of zone.text within full_text. Search from
    // where the zone can begin (end of the previous sibling, else start of the
    // parent), so a repeated word maps to its own occurrence, not the first
    // one on the page.
    let search_from = prev
        .map(|p| p.text_start + p.text_len)
        .or(parent.map(|p| p.text_start))
        .unwrap_or(0)
        .max(0) as usize;
    let text_start = full_text
        .get(search_from..)
        .and_then(|rest| rest.find(&zone.text))
        .map(|offset| search_from + offset)
        .or_else(|| full_text.find(&zone.text))
        .unwrap_or(0) as i64;
    let text_len = zone.text.len() as i64;

    // Apply inverse delta encoding to match DjVuLibre `DjVuTXT::Zone::decode`
    // (and text.rs `parse_zone`): a sibling is relative to the previous
    // sibling's own box and text span, the first child to its parent.
    let (dx, dy, dts) = if let Some(prev) = prev {
        match type_byte {
            1 | 4 | 5 => {
                // PAGE, PARAGRAPH, LINE
                let dx = abs_x - prev.x;
                let dy = prev.y - (abs_y + height);
                (dx, dy, text_start - (prev.text_start + prev.text_len))
            }
            _ => {
                // COLUMN, REGION, WORD, CHARACTER
                let dx = abs_x - (prev.x + prev.width);
                let dy = abs_y - prev.y;
                (dx, dy, text_start - (prev.text_start + prev.text_len))
            }
        }
    } else if let Some(parent) = parent {
        let dx = abs_x - parent.x;
        let dy = parent.y + parent.height - (abs_y + height);
        (dx, dy, text_start - parent.text_start)
    } else {
        (abs_x, abs_y, text_start)
    };

    // Write 5 biased i16 fields + i24 text_len
    write_i16_biased(buf, dx);
    write_i16_biased(buf, dy);
    write_i16_biased(buf, width);
    write_i16_biased(buf, height);
    write_i16_biased(buf, dts);
    write_i24(buf, text_len);

    // Children count (i24)
    write_i24(buf, zone.children.len() as i64);

    // Context for children
    let ctx = ZoneCtx {
        x: abs_x,
        y: abs_y,
        width,
        height,
        text_start,
        text_len,
    };

    let mut prev_child: Option<ZoneCtx> = None;
    for child in &zone.children {
        prev_child = Some(encode_zone(
            buf,
            child,
            Some(&ctx),
            prev_child.as_ref(),
            full_text,
            page_height,
        ));
    }
    ctx
}

#[derive(Clone)]
struct ZoneCtx {
    x: i64,
    y: i64,
    width: i64,
    height: i64,
    text_start: i64,
    text_len: i64,
}

fn write_u24(buf: &mut Vec<u8>, val: u32) {
    buf.push((val >> 16) as u8);
    buf.push((val >> 8) as u8);
    buf.push(val as u8);
}

fn write_i16_biased(buf: &mut Vec<u8>, val: i64) {
    let biased = (val + 0x8000) as u16;
    buf.push((biased >> 8) as u8);
    buf.push(biased as u8);
}

fn write_i24(buf: &mut Vec<u8>, val: i64) {
    let v = val as u32;
    buf.push((v >> 16) as u8);
    buf.push((v >> 8) as u8);
    buf.push(v as u8);
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::text::{self, Rect};

    #[test]
    fn encode_decode_roundtrip() {
        let layer = TextLayer {
            text: "Hello World".into(),
            zones: vec![TextZone {
                kind: TextZoneKind::Page,
                rect: Rect {
                    x: 0,
                    y: 0,
                    width: 100,
                    height: 200,
                },
                text: "Hello World".into(),
                children: vec![
                    TextZone {
                        kind: TextZoneKind::Word,
                        rect: Rect {
                            x: 10,
                            y: 20,
                            width: 30,
                            height: 15,
                        },
                        text: "Hello".into(),
                        children: Vec::new(),
                    },
                    TextZone {
                        kind: TextZoneKind::Word,
                        rect: Rect {
                            x: 50,
                            y: 20,
                            width: 40,
                            height: 15,
                        },
                        text: "World".into(),
                        children: Vec::new(),
                    },
                ],
            }],
        };

        let page_height = 200;
        let encoded = encode_text_layer(&layer, page_height);

        // Decode it back
        let decoded = text::parse_text_layer(&encoded, page_height).expect("roundtrip decode");
        assert_eq!(decoded.text, layer.text);
        assert_eq!(decoded.zones.len(), 1);
        assert_eq!(decoded.zones[0].children.len(), 2);
        assert_eq!(decoded.zones[0].children[0].text, "Hello");
        assert_eq!(decoded.zones[0].children[1].text, "World");
    }

    #[test]
    fn encode_all_zone_kinds_roundtrip() {
        // Covers Column(2), Region(3), Para(4), Line(5), Character(7) in encode_zone
        let layer = TextLayer {
            text: "hi".into(),
            zones: vec![TextZone {
                kind: TextZoneKind::Column,
                rect: Rect {
                    x: 0,
                    y: 0,
                    width: 200,
                    height: 300,
                },
                text: "hi".into(),
                children: vec![TextZone {
                    kind: TextZoneKind::Region,
                    rect: Rect {
                        x: 5,
                        y: 5,
                        width: 180,
                        height: 280,
                    },
                    text: "hi".into(),
                    children: vec![TextZone {
                        kind: TextZoneKind::Para,
                        rect: Rect {
                            x: 5,
                            y: 5,
                            width: 180,
                            height: 30,
                        },
                        text: "hi".into(),
                        children: vec![TextZone {
                            kind: TextZoneKind::Line,
                            rect: Rect {
                                x: 5,
                                y: 5,
                                width: 170,
                                height: 20,
                            },
                            text: "hi".into(),
                            children: vec![TextZone {
                                kind: TextZoneKind::Character,
                                rect: Rect {
                                    x: 5,
                                    y: 5,
                                    width: 8,
                                    height: 16,
                                },
                                text: "h".into(),
                                children: vec![],
                            }],
                        }],
                    }],
                }],
            }],
        };
        let page_height = 300u32;
        let encoded = encode_text_layer(&layer, page_height);
        assert!(!encoded.is_empty());
        let decoded = crate::text::parse_text_layer(&encoded, page_height)
            .expect("all-kinds roundtrip must decode");
        assert_eq!(decoded.zones[0].kind, TextZoneKind::Column);
    }

    #[test]
    fn encode_sibling_lines_use_page_para_line_delta_branch() {
        // Two sibling Line zones: the second has prev=Some and type_byte=5,
        // which hits the `1|4|5` delta branch (lines 82-84).
        let layer = TextLayer {
            text: "hello world".into(),
            zones: vec![TextZone {
                kind: TextZoneKind::Page,
                rect: Rect {
                    x: 0,
                    y: 0,
                    width: 200,
                    height: 300,
                },
                text: "hello world".into(),
                children: vec![
                    TextZone {
                        kind: TextZoneKind::Line,
                        rect: Rect {
                            x: 0,
                            y: 0,
                            width: 200,
                            height: 20,
                        },
                        text: "hello".into(),
                        children: vec![],
                    },
                    TextZone {
                        kind: TextZoneKind::Line,
                        rect: Rect {
                            x: 0,
                            y: 30,
                            width: 200,
                            height: 20,
                        },
                        text: "world".into(),
                        children: vec![],
                    },
                ],
            }],
        };
        let page_height = 300u32;
        let encoded = encode_text_layer(&layer, page_height);
        let decoded = crate::text::parse_text_layer(&encoded, page_height)
            .expect("sibling lines must roundtrip");
        assert_eq!(decoded.zones[0].children.len(), 2);
    }

    /// A repeated word must keep its own text span: `find` over the whole
    /// page used to map the second "the" to the first one.
    #[test]
    fn repeated_words_keep_their_own_offsets() {
        let text = "the cat the";
        let word = |x: u32, text: &str| TextZone {
            kind: TextZoneKind::Word,
            rect: Rect {
                x,
                y: 10,
                width: 20,
                height: 10,
            },
            text: text.into(),
            children: vec![],
        };
        let layer = TextLayer {
            text: text.into(),
            zones: vec![TextZone {
                kind: TextZoneKind::Page,
                rect: Rect {
                    x: 0,
                    y: 0,
                    width: 100,
                    height: 50,
                },
                text: text.into(),
                children: vec![TextZone {
                    kind: TextZoneKind::Line,
                    rect: Rect {
                        x: 0,
                        y: 10,
                        width: 80,
                        height: 10,
                    },
                    text: text.into(),
                    children: vec![word(0, "the"), word(30, "cat"), word(60, "the")],
                }],
            }],
        };
        let encoded = encode_text_layer(&layer, 50);
        // Third word: a sibling delta against "cat" (bytes 4..7), starting at 8.
        let decoded = crate::text::parse_text_layer(&encoded, 50).unwrap();
        let line = &decoded.zones[0].children[0];
        let words: Vec<&str> = line.children.iter().map(|w| w.text.as_str()).collect();
        assert_eq!(words, ["the", "cat", "the"]);
        assert_eq!(
            line.children.iter().map(|w| w.rect.x).collect::<Vec<_>>(),
            [0, 30, 60]
        );
    }

    /// Box values that do not fit the 16-bit fields are truncated, as the docs
    /// say. They must not overflow on the way: a debug build panicked here.
    #[test]
    fn box_values_out_of_range_are_truncated_without_overflow() {
        let huge = |kind, children| TextZone {
            kind,
            rect: Rect {
                x: u32::MAX,
                y: u32::MAX,
                width: u32::MAX,
                height: u32::MAX,
            },
            text: "a".into(),
            children,
        };
        // Each child list has a first child (delta to the parent) and a
        // sibling (delta to the previous one), for both sibling rules.
        for kind in [TextZoneKind::Line, TextZoneKind::Word] {
            let at_origin = TextZone {
                rect: Rect {
                    x: 0,
                    y: 0,
                    width: 0,
                    height: 0,
                },
                ..huge(kind, vec![])
            };
            for page_height in [0, 100, i32::MAX as u32, u32::MAX] {
                for children in [
                    vec![huge(kind, vec![]), at_origin.clone()],
                    vec![at_origin.clone(), huge(kind, vec![])],
                ] {
                    let count = children.len();
                    let layer = TextLayer {
                        text: "a".into(),
                        zones: vec![huge(TextZoneKind::Page, children)],
                    };
                    let encoded = encode_text_layer(&layer, page_height);
                    // u24 length + "a" + version, then 17 bytes for each zone.
                    assert_eq!(encoded.len(), 3 + 1 + 1 + 17 * (1 + count));
                }
            }
        }
    }
}
