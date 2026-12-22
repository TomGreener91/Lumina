# Lumina Vue 3 migration

## Intent
Move Lumina from React 19 to Vue 3 on the Vue_Template_Project toolchain, with semantic-release pipelines, without changing how it looks or behaves.

## Goals
- Vue 3, Pinia, Vue Router (hash history, same URLs), strict TypeScript, Tailwind 4 built at compile time.
- Pixel parity in light and dark, checked by screenshot comparison.
- Template quality gates: ESLint, Stylelint, Prettier, commitlint, husky, health check.
- CI: build, health check, semantic-release; Firebase preview per PR; full Firebase deploy per release.

## Non-goals
Redesign, new features, fixing existing UI quirks, changes to `functions/`, Firestore rules or `public/docs`.

## Constraints
- Other repos call `deploy-instance.yml` with `lumina_ref: main` and overlay `public/docs` and `data/`. Both paths stay.
- Existing GitHub secret and variable names stay.
- Release is 2.0.0 (`BREAKING CHANGE:` footer; the default commit analyzer ignores `!`).

## Approaches
1. **In place on a branch (chosen):** keeps history; `main` untouched until merge.
2. React and Vue side by side: staged delivery, a lot of bridging for ~7k lines.
3. New repo: loses history, breaks instance workflow references.

## Look and feel
The Play CDN config is reproduced in `src/assets/main.css`: Tailwind 3 palette values, only the `brand` shades that exist today, Tailwind 3 defaults for border, placeholder, cursor, shadow, radius and blur. Classes that do nothing today (`prose`, `animate-in`, undefined `brand` shades) keep doing nothing: no typography, forms or animate plugins.
