---
tags:
  - unity
  - code
lastUpdated: '2024-04-15'
summary: Detailed C# guidelines for Unity.
---

---
title: C# Coding Standards
id: unity-coding-standards
category: Unity
summary: Detailed C# guidelines for Unity, ranging from naming to lifecycle management.
icon: Code
color: teal
---

## C# Naming Conventions
We follow the standard Microsoft C# guidelines with specific Unity extensions.

### General Rules
- **PascalCase**: Classes, Methods, Public variables, and Properties.
- **camelCase**: Local variables and Method arguments.
- **_camelCase**: Private or Protected fields (e.g., `private int _health;`).

## Member Access & Modifiers
Visibility should be as restrictive as possible.
- **Serialized Private**: Use `[SerializeField] private` instead of `public` for inspector access.
- **Explicit Visibility**: Always define `private`, `public`, etc. (don't rely on defaults).

## Unity Lifecycle Best Practices
Improper use of lifecycle methods can lead to performance degradation.

### 1. Update vs FixedUpdate
- **Update**: For input handling and general frame-based logic.
- **FixedUpdate**: For all physics calculations (`Rigidbody` movement).
- **LateUpdate**: For camera following.

### 2. GetComponent Caching
Never call `GetComponent<T>()` inside `Update`. Always cache references in `Awake` or `Start`.
```csharp
private Rigidbody _rb;

void Awake() {
    _rb = GetComponent<Rigidbody>();
}

void FixedUpdate() {
    _rb.AddForce(Vector3.up); // Correct
}
```

### 3. Strings and Tags
Avoid using string comparisons for tags or layers.
- **Incorrect**: `if (other.tag == "Player")`
- **Correct**: `if (other.CompareTag("Player"))` (Allocates less memory).
