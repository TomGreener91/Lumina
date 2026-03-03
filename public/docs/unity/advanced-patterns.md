---
tags:
  - unity
  - advanced
lastUpdated: '2024-04-20'
summary: Performance optimization and ScriptableObject architecture.
---

---
title: Advanced Patterns
id: unity-advanced-patterns
category: Unity
summary: Performance optimization, ScriptableObject architecture, and lifecycle deep-dives.
icon: Zap
color: teal
---

## ScriptableObject-Driven Architecture
We utilize ScriptableObjects (SOs) to decouple data from logic. This follows the **Data Flow** concepts discussed in our Core documentation.

### Benefits
- **Persistent Data**: Changes made to SOs in play mode persist after exiting.
- **Reduced Dependencies**: Components talk to a shared "GameEvent" SO rather than finding each other via `FindObjectOfType`.

## Optimization (The Golden Rules)
To maintain a steady 60 FPS, adhere to these technical standards:

### 1. Draw Call Reduction
- Use **GPU Instancing** for repetitive environmental objects.
- Always use the **Sprite Packer** (for 2D) or **Texture Atlases** (for 3D).

### 2. Memory Management
- **Object Pooling**: For projectiles, particles, or enemies that spawn frequently, use a Pool pattern instead of `Instantiate` / `Destroy`.
- **Coroutines vs Async**: Use `IEnumerator` for frame-tied delays; use `Task` (UniTask) for long-running non-Unity-API logic.

### 3. Physics Optimization
- Minimize the use of **Mesh Colliders**. Use primitive shapes (Box, Sphere) whenever possible.
- Disable **Auto Sync Transforms** in Project Settings.

## Technical Art Standards
- **LOD Groups**: All static models must include Level of Detail groups.
- **Occlusion Culling**: Static environments must be marked as "Static" and baked for culling.
