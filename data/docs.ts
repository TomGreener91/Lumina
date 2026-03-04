
import { DocMetadata, NavItem } from '../types';

export const navigationTree: NavItem[] = [
  {
    "title": "Community",
    "path": "community",
    "icon": "Globe",
    "color": "cyan",
    "children": [
      {
        "title": "markdown-guidance",
        "path": "markdown-guidance",
        "icon": "Folder",
        "children": [
          {
            "title": "Interactive Features",
            "path": "markdown-showcase-interactive",
            "icon": "Zap"
          },
          {
            "title": "Media & Visuals",
            "path": "markdown-showcase-media",
            "icon": "Image"
          },
          {
            "title": "Showcase Overview",
            "path": "markdown-showcase-overview",
            "icon": "FileCode",
            "color": "blue"
          },
          {
            "title": "Technical Reference",
            "path": "markdown-showcase-technical",
            "icon": "Code"
          }
        ]
      },
      {
        "title": "Contributing",
        "path": "contributing",
        "icon": "GitPullRequest",
        "color": "cyan"
      }
    ]
  },
  {
    "title": "Core Concepts",
    "path": "core-concepts",
    "icon": "Layers",
    "color": "purple",
    "children": [
      {
        "title": "Analytics Integration",
        "path": "analytics",
        "icon": "Activity"
      },
      {
        "title": "Architecture",
        "path": "architecture",
        "icon": "Server"
      },
      {
        "title": "Cloud Infrastructure",
        "path": "cloud",
        "icon": "Cloud"
      },
      {
        "title": "Data Flow",
        "path": "data-flow",
        "icon": "Activity"
      },
      {
        "title": "Database Schema",
        "path": "database",
        "icon": "Database"
      },
      {
        "title": "Deployment Strategies",
        "path": "deployment",
        "icon": "Box"
      }
    ]
  },
  {
    "title": "Getting Started",
    "path": "getting-started",
    "icon": "Terminal",
    "color": "blue",
    "children": [
      {
        "title": "onboarding",
        "path": "onboarding",
        "icon": "Folder",
        "children": [
          {
            "title": "Development",
            "path": "team-dev",
            "icon": "Code",
            "color": "emerald"
          },
          {
            "title": "Motion & Animation",
            "path": "team-motion",
            "icon": "Zap",
            "color": "purple"
          },
          {
            "title": "User Experience",
            "path": "team-ux",
            "icon": "Users",
            "color": "cyan"
          },
          {
            "title": "Visual Design",
            "path": "team-vis",
            "icon": "Layout",
            "color": "blue"
          }
        ]
      },
      {
        "title": "teams",
        "path": "teams",
        "icon": "Folder",
        "children": [
          {
            "title": "Development",
            "path": "team-dev",
            "icon": "Code",
            "color": "emerald"
          },
          {
            "title": "Motion & Animation",
            "path": "team-motion",
            "icon": "Zap",
            "color": "purple"
          },
          {
            "title": "User Experience",
            "path": "team-ux",
            "icon": "Users",
            "color": "cyan"
          },
          {
            "title": "Visual Design",
            "path": "team-vis",
            "icon": "Layout",
            "color": "blue"
          }
        ]
      },
      {
        "title": "The Comprehensive Guide to Lumina",
        "path": "comprehensive-guide"
      },
      {
        "title": "Hierarchy Feature Demo",
        "path": "demo-hierarchy",
        "icon": "List"
      },
      {
        "title": "How to Use",
        "path": "how-to-use",
        "icon": "HelpCircle",
        "color": "blue"
      },
      {
        "title": "Installation",
        "path": "installation"
      },
      {
        "title": "Introduction",
        "path": "introduction"
      }
    ]
  },
  {
    "title": "Reference",
    "path": "reference",
    "icon": "BookOpen",
    "color": "amber",
    "children": [
      {
        "title": "glossary",
        "path": "glossary",
        "icon": "Folder",
        "children": [
          {
            "title": "Data & Visualization",
            "path": "glossary-data-viz",
            "icon": "Database",
            "color": "purple"
          },
          {
            "title": "Project Lifecycle",
            "path": "glossary-lifecycle",
            "icon": "Activity",
            "color": "emerald"
          },
          {
            "title": "Platforms & Components",
            "path": "glossary-platforms",
            "icon": "Layout",
            "color": "blue"
          },
          {
            "title": "General Terminology",
            "path": "glossary-terminology",
            "icon": "Info",
            "color": "slate"
          }
        ]
      },
      {
        "title": "Glossary",
        "path": "glossary"
      }
    ]
  },
  {
    "title": "Software",
    "path": "software",
    "icon": "Cpu",
    "color": "indigo",
    "children": [
      {
        "title": "3d",
        "path": "3d",
        "icon": "Folder",
        "children": [
          {
            "title": "3DS Max",
            "path": "software-3dsmax",
            "icon": "Box",
            "color": "blue"
          },
          {
            "title": "Blender",
            "path": "software-blender",
            "icon": "Zap",
            "color": "amber"
          }
        ]
      },
      {
        "title": "creative",
        "path": "creative",
        "icon": "Folder",
        "children": [
          {
            "title": "Adobe Creative Cloud",
            "path": "software-adobe",
            "icon": "Image",
            "color": "rose"
          },
          {
            "title": "Figma",
            "path": "software-figma",
            "icon": "Grid",
            "color": "purple"
          }
        ]
      },
      {
        "title": "engines",
        "path": "engines",
        "icon": "Folder",
        "children": [
          {
            "title": "Unity Development",
            "path": "unity-development",
            "icon": "Gamepad2",
            "color": "teal",
            "children": [
              {
                "title": "Advanced Patterns",
                "path": "unity-advanced-patterns",
                "icon": "Zap",
                "color": "teal"
              },
              {
                "title": "C# Coding Standards",
                "path": "unity-coding-standards",
                "icon": "Code",
                "color": "teal"
              },
              {
                "title": "Project Organization",
                "path": "unity-folder-structure",
                "icon": "Folder",
                "color": "teal"
              },
              {
                "title": "Asset Standards",
                "path": "unity-project-standards",
                "icon": "LayoutGrid",
                "color": "teal"
              }
            ]
          },
          {
            "title": "Unreal Engine",
            "path": "software-unreal",
            "icon": "Rocket",
            "color": "slate"
          }
        ]
      },
      {
        "title": "pipeline",
        "path": "pipeline",
        "icon": "Folder",
        "children": [
          {
            "title": "Deadline",
            "path": "software-deadline",
            "icon": "Timer",
            "color": "emerald"
          },
          {
            "title": "VS Code",
            "path": "software-vscode",
            "icon": "FileCode",
            "color": "blue"
          }
        ]
      },
      {
        "title": "unity",
        "path": "unity",
        "icon": "Folder",
        "children": []
      }
    ]
  },
  {
    "title": "Engineering Standards",
    "path": "standards",
    "icon": "ShieldCheck",
    "color": "emerald",
    "children": [
      {
        "title": "360 Viewer",
        "path": "360-viewer",
        "icon": "Globe",
        "color": "cyan",
        "children": []
      },
      {
        "title": "Design System",
        "path": "design-system",
        "icon": "Puzzle",
        "color": "rose",
        "children": [
          {
            "title": "UI Components",
            "path": "components",
            "icon": "Box",
            "color": "indigo",
            "children": [
              {
                "title": "Buttons",
                "path": "buttons",
                "icon": "Zap",
                "color": "amber"
              },
              {
                "title": "Inputs & Forms",
                "path": "inputs",
                "icon": "Terminal",
                "color": "blue"
              }
            ]
          },
          {
            "title": "Design Principles",
            "path": "principles",
            "icon": "BookOpen",
            "color": "rose"
          }
        ]
      },
      {
        "title": "Frontend Standards",
        "path": "frontend",
        "icon": "Layout",
        "color": "indigo",
        "children": [
          {
            "title": "React Standards",
            "path": "react-standards"
          },
          {
            "title": "Vue.js Standards",
            "path": "vue-js"
          }
        ]
      },
      {
        "title": "API Guidelines",
        "path": "api-guidelines",
        "icon": "Cloud"
      },
      {
        "title": "Backend Standards",
        "path": "backend-standards",
        "icon": "Code"
      },
      {
        "title": "Mobile Development",
        "path": "mobile",
        "icon": "Smartphone"
      },
      {
        "title": "Security Protocols",
        "path": "security",
        "icon": "Lock"
      },
      {
        "title": "Testing Frameworks",
        "path": "testing",
        "icon": "Zap"
      }
    ]
  }
];

