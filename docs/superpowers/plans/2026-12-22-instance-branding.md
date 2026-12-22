# Instance Branding Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** An instance's optional `branding/` folder overrides Lumina's name, wording, icons, colours, fonts and corner rounding at build time.

**Architecture:** A pure module (`build/branding.ts`) validates the folder and turns it into a `Brand`, override CSS and HTML edits. A small Vite plugin in `vite.config.ts` applies them; components read strings and the icon from `src/branding.ts`. Colours are overridden through CSS variables.

**Tech Stack:** Vue 3, Vite, Tailwind CSS 4, TypeScript, `node:test`.

**Spec:** [docs/superpowers/specs/2026-12-22-instance-branding-design.md](../specs/2026-12-22-instance-branding-design.md)

## Global Constraints

- Branch `feat/instance-branding`. No new dependencies. CSP policy in `vite.config.ts` unchanged.
- With no `branding/` folder the app looks as it does today, light and dark.
- Keys, defaults and behaviour are exactly those in the spec's table.
- `build/branding.ts` has no relative imports (Node runs it directly in tests; use Node 22.18+).
- `AGENTS.md`: template → script → style order, logical properties, JSDoc on exports, conventional commits.
- Commits carry no AI attribution.

## Review Focus

- A `branding.json` saved on Windows with a BOM must parse (Task 1).
- Names containing `&`, `<` or quotes must show literally in the tab and pages (Task 3).
- SVGs containing `#` and quotes must still render as tab icon and header icon (Task 3).
- `#FFF`, `red` or `""` must fail naming the key; uppercase 6-digit hex is accepted (Task 1).
- A light `background` must not leak into dark mode (Task 2).

---

### Task 1: Read and validate the branding folder

**Files:** Create `build/branding.ts`, `tests/branding.test.ts`. Modify `package.json` (`"test": "node --test \"tests/*.test.ts\""`), `tsconfig.json` (include `build/**/*`).

**Interfaces (produces):**

```ts
export type ColorKey = 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'background' | 'surface' | 'text' | 'textMuted';
export type ModeKey = 'background' | 'surface' | 'text' | 'textMuted';
export interface Brand {
  name: string; title: string; tagline: string; description: string;
  colors: Partial<Record<ColorKey, string>>;
  dark: Partial<Record<ModeKey, string>>;
  fonts: { sans?: string; mono?: string };
  radius: 'none' | 'small' | 'default' | 'large';
  icon: string | null;    // data:image/svg+xml,... URI
  favicon: string | null; // favicon.svg, else icon.svg
}
export function parseBrand(json: string | null, icon: string | null, favicon: string | null): Brand;
export function loadBrand(dir: string): Brand; // missing folder or files mean defaults
```

Rules: colours `/^#[0-9a-f]{6}$/i`; fonts `/^[A-Za-z0-9 ]{1,40}$/`; strings non-empty, max 200; SVG max 64 KB and must contain `<svg`; unknown keys rejected at every level. Errors read `branding: <path> <problem>`. Default `title` is `<name> Docs`; default `tagline` is `Sign in to view and edit documentation`; default `description` is `The central knowledge base for technical processes, architecture, and coding standards. Everything you need to build at <name>.`

- [ ] **Step 1: Write failing tests**

```ts
test('defaults', () => {
  const b = parseBrand(null, null, null);
  assert.equal(b.name, 'Lumina'); assert.equal(b.title, 'Lumina Docs');
  assert.equal(b.radius, 'default'); assert.deepEqual(b.colors, {}); assert.equal(b.icon, null);
});
test('name drives title and description', () => {
  const b = parseBrand('{"name":"CD"}', null, null);
  assert.equal(b.title, 'CD Docs'); assert.match(b.description, /build at CD\.$/);
});
test('accepts BOM and uppercase hex', () => {
  assert.equal(parseBrand('\uFEFF{"colors":{"primary":"#ABCDEF"}}', null, null).colors.primary, '#ABCDEF');
});
test('rejects bad input naming the key', () => {
  for (const [json, key] of [['{"colors":{"primary":"#FFF"}}', 'colors.primary'], ['{"colors":{"danger":"red"}}', 'colors.danger'],
    ['{"name":""}', 'name'], ['{"colour":{}}', 'colour'], ['{"dark":{"primary":"#000000"}}', 'dark.primary'],
    ['{"radius":"huge"}', 'radius'], ['{"fonts":{"sans":"a\\"b"}}', 'fonts.sans']])
    assert.throws(() => parseBrand(json, null, null), new RegExp(`branding: ${key.replace('.', '\\.')}`));
  assert.throws(() => parseBrand('{', null, null), /branding: branding\.json/);
});
test('favicon falls back to icon', () => {
  const b = parseBrand(null, '<svg fill="#fff"></svg>', null);
  assert.equal(b.favicon, b.icon); assert.ok(!b.icon!.includes('#'));
});
test('missing folder', () => assert.equal(loadBrand('no-such-dir').name, 'Lumina'));
```

