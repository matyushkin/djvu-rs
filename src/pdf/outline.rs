//! NAVM bookmarks as the PDF outline.

use super::*;
use crate::export_outline::{OutlineItem, Target, count};

/// Build PDF outline objects from the bookmarks an export keeps (see
/// [`crate::export_outline`]); `page_ids` holds the object id of each page
/// of the output, in order.
/// Returns the outline root object ID, or None if no bookmark is kept.
pub(super) fn build_outline<W: std::io::Write>(
    w: &mut PdfWriter<W>,
    items: &[OutlineItem<'_>],
    page_ids: &[usize],
) -> Result<Option<usize>, PdfError> {
    if items.is_empty() {
        return Ok(None);
    }

    let outline_id = w.alloc_id();

    // Flatten the bookmark tree into outline item objects
    let item_ids = build_outline_items(w, items, outline_id, page_ids)?;

    let first = item_ids[0];
    let last = *item_ids.last().unwrap();
    let total = count(items);

    w.add_obj(
        outline_id,
        format!("<< /Type /Outlines /First {first} 0 R /Last {last} 0 R /Count {total} >>")
            .into_bytes(),
    )?;

    Ok(Some(outline_id))
}

/// Recursively build outline items. Returns IDs of top-level items at this level.
pub(super) fn build_outline_items<W: std::io::Write>(
    w: &mut PdfWriter<W>,
    items: &[OutlineItem<'_>],
    parent_id: usize,
    page_ids: &[usize],
) -> Result<Vec<usize>, PdfError> {
    let mut ids = Vec::new();

    for _item in items {
        let item_id = w.alloc_id();
        ids.push(item_id);
    }

    for (i, item) in items.iter().enumerate() {
        let item_id = ids[i];
        let prev = if i > 0 {
            format!(" /Prev {} 0 R", ids[i - 1])
        } else {
            String::new()
        };
        let next = if i + 1 < ids.len() {
            format!(" /Next {} 0 R", ids[i + 1])
        } else {
            String::new()
        };

        let dest = bookmark_dest(item, page_ids);

        // Build children
        let child_ids = build_outline_items(w, &item.children, item_id, page_ids)?;
        let children_str = if !child_ids.is_empty() {
            let first = child_ids[0];
            let last = *child_ids.last().unwrap();
            let total = count(&item.children);
            format!(" /First {first} 0 R /Last {last} 0 R /Count {total}")
        } else {
            String::new()
        };

        let title = pdf_text_string(&item.bookmark.title);
        w.add_obj(
            item_id,
            format!("<< /Title {title} /Parent {parent_id} 0 R{prev}{next}{dest}{children_str} >>")
                .into_bytes(),
        )?;
    }

    Ok(ids)
}

/// The PDF destination of a kept bookmark: a page of the output, a URI action
/// for a URL that is not a page, or nothing for a heading.
pub(super) fn bookmark_dest(item: &OutlineItem<'_>, page_ids: &[usize]) -> String {
    match item.target {
        Target::Page(position) => {
            let pid = page_ids[position];
            format!(" /Dest [{pid} 0 R /Fit]")
        }
        Target::Other => {
            // External URL or unparseable — use URI action
            let url = &item.bookmark.url;
            if url.is_empty() {
                String::new()
            } else {
                let uri = pdf_uri_string(url);
                format!(" /A << /S /URI /URI {uri} >>")
            }
        }
        Target::Heading => String::new(),
    }
}
