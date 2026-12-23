## [2.1.4](https://github.com/TomGreener91/Lumina/compare/v2.1.3...v2.1.4) (2026-12-23)

### Bug Fixes

- define the missing primary colour shades ([83ee9c1](https://github.com/TomGreener91/Lumina/commit/83ee9c1a603653f693f05ad08098fdb14401a38b))

## [2.1.3](https://github.com/TomGreener91/Lumina/compare/v2.1.2...v2.1.3) (2026-12-23)

### Bug Fixes

- brighten header and topic browser buttons in dark mode ([4bef0df](https://github.com/TomGreener91/Lumina/commit/4bef0df27a0b1565a7174ff6c5a3a2d3e1ab35e9))

## [2.1.2](https://github.com/TomGreener91/Lumina/compare/v2.1.1...v2.1.2) (2026-12-23)

### Bug Fixes

- show the instance name in the footer ([d7ab65a](https://github.com/TomGreener91/Lumina/commit/d7ab65aa8ec3c6e91c0cd31eac3feacade7206d2))

## [2.1.1](https://github.com/TomGreener91/Lumina/compare/v2.1.0...v2.1.1) (2026-12-22)

### Bug Fixes

- **registry:** give glossary terms their page path and declare their id ([5235f08](https://github.com/TomGreener91/Lumina/commit/5235f08f707dbcb1f972ecc81d39cc04123cb45c))

# [2.1.0](https://github.com/TomGreener91/Lumina/compare/v2.0.0...v2.1.0) (2026-12-22)

### Bug Fixes

- **branding:** keep dark hover colours, apply radius everywhere and require SVG namespace ([f72cfeb](https://github.com/TomGreener91/Lumina/commit/f72cfebe98e75ace734d34060cab9bbec51d5ace))

### Features

- **branding:** apply instance name, wording and icons ([f01dcf9](https://github.com/TomGreener91/Lumina/commit/f01dcf98be2abed5f512ac5751ad116f59b5c428))
- **branding:** generate theme overrides ([a28a153](https://github.com/TomGreener91/Lumina/commit/a28a153a03abdc1394181c2e414dc79d4826b9b3))
- **branding:** read and validate instance branding ([229ac20](https://github.com/TomGreener91/Lumina/commit/229ac205587d04b6661d6e229d5b427702e2706a))
- **branding:** support branding in instance deploys ([aea448c](https://github.com/TomGreener91/Lumina/commit/aea448c0730a83c6b73f8c455535d83fde07cfa9))

# [2.0.0](https://github.com/TomGreener91/Lumina/compare/v1.0.0...v2.0.0) (2026-12-22)

### Bug Fixes

- **markdown:** render horizontal rules (---, ***, ___) ([847d3cd](https://github.com/TomGreener91/Lumina/commit/847d3cdb860ae159da013b747ca170e3d3423498))

### Features

- migrate Lumina from React to Vue 3 ([9c4ca98](https://github.com/TomGreener91/Lumina/commit/9c4ca98244053203645b394fa5d232d897d0f82e))
- **shell:** align layout, profile security, and home grid with Waypoint (v1.1.0) ([3fe2836](https://github.com/TomGreener91/Lumina/commit/3fe2836e51f1cd201d5c25025e12fc48cf9e5c3a))

### BREAKING CHANGES

- the React app and its component sources are replaced by Vue.
  Forks or instances that customise files outside public/docs and data/ need to
  port those changes.
