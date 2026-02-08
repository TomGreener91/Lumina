
---
title: Markdown Showcase
id: markdown-showcase
category: Getting Started
summary: A showcase of supported Markdown features in Lumina.
icon: FileCode
color: blue
tags: [demo, markdown, formatting]
---

## Inline Styles
Lumina supports standard inline formatting to make your documentation more readable.

- **Bold Text**: Use `**text**` to make text **bold and impactful**.
- *Italic Text*: Use `*text*` or `_text_` for *italic emphasis*.
- **_Combined_**: You can even **_combine bold and italic_** styles together.
- `Inline Code`: Use backticks for `const developer = "John";` snippets.

## Callouts (Admonitions)
Use callouts to highlight specific information. They use the `> [!TYPE]` syntax within a blockquote.

> [!NOTE]
> This is a standard note for general information.

> [!TIP]
> Use callouts to make important tips stand out from the main flow of text.

> [!IMPORTANT]
> This indicates critical information that users must not miss.

> [!WARNING]
> Use warnings to inform users of potential pitfalls or "gotchas".

> [!CAUTION]
> Use caution for actions that might lead to data loss or dangerous errors.

## Tabbed Content
Tabs are perfect for showing multiple ways to do something, like different languages or platforms. They now correctly support nested code blocks.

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

[Unity C#]
Use serialized fields for inspector visibility.
```csharp
[SerializeField] private int _health = 100;
```
```

## Block Elements
Organize your thoughts with structured block elements.

### Unordered Lists
- First item in the list
- Second item with **bold** content
- Third item with a `code` snippet
- Nested items:
  - Sub-item A
  - Sub-item B
    - Infinite depth support
      - Layer 4
        - Layer 5

### Ordered Lists
1. Steps should be clear
2. They support **Auto-linking** to Architecture
3. Last step in the process

## Project Organization
Use the custom `folder` block to represent directory structures of any depth.

```folder
ProjectRoot/
  src/
    components/
      Button.tsx
      Header.tsx
    services/
      DocService.ts
    App.tsx
  public/
    index.html
    favicon.ico
  package.json
  tsconfig.json
```

## Technical Formatting
For more complex data, use tables and code blocks.

### Tables
| Feature | Support | Description |
| :--- | :--- | :--- |
| Headers | Full | H1 to H4 support |
| Bold | Full | Works in tables too |
| Auto-linking | Full | Links to Data Flow |

### Code Blocks
Fenced code blocks are essential for technical guides.
```typescript
interface Developer {
  name: string;
  expertise: string[];
}

const luminaTeam: Developer = {
  name: "Lumina Engine",
  expertise: ["React", "Markdown", "Orchestration"]
};
```

## Media
Images and videos help visualize complex concepts like **Architecture**.

![A placeholder for a system diagram](https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200)

## Connectivity
Note that the **Auto-Linker** still works within all these styles. For example, mentioning **API Guidelines** or **Vue.js** will automatically generate links to those pages.
