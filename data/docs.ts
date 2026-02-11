
import { DocMetadata, NavItem } from '../types';

export const navigationTree: NavItem[] = [
  {
    title: 'Getting Started',
    path: 'getting-started',
    icon: 'Terminal',
    color: 'blue',
    children: [
      { title: 'How to Use', path: 'how-to-use' },
      {
        title: 'Onboarding',
        icon: 'UserPlus',
        color: 'blue',
        children: [
          { title: 'Visual Design', path: 'team-vis' },
          { title: 'Motion & Animation', path: 'team-motion' },
          { title: 'Development', path: 'team-dev' },
          { title: 'User Experience', path: 'team-ux' },
        ]
      },
      { title: 'Introduction', path: 'introduction' },
      { title: 'Installation', path: 'installation' },
      { title: 'Comprehensive Guide', path: 'comprehensive-guide' },
    ]
  },
  {
    title: 'Software',
    path: 'software',
    icon: 'Cpu',
    color: 'indigo',
    children: [
      {
        title: 'Design & Creative',
        icon: 'Palette',
        color: 'rose',
        children: [
          { title: 'Adobe Creative Cloud', path: 'software-adobe' },
          { title: 'Figma', path: 'software-figma' },
        ]
      },
      {
        title: 'Game Engines',
        icon: 'Gamepad2',
        color: 'teal',
        children: [
          { title: 'Unity', path: 'software-unity' },
          { title: 'Unreal Engine', path: 'software-unreal' },
        ]
      },
      {
        title: '3D Creation',
        icon: 'Box',
        color: 'blue',
        children: [
          { title: '3DS Max', path: 'software-3dsmax' },
          { title: 'Blender', path: 'software-blender' },
        ]
      },
      {
        title: 'Pipeline & Dev',
        icon: 'Wrench',
        color: 'emerald',
        children: [
          { title: 'Deadline', path: 'software-deadline' },
          { title: 'VS Code', path: 'software-vscode' },
        ]
      }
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
          { title: 'Vue.js', path: 'vue-js', icon: 'Zap', color: 'emerald' },
          { title: 'React', path: 'react-standards' }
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
    title: 'Frameworks and Templates',
    path: 'frameworks-templates',
    icon: 'Puzzle',
    color: 'rose',
    children: [
      {
        title: 'Design System',
        path: 'design-system',
        icon: 'Layout',
        color: 'rose',
        children: [
          { title: 'Principles', path: 'principles', icon: 'BookOpen', color: 'rose' },
          {
            title: 'Components',
            path: 'components',
            icon: 'Box',
            color: 'indigo',
            children: [
              { title: 'Buttons', path: 'buttons', icon: 'Zap', color: 'amber' },
              { title: 'Inputs', path: 'inputs', icon: 'Terminal', color: 'blue' }
            ]
          }
        ]
      }
    ]
  },
  {
    title: 'Community',
    path: 'community',
    icon: 'Globe',
    color: 'cyan',
    children: [
      { title: 'Contributing', path: 'contributing', icon: 'GitPullRequest', color: 'cyan' },
      { 
        title: 'Markdown Guidance', 
        children: [
          { title: 'Overview', path: 'markdown-guidance-overview' },
          { title: 'Interactive Features', path: 'markdown-guidance-interactive' },
          { title: 'Technical Reference', path: 'markdown-guidance-technical' },
          { title: 'Media & Visuals', path: 'markdown-guidance-media' },
        ]
      },
    ]
  },
  {
    title: 'Reference',
    path: 'reference',
    icon: 'BookOpen',
    color: 'amber',
    children: [
      { 
        title: 'Glossary', 
        children: [
          { title: 'Project Lifecycle', path: 'glossary-lifecycle' },
          { title: 'Platforms & Components', path: 'glossary-platforms' },
          { title: 'Data & Visualization', path: 'glossary-data-viz' },
          { title: 'General Terms', path: 'glossary-terminology' },
        ]
      },
    ]
  }
];

export const docRegistry: DocMetadata[] = [
  // --- ROOT PAGES ---
  {
    id: 'community',
    title: 'Community',
    category: 'Root',
    summary: 'Resources for contributors and documentation guidance.',
    fileName: 'community/index.md',
    icon: 'Globe',
    color: 'cyan'
  },
  {
    id: 'software',
    title: 'Software',
    category: 'Root',
    summary: 'The primary tools and software stack utilized across Lumina teams.',
    fileName: 'software/index.md',
    icon: 'Cpu',
    color: 'indigo'
  },
  // --- GETTING STARTED LEAVES ---
  {
    id: 'how-to-use',
    title: 'How to Use',
    category: 'Getting Started',
    summary: 'A quick guide on how to navigate and utilize the Lumina documentation platform.',
    fileName: 'getting-started/how-to-use.md',
    icon: 'HelpCircle',
    color: 'blue'
  },
  // --- ONBOARDING PAGES ---
  {
    id: 'team-vis',
    title: 'Visual Design',
    category: 'Onboarding',
    summary: 'Introduction to the Visual Design team, members, and creative direction.',
    fileName: 'getting-started/onboarding/vis.md',
    icon: 'Layout',
    color: 'blue'
  },
  {
    id: 'team-motion',
    title: 'Motion & Animation',
    category: 'Onboarding',
    summary: 'Our motion principles and the team behind cinematic storytelling.',
    fileName: 'getting-started/onboarding/motion.md',
    icon: 'Zap',
    color: 'purple'
  },
  {
    id: 'team-dev',
    title: 'Development',
    category: 'Onboarding',
    summary: 'Overview of the engineering team, current tech stack, and coding philosophy.',
    fileName: 'getting-started/onboarding/dev.md',
    icon: 'Code',
    color: 'emerald'
  },
  {
    id: 'team-ux',
    title: 'User Experience',
    category: 'Onboarding',
    summary: 'The UX team structure, research methods, and wireframing standards.',
    fileName: 'getting-started/onboarding/ux.md',
    icon: 'Users',
    color: 'cyan'
  },
  // --- SOFTWARE PAGES ---
  {
    id: 'software-adobe',
    title: 'Adobe Creative Cloud',
    category: 'Design & Creative',
    summary: 'Setup and configuration for After Effects, Premiere, and Photoshop.',
    fileName: 'software/creative/adobe.md',
    icon: 'Image',
    color: 'rose'
  },
  {
    id: 'software-figma',
    title: 'Figma',
    category: 'Design & Creative',
    summary: 'Access protocols, library synchronization, and handoff workflows.',
    fileName: 'software/creative/figma.md',
    icon: 'Grid',
    color: 'purple'
  },
  {
    id: 'software-unity',
    title: 'Unity',
    category: 'Game Engines',
    summary: 'Version management via Unity Hub and project licensing.',
    fileName: 'software/engines/unity.md',
    icon: 'Gamepad2',
    color: 'teal'
  },
  {
    id: 'software-unreal',
    title: 'Unreal Engine',
    category: 'Game Engines',
    summary: 'High-end real-time rendering and C++ development standards.',
    fileName: 'software/engines/unreal.md',
    icon: 'Rocket',
    color: 'slate'
  },
  {
    id: 'software-3dsmax',
    title: '3DS Max',
    category: '3D Creation',
    summary: 'Standards for architectural visualization and high-poly modeling.',
    fileName: 'software/3d/3dsmax.md',
    icon: 'Box',
    color: 'blue'
  },
  {
    id: 'software-blender',
    title: 'Blender',
    category: '3D Creation',
    summary: 'Open-source 3D pipeline for assets and quick prototyping.',
    fileName: 'software/3d/blender.md',
    icon: 'Zap',
    color: 'amber'
  },
  {
    id: 'software-deadline',
    title: 'Deadline',
    category: 'Pipeline & Dev',
    summary: 'Render farm management and job submission guidelines.',
    fileName: 'software/pipeline/deadline.md',
    icon: 'Timer',
    color: 'emerald'
  },
  {
    id: 'software-vscode',
    title: 'VS Code',
    category: 'Pipeline & Dev',
    summary: 'Recommended extensions and workspace settings for Lumina projects.',
    fileName: 'software/pipeline/vscode.md',
    icon: 'FileCode',
    color: 'blue'
  },
  // --- EXISTING REGISTRY ENTRIES ---
  {
    id: 'frameworks-templates',
    title: 'Frameworks and Templates',
    category: 'Root',
    summary: 'Our unified visual design language, component library, and reusable templates.',
    fileName: 'standards/design-system/index.md',
    icon: 'Puzzle',
    color: 'rose'
  },
  {
    id: 'getting-started',
    title: 'Getting Started',
    category: 'Root',
    summary: 'Initial setup and philosophy of Lumina.',
    fileName: 'getting-started/index.md',
    icon: 'Terminal',
    color: 'blue'
  },
  {
    id: 'introduction',
    title: 'Introduction',
    category: 'Getting Started',
    fileName: 'getting-started/introduction.md',
    summary: 'Welcome to Lumina, the next-generation documentation platform.'
  },
  {
    id: 'installation',
    title: 'Installation',
    category: 'Getting Started',
    fileName: 'getting-started/installation.md',
    summary: 'Prerequisites and quick setup guide.'
  },
  {
    id: 'comprehensive-guide',
    title: 'The Comprehensive Guide to Lumina',
    category: 'Getting Started',
    fileName: 'getting-started/comprehensive-guide.md',
    summary: 'An exhaustive resource covering everything from basic setup to advanced system orchestration.'
  },
  {
    id: 'architecture',
    title: 'Architecture',
    category: 'Core Concepts',
    fileName: 'core-concepts/architecture.md',
    summary: 'System overview, microservices, and modular design.'
  },
  {
    id: 'data-flow',
    title: 'Data Flow',
    category: 'Core Concepts',
    fileName: 'core-concepts/data-flow.md',
    summary: 'Understanding unidirectional data flow conventions.'
  },
  {
    id: 'deployment',
    title: 'Deployment Strategies',
    category: 'Core Concepts',
    fileName: 'core-concepts/deployment.md',
    summary: 'CI/CD pipelines and automation strategies.'
  },
  {
    id: 'database',
    title: 'Database Schema',
    category: 'Core Concepts',
    fileName: 'core-concepts/database.md',
    summary: 'SQL naming conventions and schema design.'
  },
  {
    id: 'cloud',
    title: 'Cloud Infrastructure',
    category: 'Core Concepts',
    fileName: 'core-concepts/cloud.md',
    summary: 'AWS infrastructure and Terraform modules.'
  },
  {
    id: 'analytics',
    title: 'Analytics Integration',
    category: 'Core Concepts',
    fileName: 'core-concepts/analytics.md',
    summary: 'Event schema definitions and tracking.'
  },
  {
    id: 'core-concepts',
    title: 'Core Concepts',
    category: 'Root',
    fileName: 'core-concepts/index.md',
    summary: 'Deep dive into architecture and patterns.'
  },
  {
    id: 'standards',
    title: 'Engineering Standards',
    category: 'Root',
    fileName: 'standards/index.md',
    summary: 'Strict guidelines for Frontend and Backend development.'
  },
  {
    id: 'frontend',
    title: 'Frontend Standards',
    category: 'Standards',
    fileName: 'standards/frontend/index.md',
    summary: 'UI Engineering standards and stack definitions.'
  },
  {
    id: 'vue-js',
    title: 'Vue.js Standards',
    category: 'Standards',
    fileName: 'standards/frontend/vue-js.md',
    summary: 'Component structure and state management for Vue.'
  },
  {
    id: 'react-standards',
    title: 'React Standards',
    category: 'Standards',
    fileName: 'standards/frontend/react-standards.md',
    summary: 'Hooks usage and component patterns for React.'
  },
  {
    id: 'unity-development',
    title: 'Unity Development',
    category: 'Standards',
    fileName: 'unity/index.md',
    summary: 'The master guide for building game experiences at Lumina.'
  },
  {
    id: 'unity-folder-structure',
    title: 'Project Organization',
    category: 'Unity',
    fileName: 'unity/folder-structure.md',
    summary: 'Standardized folder structures to prevent asset chaos.'
  },
  {
    id: 'unity-project-standards',
    title: 'Asset Standards',
    category: 'Unity',
    fileName: 'unity/project-standards.md',
    summary: 'Naming conventions, Prefab variants, and scene management protocols.'
  },
  {
    id: 'unity-coding-standards',
    title: 'C# Coding Standards',
    category: 'Unity',
    fileName: 'unity/coding-standards.md',
    summary: 'Detailed C# guidelines for Unity.'
  },
  {
    id: 'unity-advanced-patterns',
    title: 'Advanced Patterns',
    category: 'Unity',
    fileName: 'unity/advanced-patterns.md',
    summary: 'Performance optimization and ScriptableObject architecture.'
  },
  {
    id: 'backend-standards',
    title: 'Backend Standards',
    category: 'Standards',
    fileName: 'standards/backend-standards.md',
    summary: 'C# & .NET 8 service requirements.'
  },
  {
    id: 'api-guidelines',
    title: 'API Guidelines',
    category: 'Standards',
    fileName: 'standards/api-guidelines.md',
    summary: 'RESTful practices, error codes, and JSON standards.'
  },
  {
    id: 'security',
    title: 'Security Protocols',
    category: 'Standards',
    fileName: 'standards/security.md',
    summary: 'OAuth2, JWT, and general security standards.'
  },
  {
    id: 'testing',
    title: 'Testing Frameworks',
    category: 'Standards',
    fileName: 'standards/testing.md',
    summary: 'Unit testing guidelines using Jest and Vitest.'
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    category: 'Standards',
    fileName: 'standards/mobile.md',
    summary: 'Building for iOS and Android with React Native.'
  },
  {
    id: 'principles',
    title: 'Design Principles',
    category: 'Design System',
    fileName: 'standards/design-system/principles.md',
    summary: 'Core principles: Clarity, Efficiency, and Consistency.'
  },
  {
    id: 'components',
    title: 'UI Components',
    category: 'Design System',
    fileName: 'standards/design-system/components/index.md',
    summary: 'Reusable React and Vue components.'
  },
  {
    id: 'buttons',
    title: 'Buttons',
    category: 'Components',
    fileName: 'standards/design-system/components/buttons.md',
    summary: 'Primary, Secondary, and Ghost button styles.'
  },
  {
    id: 'inputs',
    title: 'Inputs & Forms',
    category: 'Components',
    fileName: 'standards/design-system/components/inputs.md',
    summary: 'Text inputs, checkboxes, and validation states.'
  },
  {
    id: 'contributing',
    title: 'Contributing',
    category: 'Community',
    fileName: 'community/contributing.md',
    summary: 'How to manage, add, and organize documentation within Lumina.'
  },
  {
    id: 'markdown-guidance-overview',
    title: 'Markdown Guidance Overview',
    category: 'Markdown Guidance',
    fileName: 'community/markdown-guidance/overview.md',
    summary: 'A guide to writing effective documentation.'
  },
  {
    id: 'markdown-guidance-interactive',
    title: 'Interactive Features',
    category: 'Markdown Guidance',
    fileName: 'community/markdown-guidance/interactive.md',
    summary: 'Using Callouts, Tabs, and Mermaid Diagrams.'
  },
  {
    id: 'markdown-guidance-technical',
    title: 'Technical Reference',
    category: 'Markdown Guidance',
    fileName: 'community/markdown-guidance/technical.md',
    summary: 'Building Props Tables and specialized Code Blocks.'
  },
  {
    id: 'markdown-guidance-media',
    title: 'Media & Visuals',
    category: 'Markdown Guidance',
    fileName: 'community/markdown-guidance/media.md',
    summary: 'Standards for images, videos, and figures.'
  },
  {
    id: 'reference',
    title: 'Reference',
    category: 'Root',
    fileName: 'reference/index.md',
    summary: 'Glossary and reference materials.'
  },
  {
    id: 'glossary-lifecycle',
    title: 'Project Lifecycle',
    category: 'Glossary',
    fileName: 'reference/glossary/lifecycle.md',
    summary: 'Understanding QA phases.'
  },
  {
    id: 'glossary-platforms',
    title: 'Platforms & Components',
    category: 'Glossary',
    fileName: 'reference/glossary/platforms.md',
    summary: 'Definitions for site types.'
  },
  {
    id: 'glossary-data-viz',
    title: 'Data & Visualization',
    category: 'Glossary',
    fileName: 'reference/glossary/data-viz.md',
    summary: 'Terminology for data sets.'
  },
  {
    id: 'glossary-terminology',
    title: 'General Terms',
    category: 'Glossary',
    fileName: 'reference/glossary/terminology.md',
    summary: 'Standard industry definitions.'
  }
];
