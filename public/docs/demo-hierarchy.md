---
title: Hierarchy Feature Demo
id: demo-hierarchy
category: Lumina Guide
summary: 'Demonstration of nested H2, H3, and H4 headers and their TOC integration.'
icon: List
tags:
  - demo
  - features
  - structure
section: lumina-guide
---
## Global Configuration
This section (H2) represents a high-level topic. In the Lumina renderer, H2 headers create distinct, navigable sections with their own anchor links.

### Environment Variables
This subsection (H3) dives deeper into the configuration. It is rendered within the "Global Configuration" block but appears indented in the Table of Contents on the right.

#### .env.local
Specific details about local overrides (H4). These headers are useful for listing specific parameters or deep-dive details without breaking the flow of the main section.

#### .env.production
Specific details about production builds (H4). Note how the Table of Contents tracks your scroll position even for these smaller headers.

### API Keys
Another H3 subsection. It helps visually separate distinct topics within the same parent section.

## Module Configuration
A second H2 header to demonstrate the separation of major sections.

### Authentication Module
The authentication module handles user sessions.

#### JWT Tokens
Details about token expiration and rotation.

#### OAuth Providers
Supported providers include Google, GitHub, and Microsoft.

### Database Module
The database module manages connections and pooling.

## Advanced Styling
We can also nest things deeply to test the layout engine.

### Typography
Typography is handled by the `Inter` font family.

#### Headings
Headings use the `text-slate-900` color.

#### Paragraphs
Paragraphs use `text-slate-600` for better readability.
