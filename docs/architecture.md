---
governs:
  paths:
    [
      src/**,
      public/**,
      scripts/**,
      tests/**,
      examples/**,
      .github/**,
      package.json,
      astro.config.mjs,
    ]
  shapes: [placement, build-constraints]
  verify: source
---

# Architecture

The site is one static Astro application with five routes, CI, and GitHub Pages deployment (`package.json`, `astro.config.mjs`, `.github/workflows/ci.yml`). It has no runtime API, application JavaScript, or database.

## Placement

| Change                            | Location                            | Evidence                              |
| --------------------------------- | ----------------------------------- | ------------------------------------- |
| Routes                            | `src/pages/`                        | Approved implementation plan          |
| Shared page layout                | `src/layouts/`                      | Approved implementation plan          |
| Project and crate content         | `src/data/`                         | Approved implementation plan          |
| Site styling                      | `src/styles/`                       | Approved implementation plan          |
| Static assets                     | `public/`                           | Approved implementation plan          |
| Validation                        | `scripts/`, `tests/`                | Approved implementation plan          |
| Compilable documentation examples | `examples/`                         | Issue #1 example acceptance criterion |
| CI and deployment                 | `.github/workflows/`                | Approved GitHub Pages plan            |
| Dependencies                      | `package.json`, `package-lock.json` | Approved Astro plan                   |

## Gate commands

From `package.json`: `npm run check`, `npm run build`, `npm test`, `npm run test:browser`, `npm run check:links`, and `npm run docs:check`. Static tests require a completed build. The browser test configuration starts the production preview (`playwright.config.ts`).

From `.github/workflows/ci.yml`: run each Rust example with `cargo run --locked --manifest-path examples/Cargo.toml --bin <project>`. The website and examples gates both precede deployment. External links are checked explicitly during content review; third-party uptime does not gate every PR.

## Build constraints

- **Pre-commit hook compiles:** not recorded
- **Cold build cost:** not recorded
- **Concurrent builds safe:** not recorded

Builds run serially while these constraints remain unrecorded.

## Traps

- GitHub organization Pages serves at `https://manchhq.github.io/` from `manchhq/manchhq.github.io`; Astro's base is `/`. Internal links and assets must remain at the site root (`astro.config.mjs`, user request to use the root URL).
- “Manch ecosystem” includes three projects; “Manch agent runtime” identifies one project (issue #1).
- A Cargo manifest permitting publication is not release evidence. Check crates.io and repository ownership before adding installation instructions (issue #1).
