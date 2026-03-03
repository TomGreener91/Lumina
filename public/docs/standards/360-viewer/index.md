---
tags:
  - framework
  - '360'
  - interactive
pinned: true
lastUpdated: '2024-05-23'
summary: Implementation and standards for our 360 interactive viewing framework.
icon: Globe
color: cyan
---

---
title: 360 Viewer
id: 360-viewer
category: Frameworks
summary: Implementation and standards for our 360 interactive viewing framework.
icon: Globe
color: cyan
---

## Overview
The Lumina 360 Viewer is a specialized framework designed for rendering high-resolution panoramic environments with interactive hotspots. It is built on top of our **Real Time** rendering technology, supporting both WebGL and mobile platforms.

## Key Features

### 1. High-Resolution Panoramas
Supports equirectangular textures up to 8K resolution. For performance optimization on web platforms, we utilize tile-based loading strategies.

### 2. Interactive Hotspots
Hotspots can be placed anywhere in the 3D sphere to trigger:
- **Navigation**: Jumping to another panoramic scene.
- **Information**: Displaying localized [Tooltips]{!TIP: Use localized hotspots to prevent visual clutter} or modals.
- **Media**: Playing audio or launching video overlays.

### 3. Smooth Orchestration
Transitions between nodes are handled via a specialized **Motion** engine to ensure user comfort and prevent "simulator sickness" in VR modes.

## Implementation Guide

### Component Setup
Import the viewer into your **React** or **Vue.js** project:

```tsx
import { ThreeSixtyViewer } from '@lumina/viewer-360';

const MyEnvironment = () => (
  <ThreeSixtyViewer
    source="/assets/panos/office-lobby.jpg"
    hotspots={lobbyHotspots}
    fov={75}
  />
);
```

### Hotspot Definition (Props)
```props
[
  {
    "name": "id",
    "type": "string",
    "required": true,
    "description": "Unique ID for the hotspot."
  },
  {
    "name": "position",
    "type": "object",
    "description": "Vector3 coordinates (x, y, z) in the sphere."
  },
  {
    "name": "onActivate",
    "type": "function",
    "description": "Callback when the user clicks/taps the hotspot."
  }
]
```

## Best Practices

### Asset Optimization
- **Format**: Use `.jpg` for base panoramas to balance quality and load time.
- **Size**: Always provide a low-res thumbnail for the initial **Data Flow** while the high-res texture loads in the background.

### UI Consistency
Ensure hotspot icons follow the **Design System** standards for scale and contrast. Refer to the [UI Components](/docs/components) section for standardized icon assets.
