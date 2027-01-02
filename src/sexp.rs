//! Shared S-expression reader for DjVu text chunks.
//!
//! Both the ANTa/ANTz annotation parser ([`crate::annotation`]) and the
//! METa/METz metadata parser ([`crate::metadata`]) consume the same
//! S-expression syntax: parenthesised lists of unquoted atoms and `"`-quoted
//! strings, with `;` line comments. This module owns the single tokenizer and
//! recursive-descent reader they share, including the recursion-depth guard
//! that bounds stack usage on crafted (deeply nested) input and the node count that
//! bounds memory.
//!
//! The reader is lenient and best-effort: malformed fragments (unmatched
//! parens, payload past the depth limit) are dropped rather than reported, so
//! that a partially-valid chunk still yields the forms it can. Each caller
//! keeps its own `&[u8]` → `&str` decode policy; metadata and annotation
//! payloads both decode leniently via [`crate::lenient_text`] since #524/#553,
//! before applying their own interpretation of the tree.

#[cfg(not(feature = "std"))]
use alloc::{
    string::{String, ToString},
    vec::Vec,
};

/// A node in a parsed S-expression tree.
///
/// Unquoted atoms and `"`-quoted strings stay distinct so that a form the
/// caller does not interpret can be printed back unchanged
/// ([`SExpr::write_to`]); readers that do not care use [`SExpr::text`].
#[derive(Debug)]
pub(crate) enum SExpr {
    Atom(String),
    Str(String),
    List(Vec<SExpr>),
}

impl SExpr {
    /// The text of an atom or a quoted string; `None` for a list.
    pub(crate) fn text(&self) -> Option<&str> {
        match self {
            SExpr::Atom(s) | SExpr::Str(s) => Some(s),
            SExpr::List(_) => None,
        }
    }

    /// Print the node back as S-expression text: one space between list
    /// items, quoted strings re-escaped. Reading the output back yields the
    /// same tree.
    pub(crate) fn write_to(&self, out: &mut String) {
        match self {
            SExpr::Atom(s) => out.push_str(s),
            SExpr::Str(s) => write_quoted(s, out),
            SExpr::List(items) => {
                out.push('(');
                for (index, item) in items.iter().enumerate() {
                    if index > 0 {
                        out.push(' ');
                    }
                    item.write_to(out);
                }
                out.push(')');
            }
        }
    }
}

/// Append `s` as a `"`-quoted string, backslash-escaping `"` and `\`.
pub(crate) fn write_quoted(s: &str, out: &mut String) {
    out.push('"');
    for c in s.chars() {
        if c == '"' || c == '\\' {
            out.push('\\');
        }
        out.push(c);
    }
    out.push('"');
}

/// Maximum nesting depth for parsed lists.
///
/// Bounds recursion in [`parse_sexprs`] so a deeply nested payload cannot
/// overflow the stack. Lists deeper than this are truncated at the limit.
const MAX_SEXPR_DEPTH: usize = 64;

/// Minimal S-expression token.
#[derive(Debug, PartialEq)]
enum Token<'a> {
    LParen,
    RParen,
    Atom(&'a str),
    Quoted(String),
}

/// Maximum number of nodes (atoms, strings and lists) read from one payload.
///
/// A node takes about 100 bytes and can come from a single input byte, and BZZ
/// can turn 100 compressed bytes into megabytes of `(`. The limit keeps a tree
/// near 100 MB. A page with 10 000 hyperlinks needs about 250 000 nodes.
pub(crate) const MAX_SEXPR_NODES: usize = 1 << 20;

/// The payload has more than [`MAX_SEXPR_NODES`] nodes.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub(crate) struct TooManyNodes;

/// Parse `input` into a flat list of top-level S-expressions.
///
/// Lenient: see the module docs. The one error is a payload with more than
/// [`MAX_SEXPR_NODES`] nodes, where a partial tree would silently lose data.
pub(crate) fn parse_sexprs(input: &str) -> Result<Vec<SExpr>, TooManyNodes> {
    let mut reader = Reader {
        tokens: Tokens { input, pos: 0 }.peekable(),
        nodes_left: MAX_SEXPR_NODES,
    };
    let mut result = Vec::new();
    while reader.tokens.peek().is_some() {
        if let Some(expr) = reader.parse_one(0)? {
            result.push(expr);
        }
    }
    Ok(result)
}

