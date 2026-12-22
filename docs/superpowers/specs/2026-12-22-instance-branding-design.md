# Instance branding for Lumina

## Intent

A Lumina instance (such as `Lumina-CD`) can set its own name, wording, icon, colours, fonts and corner rounding without copying or editing Lumina's source. Anything it leaves out stays as Lumina's. Lumina goes first; Waypoint and AgencyOS follow the same file format once this is proven.

## Approaches

| Approach                                              | Trade-off                                                                                                     |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **A. Branding file in the instance repo (chosen)**    | Small, identical across apps, needs a redeploy to change.                                                     |
| B. Branding screen in the admin area                  | No redeploy, but needs storage, permissions, uploads and loading before sign-in, per app. Could layer on A.   |
| C. GitHub variables only                              | Fine for name and colour, unworkable for icons.                                                               |

## What an instance provides

Every file and every field is optional.

```
branding/
  branding.json
  icon.svg       header, sign-in screens, and the tab unless favicon.svg exists
  favicon.svg    browser tab only
```

```json
{
  "name": "CD Docs",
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
  "dark": { "background": "#0c0a09", "surface": "#1c1917", "text": "#fafaf9", "textMuted": "#a8a29e" },
  "fonts": { "sans": "Source Sans 3", "mono": "JetBrains Mono" },
  "radius": "large"
}
```

| Key                 | Default in Lumina                | Changes                                           |
| ------------------- | -------------------------------- | ------------------------------------------------- |
| `name`              | `Lumina`                         | Header, sign-in screens, admin text               |
| `title`             | `<name> Docs`                    | Browser tab, home heading                         |
| `tagline`           | current sign-in subtitle         | Sign-in screen subtitle                           |
| `description`       | current home paragraph           | Home page introduction                            |
| `colors.primary`    | current blue                     | Buttons, links, focus and active states           |
| `colors.secondary`  | current amber/orange             | Default icon tile and password-update badge       |
| `colors.accent`     | current purple and indigo        | Highlight callouts and tags                       |
| `colors.success`    | current green                    | Success states                                    |
| `colors.warning`    | current amber                    | Warnings                                          |
| `colors.danger`     | current red                      | Errors and destructive actions                    |
| `colors.info`       | current blue callouts            | Informational states                              |
| `colors.neutral`    | current slate and gray           | All greys, including borders                      |
| `colors.background` | white, or slate-50 on sign-in    | Page background (light mode)                      |
| `colors.surface`    | white                            | Cards and panels (light mode)                     |
| `colors.text`       | slate-900                        | Headings and strong text (light mode)             |
| `colors.textMuted`  | slate-500                        | Secondary text (light mode)                       |
| `dark.*`            | current dark values              | The same four in dark mode                        |
| `fonts.sans`/`mono` | Inter / Fira Code                | Google Fonts family names                         |
| `radius`            | `default`                        | `none`, `small`, `default` or `large`             |

## Behaviour

- With no `branding/` folder the app looks as it does today.
- Branding is applied at build time, so it is correct on first paint and before sign-in.
- A custom `icon.svg` replaces both the lightbulb and its tile.
- Shades are derived from each colour; the given colour is the 600 (button) shade. Text contrast is the instance owner's responsibility.
- `danger` includes rose; `neutral` includes borders, placeholders and scrollbars; `primary` and `neutral` also theme Mermaid diagrams.
- Light-mode `background`, `surface`, `text` and `textMuted` never apply in dark mode.
- Invalid JSON, an unknown key or a bad value fails the build with a message naming it, so the live site keeps its previous version.
- `deploy-instance.yml` copies the instance's `branding/` folder alongside `public/docs` and `data`.

## Shared names across apps

One `branding.json` works in Lumina, Waypoint and AgencyOS. A valid key an app has no use for is accepted and ignored. Each app's mapping is settled when it is designed; the likely ones are Waypoint `primary` to `accent`, `background` to `paper`, `surface` to `sheet`, `text` to `ink`, and AgencyOS `primary`, `background` to `bg-base`, `surface` to `bg-surface`, `text` to `text-main`.

## Unchanged

- The footer version line and the "newer release of Lumina" notice keep the product name.
- Layout, spacing and text written inside the instance's own documents.

## Constraints

- No new dependencies.
- The content security policy stays as strict as it is now.
- `Lumina-CD` tracks `main`, so it receives this on its next deploy, with no visible change until it adds `branding/`.

## Done when

- A build without `branding/` matches today's appearance in light and dark mode.
- A build with all settings shows each one.
- A build with only `icon.svg` changes only the icon and tab icon.
- A bad `branding.json` fails the build.
- The README tells an instance owner what to add.
