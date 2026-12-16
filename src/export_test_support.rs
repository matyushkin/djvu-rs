//! Test-only writers and observers shared by the export tests.

use std::io::{self, Seek, SeekFrom, Write};

#[cfg(any(feature = "pdf", feature = "epub", feature = "cbz", feature = "tiff"))]
use crate::export_control::ExportObserver;

/// An observer that records every progress report and asks to cancel once
/// `cancel_after` reports have arrived (`Some(0)` cancels before the first
/// page).
#[cfg(any(feature = "pdf", feature = "epub", feature = "cbz", feature = "tiff"))]
#[derive(Default)]
pub(crate) struct RecordingObserver {
    pub(crate) progress: Vec<(usize, usize)>,
    pub(crate) cancel_after: Option<usize>,
}

#[cfg(any(feature = "pdf", feature = "epub", feature = "cbz", feature = "tiff"))]
impl ExportObserver for RecordingObserver {
    fn on_progress(&mut self, done: usize, total: usize) {
        self.progress.push((done, total));
    }

    fn cancelled(&self) -> bool {
        self.cancel_after
            .is_some_and(|after| self.progress.len() >= after)
    }
}

/// A sink that accepts a fixed number of complete writes, then returns an
/// injected I/O error.
#[derive(Debug)]
pub(crate) struct FailingWriter {
    writes_until_failure: usize,
    position: u64,
    len: u64,
}

impl FailingWriter {
    pub(crate) fn after(writes_until_failure: usize) -> Self {
        Self {
            writes_until_failure,
            position: 0,
            len: 0,
        }
    }
}

impl Write for FailingWriter {
    fn write(&mut self, bytes: &[u8]) -> io::Result<usize> {
        if self.writes_until_failure == 0 {
            return Err(io::Error::other("injected sink failure"));
        }

        self.writes_until_failure -= 1;
        let written = bytes.len();
        self.position = self.position.saturating_add(written as u64);
        self.len = self.len.max(self.position);
        Ok(written)
    }

    fn flush(&mut self) -> io::Result<()> {
        Ok(())
    }
}

impl Seek for FailingWriter {
    fn seek(&mut self, position: SeekFrom) -> io::Result<u64> {
        let position = match position {
            SeekFrom::Start(position) => i128::from(position),
            SeekFrom::End(offset) => i128::from(self.len) + i128::from(offset),
            SeekFrom::Current(offset) => i128::from(self.position) + i128::from(offset),
        };
        self.position = u64::try_from(position).map_err(|_| {
            io::Error::new(io::ErrorKind::InvalidInput, "invalid injected writer seek")
        })?;
        Ok(self.position)
    }
}

/// A sink that counts output without retaining any bytes.
#[cfg(any(feature = "pdf", feature = "epub", feature = "cbz", feature = "tiff"))]
#[derive(Default)]
pub(crate) struct CountingWriter {
    position: u64,
    len: u64,
}

#[cfg(any(feature = "pdf", feature = "epub", feature = "cbz", feature = "tiff"))]
impl CountingWriter {
    pub(crate) fn bytes_written(&self) -> u64 {
        self.len
    }
}

#[cfg(any(feature = "pdf", feature = "epub", feature = "cbz", feature = "tiff"))]
impl Write for CountingWriter {
    fn write(&mut self, bytes: &[u8]) -> io::Result<usize> {
        self.position = self.position.saturating_add(bytes.len() as u64);
        self.len = self.len.max(self.position);
        Ok(bytes.len())
    }

    fn flush(&mut self) -> io::Result<()> {
        Ok(())
    }
}

#[cfg(any(feature = "pdf", feature = "epub", feature = "cbz", feature = "tiff"))]
impl Seek for CountingWriter {
    fn seek(&mut self, position: SeekFrom) -> io::Result<u64> {
        let position = match position {
            SeekFrom::Start(position) => i128::from(position),
            SeekFrom::End(offset) => i128::from(self.len) + i128::from(offset),
            SeekFrom::Current(offset) => i128::from(self.position) + i128::from(offset),
        };
        self.position = u64::try_from(position).map_err(|_| {
            io::Error::new(io::ErrorKind::InvalidInput, "invalid counting writer seek")
        })?;
        Ok(self.position)
    }
}

/// `DjVu3Spec_bundled.djvu` with a table of contents over its first pages.
///
/// The bookmarks name pages by number (`#page_N`, 1-based), so a page
/// selection can keep or lose each of them:
///
/// ```text
/// Intro            page 1 (index 0)
/// Part             page 2 (index 1)
///   Chapter        page 3 (index 2)
///   Section        page 4 (index 3)
/// Tail             page 5 (index 4)
/// Web              https://example.com/
/// ```
#[cfg(any(feature = "pdf", feature = "epub"))]
pub(crate) fn document_with_bookmarks() -> crate::djvu_document::DjVuDocument {
    use crate::djvu_document::{DjVuBookmark, DjVuDocument};

    fn bookmark(title: &str, url: &str, children: Vec<DjVuBookmark>) -> DjVuBookmark {
        DjVuBookmark {
            title: title.into(),
            url: url.into(),
            children,
        }
    }

    let bytes = std::fs::read(
        std::path::PathBuf::from(env!("CARGO_MANIFEST_DIR"))
            .join("tests/fixtures/DjVu3Spec_bundled.djvu"),
    )
    .expect("read the bundled fixture");
    let mut editor = crate::djvu_mut::DjVuDocumentMut::from_bytes(&bytes).expect("open fixture");
    editor
        .set_bookmarks(&[
            bookmark("Intro", "#page_1", vec![]),
            bookmark(
                "Part",
                "#page_2",
                vec![
                    bookmark("Chapter", "#page_3", vec![]),
                    bookmark("Section", "#page_4", vec![]),
                ],
            ),
            bookmark("Tail", "#page_5", vec![]),
            bookmark("Web", "https://example.com/", vec![]),
        ])
        .expect("set bookmarks");
    DjVuDocument::parse(&editor.into_bytes()).expect("parse edited fixture")
}

/// A bundled document with no page, if the parser accepts one.
#[cfg(any(feature = "pdf", feature = "epub", feature = "cbz", feature = "tiff"))]
pub(crate) fn document_without_pages() -> Option<crate::djvu_document::DjVuDocument> {
    let bundle = crate::djvm::DjvmStreamWriter::new(Vec::new(), crate::djvm::DjvmSpool::Memory)
        .ok()?
        .finish()
        .ok()?;
    crate::djvu_document::DjVuDocument::parse(&bundle).ok()
}
