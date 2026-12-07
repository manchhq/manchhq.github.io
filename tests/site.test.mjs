import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const routes = ['', 'manch/', 'katha/', 'kathputli/', 'libraries/'];
const titles = new Set();
const descriptions = new Set();

for (const route of routes) {
  test(`production /${route} has metadata and working project-base links`, () => {
    const html = readFileSync(`dist/${route}index.html`, 'utf8');
    const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
    const description = html.match(
      /<meta name="description" content="([^"]+)"/,
    )?.[1];
    assert.ok(title && !titles.has(title), 'unique page title');
    assert.ok(
      description && !descriptions.has(description),
      'unique page description',
    );
    titles.add(title);
    descriptions.add(description);
    assert.equal(
      (html.match(/<h1[ >]/g) ?? []).length,
      1,
      'one primary heading',
    );
    assert.match(html, /<html lang="en"/);
    assert.match(html, /href="#main"/);
    assert.match(html, /<main id="main"/);
    assert.ok(
      html.includes(`https://manchhq.github.io/website/${route}`),
      'canonical URL',
    );
    for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      assert.ok(
        href.startsWith('/website/'),
        `${href} includes GitHub Pages base`,
      );
      const path = href.split(/[?#]/)[0].replace('/website/', '');
      assert.ok(existsSync(`dist/${path}`), `${href} exists in build`);
    }
    for (const [, href] of html.matchAll(/href="([^"\s]+#[^"\s]+)"/g)) {
      if (href.startsWith('http')) continue;
      const [target, fragment] = href.split('#');
      const documentPath = target ? target.replace('/website/', '') : route;
      const document = readFileSync(`dist/${documentPath}index.html`, 'utf8');
      assert.ok(
        document.includes(`id="${fragment}"`),
        `${href} points to a real section`,
      );
    }
  });
}

test('catalog inventories all packages and verifies installable packages', () => {
  const catalog = JSON.parse(readFileSync('src/data/catalog.json', 'utf8'));
  assert.equal(catalog.crates.length, 15);
  assert.match(catalog.checkedAt, /^\d{4}-\d{2}-\d{2}$/);
  assert.deepEqual(Object.keys(catalog.revisions).sort(), [
    'katha',
    'kathputli',
    'manch',
  ]);
  for (const entry of catalog.crates) {
    assert.match(catalog.revisions[entry.project], /^[a-f0-9]{40}$/);
    assert.ok(entry.path.endsWith('Cargo.toml'));
    if (entry.status === 'published') {
      assert.equal(
        entry.repository,
        `https://github.com/manchhq/${entry.project}`,
      );
      assert.match(entry.version, /^\d+\.\d+\.\d+$/);
      assert.ok(entry.docsVerified, `${entry.name} docs.rs exists`);
    } else {
      assert.equal(entry.status, 'unreleased');
      assert.ok(
        !entry.version,
        'unreleased entries have no installation version',
      );
    }
  }
});

test('project pages show the exact compilable example source', () => {
  for (const project of ['manch', 'katha', 'kathputli']) {
    const source = readFileSync(
      `examples/src/bin/${project}.rs`,
      'utf8',
    ).trim();
    const html = readFileSync(`dist/${project}/index.html`, 'utf8');
    const blocks = [...html.matchAll(/<pre\b[^>]*>([\s\S]*?)<\/pre>/g)].map(
      ([, code]) =>
        code
          .replace(/<[^>]+>/g, '')
          .replace(/&#x26;|&amp;/g, '&')
          .replace(/&#x3C;|&lt;/g, '<')
          .replace(/&#x3E;|&gt;/g, '>')
          .replace(/&#x22;|&quot;/g, '"')
          .replace(/&#x27;|&#39;|&apos;/g, "'")
          .trim(),
    );
    assert.ok(
      blocks.includes(source),
      `${project} renders tested source verbatim`,
    );
  }
});
