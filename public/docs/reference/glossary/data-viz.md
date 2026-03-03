---
tags:
  - data
  - viz
lastUpdated: '2024-03-15'
summary: Terminology for data sets.
---

---
title: Data & Visualization
id: glossary-data-viz
category: Glossary
summary: Terminology for data sets and rendering technologies.
icon: Database
color: purple
---

Modern digital experiences rely on how data is fetched and how pixels are drawn on the screen.

## Data Set Types

### Live Data
Data is fetched as often as the source refreshes. The viewer automatically updates this information without user interaction.

### Semi-Live Data
Data is fetched upon accessing the viewer. The viewer may allow manual refreshes, but this requires the user to trigger the update.

### Static / Historical Data
Information is fed into the viewer during production and never refreshed from the source. To update this, the viewer needs to be re-issued with a new data package.

### Non-Numerical Data
Data represented in complex formats such as 3D models, technical drawings, or video assets rather than standard strings or numbers.

## Rendering Technologies

### Real Time
Frames are rendered on demand as the application is running (e.g., Unity, WebGL). This allows for dynamic interaction and perspective changes.

### Pre-Rendered
Frames are rendered ahead of time for playback in the future. This provides the highest possible visual fidelity but zero dynamic interaction with the camera or scene (e.g., standard Video).
