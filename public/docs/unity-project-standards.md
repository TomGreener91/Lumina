---
title: Asset Standards
id: unity-project-standards
category: Unity
summary: 'Naming conventions, Prefab variants, and scene management protocols.'
icon: LayoutGrid
color: teal
tags:
  - unity
  - assets
lastUpdated: '2024-04-12'
section: software/engines/unity
---

## Asset Naming Conventions
Consistency in naming allows for automated batching scripts and easier searching. Use **PascalCase** for all names, with a designated prefix.

### Prefix Registry
| Category | Prefix | Example |
| :--- | :--- | :--- |
| **Prefab** | `PFB_` | `PFB_PlayerCharacter` |
| **Material** | `MAT_` | `MAT_GlowBlue` |
| **Texture** | `TEX_` | `TEX_Rock_Albedo` |
| **Audio** | `SND_` | `SND_Explosion_Near` |
| **Animation** | `ANI_` | `ANI_Walk_Loop` |
| **Shader** | `SHD_` | `SHD_Water_Toon` |

## Prefab Workflow
Never edit root prefabs directly if they are meant to be reused with modifications.
- **Prefab Variants**: Use variants for different types of the same base object (e.g., `PFB_Enemy_Fast` inherited from `PFB_Enemy_Base`).
- **Unpack Prefabs**: Unpacking is strictly prohibited unless specifically approved. It breaks the link to source changes.

## Scene Management
Levels must be broken down into additive scenes to support collaborative editing:
1. **Scene_Main**: Contains the Core game loop and lighting.
2. **Scene_Environment**: Contains static geometry.
3. **Scene_UI**: Contains the Canvas and Overlay elements.

This approach prevents merge conflicts in the binary `.unity` files.
