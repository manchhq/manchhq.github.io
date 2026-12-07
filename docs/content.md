---
governs:
  paths: [src/data/**, src/pages/**, examples/**, scripts/refresh-catalog.py]
  shapes: [placement]
  verify: source
---

# Content evidence and maintenance

## Evidence

`src/data/catalog.json` records the verification date, source revision for each project, manifest path for every workspace package, and registry evidence for published packages. Descriptions come from the actual source manifests; the desktop description fills an absent manifest description and is reviewed against `apps/desktop/src-tauri/`.

The initial review is against Manch `c4eb36e60967063dfe8268f561509ca83ae40e02`, Katha `b0c9ad8ce329436f57baef46f4dab7654d710e07`, and Kathputli `ba29bcc0ceb70557284e1f2c6fb505cf2f64cd3c`. Their root and crate READMEs, workspace manifests, public source, and tests are the technical evidence. The publication audit checks crates.io and version-specific docs.rs pages separately.

## Refresh procedure

Run `npm run content:refresh` with clean sibling source repositories checked out at their current upstream `main` (see `scripts/refresh-catalog.py`). The script refuses mismatched source revisions, registry repository identity, missing stable non-yanked releases, or unavailable documentation. A registry 404 marks a component unreleased; a network failure does not. The output is replaced only after the full audit succeeds.

Review all changed entries before committing. Update project prose, maturity caveats, and examples alongside source changes. Refreshing metadata does not establish API compatibility or production readiness. If a package is renamed or moved, review its ownership explicitly rather than weakening the repository identity check.

Run `npm run check`, `npm run build`, `npm test`, `npm run test:browser`, `npm run check:links`, and the three example commands in the README. The example manifests and Cargo lockfile are the executable evidence for snippets; project pages import their Rust source verbatim. When bumping Manch's source revision, update the pinned Git dependency and its lockfile, then run the sample again. The example revision and the reviewed prose revision should agree.

## Review cadence

Refresh before any release-status claim changes and when reviewing upstream releases. Automated scheduled publication changes: not recorded; metadata refresh remains an explicit reviewed operation. Versions appear only in the generated install instructions and executable example pins, not decorative badges.
