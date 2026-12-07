import { readFileSync } from 'node:fs';

const pages = ['', 'manch/', 'katha/', 'kathputli/', 'libraries/'];
const links = new Set();
for (const page of pages) {
  const html = readFileSync(`dist/${page}index.html`, 'utf8');
  for (const [, href] of html.matchAll(/href="(https?:[^"#]+)(?:#[^"]*)?"/g)) {
    // Canonical URLs only become public after the first deployment.
    if (!href.startsWith('https://manchhq.github.io/'))
      links.add(href.replaceAll('&amp;', '&'));
  }
}
let failed = 0;
for (const url of links) {
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent':
          'manch-website-link-check (https://github.com/manchhq/manchhq.github.io)',
        Accept: 'text/html',
      },
      signal: AbortSignal.timeout(30000),
    });
    await response.body?.cancel();
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    console.log(`OK ${url}`);
  } catch (error) {
    console.error(`FAIL ${url}: ${error.message}`);
    failed++;
  }
}
console.log(`${links.size} external links checked; ${failed} failed.`);
process.exitCode = failed ? 1 : 0;
