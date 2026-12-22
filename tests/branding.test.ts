import assert from 'node:assert/strict';
import { test } from 'node:test';
import { brandCss, loadBrand, parseBrand } from '../build/branding.ts';

void test('defaults', () => {
  const b = parseBrand(null, null, null);
  assert.equal(b.name, 'Lumina');
  assert.equal(b.title, 'Lumina Docs');
  assert.equal(b.radius, 'default');
  assert.deepEqual(b.colors, {});
  assert.equal(b.icon, null);
});

void test('name drives title and description', () => {
  const b = parseBrand('{"name":"CD"}', null, null);
  assert.equal(b.title, 'CD Docs');
  assert.match(b.description, /build at CD\.$/);
});

void test('accepts BOM and uppercase hex', () => {
  const b = parseBrand('\uFEFF{"colors":{"primary":"#ABCDEF"}}', null, null);
  assert.equal(b.colors.primary, '#ABCDEF');
});

void test('rejects bad input naming the key', () => {
  const cases = [
    ['{"colors":{"primary":"#FFF"}}', 'colors.primary'],
    ['{"colors":{"danger":"red"}}', 'colors.danger'],
    ['{"name":""}', 'name'],
    ['{"colour":{}}', 'colour'],
    ['{"dark":{"primary":"#000000"}}', 'dark.primary'],
    ['{"radius":"huge"}', 'radius'],
    ['{"fonts":{"sans":"a\\"b"}}', 'fonts.sans'],
    ['{"colors":[]}', 'colors'],
    ['[]', 'branding.json'],
    ['{', 'branding.json'],
  ];
  for (const [json, key] of cases) {
    assert.throws(
      () => parseBrand(json, null, null),
      new RegExp(`branding: ${key.replace('.', '\\.')}`),
      json,
    );
  }
});

void test('rejects a file that is not an SVG', () => {
  assert.throws(() => parseBrand(null, 'PNG', null), /branding: icon\.svg/);
  assert.throws(() => parseBrand(null, null, 'PNG'), /branding: favicon\.svg/);
});

void test('favicon falls back to icon and survives a data URI', () => {
  const b = parseBrand(null, '<svg fill="#fff"></svg>', null);
  assert.equal(b.favicon, b.icon);
  assert.ok(!b.icon!.includes('#') && !b.icon!.includes('"'));
});

void test('missing folder means defaults', () => {
  assert.equal(loadBrand('no-such-dir').name, 'Lumina');
});

const css = (o: object) => brandCss(parseBrand(JSON.stringify(o), null, null));

void test('no overrides, no css', () => {
  assert.equal(css({}), '');
});

void test('primary is the 600 shade and adds no new shades', () => {
  const out = css({ colors: { primary: '#7c3aed' } });
  assert.match(out, /--color-brand-600: #7c3aed;/);
  assert.match(out, /--color-brand-50: color-mix\(in oklab, #7c3aed 6%, white\);/);
  assert.doesNotMatch(out, /--color-brand-400/);
});

void test('danger recolours red and rose', () => {
  const out = css({ colors: { danger: '#b91c1c' } });
  assert.match(out, /--color-red-600: #b91c1c;/);
  assert.match(out, /--color-rose-600: #b91c1c;/);
});

void test('light colours stay out of dark mode', () => {
  const out = css({ colors: { background: '#fdfcf9', text: '#111111' } });
  assert.match(out, /:root:not\(\.dark\) \{[^}]*--color-page: #fdfcf9;/);
  assert.match(out, /--color-page-alt: #fdfcf9;/);
  assert.match(out, /--color-heading: #111111;/);
  assert.doesNotMatch(out, /(^|\n):root \{/);
  assert.doesNotMatch(out, /:root\.dark/);
});

void test('dark colours apply only in dark mode', () => {
  const out = css({ dark: { textMuted: '#a8a29e' } });
  assert.match(out, /^:root\.dark \{\s*--color-muted: #a8a29e;\s*\}$/);
});

void test('radius and fonts', () => {
  assert.match(css({ radius: 'none' }), /--radius-lg: 0rem;/);
  assert.match(css({ radius: 'large' }), /--radius-lg: 0\.75rem;/);
  const out = css({ fonts: { sans: 'Source Sans 3', mono: 'JetBrains Mono' } });
  assert.match(out, /--font-sans: 'Source Sans 3', sans-serif;/);
  assert.match(out, /--font-mono: 'JetBrains Mono', monospace;/);
});
