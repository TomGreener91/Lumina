
import { DocMetadata, NavItem } from '../types';

export const navigationTree: NavItem[] = [
  {
    title: 'Getting Started',
    path: 'getting-started',
    icon: 'Terminal',
    color: 'blue',
    children: [
      { title: 'Introduction', path: 'introduction' },
      { title: 'Installation', path: 'installation' },
      { 
        title: 'Markdown Showcase', 
        // path removed: purely structural folder
        children: [
          { title: 'Overview', path: 'markdown-showcase-overview' },
          { title: 'Interactive Features', path: 'markdown-showcase-interactive' },
          { title: 'Technical Reference', path: 'markdown-showcase-technical' },
          { title: 'Media & Visuals', path: 'markdown-showcase-media' },
        ]
      },
      { title: 'Comprehensive Guide', path: 'comprehensive-guide' },
      { title: 'Hierarchy Demo', path: 'demo-hierarchy' },
    ]
  },
  {
    title: 'Core Concepts',
    path: 'core-concepts',
    icon: 'Layers',
    color: 'purple',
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
    icon: 'ShieldCheck',
    color: 'emerald',
    children: [
      { 
        title: 'Frontend',
        path: 'frontend',
        icon: 'Code',
        color: 'blue',
        children: [
          { 
            title: 'Vue.js', 
            path: 'vue-js',
            icon: 'Zap',
            color: 'emerald'
          },
          { title: 'React', path: 'react-standards' }
        ]
      },
      {
        title: 'Design System',
        path: 'design-system',
        icon: 'Layout',
        color: 'rose',
        children: [
          { 
            title: 'Principles', 
            path: 'principles',
            icon: 'BookOpen',
            color: 'rose'
          },
          {
            title: 'Components',
            path: 'components',
            icon: 'Box',
            color: 'indigo',
            children: [
              { 
                title: 'Buttons', 
                path: 'buttons', 
                icon: 'Zap', 
                color: 'amber' 
              },
              { 
                title: 'Inputs', 
                path: 'inputs', 
                icon: 'Terminal', 
                color: 'blue' 
              }
            ]
          }
        ]
      },
      {
        title: 'Unity Development',
        path: 'unity-development',
        icon: 'Gamepad2',
        color: 'teal',
        children: [
          { title: 'Project Organization', path: 'unity-folder-structure' },
          { title: 'Asset Standards', path: 'unity-project-standards' },
          { title: 'C# Coding Standards', path: 'unity-coding-standards' },
          { title: 'Advanced Patterns', path: 'unity-advanced-patterns' },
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
    title: 'Community',
    path: 'community',
    icon: 'Globe',
    color: 'cyan',
    children: [
      { title: 'Contributing', path: 'contributing', icon: 'GitPullRequest', color: 'cyan' },
    ]
  },
  {
    title: 'Reference',
    path: 'reference',
    icon: 'BookOpen',
    color: 'amber',
    children: [
      { title: 'Glossary', path: 'glossary' },
    ]
  }
];

export const docRegistry: DocMetadata[] = [
  // --- UNITY ---
  {
    id: 'unity-development',
    title: 'Unity Development',
    category: 'Standards',
    summary: 'The master guide for building game experiences at Lumina.',
    fileName: 'unity/index.md',
    icon: 'Gamepad2',
    color: 'teal'
  },
  {
    id: 'unity-folder-structure',
    title: 'Project Organization',
    category: 'Unity',
    summary: 'Standardized folder structures to prevent asset chaos.',
    fileName: 'unity/folder-structure.md',
    icon: 'Folder',
    color: 'teal',
    tags: ['unity', 'organization', 'workflow']
  },
  {
    id: 'unity-project-standards',
    title: 'Asset Standards',
    category: 'Unity',
    summary: 'Naming conventions, Prefab variants, and scene management protocols.',
    fileName: 'unity/project-standards.md',
    icon: 'LayoutGrid',
    color: 'teal',
    tags: ['unity', 'assets', 'naming']
  },
  {
    id: 'unity-coding-standards',
    title: 'C# Coding Standards',
    category: 'Unity',
    summary: 'Detailed C# guidelines for Unity, ranging from naming to lifecycle management.',
    fileName: 'unity/coding-standards.md',
    icon: 'Code',
    color: 'teal',
    tags: ['unity', 'csharp', 'coding']
  },
  {
    id: 'unity-advanced-patterns',
    title: 'Advanced Patterns',
    category: 'Unity',
    summary: 'Performance optimization, ScriptableObject architecture, and lifecycle deep-dives.',
    fileName: 'unity/advanced-patterns.md',
    icon: 'Zap',
    color: 'teal',
    tags: ['unity', 'performance', 'advanced']
  },
  // --- ROOTS ---
  {
    id: 'getting-started',
    title: 'Getting Started',
    category: 'Root',
    tags: ['guide', 'onboarding'],
    summary: 'Initial setup and philosophy of Lumina.',
    fileName: 'getting-started/index.md',
    icon: 'Terminal',
    color: 'blue'
  },
  {
    id: 'core-concepts',
    title: 'Core Concepts',
    category: 'Root',
    tags: ['theory', 'architecture'],
    summary: 'Deep dive into architecture and patterns.',
    fileName: 'core-concepts/index.md',
    icon: 'Layers',
    color: 'purple'
  },
  {
    id: 'standards',
    title: 'Engineering Standards',
    category: 'Root',
    tags: ['guidelines', 'best-practices'],
    summary: 'Strict guidelines for Frontend and Backend development.',
    fileName: 'standards/index.md',
    icon: 'ShieldCheck',
    color: 'emerald'
  },
  {
    id: 'frontend',
    title: 'Frontend Standards',
    category: 'Standards',
    tags: ['frontend', 'ui', 'guidelines'],
    summary: 'UI Engineering standards and stack definitions.',
    fileName: 'standards/frontend/index.md',
    icon: 'Code',
    color: 'blue'
  },
  {
    id: 'community',
    title: 'Community',
    category: 'Root',
    tags: ['community', 'open-source'],
    summary: 'Join the Lumina community and contribute.',
    fileName: 'community/index.md',
    icon: 'Globe',
    color: 'cyan'
  },
  {
    id: 'reference',
    title: 'Reference',
    category: 'Root',
    tags: ['reference'],
    summary: 'Glossary and reference materials.',
    fileName: 'reference/index.md',
    icon: 'BookOpen',
    color: 'amber'
  },
  // --- COMMUNITY ---
  {
    id: 'contributing',
    title: 'Contributing',
    category: 'Community',
    tags: ['contribution', 'git'],
    summary: 'How to contribute to the Lumina codebase.',
    fileName: 'community/contributing.md',
    icon: 'GitPullRequest',
    color: 'cyan'
  },
  // --- DESIGN SYSTEM & NESTED ---
  {
    id: 'design-system',
    title: 'Design System',
    category: 'Standards',
    tags: ['design', 'ui', 'ux'],
    summary: 'Our unified visual design language and component library.',
    fileName: 'standards/design-system/index.md',
    icon: 'Layout',
    color: 'rose'
  },
  {
    id: 'principles',
    title: 'Design Principles',
    category: 'Design System',
    tags: ['design', 'philosophy'],
    summary: 'Core principles: Clarity, Efficiency, and Consistency.',
    fileName: 'standards/design-system/principles.md',
    icon: 'BookOpen',
    color: 'rose'
  },
  {
    id: 'components',
    title: 'UI Components',
    category: 'Design System',
    tags: ['ui', 'library'],
    summary: 'Reusable React and Vue components.',
    fileName: 'standards/design-system/components/index.md',
    icon: 'Box',
    color: 'indigo'
  },
  {
    id: 'buttons',
    title: 'Buttons',
    category: 'Components',
    tags: ['ui', 'components', 'interactive'],
    summary: 'Primary, Secondary, and Ghost button styles.',
    fileName: 'standards/design-system/components/buttons.md',
    icon: 'Zap',
    color: 'amber'
  },
  {
    id: 'inputs',
    title: 'Inputs & Forms',
    category: 'Components',
    tags: ['ui', 'components', 'forms'],
    summary: 'Text inputs, checkboxes, and validation states.',
    fileName: 'standards/design-system/components/inputs.md',
    icon: 'Terminal',
    color: 'blue'
  },

  // --- EXISTING LEAF PAGES ---
  {
    id: 'introduction',
    title: 'Introduction',
    category: 'Getting Started',
    lastUpdated: '2023-10-25',
    pinned: true,
    tags: ['onboarding', 'philosophy'],
    summary: 'Welcome to Lumina, the next-generation documentation platform.',
    fileName: 'getting-started/introduction.md'
  },
  {
    id: 'installation',
    title: 'Installation',
    category: 'Getting Started',
    lastUpdated: '2023-11-01',
    tags: ['setup', 'npm'],
    summary: 'Prerequisites and quick setup guide.',
    fileName: 'getting-started/installation.md'
  },
  {
    id: 'markdown-showcase-overview',
    title: 'Showcase Overview',
    category: 'Markdown Showcase',
    lastUpdated: '2024-05-22',
    tags: ['demo', 'markdown', 'formatting'],
    summary: 'A showcase of supported Markdown features in Lumina.',
    fileName: 'getting-started/markdown-showcase/overview.md',
    icon: 'FileCode'
  },
  {
    id: 'markdown-showcase-interactive',
    title: 'Interactive Features',
    category: 'Markdown Showcase',
    summary: 'Callouts, Tabs, and Mermaid Diagrams.',
    fileName: 'getting-started/markdown-showcase/interactive.md',
    icon: 'Zap'
  },
  {
    id: 'markdown-showcase-technical',
    title: 'Technical Reference',
    category: 'Markdown Showcase',
    summary: 'Props Tables and Code Blocks.',
    fileName: 'getting-started/markdown-showcase/technical.md',
    icon: 'Code'
  },
  {
    id: 'markdown-showcase-media',
    title: 'Media & Visuals',
    category: 'Markdown Showcase',
    summary: 'Images, Videos, and Figures.',
    fileName: 'getting-started/markdown-showcase/media.md',
    icon: 'Image'
  },
  {
    id: 'comprehensive-guide',
    title: 'The Comprehensive Guide to Lumina',
    category: 'Getting Started',
    lastUpdated: '2024-05-20',
    pinned: true,
    tags: ['comprehensive', 'guide', 'tutorial', 'advanced', 'architecture'],
    summary: 'An exhaustive resource covering everything from basic setup to advanced system orchestration and auto-linking strategies.',
    fileName: 'getting-started/comprehensive-guide.md',
    icon: 'BookOpen'
  },
  {
    id: 'demo-hierarchy',
    title: 'Hierarchy Feature Demo',
    category: 'Getting Started',
    tags: ['demo', 'features', 'structure'],
    summary: 'Demonstration of nested H2, H3, and H4 headers and their TOC integration.',
    fileName: 'getting-started/demo-hierarchy.md',
    icon: 'List'
  },
  {
    id: 'architecture',
    title: 'Architecture',
    category: 'Core Concepts',
    lastUpdated: '2023-12-10',
    pinned: true,
    tags: ['architecture', 'backend', 'system-design'],
    summary: 'System overview, microservices, and modular design.',
    fileName: 'core-concepts/architecture.md',
    icon: 'Server'
  },
  {
    id: 'data-flow',
    title: 'Data Flow',
    category: 'Core Concepts',
    lastUpdated: '2023-11-15',
    tags: ['architecture', 'state-management', 'patterns'],
    summary: 'Understanding unidirectional data flow conventions.',
    fileName: 'core-concepts/data-flow.md',
    icon: 'Activity'
  },
  {
    id: 'vue-js',
    title: 'Vue.js Standards',
    category: 'Standards',
    lastUpdated: '2023-12-05',
    pinned: true,
    tags: ['frontend', 'vue', 'javascript'],
    summary: 'Component structure and state management for Vue.',
    fileName: 'standards/frontend/vue-js.md',
    icon: 'Zap',
    color: 'emerald'
  },
  {
    id: 'react-standards',
    title: 'React Standards',
    category: 'Standards',
    lastUpdated: '2023-12-08',
    tags: ['frontend', 'react', 'hooks'],
    summary: 'Hooks usage and component patterns for React.',
    fileName: 'standards/frontend/react-standards.md'
  },
  {
    id: 'api-guidelines',
    title: 'API Guidelines',
    category: 'Standards',
    lastUpdated: '2023-11-20',
    pinned: true,
    tags: ['backend', 'api', 'rest'],
    summary: 'RESTful practices, error codes, and JSON standards.',
    fileName: 'standards/api-guidelines.md',
    icon: 'Cloud'
  },
  {
    id: 'backend-standards',
    title: 'Backend Standards',
    category: 'Standards',
    lastUpdated: '2023-10-30',
    tags: ['backend', 'csharp', 'dotnet'],
    summary: 'C# & .NET 8 service requirements.',
    fileName: 'standards/backend-standards.md',
    icon: 'Code'
  },
  {
    id: 'glossary',
    title: 'Glossary',
    category: 'Reference',
    lastUpdated: '2023-09-15',
    tags: ['reference', 'definitions'],
    summary: 'Key terms and definitions used in the system.',
    fileName: 'reference/glossary.md'
  },
  {
    id: 'deployment',
    title: 'Deployment Strategies',
    category: 'Core Concepts',
    lastUpdated: '2023-12-12',
    pinned: true,
    tags: ['devops', 'cicd'],
    summary: 'CI/CD pipelines and automation strategies.',
    fileName: 'core-concepts/deployment.md',
    icon: 'Box'
  },
  {
    id: 'security',
    title: 'Security Protocols',
    category: 'Standards',
    lastUpdated: '2023-12-11',
    pinned: true,
    tags: ['security', 'auth', 'oauth'],
    summary: 'OAuth2, JWT, and general security standards.',
    fileName: 'standards/security.md',
    icon: 'Lock'
  },
  {
    id: 'testing',
    title: 'Testing Frameworks',
    category: 'Standards',
    lastUpdated: '2023-12-09',
    pinned: true,
    tags: ['qa', 'testing', 'jest'],
    summary: 'Unit testing guidelines using Jest and Vitest.',
    fileName: 'standards/testing.md',
    icon: 'Zap'
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    category: 'Standards',
    lastUpdated: '2023-12-01',
    tags: ['mobile', 'react-native', 'ios', 'android'],
    summary: 'Building for iOS and Android with React Native.',
    fileName: 'standards/mobile.md',
    icon: 'Smartphone'
  },
  {
    id: 'database',
    title: 'Database Schema',
    category: 'Core Concepts',
    lastUpdated: '2023-11-28',
    tags: ['backend', 'database', 'sql'],
    summary: 'SQL naming conventions and schema design.',
    fileName: 'core-concepts/database.md',
    icon: 'Database'
  },
  {
    id: 'cloud',
    title: 'Cloud Infrastructure',
    category: 'Core Concepts',
    lastUpdated: '2023-11-25',
    tags: ['devops', 'cloud', 'aws', 'terraform'],
    summary: 'AWS infrastructure and Terraform modules.',
    fileName: 'core-concepts/cloud.md',
    icon: 'Cloud'
  },
  {
    id: 'analytics',
    title: 'Analytics Integration',
    category: 'Core Concepts',
    lastUpdated: '2023-11-22',
    pinned: true,
    tags: ['analytics', 'data', 'tracking'],
    summary: 'Event schema definitions and tracking.',
    fileName: 'core-concepts/analytics.md',
    icon: 'Activity'
  }
];