export const docRegistry: DocMetadata[] = [
  {
    "id": "community",
    "title": "Community",
    "category": "Root",
    "fileName": "community/index.md",
    "summary": "Resources for contributors and documentation guidance.",
    "icon": "Globe",
    "color": "cyan"
  },
  {
    "id": "markdown-showcase-interactive",
    "title": "Interactive Features",
    "category": "Markdown Showcase",
    "fileName": "community/markdown-guidance/interactive.md",
    "tags": [
      "markdown",
      "interactive"
    ],
    "lastUpdated": "2023-12-16",
    "summary": "Callouts, Tabs, and Mermaid Diagrams.",
    "icon": "Zap"
  },
  {
    "id": "markdown-showcase-media",
    "title": "Media & Visuals",
    "category": "Markdown Showcase",
    "fileName": "community/markdown-guidance/media.md",
    "summary": "Standards for images, videos, and figures.",
    "icon": "Image",
    "tags": [
      "markdown",
      "media"
    ],
    "lastUpdated": "2023-12-18"
  },
  {
    "id": "markdown-showcase-overview",
    "title": "Showcase Overview",
    "category": "Markdown Showcase",
    "fileName": "community/markdown-guidance/overview.md",
    "summary": "A guide to writing effective documentation.",
    "icon": "FileCode",
    "color": "blue",
    "tags": [
      "markdown",
      "guide"
    ],
    "lastUpdated": "2023-12-15"
  },
  {
    "id": "markdown-showcase-technical",
    "title": "Technical Reference",
    "category": "Markdown Showcase",
    "fileName": "community/markdown-guidance/technical.md",
    "summary": "Building Props Tables and specialized Code Blocks.",
    "icon": "Code",
    "tags": [
      "markdown",
      "technical"
    ],
    "lastUpdated": "2023-12-17"
  },
  {
    "id": "contributing",
    "title": "Contributing",
    "category": "Community",
    "fileName": "community/contributing.md",
    "summary": "How to manage, add, and organize documentation within Lumina.",
    "icon": "GitPullRequest",
    "color": "cyan",
    "tags": [
      "contribution",
      "workflow"
    ],
    "lastUpdated": "2023-12-20"
  },
  {
    "id": "core-concepts",
    "title": "Core Concepts",
    "category": "Root",
    "fileName": "core-concepts/index.md",
    "summary": "Deep dive into architecture and patterns.",
    "icon": "Layers",
    "color": "purple",
    "tags": [
      "theory",
      "architecture"
    ]
  },
  {
    "id": "analytics",
    "title": "Analytics Integration",
    "category": "Core Concepts",
    "fileName": "core-concepts/analytics.md",
    "summary": "Event schema definitions and tracking.",
    "pinned": true,
    "lastUpdated": "2023-11-22",
    "icon": "Activity",
    "tags": [
      "analytics",
      "data"
    ]
  },
  {
    "id": "architecture",
    "title": "Architecture",
    "category": "Core Concepts",
    "fileName": "core-concepts/architecture.md",
    "summary": "System overview, microservices, and modular design.",
    "pinned": true,
    "lastUpdated": "2023-12-10",
    "icon": "Server",
    "tags": [
      "architecture",
      "backend"
    ]
  },
  {
    "id": "cloud",
    "title": "Cloud Infrastructure",
    "category": "Core Concepts",
    "fileName": "core-concepts/cloud.md",
    "summary": "AWS infrastructure and Terraform modules.",
    "lastUpdated": "2023-11-25",
    "icon": "Cloud",
    "tags": [
      "devops",
      "cloud"
    ]
  },
  {
    "id": "data-flow",
    "title": "Data Flow",
    "category": "Core Concepts",
    "fileName": "core-concepts/data-flow.md",
    "summary": "Understanding unidirectional data flow conventions.",
    "lastUpdated": "2023-11-15",
    "icon": "Activity",
    "tags": [
      "architecture",
      "state-management"
    ]
  },
  {
    "id": "database",
    "title": "Database Schema",
    "category": "Core Concepts",
    "fileName": "core-concepts/database.md",
    "summary": "SQL naming conventions and schema design.",
    "lastUpdated": "2023-11-28",
    "icon": "Database",
    "tags": [
      "backend",
      "database"
    ]
  },
  {
    "id": "deployment",
    "title": "Deployment Strategies",
    "category": "Core Concepts",
    "fileName": "core-concepts/deployment.md",
    "summary": "CI/CD pipelines and automation strategies.",
    "pinned": true,
    "lastUpdated": "2023-12-12",
    "icon": "Box",
    "tags": [
      "devops",
      "cicd"
    ]
  },
  {
    "id": "getting-started",
    "title": "Getting Started",
    "category": "Root",
    "fileName": "getting-started/index.md",
    "summary": "Initial setup and philosophy of Lumina.",
    "icon": "Terminal",
    "color": "blue",
    "tags": [
      "guide",
      "onboarding"
    ]
  },
  {
    "id": "team-dev",
    "title": "Development",
    "category": "Onboarding",
    "fileName": "getting-started/onboarding/dev.md",
    "summary": "Overview of the engineering team, current tech stack, and coding philosophy.",
    "icon": "Code",
    "color": "emerald",
    "tags": [
      "dev",
      "engineering",
      "code"
    ]
  },
  {
    "id": "team-motion",
    "title": "Motion & Animation",
    "category": "Onboarding",
    "fileName": "getting-started/onboarding/motion.md",
    "tags": [
      "motion",
      "animation",
      "video"
    ],
    "lastUpdated": "2024-05-21",
    "summary": "Our motion principles and the team behind cinematic storytelling.",
    "icon": "Zap",
    "color": "purple"
  },
  {
    "id": "team-ux",
    "title": "User Experience",
    "category": "Onboarding",
    "fileName": "getting-started/onboarding/ux.md",
    "tags": [
      "ux",
      "research",
      "prototyping"
    ],
    "lastUpdated": "2024-05-20",
    "summary": "The UX team structure, research methods, and wireframing standards.",
    "icon": "Users",
    "color": "cyan"
  },
  {
    "id": "team-vis",
    "title": "Visual Design",
    "category": "Onboarding",
    "fileName": "getting-started/onboarding/vis.md",
    "tags": [
      "design",
      "visual",
      "team"
    ],
    "lastUpdated": "2024-05-22",
    "summary": "Introduction to the Visual Design team, members, and creative direction.",
    "icon": "Layout",
    "color": "blue"
  },
  {
    "id": "team-dev",
    "title": "Development",
    "category": "Getting Started",
    "fileName": "getting-started/teams/dev.md",
    "summary": "Overview of the engineering team, current tech stack, and coding philosophy.",
    "icon": "Code",
    "color": "emerald"
  },
  {
    "id": "team-motion",
    "title": "Motion & Animation",
    "category": "Getting Started",
    "fileName": "getting-started/teams/motion.md",
    "summary": "Our motion principles and the team behind cinematic storytelling.",
    "icon": "Zap",
    "color": "purple"
  },
  {
    "id": "team-ux",
    "title": "User Experience",
    "category": "Getting Started",
    "fileName": "getting-started/teams/ux.md",
    "summary": "The UX team structure, research methods, and wireframing standards.",
    "icon": "Users",
    "color": "cyan"
  },
  {
    "id": "team-vis",
    "title": "Visual Design",
    "category": "Getting Started",
    "fileName": "getting-started/teams/vis.md",
    "summary": "Introduction to the Visual Design team, members, and creative direction.",
    "icon": "Layout",
    "color": "blue"
  },
  {
    "id": "comprehensive-guide",
    "title": "The Comprehensive Guide to Lumina",
    "category": "Getting Started",
    "fileName": "getting-started/comprehensive-guide.md",
    "summary": "An exhaustive resource covering everything from basic setup to advanced system orchestration.",
    "pinned": true,
    "lastUpdated": "2024-05-20",
    "tags": [
      "comprehensive",
      "guide",
      "tutorial"
    ]
  },
  {
    "id": "demo-hierarchy",
    "title": "Hierarchy Feature Demo",
    "category": "Getting Started",
    "fileName": "getting-started/demo-hierarchy.md",
    "summary": "Demonstration of nested H2, H3, and H4 headers and their TOC integration.",
    "icon": "List",
    "tags": [
      "demo",
      "features",
      "structure"
    ]
  },
  {
    "id": "how-to-use",
    "title": "How to Use",
    "category": "Getting Started",
    "fileName": "getting-started/how-to-use.md",
    "summary": "A quick guide on how to navigate and utilize the Lumina documentation platform.",
    "icon": "HelpCircle",
    "color": "blue",
    "tags": [
      "guide",
      "help",
      "navigation"
    ]
  },
  {
    "id": "installation",
    "title": "Installation",
    "category": "Getting Started",
    "fileName": "getting-started/installation.md",
    "summary": "Prerequisites and quick setup guide.",
    "lastUpdated": "2023-11-01",
    "tags": [
      "setup",
      "npm"
    ]
  },
  {
    "id": "introduction",
    "title": "Introduction",
    "category": "Getting Started",
    "fileName": "getting-started/introduction.md",
    "summary": "Welcome to Lumina, the next-generation documentation platform.",
    "pinned": true,
    "lastUpdated": "2023-10-25",
    "tags": [
      "onboarding",
      "philosophy"
    ]
  },
  {
    "id": "reference",
    "title": "Reference",
    "category": "Root",
    "fileName": "reference/index.md",
    "summary": "Glossary and reference materials.",
    "icon": "BookOpen",
    "color": "amber",
    "tags": [
      "reference"
    ]
  },
  {
    "id": "glossary-data-viz",
    "title": "Data & Visualization",
    "category": "Glossary",
    "fileName": "reference/glossary/data-viz.md",
    "tags": [
      "data",
      "viz"
    ],
    "lastUpdated": "2024-03-15",
    "summary": "Terminology for data sets and rendering technologies.",
    "icon": "Database",
    "color": "purple"
  },
  {
    "id": "glossary-lifecycle",
    "title": "Project Lifecycle",
    "category": "Glossary",
    "fileName": "reference/glossary/lifecycle.md",
    "tags": [
      "qa",
      "lifecycle"
    ],
    "lastUpdated": "2024-03-10",
    "summary": "Understanding QA phases and the delivery pipeline.",
    "icon": "Activity",
    "color": "emerald"
  },
  {
    "id": "glossary-platforms",
    "title": "Platforms & Components",
    "category": "Glossary",
    "fileName": "reference/glossary/platforms.md",
    "tags": [
      "platforms",
      "glossary"
    ],
    "lastUpdated": "2024-03-12",
    "summary": "Definitions for site types, CMS, and web components.",
    "icon": "Layout",
    "color": "blue"
  },
  {
    "id": "glossary-terminology",
    "title": "General Terminology",
    "category": "Glossary",
    "fileName": "reference/glossary/terminology.md",
    "tags": [
      "terms",
      "glossary"
    ],
    "lastUpdated": "2024-03-18",
    "summary": "Standard industry terms and definitions.",
    "icon": "Info",
    "color": "slate"
  },
  {
    "id": "glossary",
    "title": "Glossary",
    "category": "Reference",
    "fileName": "reference/glossary.md",
    "summary": "Key terms and definitions used in the system.",
    "lastUpdated": "2023-09-15T00:00:00.000Z",
    "tags": [
      "reference",
      "definitions"
    ]
  },
  {
    "id": "software",
    "title": "Software",
    "category": "Root",
    "fileName": "software/index.md",
    "summary": "The primary tools and software stack utilized across Lumina teams.",
    "icon": "Cpu",
    "color": "indigo"
  },
  {
    "id": "software-3dsmax",
    "title": "3DS Max",
    "category": "3D Creation",
    "fileName": "software/3d/3dsmax.md",
    "tags": [
      "3d",
      "modeling",
      "autodesk"
    ],
    "lastUpdated": "2024-05-05",
    "summary": "Standards for architectural visualization and high-poly modeling.",
    "icon": "Box",
    "color": "blue"
  },
  {
    "id": "software-blender",
    "title": "Blender",
    "category": "3D Creation",
    "fileName": "software/3d/blender.md",
    "tags": [
      "3d",
      "modeling",
      "open-source"
    ],
    "lastUpdated": "2024-05-02",
    "summary": "Open-source 3D pipeline for assets and quick prototyping.",
    "icon": "Zap",
    "color": "amber"
  },
  {
    "id": "software-adobe",
    "title": "Adobe Creative Cloud",
    "category": "Design & Creative",
    "fileName": "software/creative/adobe.md",
    "tags": [
      "creative",
      "adobe",
      "tools"
    ],
    "lastUpdated": "2024-05-18",
    "summary": "Setup and configuration for After Effects, Premiere, and Photoshop.",
    "icon": "Image",
    "color": "rose"
  },
  {
    "id": "software-figma",
    "title": "Figma",
    "category": "Design & Creative",
    "fileName": "software/creative/figma.md",
    "tags": [
      "design",
      "figma",
      "ui"
    ],
    "pinned": true,
    "lastUpdated": "2024-05-15",
    "summary": "Access protocols, library synchronization, and handoff workflows.",
    "icon": "Grid",
    "color": "purple"
  },
  {
    "id": "unity-development",
    "title": "Unity Development",
    "category": "Standards",
    "fileName": "software/engines/unity/index.md",
    "summary": "The master guide for building game experiences at Lumina.",
    "icon": "Gamepad2",
    "color": "teal"
  },
  {
    "id": "unity-advanced-patterns",
    "title": "Advanced Patterns",
    "category": "Unity",
    "fileName": "software/engines/unity/advanced-patterns.md",
    "tags": [
      "unity",
      "advanced"
    ],
    "lastUpdated": "2024-04-20",
    "summary": "Performance optimization, ScriptableObject architecture, and lifecycle deep-dives.",
    "icon": "Zap",
    "color": "teal"
  },
  {
    "id": "unity-coding-standards",
    "title": "C# Coding Standards",
    "category": "Unity",
    "fileName": "software/engines/unity/coding-standards.md",
    "tags": [
      "unity",
      "code"
    ],
    "lastUpdated": "2024-04-15",
    "summary": "Detailed C# guidelines for Unity, ranging from naming to lifecycle management.",
    "icon": "Code",
    "color": "teal"
  },
  {
    "id": "unity-folder-structure",
    "title": "Project Organization",
    "category": "Unity",
    "fileName": "software/engines/unity/folder-structure.md",
    "tags": [
      "unity",
      "organization"
    ],
    "lastUpdated": "2024-04-10",
    "summary": "Standardized folder structures to prevent asset chaos.",
    "icon": "Folder",
    "color": "teal"
  },
  {
    "id": "unity-project-standards",
    "title": "Asset Standards",
    "category": "Unity",
    "fileName": "software/engines/unity/project-standards.md",
    "summary": "Naming conventions, Prefab variants, and scene management protocols.",
    "icon": "LayoutGrid",
    "color": "teal",
    "tags": [
      "unity",
      "assets"
    ],
    "lastUpdated": "2024-04-12"
  },
  {
    "id": "software-unreal",
    "title": "Unreal Engine",
    "category": "Game Engines",
    "fileName": "software/engines/unreal.md",
    "tags": [
      "unreal",
      "gamedev",
      "graphics"
    ],
    "lastUpdated": "2024-05-08",
    "summary": "High-end real-time rendering and C++ development standards.",
    "icon": "Rocket",
    "color": "slate"
  },
  {
    "id": "software-deadline",
    "title": "Deadline",
    "category": "Pipeline & Dev",
    "fileName": "software/pipeline/deadline.md",
    "tags": [
      "render",
      "pipeline",
      "deadline"
    ],
    "lastUpdated": "2024-04-28",
    "summary": "Render farm management and job submission guidelines.",
    "icon": "Timer",
    "color": "emerald"
  },
  {
    "id": "software-vscode",
    "title": "VS Code",
    "category": "Pipeline & Dev",
    "fileName": "software/pipeline/vscode.md",
    "tags": [
      "editor",
      "code",
      "vscode"
    ],
    "lastUpdated": "2024-04-25",
    "summary": "Recommended extensions and workspace settings for Lumina projects.",
    "icon": "FileCode",
    "color": "blue"
  },
  {
    "id": "standards",
    "title": "Engineering Standards",
    "category": "Root",
    "fileName": "standards/index.md",
    "summary": "Strict guidelines for Frontend and Backend development.",
    "icon": "ShieldCheck",
    "color": "emerald",
    "tags": [
      "guidelines",
      "best-practices"
    ]
  },
  {
    "id": "360-viewer",
    "title": "360 Viewer",
    "category": "Frameworks",
    "fileName": "standards/360-viewer/index.md",
    "tags": [
      "framework",
      "360",
      "interactive"
    ],
    "pinned": true,
    "lastUpdated": "2024-05-23",
    "summary": "Implementation and standards for our 360 interactive viewing framework.",
    "icon": "Globe",
    "color": "cyan"
  },
  {
    "id": "design-system",
    "title": "Design System",
    "category": "Standards",
    "fileName": "standards/design-system/index.md",
    "summary": "Our unified visual design language, component library, and reusable templates.",
    "icon": "Puzzle",
    "color": "rose",
    "tags": [
      "design",
      "ui",
      "ux"
    ]
  },
  {
    "id": "components",
    "title": "UI Components",
    "category": "Design System",
    "fileName": "standards/design-system/components/index.md",
    "summary": "Reusable React and Vue components.",
    "icon": "Box",
    "color": "indigo",
    "tags": [
      "ui",
      "library"
    ],
    "lastUpdated": "2023-11-10"
  },
  {
    "id": "buttons",
    "title": "Buttons",
    "category": "Components",
    "fileName": "standards/design-system/components/buttons.md",
    "summary": "Primary, Secondary, and Ghost button styles.",
    "icon": "Zap",
    "color": "amber",
    "tags": [
      "ui",
      "interactive"
    ],
    "lastUpdated": "2023-11-12"
  },
  {
    "id": "inputs",
    "title": "Inputs & Forms",
    "category": "Components",
    "fileName": "standards/design-system/components/inputs.md",
    "summary": "Text inputs, checkboxes, and validation states.",
    "icon": "Terminal",
    "color": "blue",
    "tags": [
      "ui",
      "forms"
    ],
    "lastUpdated": "2023-11-14"
  },
  {
    "id": "principles",
    "title": "Design Principles",
    "category": "Design System",
    "fileName": "standards/design-system/principles.md",
    "summary": "Core principles: Clarity, Efficiency, and Consistency.",
    "icon": "BookOpen",
    "color": "rose",
    "tags": [
      "design",
      "philosophy"
    ]
  },
  {
    "id": "frontend",
    "title": "Frontend Standards",
    "category": "Standards",
    "fileName": "standards/frontend/index.md",
    "summary": "UI Engineering standards and stack definitions.",
    "icon": "Layout",
    "color": "indigo",
    "tags": [
      "frontend",
      "ui",
      "guidelines"
    ]
  },
  {
    "id": "react-standards",
    "title": "React Standards",
    "category": "Standards",
    "fileName": "standards/frontend/react-standards.md",
    "summary": "Hooks usage and component patterns for React.",
    "lastUpdated": "2023-12-08",
    "tags": [
      "frontend",
      "react"
    ]
  },
  {
    "id": "vue-js",
    "title": "Vue.js Standards",
    "category": "Standards",
    "fileName": "standards/frontend/vue-js.md",
    "summary": "Component structure and state management for Vue.",
    "pinned": true,
    "lastUpdated": "2023-12-05",
    "tags": [
      "frontend",
      "vue"
    ]
  },
  {
    "id": "api-guidelines",
    "title": "API Guidelines",
    "category": "Standards",
    "fileName": "standards/api-guidelines.md",
    "summary": "RESTful practices, error codes, and JSON standards.",
    "pinned": true,
    "lastUpdated": "2023-11-20",
    "icon": "Cloud",
    "tags": [
      "backend",
      "api"
    ]
  },
  {
    "id": "backend-standards",
    "title": "Backend Standards",
    "category": "Standards",
    "fileName": "standards/backend-standards.md",
    "summary": "C# & .NET 8 service requirements.",
    "lastUpdated": "2023-10-30",
    "icon": "Code",
    "tags": [
      "backend",
      "csharp"
    ]
  },
  {
    "id": "mobile",
    "title": "Mobile Development",
    "category": "Standards",
    "fileName": "standards/mobile.md",
    "summary": "Building for iOS and Android with React Native.",
    "lastUpdated": "2023-12-01",
    "icon": "Smartphone",
    "tags": [
      "mobile",
      "react-native"
    ]
  },
  {
    "id": "security",
    "title": "Security Protocols",
    "category": "Standards",
    "fileName": "standards/security.md",
    "summary": "OAuth2, JWT, and general security standards.",
    "pinned": true,
    "lastUpdated": "2023-12-11",
    "icon": "Lock",
    "tags": [
      "security",
      "auth"
    ]
  },
  {
    "id": "testing",
    "title": "Testing Frameworks",
    "category": "Standards",
    "fileName": "standards/testing.md",
    "summary": "Unit testing guidelines using Jest and Vitest.",
    "pinned": true,
    "lastUpdated": "2023-12-09",
    "icon": "Zap",
    "tags": [
      "qa",
      "testing"
    ]
  }
];
