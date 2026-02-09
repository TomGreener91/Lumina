---
title: Interactive Features
id: markdown-showcase-interactive
category: Markdown Showcase
summary: Callouts, Tabs, and Mermaid Diagrams.
icon: Zap
---

## Block Callouts (Admonitions)
Use block callouts for highlighting important information. We support five distinct types.

> [!NOTE]
> This is a standard note. It's perfect for neutral, supplementary information.

> [!TIP]
> This is a tip! Use it to suggest better workflows or shortcuts.

> [!IMPORTANT]
> This indicates critical information that users must not miss.

> [!WARNING]
> Use warnings to inform users of potential pitfalls or "gotchas".

> [!CAUTION]
> Use caution for actions that might result in data loss or system failure.

## Inline Callouts (Tooltips)
Hover over the underlined text to see supplementary information without interrupting the reading flow.

- Check the [deployment strategy]{!IMPORTANT: Always use blue-green deployments for production to ensure zero downtime} before proceeding.
- The [state management]{!TIP: We recommend using Pinia over Vuex for all new projects} should be centralized.
- Review [lifecycle methods]{!NOTE: C# scripts use Awake() and Start() for initialization} in Unity.
- Beware of [recursion]{!WARNING: Infinite recursion will lead to a stack overflow} in your logic.
- Avoid [hard resets]{!CAUTION: Hard resetting a branch will delete all uncommitted changes} unless necessary.

## Tabbed Content
Tabs are perfect for showing multiple ways to do something, like different languages or platforms.

```tabs
[React]
Use standard hooks for state management.
```tsx
const [state, setState] = useState(0);
```

[Vue.js]
Use the composition API with `ref` or `reactive`.
```javascript
const state = ref(0);
```
```

## Mermaid Diagrams
Lumina renders Mermaid syntax into sharp, themed SVG diagrams.

```mermaid
graph TD
  A[User Action] --> B{Valid?}
  B -->|Yes| C[Process Update]
  B -->|No| D[Show Error]
  C --> E[Sync State]
  E --> F[Update View]
  F --> G[End]
```