/// Reads tokens off an S-expression string one at a time, so the token list of
/// a large payload is never held in memory.
struct Tokens<'a> {
    input: &'a str,
    pos: usize,
}

impl<'a> Iterator for Tokens<'a> {
    type Item = Token<'a>;

    fn next(&mut self) -> Option<Token<'a>> {
        let bytes = self.input.as_bytes();
        let i = &mut self.pos;

        while let Some(&byte) = bytes.get(*i) {
            match byte {
                b'(' => {
                    *i += 1;
                    return Some(Token::LParen);
                }
                b')' => {
                    *i += 1;
                    return Some(Token::RParen);
                }
                b'"' => {
                    *i += 1;
                    // Collect the raw bytes and decode once at the end. Pushing
                    // each byte as a char would Latin-1-ize multi-byte UTF-8
                    // ("Café" → "CafÃ©"); deleting backslashes can never split a
                    // multi-byte char (its bytes are all ≥ 0x80, '\\' is ASCII),
                    // so the collected bytes stay valid UTF-8 (#524).
                    let mut s = Vec::new();
                    while let Some(&c) = bytes.get(*i) {
                        *i += 1;
                        match c {
                            b'"' => break,
                            // A backslash at the end of the input stands for itself.
                            b'\\' if *i < bytes.len() => {
                                s.extend(bytes.get(*i));
                                *i += 1;
                            }
                            _ => s.push(c),
                        }
                    }
                    return Some(Token::Quoted(crate::lenient_text::decode_lossy_string(&s)));
                }
                b' ' | b'\t' | b'\n' | b'\r' => *i += 1,
                b';' => {
                    // line comment
                    while bytes.get(*i).is_some_and(|&c| c != b'\n') {
                        *i += 1;
                    }
                }
                _ => {
                    let start = *i;
                    while bytes.get(*i).is_some_and(|c| {
                        !matches!(c, b'(' | b')' | b'"' | b' ' | b'\t' | b'\n' | b'\r')
                    }) {
                        *i += 1;
                    }
                    if let Some(slice) = self.input.get(start..*i) {
                        return Some(Token::Atom(slice));
                    }
                }
            }
        }
        None
    }
}

struct Reader<'a> {
    tokens: core::iter::Peekable<Tokens<'a>>,
    nodes_left: usize,
}

