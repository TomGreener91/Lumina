
import { DocMetadata, NavItem } from '../types';

export const navigationTree: NavItem[] = [
  {
    "title": "Lumina Guide",
    "dirPath": "lumina-guide",
    "icon": "BookOpen",
    "color": "blue",
    "order": 1,
    "children": [
      {
        "title": "How to Use",
        "path": "how-to-use",
        "icon": "HelpCircle",
        "color": "blue",
        "order": 1
      },
      {
        "title": "Markdown Guidance",
        "dirPath": "lumina-guide/markdown-guidance",
        "icon": "FileText",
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
        "title": "Onboarding",
        "dirPath": "lumina-guide/onboarding",
        "icon": "Users",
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
        "title": "Contributing",
        "path": "contributing",
        "icon": "GitPullRequest",
        "color": "cyan"
      },
      {
        "title": "Hierarchy Feature Demo",
        "path": "demo-hierarchy",
        "icon": "List"
      },
      {
        "title": "Installation",
        "path": "installation"
      },
      {
        "title": "Introduction",
        "path": "introduction"
      },
      {
        "title": "The Comprehensive Guide to Lumina",
        "path": "comprehensive-guide"
      }
    ]
  },
  {
    "title": "Core Concepts",
    "dirPath": "core-concepts",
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
    "title": "Engineering Standards",
    "dirPath": "standards",
    "icon": "ShieldCheck",
    "color": "emerald",
    "children": [
      {
        "title": "360 Viewer",
        "dirPath": "standards/360-viewer",
        "icon": "Globe",
        "color": "cyan",
        "children": []
      },
      {
        "title": "Design System",
        "dirPath": "standards/design-system",
        "icon": "Puzzle",
        "color": "rose",
        "children": [
          {
            "title": "UI Components",
            "dirPath": "standards/design-system/components",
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
        "dirPath": "standards/frontend",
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
  },
  {
    "title": "Reference",
    "dirPath": "reference",
    "icon": "BookOpen",
    "color": "amber",
    "children": [
      {
        "title": "Glossary",
        "dirPath": "reference/glossary",
        "icon": "Folder",
        "children": [
          {
            "title": "Data & Visualization",
            "path": "glossary-data-viz",
            "icon": "Database",
            "color": "purple"
          },
          {
            "title": "General Terminology",
            "path": "glossary-terminology",
            "icon": "Info",
            "color": "slate"
          },
          {
            "title": "Platforms & Components",
            "path": "glossary-platforms",
            "icon": "Layout",
            "color": "blue"
          },
          {
            "title": "Project Lifecycle",
            "path": "glossary-lifecycle",
            "icon": "Activity",
            "color": "emerald"
          }
        ]
      }
    ]
  },
  {
    "title": "Software",
    "dirPath": "software",
    "icon": "Cpu",
    "color": "indigo",
    "children": [
      {
        "title": "3d",
        "dirPath": "software/3d",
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
        "title": "Creative",
        "dirPath": "software/creative",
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
        "title": "Engines",
        "dirPath": "software/engines",
        "icon": "Folder",
        "children": [
          {
            "title": "Unity Development",
            "dirPath": "software/engines/unity",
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
                "title": "Asset Standards",
                "path": "unity-project-standards",
                "icon": "LayoutGrid",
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
        "title": "Pipeline",
        "dirPath": "software/pipeline",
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
      }
    ]
  }
];

export const docRegistry: DocMetadata[] = [
  {
    "id": "analytics",
    "title": "Analytics Integration",
    "category": "Core Concepts",
    "fileName": "core-concepts\\analytics.md",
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
    "fileName": "core-concepts\\architecture.md",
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
    "fileName": "core-concepts\\cloud.md",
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
    "fileName": "core-concepts\\data-flow.md",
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
    "fileName": "core-concepts\\database.md",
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
    "fileName": "core-concepts\\deployment.md",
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
    "id": "markdown-showcase-interactive",
    "title": "Interactive Features",
    "category": "Markdown Showcase",
    "fileName": "lumina-guide\\markdown-guidance\\interactive.md",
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
    "fileName": "lumina-guide\\markdown-guidance\\media.md",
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
    "fileName": "lumina-guide\\markdown-guidance\\overview.md",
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
    "fileName": "lumina-guide\\markdown-guidance\\technical.md",
    "summary": "Building Props Tables and specialized Code Blocks.",
    "icon": "Code",
    "tags": [
      "markdown",
      "technical"
    ],
    "lastUpdated": "2023-12-17"
  },
  {
    "id": "team-dev",
    "title": "Development",
    "category": "Onboarding",
    "fileName": "lumina-guide\\onboarding\\dev.md",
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
    "fileName": "lumina-guide\\onboarding\\motion.md",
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
    "fileName": "lumina-guide\\onboarding\\ux.md",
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
    "fileName": "lumina-guide\\onboarding\\vis.md",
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
    "id": "comprehensive-guide",
    "title": "The Comprehensive Guide to Lumina",
    "category": "Lumina Guide",
    "fileName": "lumina-guide\\comprehensive-guide.md",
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
    "id": "contributing",
    "title": "Contributing",
    "category": "Lumina Guide",
    "fileName": "lumina-guide\\contributing.md",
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
    "id": "demo-hierarchy",
    "title": "Hierarchy Feature Demo",
    "category": "Lumina Guide",
    "fileName": "lumina-guide\\demo-hierarchy.md",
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
    "category": "Lumina Guide",
    "fileName": "lumina-guide\\how-to-use.md",
    "summary": "A quick guide on how to navigate and utilize the Lumina documentation platform.",
    "icon": "HelpCircle",
    "order": 1,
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
    "category": "Lumina Guide",
    "fileName": "lumina-guide\\installation.md",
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
    "category": "Lumina Guide",
    "fileName": "lumina-guide\\introduction.md",
    "summary": "Welcome to Lumina, the next-generation documentation platform.",
    "pinned": true,
    "lastUpdated": "2023-10-25",
    "tags": [
      "onboarding",
      "philosophy"
    ]
  },
  {
    "id": "glossary-data-viz",
    "title": "Data & Visualization",
    "category": "Glossary",
    "fileName": "reference\\glossary\\data-viz.md",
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
    "fileName": "reference\\glossary\\lifecycle.md",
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
    "fileName": "reference\\glossary\\platforms.md",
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
    "fileName": "reference\\glossary\\terminology.md",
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
    "id": "software-3dsmax",
    "title": "3DS Max",
    "category": "3D Creation",
    "fileName": "software\\3d\\3dsmax.md",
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
    "fileName": "software\\3d\\blender.md",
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
    "fileName": "software\\creative\\adobe.md",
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
    "fileName": "software\\creative\\figma.md",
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
    "id": "unity-advanced-patterns",
    "title": "Advanced Patterns",
    "category": "Unity",
    "fileName": "software\\engines\\unity\\advanced-patterns.md",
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
    "fileName": "software\\engines\\unity\\coding-standards.md",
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
    "fileName": "software\\engines\\unity\\folder-structure.md",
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
    "fileName": "software\\engines\\unity\\project-standards.md",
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
    "fileName": "software\\engines\\unreal.md",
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
    "fileName": "software\\pipeline\\deadline.md",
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
    "fileName": "software\\pipeline\\vscode.md",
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
    "id": "buttons",
    "title": "Buttons",
    "category": "Components",
    "fileName": "standards\\design-system\\components\\buttons.md",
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
    "fileName": "standards\\design-system\\components\\inputs.md",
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
    "fileName": "standards\\design-system\\principles.md",
    "summary": "Core principles: Clarity, Efficiency, and Consistency.",
    "icon": "BookOpen",
    "color": "rose",
    "tags": [
      "design",
      "philosophy"
    ]
  },
  {
    "id": "react-standards",
    "title": "React Standards",
    "category": "Standards",
    "fileName": "standards\\frontend\\react-standards.md",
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
    "fileName": "standards\\frontend\\vue-js.md",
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
    "fileName": "standards\\api-guidelines.md",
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
    "fileName": "standards\\backend-standards.md",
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
    "fileName": "standards\\mobile.md",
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
    "fileName": "standards\\security.md",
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
    "fileName": "standards\\testing.md",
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

export const glossaryTerms = [
  {
    "term": "Live Data",
    "description": "Data is fetched as often as the source refreshes. The viewer automatically updates this information without user interaction.",
    "path": "glossary-data-viz",
    "id": "live-data"
  },
  {
    "term": "Semi-Live Data",
    "description": "Data is fetched upon accessing the viewer. The viewer may allow manual refreshes, but this requires the user to trigger the update.",
    "path": "glossary-data-viz",
    "id": "semi-live-data"
  },
  {
    "term": "Static / Historical Data",
    "description": "Information is fed into the viewer during production and never refreshed from the source. To update this, the viewer needs to be re-issued with a new data package.",
    "path": "glossary-data-viz",
    "id": "static-historical-data"
  },
  {
    "term": "Non-Numerical Data",
    "description": "Data represented in complex formats such as 3D models, technical drawings, or video assets rather than standard strings or numbers.",
    "path": "glossary-data-viz",
    "id": "non-numerical-data"
  },
  {
    "term": "Real Time",
    "description": "Frames are rendered on demand as the application is running (e.g., Unity, WebGL). This allows for dynamic interaction and perspective changes.",
    "path": "glossary-data-viz",
    "id": "real-time"
  },
  {
    "term": "Pre-Rendered",
    "description": "Frames are rendered ahead of time for playback in the future. This provides the highest possible visual fidelity but zero dynamic interaction with the camera or scene (e.g., standard Video).",
    "path": "glossary-data-viz",
    "id": "pre-rendered"
  },
  {
    "term": "1. Pre Alpha or Prototyping (Developer)",
    "description": "Testing a particular function within the application. For example, testing that a CMS is hooked up correctly and information is being passed through.",
    "path": "glossary-lifecycle",
    "id": "1-pre-alpha-or-prototyping-developer-"
  },
  {
    "term": "2. Alpha (Developer/UX) — 75-90% Complete",
    "description": "Internal testing to check the application flow. This serves as a functional test where behaviors can be validated.",
    "path": "glossary-lifecycle",
    "id": "2-alpha-developer-ux-75-90-complete"
  },
  {
    "term": "3. Beta (Core Team) — 90-95% Complete",
    "description": "Internal testing where QA is performed across the whole application. UI and behaviors should mimic the design as closely as possible.",
    "path": "glossary-lifecycle",
    "id": "3-beta-core-team-90-95-complete"
  },
  {
    "term": "4. Release Candidate (Client Review) — 95-100% Complete",
    "description": "The application is ready for client feedback. Internally, the team agrees the product is \"complete\" pending final client sign-off.",
    "path": "glossary-lifecycle",
    "id": "4-release-candidate-client-review-95-100-complete"
  },
  {
    "term": "Release (Handover) — 100% Complete",
    "description": "The application is delivered to the client and they sign off on the delivery.",
    "path": "glossary-lifecycle",
    "id": "release-handover-100-complete"
  },
  {
    "term": "Holding Page",
    "description": "A single-page website informing the user of an upcoming website or event. Content does not scroll or develop further past a single page view.",
    "path": "glossary-platforms",
    "id": "holding-page"
  },
  {
    "term": "One-Pager",
    "description": "A single-page website typically consisting of around 5 distinct components. It does not include additional sub-pages or navigation tabs.",
    "path": "glossary-platforms",
    "id": "one-pager"
  },
  {
    "term": "SharePoint Site",
    "description": "A website built using the SharePoint infrastructure as its CMS and hosting platform. These sites are made up of multiple components and sections. Cost and development time are dependent on the number of unique designs required.",
    "path": "glossary-platforms",
    "id": "sharepoint-site"
  },
  {
    "term": "Microsite",
    "description": "A small website designed to deliver specific information, often working as a supplement to a primary website. These consist of multiple pages and sections.",
    "path": "glossary-platforms",
    "id": "microsite"
  },
  {
    "term": "Content Management System (CMS)",
    "description": "Software used to manage the creation and modification of digital content. Clients are typically granted access to their CMS to update content without requiring developer intervention.",
    "path": "glossary-platforms",
    "id": "content-management-system-cms-"
  },
  {
    "term": "Component",
    "description": "A part of a website that is used multiple times. Components are designed to be responsive and reactive with their own unique behaviors. A modern website is essentially a collection of multiple components working in harmony.",
    "path": "glossary-platforms",
    "id": "component"
  },
  {
    "term": "Overview",
    "description": "This section contains standard industry terminology used across the Lumina ecosystem.",
    "path": "glossary-terminology",
    "id": "overview"
  }
];
