//! Which bookmarks an export keeps, and where each one points.
//!
//! The PDF outline and the EPUB navigation document are both a tree of the
//! document's NAVM bookmarks. An export that writes a page selection, or one
//! that a cancel stopped, has only some of the document's pages, so some
//! bookmarks have no target page in the output. [`select`] applies one rule
//! to all of them:
//!
//!  * A bookmark whose page is in the output points at that page's place in
//!    the output ([`Target::Page`]). When the output holds the page more
//!    than once, the bookmark points at its first place.
//!  * A bookmark whose page is not in the output is dropped, unless a
//!    nested bookmark stays. It then stays as a section header without a
//!    link ([`Target::Heading`]).
//!  * A bookmark that names no page of the document (an external URL, or a
//!    name that resolves to no page) stays and keeps its URL
//!    ([`Target::Other`]): a page selection does not change it.
//!
//! An export of every page, run to its end, keeps every bookmark.

use crate::djvu_document::DjVuBookmark;
use crate::export_common::PageNames;

/// Where the pages of the document sit in an output.
pub(crate) struct OutputPages {
    /// The first place of each document page in the output.
    first: Vec<Option<usize>>,
}

/// What a link of the document points at, seen from an output.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub(crate) enum LinkTarget {
    /// A page the output holds, at this 0-based place (its first one).
    Page(usize),
    /// A page of the document that the output does not hold.
    Missing,
    /// Not a page of the document: an external URL, or a name that matches
    /// no page.
    Other,
}

impl OutputPages {
    /// The pages of a document of `doc_pages` pages that an output holds:
    /// `written` lists the document index of each output page, in order.
    pub(crate) fn new(doc_pages: usize, written: &[usize]) -> Self {
        let mut first = vec![None; doc_pages];
        for (position, &index) in written.iter().enumerate() {
            if let Some(slot @ None) = first.get_mut(index) {
                *slot = Some(position);
            }
        }
        Self { first }
    }

    /// What the internal link `url` points at.
    pub(crate) fn link(&self, names: &PageNames, url: &str) -> LinkTarget {
        match names.resolve(url).and_then(|index| self.first.get(index)) {
            Some(Some(position)) => LinkTarget::Page(*position),
            Some(None) => LinkTarget::Missing,
            None => LinkTarget::Other,
        }
    }
}

/// How a kept bookmark points.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub(crate) enum Target {
    /// At this 0-based place in the output.
    Page(usize),
    /// At its URL, as the writer links any URL that is not a page.
    Other,
    /// Nowhere: a section header for the bookmarks nested under it.
    Heading,
}

/// A bookmark an export keeps, with the nested bookmarks it keeps.
#[derive(Debug)]
pub(crate) struct OutlineItem<'a> {
    pub(crate) bookmark: &'a DjVuBookmark,
    pub(crate) target: Target,
    pub(crate) children: Vec<OutlineItem<'a>>,
}

/// The bookmarks an output keeps, by the rule in the module description.
pub(crate) fn select<'a>(
    bookmarks: &'a [DjVuBookmark],
    names: &PageNames,
    pages: &OutputPages,
) -> Vec<OutlineItem<'a>> {
    bookmarks
        .iter()
        .filter_map(|bookmark| {
            let children = select(&bookmark.children, names, pages);
            let target = match pages.link(names, &bookmark.url) {
                LinkTarget::Page(position) => Target::Page(position),
                LinkTarget::Other => Target::Other,
                LinkTarget::Missing if children.is_empty() => return None,
                LinkTarget::Missing => Target::Heading,
            };
            Some(OutlineItem {
                bookmark,
                target,
                children,
            })
        })
        .collect()
}

