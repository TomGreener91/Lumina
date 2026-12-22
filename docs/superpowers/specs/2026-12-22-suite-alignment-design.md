# Suite alignment: Lumina, Waypoint and AgencyOS

## Intent

The three apps should feel like one suite without changing how each looks today. Instances brand all three the same way, and the source repos release and deploy the same way, ready for the CD repos to follow later.

## Approaches

| Approach | Trade-off |
| --- | --- |
| **A. Shared branding package, components stay per app (chosen)** | One place to fix branding; component drift is managed by hand. |
| B. Copy the branding code into each repo | No publishing, but three validators that drift, so one file stops working everywhere. |
| C. Shared package including header, footer and menus | Least drift, but more to build and couples three different looks. |

## 1. Branding package

`@greener-games/vite-branding`, in its own public repo, published to npm. It holds reading and validating `branding/`, generating the theme overrides, editing `index.html` and the Vite plugin, moved from Lumina's `build/branding.ts` with its tests. It contains no app names, colours or secrets.

Each app gives it:

- `defaults`: its own name, title, tagline and description
- `map`: which of its CSS variables each colour role and font sets

Lumina switches to the package before its branding branch is merged.

## 2. Settings, identical in all three

The keys in [the Lumina design](2026-12-22-instance-branding-design.md), plus optional `fonts.display` for headings. An app with no use for a valid key ignores it.

| Role | Use it for | Lumina | Waypoint | AgencyOS |
| --- | --- | --- | --- | --- |
| `primary` | Main actions, links, focus, current item | brand blue | `accent`, `accent-ink`, `accent-wash` | `primary`, blue shades |
| `secondary` | The default icon tile | icon tile | ignored | ignored |
| `accent` | Highlights and tags | purple, indigo | ignored | purple shades |
| `success` | Done, on track | green shades | `status-good` | `success`, green shades |
| `warning` | Needs attention | amber shades | `status-warn` | amber shades |
| `danger` | Errors, destructive actions | red, rose | `status-bad` | `danger`, red shades |
| `info` | Neutral information | blue shades | `status-done` | ignored |
| `neutral` | Borders and greys | slate, gray | `rule`, `rule-strong`, `control`, `ink-3` | slate shades |
| `background` | Page | `page` | `paper` | `bg-base` |
| `surface` | Cards and panels | `surface` | `sheet` | `bg-surface` |
| `text` | Headings and body | `heading` | `ink` | `text-main` |
| `textMuted` | Secondary text | `muted` | `ink-2` | `text-muted` |

`info` and AgencyOS `primary` both use blue in AgencyOS, so `primary` wins there. Status is never shown by colour alone.

## Shared token names

Each app uses these CSS theme names for the roles, renaming its own where they differ. Values do not change: every source keeps its current colours, and instances align their looks later through `branding.json`.

| Token | Replaces in Lumina | Replaces in Waypoint | Replaces in AgencyOS |
| --- | --- | --- | --- |
| `primary` (and `-hover`, `-ink`, `-wash`, shades) | `brand-*` | `accent*` | already `primary*` |
| `success`, `warning`, `danger`, `info` | none | `status-good`, `-warn`, `-bad`, `-done` | already `success`, `danger` |
| `background` | `page` | `paper` | `bg-base` |
| `surface` | already `surface` | `sheet` | `bg-surface` |
| `content` (setting `text`) | `heading` | `ink` | `text-main` |
| `content-muted` (setting `textMuted`) | `muted` | `ink-2` | `text-muted` |

Raw palette classes such as `slate-200` stay; the package overrides their palettes.

## 3. Aligned shell

Looks, fonts and navigation stay as they are; AgencyOS keeps its sidebar.

| Item | Standard | Change needed |
| --- | --- | --- |
| Top header | 56 px, 64 px from small screens, content up to 1920 px | None in Lumina or Waypoint; apply the height to AgencyOS's mobile header |
| Footer | Same side padding, 10 px vertical, `name vX.Y.Z` on the start side | Lumina padding; add to AgencyOS |
| Brand mark | Instance icon beside instance name, linking home | Waypoint and AgencyOS |
| Version line | Keeps the product name, not the instance name | None |

## 4. Releases and instance deploys

Each source repo:

1. Releases with semantic-release from `main`, tagged `vX.Y.Z`.
2. Offers `deploy-instance.yml`, taking a `<app>_ref` input and copying the instance's `branding/` folder.
3. Documents that instances pin a release tag and upgrade by changing it.

Lumina needs only the package switch. Waypoint needs the `branding/` copy step. AgencyOS needs releases, a first tag and a new `deploy-instance.yml`; its current `main`/`uat` deploy stays as it is.

## Order

1. Package, published. Lumina switches to it.
2. Waypoint.
3. AgencyOS: branding, footer, releases, instance deploy.

Each step is its own branch and pull request.

## Out of scope

- Changes to any CD repo.
- Making AgencyOS public (needed before an instance in another account can call its workflow).
- Shared components, app switcher, links between apps, single sign-in.
- Adding dark mode to AgencyOS; `dark` settings have no effect there until it has one.

## Constraints

- Every source keeps its current colours and fonts.
- With no `branding/` folder each app looks as it does today, apart from the footer changes above.
- The only new dependency is the branding package.

## Done when

- One `branding.json` builds all three, and each shows it.
- Each app without `branding/` matches its current appearance.
- A bad file fails the build in all three with the same message.
