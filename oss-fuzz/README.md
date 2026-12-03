# OSS-Fuzz integration files

This directory contains the three files OSS-Fuzz expects under
`projects/<name>/` in [google/oss-fuzz](https://github.com/google/oss-fuzz):

* `project.yaml` — project metadata, contact e-mails, sanitizers, engines
* `Dockerfile`   — build environment (Rust nightly via `base-builder-rust`)
* `build.sh`     — invokes `compile_rust_fuzzer` for each target in `fuzz/`

## Status

**Declined.** djvu-rs is not fuzzed on OSS-Fuzz infrastructure.

* Submitted as [google/oss-fuzz#15331](https://github.com/google/oss-fuzz/pull/15331)
  on 2026-04-10.
* An OSS-Fuzz maintainer closed the PR on 2026-11-16 without a merge. The
  reason given: OSS-Fuzz takes projects that already have a wide user base,
  and djvu-rs does not have one yet. The maintainer suggested
  [ClusterFuzzLite](https://github.com/google/clusterfuzzlite) instead.
* The submission was not rejected for a defect. Its checks `cla/google`,
  `header-check` and `check-changes` passed. The PR was one commit, and its
  `build.sh` builds all eleven targets. The local container build of that
  commit passed on 2026-11-15: `build_image`,
  `build_fuzzers --sanitizer address` and `check_build`. The trial build on
  OSS-Fuzz never ran.
* Fuzzing continues in CI: `.github/workflows/fuzz.yml` runs every target on
  each push to `main` and every Monday.
* Former tracking issue: [#988](https://github.com/matyushkin/djvu-rs/issues/988).

When to submit again:

* The OSS-Fuzz rule is: "an open-source project must have a significant user
  base and/or be critical to the global IT infrastructure"
  ([Accepting new projects](https://google.github.io/oss-fuzz/getting-started/accepting-new-projects/)).
  The OSS-Fuzz bot gave djvu-rs a criticality score of 0.21 on 2026-04-10.
* Submit again when that changes: for example, when a widely used
  application or a distribution package depends on djvu-rs. Name those
  users in the new PR description.
* The files to submit are on branch `add-djvu-rs` of the fork
  `matyushkin/oss-fuzz`. Rebase the branch on the upstream `master` and
  repeat the local build below before a new PR.

## Differences from the submitted copy

The submitted copy is `projects/djvu-rs/` on branch `add-djvu-rs` of the fork.
This directory differs from it in these points:

* The upstream `build.sh` and `Dockerfile` start with the Apache-2.0 license
  header. The OSS-Fuzz `header-check` requires it. The commands are the same.
* `project.yaml` here also sets `auto_ccs` and `file_github_issue: true`. The
  submitted copy does not set them.

Rules for a change to that branch:

* Do not add a `Co-Authored-By` trailer for an address without a signed Google
  CLA. The `cla/google` check counts each co-author as a contributor and fails.
* Keep `fuzzing_engines` at `libfuzzer`. With the current `build.sh`, a build
  with `--engine afl` fails at link time (`undefined reference to
  __afl_manual_init`, checked 2026-11-16).

## Building locally

The files are not in `google/oss-fuzz`. Build from the fork branch:

```sh
git clone --branch add-djvu-rs https://github.com/matyushkin/oss-fuzz.git
cd oss-fuzz
python infra/helper.py build_image djvu-rs
python infra/helper.py build_fuzzers --sanitizer address djvu-rs
python infra/helper.py check_build djvu-rs
python infra/helper.py run_fuzzer djvu-rs fuzz_full
```

The `Dockerfile` clones `main` of djvu-rs from GitHub. The build tests the
pushed `main`, not the local working tree.

## Targets

Mirrors `fuzz/fuzz_targets/` (`build.sh` copies every target listed here):

| Binary            | Coverage                                    |
| ----------------- | ------------------------------------------- |
| `fuzz_full`       | `DjVuDocument::parse` + render              |
| `fuzz_iff`        | IFF/AT&T container parser                   |
| `fuzz_jb2`        | JB2 bilevel decoder                         |
| `fuzz_bzz`        | BZZ decompressor                            |
| `fuzz_iw44`       | IW44 wavelet decoder                        |
| `fuzz_encode`     | JB2 / MMR / IW44 encoders, round-trip       |
| `fuzz_bzz_encode` | BZZ compressor, round-trip                  |
| `fuzz_g4`         | G4 (T.6) encoder, round-trip                |
| `fuzz_metadata`   | TXTz / NAVM / ANTz encode → decode          |
| `fuzz_graph`      | component graph (DIRM / INCL) traversal     |
| `fuzz_graph_structured` | component graph built from a described shape (cycles, duplicate ids) |
| `fuzz_validate`   | validator and semantic diff                 |

## Seed corpora

`build.sh` zips `fuzz/corpus/<target>/` from the source tree into
`$OUT/<target>_seed_corpus.zip` for every target that has committed seeds.
OSS-Fuzz would unpack the zips on the first run so coverage-guided fuzzing
starts from realistic inputs (malformed headers, truncated chunks, codec edge
cases).

A target that takes a whole document needs real documents among its seeds.
`fuzz_graph` accepts only a bundled `FORM:DJVM` whose directory is
BZZ-compressed, and `fuzz_validate` compares documents only when they parse.
A short run from an empty corpus does not produce either, and months of cached
CI runs produced only documents of at most 329 bytes (#1029). `fuzz_full`
needs small pages too: it renders each page, and the decoders work at the
native page size.

To extend a corpus, drop minimised reproducers into the relevant
`fuzz/corpus/<target>/` directory and commit them. Keep individual files
small (≤ 200 KB) and prefer synthetic, CC0 or Unlicense inputs. `fuzz/corpus/`
is in `.gitignore`: add a new seed with `git add -f`.
