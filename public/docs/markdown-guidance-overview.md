---
title: Guidance Overview
id: markdown-guidance-overview
category: Markdown Guidance
summary: A guide to writing effective documentation.
icon: FileCode
color: blue
tags:
  - markdown
  - guide
lastUpdated: '2023-12-15'
section: lumina-guide/markdown-guidance
---

Welcome to the Lumina Markdown Showcase. This document demonstrates our engine's ability to handle standard GFM (GitHub Flavored Markdown) alongside our specialized technical extensions.

## 1. Typography
Documentation relies on visual hierarchy and emphasis to guide the reader through complex technical specifications.

### Text Emphasis
- **Bold Text**: Use `**text**` to create strong emphasis.
- *Italic Text*: Use `*text*` or `_text_` for subtle emphasis or terms.
- **_Combined Emphasis_**: Nested styles like `**_text_**` are fully supported.
- ~~Strikethrough~~: Use `~~text~~` to indicate deprecated or removed content.

### Inline Code
Use backticks to denote `const variables = "inline";` or shell commands like `npm install`. This provides a clear visual distinction from standard prose.


## 2. Lists & Hierarchy
Structured data is essential for step-by-step guides and feature breakdowns.

### Unordered Lists
- **Main Category**
  - Sub-category for deep nesting
    - Tertiary levels for extreme detail
  - Back to the second level
- Another top-level item

### Ordered Lists (Steps)
1. **Prepare Environment**: Ensure all prerequisites are met.
2. **Execute Command**: Run the installation script.
3. **Verify Status**: Check the output for success logs.
   1. *Optional*: Run the extended test suite.
   2. *Optional*: Synchronize with the remote registry.


## 3. Hyperlinks & Navigation
Lumina handles links in two distinct ways to maximize efficiency and control.

### Auto-linking (Wiki-style)
Lumina scans your text for known terms from the **Example Glossary** or **Example Architecture** documentation. If a term matches a page title in our manifest, it is automatically transformed into a smart link without manual tagging.

### Manual Hyperlinks
Standard Markdown links allow you to point to specific resources or external sites directly within your prose. 

You can create [links within text](https://google.com) easily.
- **Internal Manual**: [View Installation Guide](/docs/installation)
- **External Resource**: [GitHub Repository](https://github.com) (Opens in a new tab)

### Doc ID Linking
Instead of using full paths for internal documents, you can use their specific Document ID directly in the link. This ensures that links remain valid even if the underlying file is moved to a new folder. 
- **Doc ID only**: `[Interactive Features](markdown-guidance-interactive)`
- **Doc ID with Extension**: `[Props Table](markdown-guidance-technical.md)` 

Lumina automatically resolves these to the correct internal route and enables instant navigation without page reloads.


## 4. Blockquotes
Use blockquotes to pull out specific quotes or create manual callouts for legacy content.

> "Lumina represents a shift in how engineering teams manage knowledge, moving from static files to a truly interconnected knowledge graph."
> — *Engineering Lead at Lumina*

> This is a multi-line blockquote.
> It maintains its vertical border and styling across line breaks, ensuring that large chunks of quoted text are clearly differentiated from the main content.
