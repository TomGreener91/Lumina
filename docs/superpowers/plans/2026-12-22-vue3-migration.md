# Lumina Vue 3 Migration Implementation Plan

> Executed natively in one session (superpowers:executing-plans).

**Goal:** Port Lumina to Vue 3 on the Vue template with no visible or behavioural change.

**Spec:** ../specs/2026-12-22-vue3-migration-design.md

## Global Constraints
- Template block order `<template>`, `<script setup lang="ts">`, `<style>`; `ref` over `reactive`; logical CSS properties; `logger`, not `console`.
- Markup and class strings are copied from the React source.
- `data/`, `public/docs/`, `functions/` unchanged.

## Review Focus
- Deep link `#/docs/x#section` scrolls to the section.
- Staged changes already in `localStorage` from the React build still load.
- Signing out, or a disabled account, leaves protected pages.
- Markdown with nested inline styles, auto-links inside bold, and fenced blocks inside tabs.
- Production CSP does not block Firebase, fonts, mermaid or remote media.

## Tasks
1. **Baseline.** Screenshot the React build with stubbed Firebase (harness outside the repo).
2. **Scaffold.** Template setup (`project`, `firebase`), overlaid; merge `package.json`, configs, `index.html`, `main.css`.
3. **Core.** `src/types`, `src/services/{firebase,admin,doc}.service.ts`, `src/stores/{auth,docs,workspace}.store.ts`, `src/utils`, `src/router` with auth guards.
4. **UI.** `src/components/**`, `src/views/**`, one `.vue` per React component; markdown rendering as render functions.
5. **Pipelines.** `.releaserc.json`, `ci-cd.yml` with Firebase deploy jobs, remove `deploy.yml`, update `deploy-instance.yml`, README.
6. **Verify.** lint, build, health check, unit tests for markdown and stores, pixel diff, browser smoke test.
