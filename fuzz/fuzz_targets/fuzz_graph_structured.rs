#![no_main]
//! Component-graph shapes built from structured input (#1031).
//!
//! `fuzz_graph` gives raw bytes to `ComponentGraph::parse`. The DIRM directory
//! is BZZ-compressed, so byte mutation almost never produces a meaningful INCL
//! relation: cycles, chains deeper than one step and duplicate identities
//! stayed out of reach. This target reads a small graph description from the
//! input, writes it as a bundled `FORM:DJVM`, and compares what the graph
//! reports with what the description says.

use djvu_rs::{ComponentGraph, GraphIssue};
use libfuzzer_sys::fuzz_target;

/// Most components in one document.
const MAX_COMPONENTS: usize = 16;
/// Most INCL chunks in one component.
const MAX_EDGES: usize = 4;
/// INCL target that no component has.
const MISSING_ID: &str = "zz";

/// One component of the described document.
struct Component {
    /// Index of the component whose id this one carries. It is the own index
    /// unless the input asks for a duplicate identity.
    id_of: usize,
    /// DIRM type: 0 shared, 1 page, 2 thumbnail, 3 shared annotation.
    dirm_type: u8,
    form: [u8; 4],
    /// A chunk that decides the kind of a `FORM:DJVI` component.
    marker: Option<[u8; 4]>,
    /// INCL targets. `Some(n)` names the id `c<n>`, which some component may
    /// or may not carry; `None` names [`MISSING_ID`].
    edges: Vec<Option<usize>>,
}

/// Reads the description. An input that ends early reads as zeros.
fn describe(data: &[u8]) -> Vec<Component> {
    let mut bytes = data.iter().copied();
    let mut next = || bytes.next().unwrap_or(0);

    let count = usize::from(next()) % (MAX_COMPONENTS + 1);
    (0..count)
        .map(|index| {
            let kind = next();
            let id = next();
            let id_of = if id & 0x80 != 0 {
                usize::from(id) % count
            } else {
                index
            };
            let form = match (kind >> 2) & 3 {
                0 => *b"DJVU",
                1 => *b"DJVI",
                2 => *b"THUM",
                _ => *b"XXXX",
            };
            let marker = match (kind >> 4) & 3 {
                0 => None,
                1 => Some(*b"Djbz"),
                2 => Some(*b"ANTa"),
                _ => Some(*b"ANTz"),
            };
            let edge_count = usize::from(next()) % (MAX_EDGES + 1);
            let edges = (0..edge_count)
                .map(|_| {
                    let target = usize::from(next()) % (count + 1);
                    (target < count).then_some(target)
                })
                .collect();
            Component {
                id_of,
                dirm_type: kind & 3,
                form,
                marker,
                edges,
            }
        })
        .collect()
}

fn id(index: usize) -> String {
    format!("c{index}")
}

/// Appends one IFF chunk: id, big-endian length, payload, pad to an even size.
fn push_chunk(out: &mut Vec<u8>, id: &[u8; 4], payload: &[u8]) {
    out.extend_from_slice(id);
    out.extend_from_slice(&(payload.len() as u32).to_be_bytes());
    out.extend_from_slice(payload);
    if payload.len() % 2 == 1 {
        out.push(0);
    }
}