/// The number of items in `items`, nested ones included.
#[cfg(any(test, feature = "pdf"))] // read only by the PDF outline
pub(crate) fn count(items: &[OutlineItem<'_>]) -> usize {
    items.iter().map(|item| 1 + count(&item.children)).sum()
}

#[cfg(test)]
mod tests {
    use super::*;

    fn bookmark(title: &str, url: &str, children: Vec<DjVuBookmark>) -> DjVuBookmark {
        DjVuBookmark {
            title: title.to_owned(),
            url: url.to_owned(),
            children,
        }
    }

    /// A book of five pages named `p1.djvu` to `p5.djvu`.
    fn names() -> PageNames {
        PageNames::new(
            &["p1.djvu", "p2.djvu", "p3.djvu", "p4.djvu", "p5.djvu"],
            &["1", "2", "3", "4", "5"],
        )
    }

    /// `title:target` for each kept item, with nested items in brackets.
    fn shape(items: &[OutlineItem<'_>]) -> String {
        let parts: Vec<String> = items
            .iter()
            .map(|item| {
                let target = match item.target {
                    Target::Page(position) => format!("@{position}"),
                    Target::Other => "url".to_owned(),
                    Target::Heading => "heading".to_owned(),
                };
                if item.children.is_empty() {
                    format!("{}:{target}", item.bookmark.title)
                } else {
                    format!(
                        "{}:{target}[{}]",
                        item.bookmark.title,
                        shape(&item.children)
                    )
                }
            })
            .collect();
        parts.join(" ")
    }

    fn outline() -> Vec<DjVuBookmark> {
        vec![
            bookmark("A", "#p1.djvu", vec![]),
            bookmark(
                "B",
                "#p2.djvu",
                vec![
                    bookmark("B1", "#p3.djvu", vec![]),
                    bookmark("B2", "#p4.djvu", vec![]),
                ],
            ),
            bookmark("C", "#p5.djvu", vec![]),
            bookmark("Web", "https://example.com/", vec![]),
        ]
    }

    #[test]
    fn an_output_of_every_page_keeps_every_bookmark() {
        let all = OutputPages::new(5, &[0, 1, 2, 3, 4]);
        let bookmarks = outline();
        let items = select(&bookmarks, &names(), &all);
        assert_eq!(shape(&items), "A:@0 B:@1[B1:@2 B2:@3] C:@4 Web:url");
        assert_eq!(count(&items), 6);
    }

    #[test]
    fn a_bookmark_without_a_page_in_the_output_is_dropped() {
        // Pages 1 and 5 only.
        let some = OutputPages::new(5, &[4, 0]);
        let bookmarks = outline();
        let items = select(&bookmarks, &names(), &some);
        // "B" and its two children lose their pages: all three are dropped.
        assert_eq!(shape(&items), "A:@1 C:@0 Web:url");
    }

    #[test]
    fn a_bookmark_without_a_page_stays_as_a_header_for_a_nested_bookmark_that_stays() {
        // Pages 1, 4 and 5: "B" (page 2) is out, "B2" (page 4) is in.
        let some = OutputPages::new(5, &[0, 3, 4]);
        let bookmarks = outline();
        let items = select(&bookmarks, &names(), &some);
        assert_eq!(shape(&items), "A:@0 B:heading[B2:@1] C:@2 Web:url");
        assert_eq!(count(&items), 5);
    }

    #[test]
    fn a_header_stays_for_a_nested_header() {
        let deep = vec![bookmark(
            "Part",
            "#p1.djvu",
            vec![bookmark(
                "Chapter",
                "#p2.djvu",
                vec![bookmark("Section", "#p3.djvu", vec![])],
            )],
        )];
        let only_section = OutputPages::new(5, &[2]);
        assert_eq!(
            shape(&select(&deep, &names(), &only_section)),
            "Part:heading[Chapter:heading[Section:@0]]"
        );
        let none_of_them = OutputPages::new(5, &[4]);
        assert_eq!(shape(&select(&deep, &names(), &none_of_them)), "");
    }

    #[test]
    fn a_page_in_the_output_twice_is_linked_at_its_first_place() {
        // Page 3 comes at places 0, 2 and 3; page 1 at place 1.
        let repeated = OutputPages::new(5, &[2, 0, 2, 2]);
        let bookmarks = outline();
        let items = select(&bookmarks, &names(), &repeated);
        assert_eq!(shape(&items), "A:@1 B:heading[B1:@0] Web:url");
    }

    #[test]
    fn a_name_of_no_page_of_the_document_keeps_its_url() {
        let bookmarks = vec![
            bookmark("Far", "#999", vec![]),
            bookmark("Anchor", "#section-2", vec![]),
            bookmark("Empty", "", vec![]),
        ];
        let some = OutputPages::new(5, &[0]);
        assert_eq!(
            shape(&select(&bookmarks, &names(), &some)),
            "Far:url Anchor:url Empty:url"
        );
    }

    #[test]
    fn the_places_of_a_cancelled_run_cover_only_the_pages_written() {
        // The selection was [4, 1, 0, 3]; the cancel came after two pages.
        let selection = [4usize, 1, 0, 3];
        let cancelled = OutputPages::new(5, &selection[..2]);
        let bookmarks = outline();
        let items = select(&bookmarks, &names(), &cancelled);
        assert_eq!(shape(&items), "B:@1 C:@0 Web:url");
    }

    #[test]
    fn a_link_is_a_place_a_missing_page_or_other() {
        let pages = OutputPages::new(5, &[3, 3]);
        let names = names();
        assert_eq!(pages.link(&names, "#p4.djvu"), LinkTarget::Page(0));
        assert_eq!(pages.link(&names, "#p1.djvu"), LinkTarget::Missing);
        assert_eq!(pages.link(&names, "#999"), LinkTarget::Other);
        assert_eq!(pages.link(&names, "https://example.com"), LinkTarget::Other);
    }
}
