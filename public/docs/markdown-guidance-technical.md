---
title: Technical Reference
id: markdown-guidance-technical
category: Markdown Guidance
summary: Building Props Tables and specialized Code Blocks.
icon: Code
tags:
  - markdown
  - technical
lastUpdated: '2023-12-17'
section: lumina-guide/markdown-guidance
---

## Interactive Props Table
Lumina provides a structured way to document components or API parameters. Hover over the types to see their unique color coding.

```props
[
  { 
    "name": "id", 
    "type": "string", 
    "required": true, 
    "description": "Unique identifier for the element." 
  },
  { 
    "name": "count", 
    "type": "number", 
    "default": 0, 
    "description": "The number of items to display." 
  },
  { 
    "name": "isVisible", 
    "type": "boolean", 
    "default": true, 
    "description": "Whether the component is rendered to the DOM." 
  },
  { 
    "name": "config", 
    "type": "object", 
    "description": "A nested configuration object for advanced settings." 
  },
  { 
    "name": "items", 
    "type": "array", 
    "description": "A list of strings to be rendered as children." 
  },
  { 
    "name": "onClick", 
    "type": "function", 
    "description": "Callback triggered when the user interacts with the component." 
  }
]
```

## Advanced Code Blocks
Lumina supports syntax highlighting and special blocks like the folder structure visualizer.

### Folder Structure
```folder
ProjectRoot/
  src/
    components/
      Button.tsx
    services/
      DocService.ts
    App.tsx
```

### Standard Code Blocks
```typescript
interface User {
  id: string;
  name: string;
}

const greet = (user: User) => {
  console.log(`Hello, ${user.name}!`);
};
```
