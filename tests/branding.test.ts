import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadBrand, parseBrand } from '../build/branding.ts';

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
