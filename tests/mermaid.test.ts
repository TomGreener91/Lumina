import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mermaidTheme } from '../src/utils/mermaidTheme.ts';

void test('diagram theme only when primary or neutral is set, in plain hex', () => {
  assert.equal(mermaidTheme({}), null);
  assert.equal(mermaidTheme({ danger: '#b91c1c' }), null);
  assert.deepEqual(mermaidTheme({ primary: '#000000' }), {
    primaryColor: '#e0e0e0',
    primaryBorderColor: '#000000',
    lineColor: '#64748b',
  });
  assert.equal(mermaidTheme({ neutral: '#112233' })?.lineColor, '#112233');
});
