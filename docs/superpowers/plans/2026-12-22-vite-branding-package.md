# Branding Package and Lumina Switch Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Move Lumina's branding into `@greener-games/vite-branding` and switch Lumina to it and to the suite's token names, with no visible change.

**Architecture:** The package is Lumina's `build/branding.ts` made app-neutral: each app passes its wording defaults and any extra CSS variables a role should set. It sets `--color-<token>` for every role by itself. Lumina then renames its tokens.

**Tech Stack:** TypeScript, Vite library build, `vite-plugin-dts`, Vitest (matching `@greener-games/vite-csp`); Vue 3, Tailwind 4.

**Spec:** [2026-12-22-suite-alignment-design.md](../specs/2026-12-22-suite-alignment-design.md), with keys from [2026-12-22-instance-branding-design.md](../specs/2026-12-22-instance-branding-design.md)

Waypoint and AgencyOS get their own plans once the package's interface is real.

## Global Constraints

- Package folder `C:\Projects\vite-branding`; npm name `@greener-games/vite-branding`; MIT; first version `1.0.0`.
- The package contains no app names, colours or secrets.
- Every source keeps its current colours and fonts. The only intended visual change: Lumina footer vertical padding 8 px to 10 px.
- No new dependency in Lumina except the package.
- Creating the GitHub repo and publishing to npm each need the user's yes at the time.
- Commits use the configured git identity, no AI attribution.

## Review Focus

- A project installed with `npm ci` on Linux must load the plugin from `dist/`, not from TypeScript source (Task 2).
- No `branding/` folder must emit no CSS and leave the app's own token values in force (Task 1).
- A dark-mode value must never be overridden by a light-only setting, for any role (Task 1).
- A rename must not catch similar names: `text-muted` versus `text-content-muted`, `bg-page` versus `bg-page-alt` (Task 4).
- An instance already using `colors.*` keys must get the same result after the switch (Task 4).

---

### Task 1: App-neutral core

**Files:** Create `vite-branding/{package.json,tsconfig.json,vite.config.ts,LICENSE,.gitignore}`, `src/core.ts`, `tests/core.test.ts`. Source to move: Lumina `build/branding.ts`, `tests/branding.test.ts`.

**Interfaces (produces):**

```ts
export type Shade = 50|100|200|300|400|500|600|700|800|900|950;
export type Target = [variable: string, shade: Shade]; // variable without leading --
export interface Defaults { name: string; title: string; tagline: string; description: string } // may contain {name}
export interface Options { defaults: Defaults; targets?: Partial<Record<ColorKey, Target[]>>; dir?: string }
export function scale(palette: string, shades?: Shade[]): Target[]; // [`color-${palette}-${s}`, s]
export function parseBrand(json: string|null, icon: string|null, favicon: string|null, defaults: Defaults): Brand;
export function loadBrand(dir: string, defaults: Defaults): Brand;
export function brandCss(brand: Brand, targets?: Options['targets']): string;
export function brandHtml(html: string, brand: Brand, targets?: Options['targets']): string;
export function mixHex(hex: string, percent: number): string; // blend over white
```

`Brand`, `ColorKey` and validation are as in Lumina, plus `fonts.display` (`--font-display`). Role to token: `text` is `content`, `textMuted` is `content-muted`, every other role keeps its name. `brandCss` sets `--color-<token>` for each given role (under `:root:not(.dark)` for `background`, `surface`, `text`, `textMuted`; otherwise `:root`), then each target with the same selector rule and Lumina's shade mixing. `mermaidTheme` stays in Lumina and uses `mixHex`.

- [ ] **Step 1:** Port Lumina's tests to `tests/core.test.ts` (Vitest, passing `defaults`), and add:

```ts
const d = { name: 'App', title: '{name} Docs', tagline: 't', description: 'At {name}.' };
const css = (o: object, targets = {}) => brandCss(parseBrand(JSON.stringify(o), null, null, d), targets);
it('fills {name} in defaults', () => {
  const b = parseBrand('{"name":"CD"}', null, null, d);
  expect([b.title, b.description]).toEqual(['CD Docs', 'At CD.']);
});
it('sets the shared token and the app targets', () => {
  const out = css({ colors: { primary: '#7c3aed' } }, { primary: scale('brand', [600]) });
  expect(out).toContain('--color-primary: #7c3aed;');
  expect(out).toContain('--color-brand-600: #7c3aed;');
});
it('keeps light-only roles and their targets out of dark mode', () => {
  const out = css({ colors: { text: '#111111' } }, { text: [['color-ink', 600]] });
  expect(out).toMatch(/:root:not\(\.dark\) \{[^}]*--color-content: #111111;[^}]*--color-ink: #111111;/);
  expect(out).not.toMatch(/(^|\n):root \{/);
});
it('emits nothing without settings', () => expect(css({}, { primary: scale('brand') })).toBe(''));
```

