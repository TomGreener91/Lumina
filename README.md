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

## CI/CD and Releases

Commits follow [Conventional Commits](https://www.conventionalcommits.org/) (enforced by a Git hook). `.github/workflows/ci-cd.yml`:

- **Pull requests**: build, lint, health check and a Firebase preview channel.
- **`main`**: semantic-release versions and tags from the commit history, then deploys Hosting, Functions and Firestore rules. A change under `public/` deploys even when no version is released.

Repository settings used: secrets `FIREBASE_SERVICE_ACCOUNT_LUMINA_DEV_A31E8` and `GH_PAT`; variables `GH_OWNER`, `GH_REPO`, `ADMIN_EMAILS`, `DEMO_MODE`, `DEMO_USER_UID`.

Other repositories deploy their own content on top of Lumina by calling `.github/workflows/deploy-instance.yml`.