- [ ] **Step 2:** `npm test` fails: module not found.
- [ ] **Step 3:** Implement the interfaces. SVG to URI with `encodeURIComponent`.
- [ ] **Step 4:** `npm test` passes; `npm run lint:types` passes.
- [ ] **Step 5:** Commit `feat(branding): read and validate instance branding`.

### Task 2: Generate override CSS

**Files:** Modify `build/branding.ts`, `tests/branding.test.ts`.

**Interfaces:** Produces `export function brandCss(brand: Brand): string` (empty when nothing is overridden).

| Key | Variables set | Shades |
| --- | --- | --- |
| `primary` | `--color-brand-N` | 50,100,500,600,700,900 |
| `secondary` | `--color-secondary-N` | 50,200,400,500,700 |
| `accent` | `--color-purple-N`, `--color-indigo-N` | 50–950 |
| `success` | `--color-emerald-N`, `--color-green-N` | 50–950 |
| `warning` | `--color-amber-N`, `--color-yellow-N` | 50–950 |
| `danger` | `--color-red-N`, `--color-rose-N` | 50–950 |
| `info` | `--color-blue-N` | 50–950 |
| `neutral` | `--color-slate-N`, `--color-gray-N` | 50–950 |
| `background` | `--color-page`, `--color-page-alt` | light only |
| `surface` / `text` / `textMuted` | `--color-surface` / `--color-heading` / `--color-muted` | light only |

Each shade is `color-mix(in oklab, <hex> P%, white|black)`: 50→6 white, 100→12, 200→25, 300→45, 400→70, 500→88 white, 600→the hex itself, 700→85 black, 800→70, 900→55, 950→35. Shades go under `:root`; light tokens under `:root:not(.dark)`; `dark.*` under `:root.dark`.
`radius` sets `--radius-{sm,md,lg,xl,2xl,3xl}` to Tailwind's default (.25, .375, .5, .75, 1, 1.5 rem) × none 0, small .5, large 1.5. `fonts` set `--font-sans: '<name>', sans-serif` and `--font-mono: '<name>', monospace`.

- [ ] **Step 1: Write failing tests**

```ts
const css = (o: object) => brandCss(parseBrand(JSON.stringify(o), null, null));
test('no overrides, no css', () => assert.equal(css({}), ''));
test('primary is the 600 shade', () => {
  const out = css({ colors: { primary: '#7c3aed' } });
  assert.match(out, /--color-brand-600:\s*#7c3aed/); assert.doesNotMatch(out, /--color-brand-400/);
});
test('light background stays out of dark mode', () => {
  const out = css({ colors: { background: '#fdfcf9' } });
  assert.match(out, /:root:not\(\.dark\)\s*\{[^}]*--color-page:\s*#fdfcf9/);
  assert.doesNotMatch(out, /(^|\})\s*:root\s*\{[^}]*--color-page/);
});
test('radius none', () => assert.match(css({ radius: 'none' }), /--radius-lg:\s*0rem/));
```

- [ ] **Step 2:** `npm test` fails. **Step 3:** Implement `brandCss`. **Step 4:** `npm test` passes.
- [ ] **Step 5:** Commit `feat(branding): generate theme overrides`.

### Task 3: Apply name, wording, icons and CSS

**Files:** Modify `build/branding.ts`, `tests/branding.test.ts`, `vite.config.ts`, `index.html`, `src/vite-env.d.ts`, `src/components/Layout/MainLayout.vue`, `src/views/{LoginView,ForcePasswordChangeView,HomeView,AdminView}.vue`. Create `src/branding.ts`, `src/components/Shared/BrandMark.vue`.

**Interfaces:**
- Produces `export function brandHtml(html: string, brand: Brand): string`: replaces `<title>` (HTML-escaped), replaces the favicon `href` when `brand.favicon`, adds Google Fonts `<link>` for set fonts, and appends `<style>` with `brandCss` before `</head>`.
- Plugin `branding()` in `vite.config.ts`: `loadBrand(process.env.BRANDING_DIR ?? 'branding')`; `config` returns `define: { __BRAND__: JSON.stringify({ name, title, tagline, description, icon }) }`; `transformIndexHtml` returns `brandHtml(html, brand)` with `order: 'post'`.
- `src/branding.ts`: `export const brand = __BRAND__;`
- `BrandMark.vue`: `defineProps<{ size: 'sm' | 'lg' }>()`. With `brand.icon`, an `<img alt="">` at tile size (h-7 / h-12); otherwise today's tile and `LuminaLogo`, classes copied from the current call sites.

