// Build-output check for the shared Oriz kit shell. Run after `pnpm build`.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const html = readFileSync(new URL('../out/index.html', import.meta.url), 'utf8');
const header = html.match(/<header[\s\S]*?<\/header>/)?.[0] ?? '';
const footer = html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? '';

test('header uses the kit shell with no pills and nothing sticky', () => {
  assert.ok(header.includes('data-oriz-header'), 'kit header present');
  assert.ok(!header.includes('rounded-full'), 'no rounded-full in header');
  assert.ok(!/\bsticky\b/.test(header), 'header is not sticky');
  assert.match(header, /aria-current="page"[^>]*bg-muted|bg-muted[^>]*aria-current="page"/, 'current page gets bg-muted');
});

test('page uses the kit page frame (one page, so no sidebar yet)', () => {
  assert.ok(html.includes('data-oriz-frame-grid'), 'PageFrame grid present');
  assert.ok(html.includes('data-oriz-frame-content'), 'PageFrame content column present');
  // The site has a single page; the kit rule gives a sidebar only to sites with more than one page.
  assert.doesNotMatch(html, /<nav[^>]*aria-label="Sidebar"/, 'no sidebar on a one-page site');
});

test('kit footer says AGPL-3.0-or-later, links Cookies, and has no MIT wording', () => {
  assert.ok(footer.includes('AGPL-3.0-or-later'), 'AGPL license line');
  assert.match(footer, />Cookies</, 'legal link is "Cookies"');
  assert.ok(!footer.includes('Cookie policy'), 'no old "Cookie policy" label');
  assert.ok(!/\bMIT\b/.test(html), 'no MIT wording on the page');
  const labels = [...html.matchAll(/<nav[^>]*aria-label="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(labels).size, labels.length, `nav landmark labels are unique: ${labels.join(', ')}`);
});

test('kit button classes are generated in the CSS', () => {
  const css = [...html.matchAll(/href="([^"]+\.css)"/g)]
    .map((m) => readFileSync(new URL(`../out${m[1]}`, import.meta.url), 'utf8'))
    .join('\n');
  assert.ok(css.includes('rounded-\\[0\\.5rem\\]'), 'shell nav button radius class generated');
});
