# Instance branding for Lumina

## Intent

A Lumina instance (such as `Lumina-CD`) can set its own name, icon and colours without copying or editing Lumina's source. Anything it leaves out stays as Lumina's. Lumina goes first; Waypoint and AgencyOS follow the same file format once this is proven.

## Approaches

| Approach | Trade-off |
| --- | --- |
| **A. Branding file in the instance repo (chosen)** | Small, identical across apps, needs a redeploy to change. |
| B. Branding screen in the admin area | No redeploy or GitHub access, but needs storage, permissions, uploads and loading before sign-in, per app. Could later be layered on A's format. |
| C. GitHub variables only | Fine for name and colour, unworkable for icons. |

## What an instance provides

Both files are optional, and so is every field.

```
branding/
  branding.json
  icon.svg
```

```json
{
  "name": "CD Docs",
  "title": "CD Handbook",
  "colors": {
    "primary": "#7c3aed",
    "secondary": "#0d9488",
    "success": "#15803d",
    "warning": "#b45309",
    "danger": "#b91c1c"
  }
}
```

| Setting | Default | Used for |
| --- | --- | --- |
| `name` | `Lumina` | Header, login and password screens, home page subtitle, admin text |
| `title` | `<name> Docs` | Browser tab, home page heading |
| `colors.primary` | current blue | Buttons, links, active and focus states |
| `colors.secondary` | current amber | The default icon tile and matching highlights |
| `colors.success` | current green | Success messages and states |
| `colors.warning` | current amber | Warnings |
| `colors.danger` | current red | Errors and destructive actions |
| `icon.svg` | current lightbulb on its amber tile | Header, login and password screens, browser tab |

## Behaviour

- With no `branding/` folder the app looks exactly as it does today.
- Branding is applied at build time, so the name, title, icon and colour are correct on first paint and before sign-in.
- A custom `icon.svg` is shown as supplied, replacing both the lightbulb and its tile.
- Shades, including dark mode, are derived from each colour. Text contrast with a custom colour is the instance owner's responsibility.
- Invalid JSON, an unknown key or a colour that is not 6-digit hex fails the build with a message naming the problem, so the live site keeps its previous version.
- `secondary` and `warning` share a default but are set separately.
- `deploy-instance.yml` copies the instance's `branding/` folder alongside `public/docs` and `data`.

## Shared names across apps

Lumina, Waypoint and AgencyOS use the same file and keys, so one `branding.json` works in any of them. A key an app has no use for is accepted and ignored.

| Key | Lumina | Waypoint | AgencyOS |
| --- | --- | --- | --- |
| `primary` | `brand-*` | `accent` shades | `primary` |
| `secondary` | icon tile (amber) | no equivalent today | no equivalent today |
| `success` | green shades | `status-good` | `success` |
| `warning` | amber shades | `status-warn` | amber shades |
| `danger` | red shades | `status-bad` | `danger` |

Waypoint and AgencyOS mappings are provisional until each is designed.

## Unchanged

- The footer version line and the "newer release of Lumina" notice keep the product name, as they refer to Lumina releases.
- Fonts, layout, backgrounds, text and other neutral colours, and page content.
- Text written inside the instance's own documents.

## Constraints

- No new dependencies.
- The content security policy stays as strict as it is now.
- Instances pinned to `main` (currently `Lumina-CD`) receive this on their next deploy, with no visible change until they add `branding/`.

## Done when

- A build without `branding/` matches today's appearance.
- A build with all settings shows each one in every place in the table.
- A build with only `icon.svg` changes only the icon.
- A bad `branding.json` fails the build.
- The README tells an instance owner what to add.

## Left to the implementer

How the settings reach the app and the HTML, and how shades are derived.
