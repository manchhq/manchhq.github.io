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

## 2026-12-08 — Keep implementation plans local

- **Context:** The GitHub API reports this repository as public and issue #1 introduces work not yet released.
- **Decision:** Ignore `docs/superpowers/` in `.gitignore`. Commit product documentation, provenance, and operating instructions.
- **Rejected:** not recorded.
