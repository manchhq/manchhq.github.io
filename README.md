# Manch ecosystem website

The public introduction to [Manch](https://github.com/manchhq/manch), [Katha](https://github.com/manchhq/katha), and [Kathputli](https://github.com/manchhq/kathputli). Implements [issue #1](https://github.com/manchhq/website/issues/1).

Production destination: **https://manchhq.github.io/website/**. The first site deployment happens after this implementation PR merges into `main` and the Website workflow succeeds. The URL is not a claim that the first deployment has already completed.

## Local development

Use Node 24 (`nvm use`) and npm:

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:4321/website/. The five routes are `/website/`, `/website/manch/`, `/website/katha/`, `/website/kathputli/`, and `/website/libraries/`.

```sh
npm run check
npm run format:check
npm run build
npm test
npx playwright install --with-deps chromium
npm run test:browser
npm run check:links
python3 -m pip install 'PyYAML>=6,<7'
npm run docs:check
```

Static tests use the production `dist/` output, so build first. Browser tests start the production preview server and check all five routes at mobile and desktop widths, WCAG A/AA rules with axe, keyboard skip navigation, route navigation, and horizontal overflow. Screenshots are written to ignored `test-results/`. External link checking needs network access and fails on HTTP errors, rate limits, or timeouts; run it before content changes are approved. It is separate from PR CI to avoid making third-party availability a deployment requirement.

## Runnable examples

The code displayed on each project page is imported directly from `examples/src/bin/`. The manifest pins Katha and Kathputli releases and the Manch Git revision; the committed Cargo lockfile fixes transitive dependencies. These examples need Rust stable and network access on the first run, with no model credentials or databases.

```sh
cargo run --locked --manifest-path examples/Cargo.toml --bin katha
cargo run --locked --manifest-path examples/Cargo.toml --bin kathputli
cargo run --locked --manifest-path examples/Cargo.toml --bin manch
```

The Manch sample constructs a runtime without registered agents; it does not demonstrate a model conversation. The Katha sample constructs an event without persisting it. The Kathputli sample runs a typed counter actor. Their scope is stated on the website.

## Deployment

Hosting is GitHub Pages with **GitHub Actions** as its build source. `.github/workflows/ci.yml` checks the static site and runs the Rust examples on every pull request. Pushes to `main` and manual workflow runs on `main` deploy only after both jobs succeed. Pull requests never deploy to production.

For a new repository, a maintainer enables Pages once in **Settings → Pages → Build and deployment → Source → GitHub Actions**. The equivalent authenticated API command is:

```sh
gh api --method POST repos/manchhq/website/pages -f build_type=workflow
```

If Pages already exists with another source, use `--method PUT` with the same `build_type`. GitHub creates the `github-pages` environment on deployment; any environment policy must allow `main`. Verify the Website workflow's deployment job and load all five production routes before marking the production acceptance criterion complete.

To publish an update, open and review a PR, merge it into `main`, and check Actions. To roll back, revert the change through a PR; merging the revert builds and publishes the previous content. A manual run of Website on `main` rebuilds the current main revision.

No custom domain is configured. To add one, configure the Pages domain and DNS, set `site` to that domain and `base` to `/` in `astro.config.mjs`, then update canonical/base-path expectations in the static and browser tests. Keep all links and assets relative to Astro's configured base. Do not add runtime adapters, accounts, or infrastructure for this static site.

## Updating content

- Edit project introductions in `src/data/projects.ts` and page composition in `src/pages/`.
- Change examples in `examples/src/bin/`, run them, and rebuild. The static tests check that pages show the same source.
- Keep API references in source repositories. Link to them rather than duplicating them here.
- Refresh publication evidence as described in [docs/content.md](docs/content.md). Review the resulting catalog diff and prose together; manifest publish flags are not release evidence.

```sh
# Sibling checkouts of manchhq/manch, manchhq/katha, and manchhq/kathputli
# must be clean and match their remote main revisions.
npm run content:refresh
# Or point to a directory containing those three checkouts:
npm run content:refresh -- --sources-root /path/to/manchhq
```

The refresh command needs Python 3.11+, authenticated `gh`, and network access. It verifies source revisions, inventories workspace members, checks non-yanked stable releases, repository identity, and docs.rs availability, and writes the snapshot only after every check succeeds. Publication is reviewed data committed with the site; no browser or build-time API calls are required.

Documentation routing lives in [docs/MANIFEST.md](docs/MANIFEST.md). After changing governing docs, run `python3 scripts/build-manifest.py`, then `npm run docs:check`. The vendored manifest generator is from [vibe-architect](https://github.com/kunjee17/vibe-architect) at revision `c5eefb7ec8f1d889eab39bd25a65e7b3a11e468d`; its MIT license is in `scripts/VIBE-ARCHITECT-LICENSE`.

The Devanagari typeface is self-hosted Noto Sans Devanagari via Fontsource, licensed under SIL OFL 1.1; its license ships in `public/noto-sans-devanagari-LICENSE.txt`. The site has no client-side application JavaScript, analytics, cookies, or external font requests.
