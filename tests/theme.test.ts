import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';

const TOKENS = [
  'bg-surface',
  'bg-background',
  'bg-background-alt',
  'text-content',
  'text-content-muted',
];

/** A token carries its dark value in one class, so a plain hover would now override it in dark mode. */
void test('hover and focus styles keep their dark-mode value beside theme tokens', () => {
  const offenders: string[] = [];
  for (const file of readdirSync('src', { recursive: true, encoding: 'utf8' })) {
    if (!/\.(vue|ts)$/.test(file)) continue;
    const source = readFileSync(path.join('src', file), 'utf8');
    for (const [, , body] of source.matchAll(/(["'`])((?:(?!\1)[^\n<>{}])*)\1/g)) {
      const classes = body.split(' ');
      for (const token of TOKENS.filter((t) => classes.includes(t))) {
        const property = token.split('-')[0];
        for (const name of classes) {
          const match = /^((?:group-)?(?:hover|focus):)(.+)$/.exec(name);
          if (
            !match ||
            !new RegExp(
              `^${property}-(primary|amber|red|blue|emerald|purple|indigo|slate|white)`,
            ).test(match[2])
          ) {
            continue;
          }
          const covered = classes.some(
            (c) =>
              c.startsWith(`dark:${match[1]}${property}-`) && !/-primary-(200|300|400|800)/.test(c),
          );
          if (!covered) offenders.push(`${file}: ${token} ${name}`);
        }
      }
    }
  }
  assert.deepEqual(offenders, []);
});
