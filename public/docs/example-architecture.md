---
title: Example Architecture
id: example-architecture
category: Example Section
summary: A sample technical document illustrating headings, code blocks, and Mermaid diagrams.
icon: Server
color: purple
order: 2
lastUpdated: '2026-01-01'
tags:
  - example
  - architecture
section: example-section
---

## System Overview

This example document demonstrates how technical architecture notes can be structured using Markdown, code blocks, and diagrams.

```mermaid
flowchart LR
  A[Markdown Files] --> B[Registry Generator]
  B --> C[Navigation & Search Index]
  C --> D[Lumina UI]
```

## Configuration Example

Store section metadata in `data/taxonomy.json` so folders have custom titles, icons, and ordering:

```json
{
  "example-section": {
    "title": "Example Section",
    "icon": "Layers",
    "color": "purple",
    "order": 2
  }
}
```

## Related Pages

- Return to [Example Overview](example-overview)
- See [Example Workflow](example-workflow) for a step-by-step guide
