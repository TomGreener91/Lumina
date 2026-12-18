---
title: Example Nested Guide
id: example-nested-guide
category: Nested Topic
summary: An example page located inside a nested sub-folder in the sidebar.
icon: FileText
color: indigo
order: 1
lastUpdated: '2026-01-01'
tags:
  - example
  - structure
section: example-section/nested-topic
---

## Nested Folder Structure

This page lives under the `example-section/nested-topic` section. You can organize documentation into nested folders without changing the file's URL slug (`id`).

## How It Works

1. Define the parent and child folder keys in `data/taxonomy.json`.
2. Set `section: example-section/nested-topic` in the document's Frontmatter.
3. Run the registry generator (or `npm run build`) to rebuild navigation.

## Related Example

Continue to [Example Workflow](example-workflow) in the same sub-folder.