impl Reader<'_> {
    /// Read one expression. `None` is a fragment to drop: a `)` without its
    /// list, or a list past the depth limit (whose `(` stays unread).
    fn parse_one(&mut self, depth: usize) -> Result<Option<SExpr>, TooManyNodes> {
        if depth > MAX_SEXPR_DEPTH {
            return Ok(None);
        }
        let expr = match self.tokens.next() {
            Some(Token::LParen) => {
                let mut items = Vec::new();
                loop {
                    match self.tokens.peek() {
                        Some(Token::RParen) => {
                            self.tokens.next();
                            break;
                        }
                        None => break,
                        _ => match self.parse_one(depth + 1)? {
                            Some(child) => items.push(child),
                            None => break,
                        },
                    }
                }
                SExpr::List(items)
            }
            Some(Token::Atom(s)) => SExpr::Atom(s.to_string()),
            Some(Token::Quoted(s)) => SExpr::Str(s),
            // Unexpected RParen — skip
            Some(Token::RParen) | None => return Ok(None),
        };
        self.nodes_left = self.nodes_left.checked_sub(1).ok_or(TooManyNodes)?;
        Ok(Some(expr))
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn atom(e: &SExpr) -> Option<&str> {
        e.text()
    }

    #[test]
    fn quoted_utf8_survives_tokenizing() {
        // Regression (#524 review): the tokenizer used to push each byte as a
        // char, Latin-1-izing multi-byte UTF-8 ("Café" → "CafÃ©").
        let exprs = parse_sexprs("(title \"Café — Кафе\")").unwrap();
        let SExpr::List(items) = &exprs[0] else {
            panic!("expected list")
        };
        let SExpr::Str(s) = &items[1] else {
            panic!("expected quoted string")
        };
        assert_eq!(s, "Café — Кафе");
    }

    #[test]
    fn parses_flat_list() {
        let exprs = parse_sexprs("(zoom 100)").unwrap();
        assert_eq!(exprs.len(), 1);
        let SExpr::List(items) = &exprs[0] else {
            panic!("expected list")
        };
        assert_eq!(atom(&items[0]), Some("zoom"));
        assert_eq!(atom(&items[1]), Some("100"));
    }

    #[test]
    fn quoted_and_atom_share_text() {
        let exprs = parse_sexprs(r#"(title "My Book")"#).unwrap();
        let SExpr::List(items) = &exprs[0] else {
            panic!("expected list")
        };
        assert!(matches!(items[0], SExpr::Atom(_)));
        assert!(matches!(items[1], SExpr::Str(_)));
        assert_eq!(atom(&items[1]), Some("My Book"));
    }

    #[test]
    fn write_to_prints_back_an_equivalent_tree() {
        let source = "(metadata  (Title \"A \\\"quoted\\\" \\\\ name\")\n (Year 1999) ( ) )";
        let exprs = parse_sexprs(source).unwrap();
        let mut printed = String::new();
        exprs[0].write_to(&mut printed);
        assert_eq!(
            printed,
            "(metadata (Title \"A \\\"quoted\\\" \\\\ name\") (Year 1999) ())"
        );
        let mut again = String::new();
        parse_sexprs(&printed).unwrap()[0].write_to(&mut again);
        assert_eq!(again, printed);
    }

    #[test]
    fn line_comment_is_skipped() {
        let exprs = parse_sexprs("; a comment\n(a b)").unwrap();
        assert_eq!(exprs.len(), 1);
    }

    #[test]
    fn escaped_quote_inside_string() {
        let exprs = parse_sexprs(r#"(k "a\"b")"#).unwrap();
        let SExpr::List(items) = &exprs[0] else {
            panic!("expected list")
        };
        assert_eq!(atom(&items[1]), Some("a\"b"));
    }

    #[test]
    fn depth_guard_bounds_recursion() {
        // Far deeper than MAX_SEXPR_DEPTH — must not overflow the stack and
        // must still return (truncated) rather than panic.
        let deep = format!("{}{}", "(".repeat(10_000), ")".repeat(10_000));
        let exprs = parse_sexprs(&deep).unwrap();
        assert_eq!(exprs.len(), 1);
    }

    #[test]
    fn unterminated_quoted_string_does_not_panic() {
        // EOF inside a quoted string — tokenizer must break out of the loop
        // rather than panic or loop infinitely.
        let exprs = parse_sexprs(r#"(k "unterminated"#).unwrap();
        // Produces one list containing the atom "k" plus the partial string.
        assert_eq!(exprs.len(), 1);
    }

    #[test]
    fn unclosed_parenthesis_does_not_panic() {
        // EOF inside a list — parser must break out rather than panic.
        let exprs = parse_sexprs("(unclosed").unwrap();
        assert_eq!(exprs.len(), 1);
    }

    #[test]
    fn unclosed_quoted_string_does_not_panic() {
        // Line 98: EOF inside a quoted string — tokenizer hits None => break.
        let exprs = parse_sexprs("\"unclosed").unwrap();
        assert_eq!(exprs.len(), 1);
        assert_eq!(atom(&exprs[0]), Some("unclosed"));
    }

    #[test]
    fn node_count_is_bounded() {
        // One `()` is one node: the limit itself passes, one more does not.
        let full = "()".repeat(MAX_SEXPR_NODES);
        assert_eq!(parse_sexprs(&full).unwrap().len(), MAX_SEXPR_NODES);
        assert_eq!(parse_sexprs(&format!("{full}a")).unwrap_err(), TooManyNodes);
        // Nested nodes count too.
        assert_eq!(
            parse_sexprs(&format!("({full})")).unwrap_err(),
            TooManyNodes
        );
        assert_eq!(
            parse_sexprs(&"(".repeat(2 * MAX_SEXPR_NODES)).unwrap_err(),
            TooManyNodes
        );
    }

    #[test]
    fn a_backslash_at_the_end_stands_for_itself() {
        assert_eq!(atom(&parse_sexprs("\"a\\").unwrap()[0]), Some("a\\"));
    }
}