- [ ] **Step 2:** `npm test` fails: no `src/core.ts`. **Step 3:** Implement. **Step 4:** `npm test` passes.
- [ ] **Step 5:** `git init`, commit `feat: validate branding and generate theme overrides`.

### Task 2: Plugin and publishable build

**Files:** Create `src/index.ts`, `client.d.ts`, `README.md`, `tests/plugin.test.ts`.

**Interfaces:** `export default function branding(options: Options): Plugin` plus re-exports of Task 1. Reads `process.env.BRANDING_DIR ?? options.dir ?? <root>/branding`; defines `__BRAND__` as `{ name, title, tagline, description, icon, colors }`; applies `brandHtml` at `order: 'post'`. `client.d.ts` declares `__BRAND__`, exported as `./client`.

- [ ] **Step 1:** Test: `it('defines __BRAND__ and rewrites the title')`, calling the plugin's `config` and `transformIndexHtml.handler` against a temporary folder holding `{"name":"CD"}`; expect `JSON.parse(define.__BRAND__).name === 'CD'` and `<title>CD Docs</title>`.
- [ ] **Step 2:** Fails. **Step 3:** Implement; `vite build` outputs `dist/index.mjs`, `index.cjs`, `index.d.ts`; `vite` is a peer dependency; `files` is `["dist","client.d.ts"]`. README lists the keys and `Options`.
- [ ] **Step 4:** `npm test && npm run build && npm pack --dry-run`: passes, and the pack list holds only `dist/`, `client.d.ts`, README, LICENSE, package.json.
- [ ] **Step 5:** Commit `feat: add the Vite plugin`.

### Task 3: Publish

- [ ] **Step 1:** Ask the user before creating the public repo `TomGreener91/vite-branding`, then create and push.
- [ ] **Step 2:** Ask the user before `npm publish --access public` (they may run it themselves for the one-time code).
- [ ] **Step 3:** `npm view @greener-games/vite-branding version` prints `1.0.0`.

### Task 4: Lumina uses the package

**Files (Lumina, branch `feat/instance-branding`):** Modify `package.json`, `vite.config.ts`, `src/branding.ts`, `src/vite-env.d.ts`, `src/components/Shared/markdown/MermaidDiagram.vue`, `tests/theme.test.ts`. Delete `build/branding.ts`, `tests/branding.test.ts`; create `src/utils/mermaidTheme.ts`, `tests/mermaid.test.ts`.

**Interfaces:** `vite.config.ts` calls `branding({ defaults, targets })` with today's wording and targets equal to the old `PALETTES` (`primary: scale('brand',[50,100,500,600,700,900])`, and so on). `mermaidTheme(colors)` keeps its values, moved to `src/utils/`.

- [ ] **Step 1:** Before changing, build with the README's example `branding.json` and save the `<style>` block from `dist/index.html`.
- [ ] **Step 2:** Move the mermaid tests, then make the changes.
- [ ] **Step 3:** Rebuild with the same file: every old declaration is present (added shared-token lines are expected). `npm test`, `npm run lint`, `npm run build` pass.
- [ ] **Step 4:** Commit `refactor(branding): use @greener-games/vite-branding`.

### Task 5: Shared token names and footer

**Files:** `src/assets/main.css`, `.vue`/`.ts` under `src/`, `vite.config.ts` targets, `tests/theme.test.ts`.

Rename: `brand-*` to `primary-*` (plus `--color-primary` = the 600 value), `page` to `background`, `page-alt` to `background-alt`, `heading` to `content`, `muted` to `content-muted`. Utilities follow (`bg-background`, `text-content`, `text-content-muted`). `AppFooter.vue` inner `py-2` becomes `py-2.5`.

- [ ] **Step 1:** Record computed styles of login, home, a doc page, admin and profile, light and dark (same method as the first branding build).
- [ ] **Step 2:** Rename; update `TOKENS` in `tests/theme.test.ts` to the new names.
- [ ] **Step 3:** Compare: identical apart from the footer's height (+4 px). `git grep -nE "brand-[0-9]|bg-page|text-heading|text-muted" -- src` returns nothing.
- [ ] **Step 4:** `npm test`, `npm run lint`, `npm run build`, `npm run health-check` (grade A–C) pass.
- [ ] **Step 5:** Commit `refactor(theme): use the suite's token names`.
