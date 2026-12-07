---
governs:
  paths: [src/**, public/**, scripts/**, tests/**, examples/**, .github/**, package.json, astro.config.mjs]
  shapes: [placement, build-constraints]
  verify: source
---

# Architecture

The initial checkout contains no application or dependency manifest (initial `git status`, 2026-12-08). The approved implementation plan is a single static Astro website with five routes, CI, and GitHub Pages deployment.

## Placement

| Change | Location | Evidence |
| --- | --- | --- |
| Routes | `src/pages/` | Approved implementation plan |
| Shared page layout | `src/layouts/` | Approved implementation plan |
| Project and crate content | `src/data/` | Approved implementation plan |
| Site styling | `src/styles/` | Approved implementation plan |
| Static assets | `public/` | Approved implementation plan |
| Validation | `scripts/`, `tests/` | Approved implementation plan |
| Compilable documentation examples | `examples/` | Issue #1 example acceptance criterion |
| CI and deployment | `.github/workflows/` | Approved GitHub Pages plan |
| Dependencies | `package.json`, `package-lock.json` | Approved Astro plan |

## Gate commands

The approved plan requires a production build, route and link validation, accessibility checks, and example verification. Exact commands: not recorded until the package scripts exist.

## Build constraints

- **Pre-commit hook compiles:** not recorded
- **Cold build cost:** not recorded
- **Concurrent builds safe:** not recorded

Builds run serially while these constraints remain unrecorded.

## Traps

- GitHub project Pages serves under `/website/`; every internal URL must include the configured base (approved deployment URL).
- “Manch ecosystem” includes three projects; “Manch agent runtime” identifies one project (issue #1).
- A Cargo manifest permitting publication is not release evidence. Check crates.io and repository ownership before adding installation instructions (issue #1).
