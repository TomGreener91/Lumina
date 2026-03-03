---
tags:
  - unity
  - organization
lastUpdated: '2024-04-10'
summary: Standardized folder structures to prevent asset chaos.
---

---
title: Project Organization
id: unity-folder-structure
category: Unity
summary: Standardized folder structures to prevent asset chaos.
icon: Folder
color: teal
---

## Top-Level Root Structure
Unity projects at Lumina must separate internal code from external plugins to avoid namespace collisions and ease version control management.

```folder
MyUnityProject/
  Assets/
    _Project/
    Plugins/
    Web3/
  Packages/
  ProjectSettings/
  UserSettings/
```

### The /Assets/ Directory
All project assets must reside within a flat root structure inside `Assets/`:
- **_Project/**: All internal game-specific assets (The underscore keeps it at the top).
- **Plugins/**: Third-party assets from the Asset Store or external vendors.
- **Web3/**: (Optional) SDKs related to decentralized infrastructure.

## Internal /_Project/ Structure
Inside the `_Project/` folder, use the following categorical folders. This structure ensures that every team member knows exactly where to look for specific asset types.

```folder
_Project/
  Animations/
  Audio/
  Code/
    Scripts/
    Shaders/
  Editor/
  Materials/
  Models/
  Prefabs/
  Scenes/
    Build/
    Tests/
  Settings/
  Textures/
```

### 1. Code & Scripts
- **/Scripts**: Main C# logic. Subfolders should match namespaces.
- **/Shaders**: Custom HLSL or ShaderGraph assets.

### 2. Visual Assets
- **/Models**: FBX and OBJ files.
- **/Textures**: Source PNG/TGA files.
- **/Materials**: Material assets and physical materials.

### 3. Engine Assets
- **/Prefabs**: Reusable game objects.
- **/Scenes**: Level files (categorized by Build vs Test).
- **/Settings**: ScriptableObjects, URP Assets, and Input Actions.

## Version Control (Git)
Always ensure a `.gitignore` specifically tailored for Unity is present in the root. 
- Use **Git LFS** for all Models, Textures, and Audio files.
- Large binaries (>100MB) must never be committed without LFS tracking.