- [ ] **Step 1: Write failing tests**

```ts
const head = '<head><title>Lumina Docs</title><link rel="icon" type="image/svg+xml" href="data:old" /></head>';
test('escapes the title', () => assert.match(brandHtml(head, parseBrand('{"title":"A&<B>"}', null, null)), /<title>A&amp;&lt;B&gt;<\/title>/));
test('swaps the favicon only when given', () => {
  assert.match(brandHtml(head, parseBrand(null, null, null)), /href="data:old"/);
  assert.match(brandHtml(head, parseBrand(null, '<svg></svg>', null)), /href="data:image\/svg\+xml,%3Csvg/);
});
```

- [ ] **Step 2:** `npm test` fails. **Step 3:** Implement. Replace the three icon tiles with `BrandMark`, and every name, title, tagline and description string with `brand.*` (leave `AppFooter.vue`).
- [ ] **Step 4:** `npm test`, `npm run lint` and `npm run build` pass. `git grep -nE ">\s*Lumina( Docs)?\b|Lumina users" -- src` returns only footer lines.
- [ ] **Step 5:** Commit `feat(branding): apply instance name, wording and icons`.

### Task 4: Secondary, surface and text tokens

**Files:** Modify `src/assets/main.css` and the `.vue` files under `src/` that use the pairs below.

**Interfaces (produces):** theme colours `secondary-{50,200,400,500,700}` (defaults amber-50, amber-200, amber-400, orange-500, amber-700) and `page`, `page-alt`, `surface`, `heading`, `muted`.

| Token | Light | Dark | Replaces |
| --- | --- | --- | --- |
| `page` | white | slate-950 | `bg-white dark:bg-slate-950`, and `/80` forms |
| `page-alt` | slate-50 | slate-950 | `bg-slate-50 dark:bg-slate-950` |
| `surface` | white | slate-900 | `bg-white dark:bg-slate-900` |
| `heading` | slate-900 | white | `text-slate-900 dark:text-white` |
| `muted` | slate-500 | slate-400 | `text-slate-500 dark:text-slate-400` |

Define each as `var(--color-…)` in `@theme`, dark values under `.dark` in `@layer base`. Replace exact pairs only; other pairs stay. In `BrandMark.vue` and the password badge use `secondary-*` for amber/orange (badge dark border and text: `secondary-500`/`secondary-400`; tile shadow: `secondary-400`). Set `body` font to `var(--font-sans)`.

- [ ] **Step 1:** Before editing, `npm run dev` and screenshot login, home, a doc page and admin in light and dark.
- [ ] **Step 2:** Add tokens and replace the pairs.
- [ ] **Step 3:** Screenshot the same views. Expected: no visible difference except the tile shadow's slightly lighter amber.
- [ ] **Step 4:** In `main.css` replace the fixed hex colours for borders, placeholders and scrollbars with the matching theme variables (`#e5e7eb` gray-200, `#9ca3af` gray-400, `#cbd5e1` slate-300, `#334155` slate-700, `#94a3b8` slate-400) so `neutral` reaches them.
- [ ] **Step 5:** Test then add `export function mermaidTheme(colors: Brand['colors']): Record<string, string> | null` in `build/branding.ts`: null without `primary` or `neutral`; else hex values only (Mermaid cannot read CSS variables), `primaryBorderColor` = primary, `primaryColor` = primary at 12% on white, `lineColor` = neutral. Pass it as `mermaid` in `__BRAND__`; `MermaidDiagram.vue` uses theme `base` with these variables when not null, else `default`.
- [ ] **Step 6:** `npm test`, `npm run lint` and `npm run build` pass. Commit `refactor(theme): add brandable colour tokens`.

### Task 5: Instance deploy, docs and end-to-end check

**Files:** Modify `.github/workflows/deploy-instance.yml` (overlay step: `rm -rf branding`, then copy `_instance/branding` if present), `README.md` (folder, keys table from the spec, `BRANDING_DIR` for local preview).

- [ ] **Step 1:** Make both edits.
- [ ] **Step 2:** Create a temporary folder outside the repo holding the spec's example JSON and a test SVG; run `BRANDING_DIR=<folder> npm run dev` and check each key in light and dark.
- [ ] **Step 3:** With `{"colors":{"primary":"red"}}`, `npm run build` fails with `branding: colors.primary`.
- [ ] **Step 4:** `npm test`, `npm run lint`, `npm run build`, `npm run health-check` (grade A–C) pass.
- [ ] **Step 5:** Commit `feat(branding): support branding in instance deploys`.
