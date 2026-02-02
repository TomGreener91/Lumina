
import { DocMetadata, NavItem } from '../types';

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
      { title: 'Deployment', path: 'deployment' },
      { title: 'Database', path: 'database' },
      { title: 'Cloud Infra', path: 'cloud' },
      { title: 'Analytics', path: 'analytics' },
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
      { title: 'Security', path: 'security' },
      { title: 'Testing', path: 'testing' },
      { title: 'Mobile', path: 'mobile' },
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

/**
 * THE MANIFEST (Metadata Registry)
 * In a real app, this is a JSON file generated at build time.
 * It does NOT contain the full body content.
 */
export const docRegistry: DocMetadata[] = [
  // --- ROOTS ---
  {
    id: 'getting-started',
    title: 'Getting Started',
    category: 'Root',
    tags: ['guide', 'onboarding'],
    summary: 'Initial setup and philosophy of Lumina.',
    fileName: 'getting-started.md'
  },
  {
    id: 'core-concepts',
    title: 'Core Concepts',
    category: 'Root',
    tags: ['theory', 'architecture'],
    summary: 'Deep dive into architecture and patterns.',
    fileName: 'core-concepts.md'
  },
  {
    id: 'standards',
    title: 'Engineering Standards',
    category: 'Root',
    tags: ['guidelines', 'best-practices'],
    summary: 'Strict guidelines for Frontend and Backend development.',
    fileName: 'standards.md'
  },
  {
    id: 'frontend',
    title: 'Frontend Standards',
    category: 'Standards',
    tags: ['frontend', 'ui', 'guidelines'],
    summary: 'UI Engineering standards and stack definitions.',
    fileName: 'frontend.md'
  },
  {
    id: 'reference',
    title: 'Reference',
    category: 'Root',
    tags: ['reference'],
    summary: 'Glossary and reference materials.',
    fileName: 'reference.md'
  },
  // --- LEAF PAGES ---
  {
    id: 'introduction',
    title: 'Introduction',
    category: 'Getting Started',
    lastUpdated: '2023-10-25',
    pinned: true,
    tags: ['onboarding', 'philosophy'],
    summary: 'Welcome to Lumina, the next-generation documentation platform.',
    fileName: 'introduction.md'
  },
  {
    id: 'installation',
    title: 'Installation',
    category: 'Getting Started',
    lastUpdated: '2023-11-01',
    tags: ['setup', 'npm'],
    summary: 'Prerequisites and quick setup guide.',
    fileName: 'installation.md'
  },
  {
    id: 'architecture',
    title: 'Architecture',
    category: 'Core Concepts',
    lastUpdated: '2023-12-10',
    pinned: true,
    tags: ['architecture', 'backend', 'system-design'],
    summary: 'System overview, microservices, and modular design.',
    fileName: 'architecture.md'
  },
  {
    id: 'data-flow',
    title: 'Data Flow',
    category: 'Core Concepts',
    lastUpdated: '2023-11-15',
    tags: ['architecture', 'state-management', 'patterns'],
    summary: 'Understanding unidirectional data flow conventions.',
    fileName: 'data-flow.md'
  },
  {
    id: 'vue-js',
    title: 'Vue.js Standards',
    category: 'Standards',
    lastUpdated: '2023-12-05',
    pinned: true,
    tags: ['frontend', 'vue', 'javascript'],
    summary: 'Component structure and state management for Vue.',
    fileName: 'vue-js.md'
  },
  {
    id: 'react-standards',
    title: 'React Standards',
    category: 'Standards',
    lastUpdated: '2023-12-08',
    tags: ['frontend', 'react', 'hooks'],
    summary: 'Hooks usage and component patterns for React.',
    fileName: 'react-standards.md'
  },
  {
    id: 'api-guidelines',
    title: 'API Guidelines',
    category: 'Standards',
    lastUpdated: '2023-11-20',
    pinned: true,
    tags: ['backend', 'api', 'rest'],
    summary: 'RESTful practices, error codes, and JSON standards.',
    fileName: 'api-guidelines.md'
  },
  {
    id: 'backend-standards',
    title: 'Backend Standards',
    category: 'Standards',
    lastUpdated: '2023-10-30',
    tags: ['backend', 'csharp', 'dotnet'],
    summary: 'C# & .NET 8 service requirements.',
    fileName: 'backend-standards.md'
  },
  {
    id: 'glossary',
    title: 'Glossary',
    category: 'Reference',
    lastUpdated: '2023-09-15',
    tags: ['reference', 'definitions'],
    summary: 'Key terms and definitions used in the system.',
    fileName: 'glossary.md'
  },
  {
    id: 'deployment',
    title: 'Deployment Strategies',
    category: 'Core Concepts',
    lastUpdated: '2023-12-12',
    pinned: true,
    tags: ['devops', 'cicd'],
    summary: 'CI/CD pipelines and automation strategies.',
    fileName: 'deployment.md'
  },
  {
    id: 'security',
    title: 'Security Protocols',
    category: 'Standards',
    lastUpdated: '2023-12-11',
    pinned: true,
    tags: ['security', 'auth', 'oauth'],
    summary: 'OAuth2, JWT, and general security standards.',
    fileName: 'security.md'
  },
  {
    id: 'testing',
    title: 'Testing Frameworks',
    category: 'Standards',
    lastUpdated: '2023-12-09',
    pinned: true,
    tags: ['qa', 'testing', 'jest'],
    summary: 'Unit testing guidelines using Jest and Vitest.',
    fileName: 'testing.md'
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    category: 'Standards',
    lastUpdated: '2023-12-01',
    tags: ['mobile', 'react-native', 'ios', 'android'],
    summary: 'Building for iOS and Android with React Native.',
    fileName: 'mobile.md'
  },
  {
    id: 'database',
    title: 'Database Schema',
    category: 'Core Concepts',
    lastUpdated: '2023-11-28',
    tags: ['backend', 'database', 'sql'],
    summary: 'SQL naming conventions and schema design.',
    fileName: 'database.md'
  },
  {
    id: 'cloud',
    title: 'Cloud Infrastructure',
    category: 'Core Concepts',
    lastUpdated: '2023-11-25',
    tags: ['devops', 'cloud', 'aws', 'terraform'],
    summary: 'AWS infrastructure and Terraform modules.',
    fileName: 'cloud.md'
  },
  {
    id: 'analytics',
    title: 'Analytics Integration',
    category: 'Core Concepts',
    lastUpdated: '2023-11-22',
    pinned: true,
    tags: ['analytics', 'data', 'tracking'],
    summary: 'Event schema definitions and tracking.',
    fileName: 'analytics.md'
  }
];
