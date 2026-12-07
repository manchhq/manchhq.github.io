---
governs:
  paths: []
  shapes: [decisions]
  verify: source
---

# Decisions

## 2026-12-08 — Static Astro on GitHub Pages

- **Context:** Issue #1 starts from an empty public repository. The user asked for a GitHub-based site and approved the Astro and GitHub Pages plan.
- **Decision:** Build static HTML with Astro and deploy through GitHub Actions to `https://manchhq.github.io/website/`. Keep crate availability as a reviewed, revision-linked content snapshot; add an explicit refresh command rather than runtime infrastructure.
- **Rejected:** not recorded.

## 2026-12-08 — Executable source examples and offline publication snapshot

- **Context:** Issue #1 requires verified samples and publication claims without unnecessary runtime infrastructure.
- **Decision:** Import Rust sample files into the pages, commit exact release/revision dependencies and a Cargo lockfile, and run the samples in CI. Refresh the catalog explicitly from clean upstream checkouts, crates.io, and docs.rs. Self-host Devanagari fonts via Fontsource.
- **Placement:** `examples/`, `src/data/catalog.json`, `scripts/refresh-catalog.py`, and `.github/workflows/ci.yml`.
- **Constraints applied:** Static GitHub Pages deployment and reviewed content evidence; no duplicate API reference.
- **Deferred:** A custom domain, automatic metadata commits, and model-provider integration demos. The Manch example demonstrates core construction without credentials.
- **Rejected:** not recorded.

## 2026-12-08 — Keep implementation plans local

- **Context:** The GitHub API reports this repository as public and issue #1 introduces work not yet released.
- **Decision:** Ignore `docs/superpowers/` in `.gitignore`. Commit product documentation, provenance, and operating instructions.
- **Rejected:** not recorded.
