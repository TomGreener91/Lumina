---
title: Contributing
id: contributing
category: Lumina Guide
summary: 'How to manage, add, and organize documentation within Lumina.'
icon: GitPullRequest
color: cyan
tags:
  - contribution
  - workflow
lastUpdated: '2023-12-20'
section: lumina-guide
---

## Overview
Lumina is designed to be a living knowledge base. Contributions are not limited to code; maintaining an accurate, well-organized hierarchy of documentation is just as vital. This guide covers how to manage the content structure.

## 1. Adding a New Page

### Manual Creation (File-Based)
1. **Create the File**: Add a new `.md` file in the appropriate directory under `public/docs/`.
2. **Add Frontmatter**: Every page must start with a YAML block (see [Frontmatter Guide](#frontmatter-reference) below).
3. **Register the Doc**: Open `src/data/docs.ts` and add an entry to the `docRegistry` array. This ensures the search engine and auto-linker can find your page.
4. **Update Navigation**: Add the page's `id` to the `navigationTree` in `src/data/docs.ts` to make it appear in the sidebar.

### Using the Structure Manager
For a more visual approach, use the **Structure Manager** tool within the app:
1. Click the **Settings/Gear icon** at the top of the sidebar.
2. Select **"Create New"**.
3. Choose between a **Page** or a **Folder**.
4. Enter the title and select the parent location. 
*Note: In the development environment, this tool simulates the changes; for persistence, manual file updates are required.*

## 2. Modifying Content

### Using the Lumina Editor
1. Navigate to the page you wish to edit.
2. Click the **Edit this page** (Pencil icon) in the bottom-right Table of Contents panel.
3. Use the **Write** tab for Markdown and the **Preview** tab to see real-time rendering.
4. Use the **Wizards** in the toolbar to quickly insert complex elements like Mermaid diagrams or Folder trees.

### Manual File Edits
For bulk changes or complex restructuring, you can edit the `.md` files directly in your IDE. The app will automatically pick up changes to the file content, though changes to the `id` or `title` will require an update to `src/data/docs.ts`.

## 3. Organizing Folders & Hierarchy

### Creating Folders
Folders are used to group related documents. 
- **Physical Folders**: Create a directory in `public/docs/`. It is recommended to add an `index.md` in the new folder to act as the "Category Home".
- **Logical Grouping**: Update the `navigationTree` in `src/data/docs.ts`. You can nest `children` arrays infinitely to create a deep hierarchy.

### Moving Items
To move a page:
1. Relocate the `.md` file to the new directory.
2. Update the `fileName` property in the `docRegistry`.
3. Move the item's entry in the `navigationTree` to its new parent node.
*Tip: Use the **Structure Manager** (Move Item tab) to visualize where the item should live before making manual file moves.*

## Frontmatter Reference
All `.md` files must include the following metadata at the very top:

```yaml
---
title: Page Display Name
id: unique-url-slug
category: Group Name (e.g., Standards)
summary: A one-sentence description for search results.
icon: LucideIconName (Optional)
color: BrandColor (Optional: blue, emerald, rose, etc.)
tags: [tag1, tag2] (Optional)
pinned: true (Optional: shows on homepage)
---
```