/// Writes the description as a bundled `FORM:DJVM`.
fn bundle(components: &[Component]) -> Vec<u8> {
    let bodies: Vec<Vec<u8>> = components
        .iter()
        .map(|component| {
            let mut body = component.form.to_vec();
            if let Some(marker) = &component.marker {
                push_chunk(&mut body, marker, &[]);
            }
            for edge in &component.edges {
                let target = edge.map_or_else(|| MISSING_ID.to_owned(), id);
                push_chunk(&mut body, b"INCL", target.as_bytes());
            }
            body
        })
        .collect();

    // Directory metadata: a 3-byte size and a flag byte for each component,
    // then the NUL-terminated ids.
    let mut metadata = Vec::new();
    for body in &bodies {
        metadata.extend_from_slice(&(8 + body.len() as u32).to_be_bytes()[1..]);
    }
    metadata.extend(components.iter().map(|component| component.dirm_type));
    for component in components {
        metadata.extend_from_slice(id(component.id_of).as_bytes());
        metadata.push(0);
    }
    let metadata = djvu_rs::bzz_encode::bzz_encode(&metadata);

    // DIRM payload: flags (bundled, version 1), count, offset table, metadata.
    let dirm_len = 3 + 4 * components.len() + metadata.len();
    // AT&T, FORM, length, DJVM, then the DIRM chunk header.
    let mut offset = 16 + 8 + dirm_len + dirm_len % 2;
    let mut dirm = vec![0x81];
    dirm.extend_from_slice(&(components.len() as u16).to_be_bytes());
    for body in &bodies {
        dirm.extend_from_slice(&(offset as u32).to_be_bytes());
        offset += 8 + body.len() + body.len() % 2;
    }
    dirm.extend_from_slice(&metadata);

    let mut payload = b"DJVM".to_vec();
    push_chunk(&mut payload, b"DIRM", &dirm);
    for body in &bodies {
        push_chunk(&mut payload, b"FORM", body);
    }
    let mut file = b"AT&T".to_vec();
    push_chunk(&mut file, b"FORM", &payload);
    file
}

/// The component an INCL target names: the first one that carries the id.
/// `None` when no component carries it.
fn resolve(components: &[Component], edge: Option<usize>) -> Option<usize> {
    let wanted = edge?;
    components
        .iter()
        .position(|component| component.id_of == wanted)
}

/// Whether the described INCL relation has a directed cycle.
fn has_cycle(components: &[Component]) -> bool {
    let targets: Vec<Vec<usize>> = components
        .iter()
        .map(|component| {
            component
                .edges
                .iter()
                .filter_map(|&edge| resolve(components, edge))
                .collect()
        })
        .collect();

    // Remove nodes without incoming edges until none is left; what remains
    // lies on a cycle or is reachable from one.
    let mut incoming = vec![0usize; components.len()];
    for &target in targets.iter().flatten() {
        incoming[target] += 1;
    }
    let mut free: Vec<usize> = (0..components.len())
        .filter(|&node| incoming[node] == 0)
        .collect();
    let mut removed = 0;
    while let Some(node) = free.pop() {
        removed += 1;
        for &target in &targets[node] {
            incoming[target] -= 1;
            if incoming[target] == 0 {
                free.push(target);
            }
        }
    }
    removed != components.len()
}

fuzz_target!(|data: &[u8]| {
    let components = describe(data);
    let file = bundle(&components);
    let graph = ComponentGraph::parse(&file).expect("a well-formed bundle parses");
    assert_eq!(graph.nodes().len(), components.len());

    let issues = graph.validate();
    let reports = |wanted: fn(&GraphIssue) -> bool| issues.iter().any(wanted);

    let duplicate = components.iter().enumerate().any(|(index, component)| {
        components[..index]
            .iter()
            .any(|earlier| earlier.id_of == component.id_of)
    });
    let missing = components.iter().any(|component| {
        component
            .edges
            .iter()
            .any(|&edge| resolve(&components, edge).is_none())
    });
    assert_eq!(
        reports(|issue| matches!(issue, GraphIssue::DuplicateIdentity { .. })),
        duplicate
    );
    assert_eq!(
        reports(|issue| matches!(issue, GraphIssue::MissingTarget { .. })),
        missing
    );
    assert_eq!(
        reports(|issue| matches!(issue, GraphIssue::Cycle { .. })),
        has_cycle(&components)
    );
    assert!(!reports(|issue| matches!(issue, GraphIssue::LimitExceeded)));

    // The same queries as `fuzz_graph`.
    let _ = graph.unreachable_components();
    for node in graph.nodes() {
        let _ = graph.includes(&node.id);
        let _ = graph.included_by(&node.id);
    }
    let roots: Vec<&str> = graph.nodes().iter().map(|node| node.id.as_str()).collect();
    let _ = graph.transitive_closure(&roots);
});
