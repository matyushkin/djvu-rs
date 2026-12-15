//! Shared progress reporting and cooperative cancellation for export writers.

/// Observer for long-running export writers: progress reporting and
/// cooperative cancellation.
///
/// Exporters call [`Self::on_progress`] only after a unit has been fully
/// written to their sink. They poll [`Self::cancelled`] before starting the
/// next unit's decode and encode work. Exporters built with the `parallel`
/// feature poll before starting each render batch, so work already scheduled
/// in that batch may complete before cancellation takes effect.
pub trait ExportObserver {
    /// Called after unit `done` of `total` has been fully written to the sink.
    fn on_progress(&mut self, done: usize, total: usize) {
        let _ = (done, total);
    }

    /// Whether the export should stop before starting more decode or encode
    /// work.
    fn cancelled(&self) -> bool {
        false
    }
}

/// An [`ExportObserver`] that reports nothing and never cancels.
#[derive(Debug, Default)]
pub struct NoOpObserver;

impl ExportObserver for NoOpObserver {}

/// The ZIP writer failed while it wrote a CBZ or EPUB archive.
///
/// Carried by [`CbzError::Zip`](crate::cbz::CbzError::Zip) and
/// [`EpubError::Zip`](crate::epub::EpubError::Zip). The type is opaque so
/// that the ZIP library the crate uses stays out of the public API: its
/// [`Display`](std::fmt::Display) gives the library's message, and
/// [`source`](std::error::Error::source) returns the library's own error.
///
/// A failure of the output sink is not reported here: it is the `Io` variant
/// of the same error enum.
#[cfg(any(feature = "cbz", feature = "epub"))]
#[derive(Debug)]
pub struct ZipWriteError(Box<dyn std::error::Error + Send + Sync + 'static>);

#[cfg(any(feature = "cbz", feature = "epub"))]
impl ZipWriteError {
    /// Sort a `zip` error: a failure of the sink stays an [`std::io::Error`]
    /// (`Err`), every other failure becomes the opaque type (`Ok`).
    pub(crate) fn split(error: zip::result::ZipError) -> Result<Self, std::io::Error> {
        match error {
            zip::result::ZipError::Io(io) => Err(io),
            other => Ok(Self(Box::new(other))),
        }
    }
}

#[cfg(any(feature = "cbz", feature = "epub"))]
impl std::fmt::Display for ZipWriteError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        std::fmt::Display::fmt(&self.0, f)
    }
}

#[cfg(any(feature = "cbz", feature = "epub"))]
impl std::error::Error for ZipWriteError {
    fn source(&self) -> Option<&(dyn std::error::Error + 'static)> {
        Some(&*self.0)
    }
}
