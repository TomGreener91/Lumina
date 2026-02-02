import { StoredDoc, NavItem } from '../types';

export const navigationTree: NavItem[] = [
  {
    title: 'Getting Started',
    path: 'getting-started',
    children: [
      { title: 'Introduction', path: 'introduction' },
      { title: 'Installation', path: 'installation' },
    ]
  },
  {
    title: 'Core Concepts',
    path: 'core-concepts',
    children: [
      { title: 'Architecture', path: 'architecture' },
      { title: 'Data Flow', path: 'data-flow' },
    ]
  },
  {
    title: 'Standards',
    path: 'standards',
    children: [
      { 
        title: 'Frontend',
        path: 'frontend',
        children: [
          { title: 'Vue.js', path: 'vue-js' },
          { title: 'React', path: 'react-standards' }
        ]
      },
      { title: 'Backend', path: 'backend-standards' },
      { title: 'API Guidelines', path: 'api-guidelines' },
    ]
  },
  {
    title: 'Reference',
    path: 'reference',
    children: [
      { title: 'Glossary', path: 'glossary' },
    ]
  }
];

// DATA STORE: This mimics a collection of .md files
export const docDatabase: StoredDoc[] = [
  // --- ROOTS & FOLDERS ---
  {
    id: 'getting-started',
    title: 'Getting Started',
    category: 'Root',
    tags: ['guide', 'onboarding'],
    content: `
This section guides you through the initial setup and philosophy of Lumina. We recommend reading the Introduction first.

## Contents
- Introduction
- Installation
    `
  },
  {
    id: 'core-concepts',
    title: 'Core Concepts',
    category: 'Root',
    tags: ['theory', 'architecture'],
    content: `
## Deep Dive
Understand the underlying Architecture and patterns that power the system.
    `
  },
  {
    id: 'standards',
    title: 'Engineering Standards',
    category: 'Root',
    tags: ['guidelines', 'best-practices'],
    content: `
## Code Standards
Strict guidelines for Frontend and Backend development to ensure maintainability.
    `
  },
  {
    id: 'frontend',
    title: 'Frontend Standards',
    category: 'Standards',
    tags: ['frontend', 'ui', 'guidelines'],
    content: `
## UI Engineering
Our frontend stack is agnostic but opinionated. Whether you use Vue.js or React, we have specific guidelines.
    `
  },
  {
    id: 'reference',
    title: 'Reference',
    category: 'Root',
    tags: ['reference'],
    content: `
## About
Glossary and other reference materials.
    `
  },

  // --- LEAF PAGES ---
  {
    id: 'introduction',
    title: 'Introduction',
    category: 'Getting Started',
    lastUpdated: '2023-10-25',
    pinned: true,
    tags: ['onboarding', 'philosophy'],
    content: `
## Welcome to Lumina
Lumina is a next-generation documentation platform designed to make technical knowledge accessible. Unlike traditional static site generators, Lumina features an intelligent Auto-Linker that connects concepts automatically.

## Philosophy
We believe that documentation should be living. When you read about Data Flow, you should be able to instantly jump to the definition of API Guidelines without manual linking.
    `
  },
  {
    id: 'installation',
    title: 'Installation',
    category: 'Getting Started',
    lastUpdated: '2023-11-01',
    tags: ['setup', 'npm'],
    content: `
## Prerequisites
Before starting, ensure you have Node.js installed. You will also need a basic understanding of Architecture concepts.

## Quick Setup
Run \`npm install @lumina/core\` to get started. This will pull in all necessary dependencies for the Frontend and Backend.
    `
  },
  {
    id: 'architecture',
    title: 'Architecture',
    category: 'Core Concepts',
    lastUpdated: '2023-12-10',
    pinned: true,
    tags: ['architecture', 'backend', 'system-design'],
    content: `
## System Overview
The system follows a microservices Architecture. It relies heavily on strict Data Flow patterns to ensure consistency.

## Modules
Key modules include the Auth Service, the Payment Gateway, and the Notification Engine. All modules adhere to our API Guidelines.
    `
  },
  {
    id: 'data-flow',
    title: 'Data Flow',
    category: 'Core Concepts',
    lastUpdated: '2023-11-15',
    tags: ['architecture', 'state-management', 'patterns'],
    content: `
## Unidirectional Flow
We strictly enforce unidirectional Data Flow. This is similar to how React handles state, preventing race conditions.
    `
  },
  {
    id: 'vue-js',
    title: 'Vue.js Standards',
    category: 'Standards',
    lastUpdated: '2023-12-05',
    pinned: true,
    tags: ['frontend', 'vue', 'javascript'],
    content: `
## Component Structure
In Vue.js, use single-file components. Ensure you follow the Naming Conventions outlined in the Frontend section.

## State Management
Use Pinia for global state. Avoid prop drilling where possible. Refer to Data Flow for best practices.
    `
  },
  {
    id: 'react-standards',
    title: 'React Standards',
    category: 'Standards',
    lastUpdated: '2023-12-08',
    tags: ['frontend', 'react', 'hooks'],
    content: `
## Hooks Usage
Custom hooks should be used to abstract logic. React components should remain presentational.
    `
  },
  {
    id: 'api-guidelines',
    title: 'API Guidelines',
    category: 'Standards',
    lastUpdated: '2023-11-20',
    pinned: true,
    tags: ['backend', 'api', 'rest'],
    content: `
## RESTful Practices
All endpoints must return JSON. Error codes should follow standard HTTP status codes. See the Backend section for implementation details.
    `
  },
  {
    id: 'backend-standards',
    title: 'Backend Standards',
    category: 'Standards',
    lastUpdated: '2023-10-30',
    tags: ['backend', 'csharp', 'dotnet'],
    content: `
## C# & .NET
We use .NET 8 for all new services. Ensure dependency injection is used throughout the Architecture.
    `
  },
  {
    id: 'glossary',
    title: 'Glossary',
    category: 'Reference',
    lastUpdated: '2023-09-15',
    tags: ['reference', 'definitions'],
    content: `
## Key Terms
**Architecture**: The fundamental structure of the system.
**Data Flow**: The movement of information between modules.
**Frontend**: The client-side application (Vue.js or React).
**Backend**: Server-side logic and databases.
    `
  },
  // --- ADDED FOR SCROLL DEMO ---
  {
    id: 'deployment',
    title: 'Deployment Strategies',
    category: 'Core Concepts',
    lastUpdated: '2023-12-12',
    pinned: true,
    tags: ['devops', 'cicd'],
    content: `## CI/CD\nAutomated pipelines.`
  },
  {
    id: 'security',
    title: 'Security Protocols',
    category: 'Standards',
    lastUpdated: '2023-12-11',
    pinned: true,
    tags: ['security', 'auth', 'oauth'],
    content: `## Auth\nOAuth2 and JWT standards.`
  },
  {
    id: 'testing',
    title: 'Testing Frameworks',
    category: 'Standards',
    lastUpdated: '2023-12-09',
    pinned: true,
    tags: ['qa', 'testing', 'jest'],
    content: `## Unit Tests\nJest and Vitest guidelines.`
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    category: 'Standards',
    lastUpdated: '2023-12-01',
    tags: ['mobile', 'react-native', 'ios', 'android'],
    content: `## React Native\nBuilding for iOS and Android.`
  },
  {
    id: 'database',
    title: 'Database Schema',
    category: 'Core Concepts',
    lastUpdated: '2023-11-28',
    tags: ['backend', 'database', 'sql'],
    content: `## SQL Standards\nNaming conventions for tables.`
  },
  {
    id: 'cloud',
    title: 'Cloud Infrastructure',
    category: 'Core Concepts',
    lastUpdated: '2023-11-25',
    tags: ['devops', 'cloud', 'aws', 'terraform'],
    content: `## AWS\nTerraform modules.`
  },
    {
    id: 'analytics',
    title: 'Analytics Integration',
    category: 'Core Concepts',
    lastUpdated: '2023-11-22',
    pinned: true,
    tags: ['analytics', 'data', 'tracking'],
    content: `## Tracking\nEvent schema definition.`
  }
];