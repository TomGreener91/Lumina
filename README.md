# Lumina

Lumina is a documentation platform built with Vue 3, Vite, Tailwind CSS 4 and TypeScript, designed to make technical documentation easy to create, manage and consume. Firebase provides sign-in, roles and the Cloud Functions that publish edits back to GitHub as pull requests.

## Key Features

- **Markdown-first**: Write documentation using Markdown in `public/docs`.
- **Built-in components**: Callouts, tabs, props tables, folder trees, glossary tooltips and auto-links.
- **Diagramming Support**: Mermaid.js integration for technical diagrams.
- **In-app editing**: Stage changes and publish them as a single pull request.

## Getting Started

Requires Node.js 24 (see `.nvmrc`; 22.13+ works).

```bash
npm install
```

```bash
npm run dev
```

`npm run dev` starts the Firebase emulators and Vite on <http://localhost:3000>. Use `npm run dev:vite` for Vite alone.

## Scripts

| Command                | Purpose                                                    |
| ---------------------- | ---------------------------------------------------------- |
| `npm run build`        | Regenerate the docs registry, type-check and build `dist/` |
| `npm run lint`         | ESLint, Stylelint, Prettier and `vue-tsc`                  |
| `npm run health-check` | Project health report; CI requires grade C or better       |

## Project Layout

- `src/views`, `src/components`, `src/composables`: UI
- `src/stores`: Pinia stores (auth, docs, staged workspace changes)
- `src/services`: Firebase, document and admin APIs
- `public/docs`, `data/`: content and the generated registry
- `functions/`: Cloud Functions

## Instance Branding

An instance can override the look with a `branding/` folder at the root of its repository. Every file and field is optional; anything left out stays as Lumina's.

| File                     | Used for                                              |
| ------------------------ | ----------------------------------------------------- |
| `branding/branding.json` | Wording, colours, fonts and corner rounding           |
| `branding/icon.svg`      | Header and sign-in icon, and the tab icon (max 64 KB) |
| `branding/favicon.svg`   | Tab icon only                                         |

```json
{
  "name": "CD",
  "title": "CD Handbook",
  "tagline": "Sign in to view the handbook",
  "description": "How we work at CD.",
  "colors": {
    "primary": "#7c3aed",
    "secondary": "#0d9488",
    "accent": "#c026d3",
    "success": "#15803d",
    "warning": "#b45309",
    "danger": "#b91c1c",
    "info": "#1d4ed8",
    "neutral": "#6b7280",
    "background": "#fdfcf9",
    "surface": "#ffffff",
    "text": "#1c1917",
    "textMuted": "#57534e"
  },
  "dark": {
    "background": "#0c0a09",
    "surface": "#1c1917",
    "text": "#fafaf9",
    "textMuted": "#a8a29e"
  },
  "fonts": { "sans": "Source Sans 3", "mono": "JetBrains Mono" },
  "radius": "large"
}
```

- `title` defaults to `<name> Docs`, so leave "Docs" out of `name`.
- Colours are 6-digit hex. `primary` is the button colour and other shades are derived from it; check text contrast yourself.
- `secondary` colours the default icon tile, `accent` purple and indigo highlights, `danger` red and rose, `neutral` every grey.
- `background`, `surface`, `text` and `textMuted` under `colors` apply to light mode only; set `dark` for dark mode.
- `fonts` are Google Fonts family names. `radius` is `none`, `small`, `default` or `large`.
- SVGs need `xmlns="http://www.w3.org/2000/svg"` and explicit colours (`currentColor` renders black).
- A misspelt key or bad value fails the build, naming the setting.

To preview a folder locally:

```powershell
$env:BRANDING_DIR = 'C:\path\to\branding'; npm run dev:vite
```

## CI/CD and Releases

Commits follow [Conventional Commits](https://www.conventionalcommits.org/) (enforced by a Git hook). `.github/workflows/ci-cd.yml`:

- **Pull requests**: build, lint, health check and a Firebase preview channel.
- **`main`**: semantic-release versions and tags from the commit history, then deploys Hosting, Functions and Firestore rules. A change under `public/` deploys even when no version is released.

Repository settings used: secrets `FIREBASE_SERVICE_ACCOUNT_LUMINA_DEV_A31E8` and `GH_PAT`; variables `GH_OWNER`, `GH_REPO`, `ADMIN_EMAILS`, `DEMO_MODE`, `DEMO_USER_UID`.

Other repositories deploy their own content on top of Lumina by calling `.github/workflows/deploy-instance.yml`.
