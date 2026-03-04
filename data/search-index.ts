export const searchIndex = [
  {
    "id": "community",
    "title": "Community",
    "content": "Welcome to the Lumina community section. This area contains everything you need to help grow our knowledge base.\n\nYou can find detailed instructions on how to [add or move documentation](/docs/contributing) in our contributing guide, or explore our [Markdown guidance](/docs/markdown-guidance-overview) for technical formatting standards."
  },
  {
    "id": "markdown-showcase-interactive",
    "title": "Interactive Features",
    "content": "## Block Callouts (Admonitions)\nUse block callouts for highlighting important information. We support five distinct types.\n\n> [!NOTE]\n> This is a standard note. It's perfect for neutral, supplementary information.\n\n> [!TIP]\n> This is a tip! Use it to suggest better workflows or shortcuts.\n\n> [!IMPORTANT]\n> This indicates critical information that users must not miss.\n\n> [!WARNING]\n> Use warnings to inform users of potential pitfalls or \"gotchas\".\n\n> [!CAUTION]\n> Use caution for actions that might result in data loss or system failure.\n\n## Inline Callouts (Tooltips)\nHover over the underlined text to see supplementary information without interrupting the reading flow.\n\n- Check the [deployment strategy]{!IMPORTANT: Always use blue-green deployments for production to ensure zero downtime} before proceeding.\n- The [state management]{!TIP: We recommend using Pinia over Vuex for all new projects} should be centralized.\n- Review [lifecycle methods]{!NOTE: C# scripts use Awake() and Start() for initialization} in Unity.\n- Beware of [recursion]{!WARNING: Infinite recursion will lead to a stack overflow} in your logic.\n- Avoid [hard resets]{!CAUTION: Hard resetting a branch will delete all uncommitted changes} unless necessary.\n\n## Tabbed Content\nTabs are perfect for showing multiple ways to do something, like different languages or platforms.\n\n```tabs\n[React]\nUse standard hooks for state management.\n```tsx\nconst [state, setState] = useState(0);\n```\n\n[Vue.js]\nUse the composition API with `ref` or `reactive`.\n```javascript\nconst state = ref(0);\n```\n```\n\n## Mermaid Diagrams\nLumina renders Mermaid syntax into sharp, themed SVG diagrams.\n\n### Flowchart\n```mermaid\ngraph TD\n  A[User Action] --> B{Valid?}\n  B -->|Yes| C[Process Update]\n  B -->|No| D[Show Error]\n  C --> E[Sync State]\n  E --> F[Update View]\n  F --> G[End]\n```\n\n### Sequence Diagram\nPerfect for documenting API calls or multi-actor interactions.\n\n```mermaid\nsequenceDiagram\n    participant Client\n    participant API\n    participant DB\n    Client->>API: GET /v1/user/profile\n    API->>DB: Fetch user metadata\n    DB-->>API: User Data (JSON)\n    API-->>Client: 200 OK (Profile Data)\n```\n\n### Gantt Chart\nVisualizing project timelines and roadmaps directly in docs.\n\n```mermaid\ngantt\n    title Lumina Platform Roadmap\n    dateFormat  YYYY-MM-DD\n    section Core Development\n    Markdown Engine    :a1, 2023-10-01, 30d\n    Auto-Linker        :after a1, 20d\n    section Interactive Features\n    Mermaid Support    :2023-11-15, 15d\n    Tabbed Content     :12d\n```"
  },
  {
    "id": "markdown-showcase-media",
    "title": "Media & Visuals",
    "content": "## Images\nLumina handles standard Markdown images with automatic figure wrapping and alt-text captions.\n\n![A scenic mountain view](https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200)\n\n## Videos\nLumina supports video embedding with standard controls. Simply point to a direct video link.\n\n![Lumina Platform Demo](https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4)\n\n## Figure Handling\nNote how both images and videos are wrapped in a `figure` tag with a caption pulled from the alt-text. On hover, a type badge appears in the top right corner."
  },
  {
    "id": "markdown-showcase-overview",
    "title": "Showcase Overview",
    "content": "Welcome to the Lumina Markdown Showcase. This document demonstrates our engine's ability to handle standard GFM (GitHub Flavored Markdown) alongside our specialized technical extensions.\n\n## 1. Typography\nDocumentation relies on visual hierarchy and emphasis to guide the reader through complex technical specifications.\n\n### Text Emphasis\n- **Bold Text**: Use `**text**` to create strong emphasis.\n- *Italic Text*: Use `*text*` or `_text_` for subtle emphasis or terms.\n- **_Combined Emphasis_**: Nested styles like `**_text_**` are fully supported.\n- ~~Strikethrough~~: Use `~~text~~` to indicate deprecated or removed content.\n\n### Inline Code\nUse backticks to denote `const variables = \"inline\";` or shell commands like `npm install`. This provides a clear visual distinction from standard prose.\n\n\n## 2. Lists & Hierarchy\nStructured data is essential for step-by-step guides and feature breakdowns.\n\n### Unordered Lists\n- **Main Category**\n  - Sub-category for deep nesting\n    - Tertiary levels for extreme detail\n  - Back to the second level\n- Another top-level item\n\n### Ordered Lists (Steps)\n1. **Prepare Environment**: Ensure all prerequisites are met.\n2. **Execute Command**: Run the installation script.\n3. **Verify Status**: Check the output for success logs.\n   1. *Optional*: Run the extended test suite.\n   2. *Optional*: Synchronize with the remote registry.\n\n\n## 3. Hyperlinks & Navigation\nLumina handles links in two distinct ways to maximize efficiency and control.\n\n### Auto-linking (Wiki-style)\nLumina scans your text for known terms from the **Glossary** or **Architecture** documentation. If a term matches a page title in our manifest, it is automatically transformed into a smart link without manual tagging.\n\n### Manual Hyperlinks\nStandard Markdown links allow you to point to specific resources or external sites directly within your prose. \n\nYou can create [links within text](https://google.com) easily.\n- **Internal Manual**: [View Installation Guide](/docs/installation)\n- **External Resource**: [GitHub Repository](https://github.com) (Opens in a new tab)\n\n\n## 4. Blockquotes\nUse blockquotes to pull out specific quotes or create manual callouts for legacy content.\n\n> \"Lumina represents a shift in how engineering teams manage knowledge, moving from static files to a truly interconnected knowledge graph.\"\n> — *Engineering Lead at Lumina*\n\n> This is a multi-line blockquote.\n> It maintains its vertical border and styling across line breaks, ensuring that large chunks of quoted text are clearly differentiated from the main content."
  },
  {
    "id": "markdown-showcase-technical",
    "title": "Technical Reference",
    "content": "## Interactive Props Table\nLumina provides a structured way to document components or API parameters. Hover over the types to see their unique color coding.\n\n```props\n[\n  { \n    \"name\": \"id\", \n    \"type\": \"string\", \n    \"required\": true, \n    \"description\": \"Unique identifier for the element.\" \n  },\n  { \n    \"name\": \"count\", \n    \"type\": \"number\", \n    \"default\": 0, \n    \"description\": \"The number of items to display.\" \n  },\n  { \n    \"name\": \"isVisible\", \n    \"type\": \"boolean\", \n    \"default\": true, \n    \"description\": \"Whether the component is rendered to the DOM.\" \n  },\n  { \n    \"name\": \"config\", \n    \"type\": \"object\", \n    \"description\": \"A nested configuration object for advanced settings.\" \n  },\n  { \n    \"name\": \"items\", \n    \"type\": \"array\", \n    \"description\": \"A list of strings to be rendered as children.\" \n  },\n  { \n    \"name\": \"onClick\", \n    \"type\": \"function\", \n    \"description\": \"Callback triggered when the user interacts with the component.\" \n  }\n]\n```\n\n## Advanced Code Blocks\nLumina supports syntax highlighting and special blocks like the folder structure visualizer.\n\n### Folder Structure\n```folder\nProjectRoot/\n  src/\n    components/\n      Button.tsx\n    services/\n      DocService.ts\n    App.tsx\n```\n\n### Standard Code Blocks\n```typescript\ninterface User {\n  id: string;\n  name: string;\n}\n\nconst greet = (user: User) => {\n  console.log(`Hello, ${user.name}!`);\n};\n```"
  },
  {
    "id": "contributing",
    "title": "Contributing",
    "content": "## Overview\nLumina is designed to be a living knowledge base. Contributions are not limited to code; maintaining an accurate, well-organized hierarchy of documentation is just as vital. This guide covers how to manage the content structure.\n\n## 1. Adding a New Page\n\n### Manual Creation (File-Based)\n1. **Create the File**: Add a new `.md` file in the appropriate directory under `public/docs/`.\n2. **Add Frontmatter**: Every page must start with a YAML block (see [Frontmatter Guide](#frontmatter-reference) below).\n3. **Register the Doc**: Open `src/data/docs.ts` and add an entry to the `docRegistry` array. This ensures the search engine and auto-linker can find your page.\n4. **Update Navigation**: Add the page's `id` to the `navigationTree` in `src/data/docs.ts` to make it appear in the sidebar.\n\n### Using the Structure Manager\nFor a more visual approach, use the **Structure Manager** tool within the app:\n1. Click the **Settings/Gear icon** at the top of the sidebar.\n2. Select **\"Create New\"**.\n3. Choose between a **Page** or a **Folder**.\n4. Enter the title and select the parent location. \n*Note: In the development environment, this tool simulates the changes; for persistence, manual file updates are required.*\n\n## 2. Modifying Content\n\n### Using the Lumina Editor\n1. Navigate to the page you wish to edit.\n2. Click the **Edit this page** (Pencil icon) in the bottom-right Table of Contents panel.\n3. Use the **Write** tab for Markdown and the **Preview** tab to see real-time rendering.\n4. Use the **Wizards** in the toolbar to quickly insert complex elements like Mermaid diagrams or Folder trees.\n\n### Manual File Edits\nFor bulk changes or complex restructuring, you can edit the `.md` files directly in your IDE. The app will automatically pick up changes to the file content, though changes to the `id` or `title` will require an update to `src/data/docs.ts`.\n\n## 3. Organizing Folders & Hierarchy\n\n### Creating Folders\nFolders are used to group related documents. \n- **Physical Folders**: Create a directory in `public/docs/`. It is recommended to add an `index.md` in the new folder to act as the \"Category Home\".\n- **Logical Grouping**: Update the `navigationTree` in `src/data/docs.ts`. You can nest `children` arrays infinitely to create a deep hierarchy.\n\n### Moving Items\nTo move a page:\n1. Relocate the `.md` file to the new directory.\n2. Update the `fileName` property in the `docRegistry`.\n3. Move the item's entry in the `navigationTree` to its new parent node.\n*Tip: Use the **Structure Manager** (Move Item tab) to visualize where the item should live before making manual file moves.*\n\n## Frontmatter Reference\nAll `.md` files must include the following metadata at the very top:\n\n```yaml\n---\ntitle: Page Display Name\nid: unique-url-slug\ncategory: Group Name (e.g., Standards)\nsummary: A one-sentence description for search results.\nicon: LucideIconName (Optional)\ncolor: BrandColor (Optional: blue, emerald, rose, etc.)\ntags: [tag1, tag2] (Optional)\npinned: true (Optional: shows on homepage)\n---\n```"
  },
  {
    "id": "core-concepts",
    "title": "Core Concepts",
    "content": "## Deep Dive\nUnderstand the underlying Architecture and patterns that power the system."
  },
  {
    "id": "analytics",
    "title": "Analytics Integration",
    "content": "## Tracking\nEvent schema definition."
  },
  {
    "id": "architecture",
    "title": "Architecture",
    "content": "## System Overview\nThe system follows a microservices Architecture. It relies heavily on strict Data Flow patterns to ensure consistency.\n\n## Modules\nKey modules include the Auth Service, the Payment Gateway, and the Notification Engine. All modules adhere to our API Guidelines."
  },
  {
    "id": "cloud",
    "title": "Cloud Infrastructure",
    "content": "## AWS\nTerraform modules."
  },
  {
    "id": "data-flow",
    "title": "Data Flow",
    "content": "## Unidirectional Flow\nWe strictly enforce unidirectional Data Flow. This is similar to how React handles state, preventing race conditions."
  },
  {
    "id": "database",
    "title": "Database Schema",
    "content": "## SQL Standards\nNaming conventions for tables."
  },
  {
    "id": "deployment",
    "title": "Deployment Strategies",
    "content": "## CI/CD\nAutomated pipelines."
  },
  {
    "id": "getting-started",
    "title": "Getting Started",
    "content": "This section guides you through the initial setup and philosophy of Lumina. We recommend reading the Introduction first.\n\n## Contents\n- Introduction\n- Installation"
  },
  {
    "id": "team-dev",
    "title": "Development",
    "content": "## Team Overview\nThe Development team builds the core infrastructure and interactive experiences. We value clean code, unidirectional data flow, and high-performance rendering.\n\n## Members\n- **John Developer** — Senior Engineer\n- **Li Wei** — Fullstack Developer\n- **Raj Patel** — Unity Developer\n\n## Key Guidance\n- **Web Standards**: Review our [Vue.js Standards](/docs/vue-js) and [React Standards](/docs/react-standards).\n- **Unity Engineering**: See the [C# Coding Standards](/docs/unity-coding-standards).\n- **API Implementation**: Follow the [API Guidelines](/docs/api-guidelines)."
  },
  {
    "id": "team-motion",
    "title": "Motion & Animation",
    "content": "## Team Overview\nThe Motion team brings static designs to life. We focus on cinematic storytelling, interface micro-interactions, and high-fidelity 3D animations.\n\n## Members\n- **James Vance** — Motion Lead\n- **Elena Rodriguez** — 3D Generalist\n- **Toby Miller** — Animator\n\n## Key Guidance\n- **Software**: We primarily use [Adobe Creative Cloud](/docs/software-adobe) (After Effects) and [Unity](/docs/software-unity).\n- **Unity Animation**: Refer to our [Advanced Patterns](/docs/unity-advanced-patterns) for optimization techniques."
  },
  {
    "id": "team-ux",
    "title": "User Experience",
    "content": "## Team Overview\nThe UX team ensures that our products are usable, accessible, and delightful. We conduct research, build prototypes, and define the user journey from discovery to completion.\n\n## Members\n- **Sasha Ivanov** — UX Lead\n- **Chloe Baker** — UX Researcher\n- **Daniel Kim** — Interaction Designer\n\n## Key Guidance\n- **Process**: Our workflow is documented in the [Project Lifecycle](/docs/glossary-lifecycle).\n- **Prototyping**: We primarily use [Figma](/docs/software-figma) for wireframing and interactive mocks."
  },
  {
    "id": "team-vis",
    "title": "Visual Design",
    "content": "## Team Overview\nThe Visual Design team at Lumina is responsible for the aesthetic identity and brand consistency across all digital and physical touchpoints. We transform complex concepts into intuitive visual narratives.\n\n## Members\n- **Alex Rivers** — Creative Director\n- **Sarah Chen** — Lead UI Designer\n- **Morgan Smith** — Senior Visual Designer\n\n## Key Guidance\n- **Design System**: Explore our [Principles](/docs/principles) and [UI Components](/docs/components).\n- **Asset Standards**: Follow the [Naming Conventions](/docs/unity-project-standards) for production files."
  },
  {
    "id": "team-dev",
    "title": "Development",
    "content": "## Team Overview\nThe Development team builds the core infrastructure and interactive experiences. We value clean code, unidirectional data flow, and high-performance rendering.\n\n## Members\n- **John Developer** — Senior Engineer\n- **Li Wei** — Fullstack Developer\n- **Raj Patel** — Unity Developer\n\n## Key Guidance\n- **Web Standards**: Review our [Vue.js Standards](/docs/vue-js) and [React Standards](/docs/react-standards).\n- **Unity Engineering**: See the [C# Coding Standards](/docs/unity-coding-standards).\n- **API Implementation**: Follow the [API Guidelines](/docs/api-guidelines)."
  },
  {
    "id": "team-motion",
    "title": "Motion & Animation",
    "content": "## Team Overview\nThe Motion team brings static designs to life. We focus on cinematic storytelling, interface micro-interactions, and high-fidelity 3D animations.\n\n## Members\n- **James Vance** — Motion Lead\n- **Elena Rodriguez** — 3D Generalist\n- **Toby Miller** — Animator\n\n## Key Guidance\n- **Software**: We primarily use [Adobe Creative Cloud](/docs/software-adobe) (After Effects) and [Unity](/docs/software-unity).\n- **Unity Animation**: Refer to our [Advanced Patterns](/docs/unity-advanced-patterns) for optimization techniques."
  },
  {
    "id": "team-ux",
    "title": "User Experience",
    "content": "## Team Overview\nThe UX team ensures that our products are usable, accessible, and delightful. We conduct research, build prototypes, and define the user journey from discovery to completion.\n\n## Members\n- **Sasha Ivanov** — UX Lead\n- **Chloe Baker** — UX Researcher\n- **Daniel Kim** — Interaction Designer\n\n## Key Guidance\n- **Process**: Our workflow is documented in the [Project Lifecycle](/docs/glossary-lifecycle).\n- **Prototyping**: We primarily use [Figma](/docs/software-figma) for wireframing and interactive mocks."
  },
  {
    "id": "team-vis",
    "title": "Visual Design",
    "content": "## Team Overview\nThe Visual Design team at Lumina is responsible for the aesthetic identity and brand consistency across all digital and physical touchpoints. We transform complex concepts into intuitive visual narratives.\n\n## Members\n- **Alex Rivers** — Creative Director\n- **Sarah Chen** — Lead UI Designer\n- **Morgan Smith** — Senior Visual Designer\n\n## Key Guidance\n- **Design System**: Explore our [Principles](/docs/principles) and [UI Components](/docs/components).\n- **Asset Standards**: Follow the [Naming Conventions](/docs/unity-project-standards) for production files."
  },
  {
    "id": "comprehensive-guide",
    "title": "The Comprehensive Guide to Lumina",
    "content": "## 1. Introduction to Orchestration\nWelcome to the most detailed guide in the Lumina ecosystem. This document is designed to test every facet of our rendering engine, from the high-contrast typography in dark mode to the granular tracking of the Table of Contents.\n\nIn this section, we explore how documentation is no longer a static asset but a dynamic data structure. When we talk about **Architecture**, we aren't just discussing servers; we are discussing the flow of information across the **Frontend** and **Backend**.\n\n### 1.1 The Core Philosophy\nOur philosophy is built on three pillars: Interconnectivity, Discoverability, and Performance. By using an **Auto-Linker**, we remove the manual burden of cross-referencing.\n\n### 1.2 Prerequisites for Advanced Users\nBefore diving into the complex **Deployment** strategies discussed in Section 4, ensure you have a firm grasp on the **Installation** basics.\n\n## 2. Architecture Deep Dive\nThe Lumina engine relies on a modular architecture that separates concerns between content parsing and UI rendering.\n\n### 2.1 The Parsing Pipeline\nThe pipeline begins by fetching raw Markdown from the edge. We use a custom regular expression engine to identify metadata and section boundaries.\n\n#### 2.1.1 Frontmatter Extraction\nFrontmatter is the \"brain\" of the document. It dictates the **Security** protocols and tags used for discovery.\n\n#### 2.1.2 Section Partitioning\nEach `##` header generates a new scrollable section. This is critical for the **Reading Progress Bar** accuracy.\n\n### 2.2 Data Consistency Patterns\nMaintaining a single source of truth is vital. We utilize unidirectional **Data Flow** to ensure that when a title changes in the registry, it propagates everywhere.\n\n## 3. Interconnectivity & Auto-linking\nThe \"Wikipedia-style\" links are what make Lumina unique. \n\n### 3.1 Regular Expression Logic\nThe linker scans text for terms found in the **Glossary**. It avoids recursive loops by checking the current document ID against the target ID.\n\n### 3.2 Performance Optimization\nScanning a 10,000-word document for links can be expensive. We use memoization and deferred execution to keep the **Vue.js** and **React** components responsive.\n\n#### 3.2.1 Text Splitting Strategies\nBy splitting text into parts based on a generated pattern, we can inject `<Link>` components without re-rendering the entire paragraph.\n\n## 4. Deployment Workflows\nMoving documentation from local dev to production should be seamless.\n\n### 4.1 CI/CD Pipelines\nOur GitHub Actions workflow automatically triggers a rebuild of the **Search Index** every time a PR is merged.\n\n### 4.2 Environment Parity\nIt is essential that the **Cloud Infrastructure** mirrors the local environment to avoid \"it works on my machine\" syndromes.\n\n#### 4.2.1 Terraform Modules\nWe provide pre-built Terraform modules for AWS and Azure.\n\n#### 4.2.2 Containerization\nDockerizing the documentation site allows for offline access in restricted environments, effectively a **Mobile Development** approach for desktop browsers.\n\n## 5. Security & Governance\nAs your documentation grows, so does the need for strict controls.\n\n### 5.1 Authentication Protocols\nWe support OAuth2 and JWT. Every edit made in the **DocEditor** is attributed to a verified user.\n\n### 5.2 Permission Scoping\nNot all docs should be public. Some are restricted to the **Core Concepts** team.\n\n## 6. Advanced Styling & Focus Mode\nReading long docs like this one can be tiring. This is why we introduced **Focus Mode**.\n\n### 6.1 Typography Standards\nWe follow the **Design System** principles: Clarity, Efficiency, and Consistency.\n\n### 6.2 Visual Hierarchy\nUsing H2, H3, and H4 headers allows for a clear mental map of the content. Note how the **Table of Contents** on the right handles this deep nesting.\n\n## 7. Conclusion & Next Steps\nYou have reached the end of this comprehensive guide. Your **Reading Progress Bar** should now be at 100%.\n\nFrom here, we recommend exploring:\n- **API Guidelines** for technical integration.\n- **Testing Frameworks** to ensure document integrity.\n- **Analytics Integration** to track which sections users find most useful.\n\nThank you for building with Lumina."
  },
  {
    "id": "demo-hierarchy",
    "title": "Hierarchy Feature Demo",
    "content": "## Global Configuration\nThis section (H2) represents a high-level topic. In the Lumina renderer, H2 headers create distinct, navigable sections with their own anchor links.\n\n### Environment Variables\nThis subsection (H3) dives deeper into the configuration. It is rendered within the \"Global Configuration\" block but appears indented in the Table of Contents on the right.\n\n#### .env.local\nSpecific details about local overrides (H4). These headers are useful for listing specific parameters or deep-dive details without breaking the flow of the main section.\n\n#### .env.production\nSpecific details about production builds (H4). Note how the Table of Contents tracks your scroll position even for these smaller headers.\n\n### API Keys\nAnother H3 subsection. It helps visually separate distinct topics within the same parent section.\n\n## Module Configuration\nA second H2 header to demonstrate the separation of major sections.\n\n### Authentication Module\nThe authentication module handles user sessions.\n\n#### JWT Tokens\nDetails about token expiration and rotation.\n\n#### OAuth Providers\nSupported providers include Google, GitHub, and Microsoft.\n\n### Database Module\nThe database module manages connections and pooling.\n\n## Advanced Styling\nWe can also nest things deeply to test the layout engine.\n\n### Typography\nTypography is handled by the `Inter` font family.\n\n#### Headings\nHeadings use the `text-slate-900` color.\n\n#### Paragraphs\nParagraphs use `text-slate-600` for better readability."
  },
  {
    "id": "how-to-use",
    "title": "How to Use",
    "content": "## Navigation & Discovery\nLumina is designed for speed and interconnectivity. Here is how you can find what you need quickly.\n\n### Global Search\nPress `Cmd + K` (Mac) or `Ctrl + K` (Windows) at any time to open the global search modal. You can search for page titles, specific sections, or tags.\n\n### Intelligent Sidebar\nThe sidebar on the left reflects the project hierarchy.\n- **Root Sections**: Use the top navigation bar to switch between major areas like *Software* or *Standards*.\n- **Sub-folders**: Click the chevron icons to expand or collapse nested documentation.\n\n## Reading Features\nDocumentation in Lumina is more than just static text.\n\n### The Auto-Linker\nLumina automatically identifies key technical terms. If you see a term that looks like a button (e.g., **Architecture** or **Data Flow**), clicking it will take you directly to its definition or source documentation.\n\n### Table of Contents (TOC)\nOn larger screens, the right-hand panel shows the current page's structure.\n- **Scroll Tracking**: The TOC automatically highlights the section you are currently reading.\n- **Deep Anchors**: Click any heading in the TOC to jump directly to that section.\n\n## Contributing Content\nLumina is built for the community.\n\n### Live Editor\nEvery page has an **Edit this page** button at the bottom of the TOC. This opens our visual Markdown editor, featuring:\n- **Real-time Preview**: See how your documentation looks as you type.\n- **Content Wizards**: Use the toolbar to insert complex elements like [Mermaid diagrams](/docs/markdown-guidance-interactive) or [Props Tables](/docs/markdown-guidance-technical) without writing JSON manually.\n\n### Prototyping Structure\nUse the **Structure Manager** (gear icon in the sidebar) to experiment with moving pages or creating new folder hierarchies. Note that in this environment, physical file changes must still be committed to the repository."
  },
  {
    "id": "installation",
    "title": "Installation",
    "content": "## Prerequisites\nBefore starting, ensure you have Node.js installed. You will also need a basic understanding of Architecture concepts.\n\n## Quick Setup\nRun `npm install @lumina/core` to get started. This will pull in all necessary dependencies for the Frontend and Backend."
  },
  {
    "id": "introduction",
    "title": "Introduction",
    "content": "## Welcome to Lumina\nLumina is a next-generation documentation platform designed to make technical knowledge accessible. Unlike traditional static site generators, Lumina features an intelligent Auto-Linker that connects concepts automatically.\n\n## Philosophy\nWe believe that documentation should be living. When you read about Data Flow, you should be able to instantly jump to the definition of API Guidelines without manual linking."
  },
  {
    "id": "reference",
    "title": "Reference",
    "content": "## About\nGlossary and other reference materials."
  },
  {
    "id": "glossary-data-viz",
    "title": "Data & Visualization",
    "content": "Modern digital experiences rely on how data is fetched and how pixels are drawn on the screen.\n\n## Data Set Types\n\n### Live Data\nData is fetched as often as the source refreshes. The viewer automatically updates this information without user interaction.\n\n### Semi-Live Data\nData is fetched upon accessing the viewer. The viewer may allow manual refreshes, but this requires the user to trigger the update.\n\n### Static / Historical Data\nInformation is fed into the viewer during production and never refreshed from the source. To update this, the viewer needs to be re-issued with a new data package.\n\n### Non-Numerical Data\nData represented in complex formats such as 3D models, technical drawings, or video assets rather than standard strings or numbers.\n\n## Rendering Technologies\n\n### Real Time\nFrames are rendered on demand as the application is running (e.g., Unity, WebGL). This allows for dynamic interaction and perspective changes.\n\n### Pre-Rendered\nFrames are rendered ahead of time for playback in the future. This provides the highest possible visual fidelity but zero dynamic interaction with the camera or scene (e.g., standard Video)."
  },
  {
    "id": "glossary-lifecycle",
    "title": "Project Lifecycle",
    "content": "Effective project delivery relies on distinct phases of verification. This guide outlines how products move from initial prototyping to final client delivery.\n\n## Quality Assurance (QA) Phases\n\n### 1. Pre Alpha or Prototyping (Developer)\nTesting a particular function within the application. For example, testing that a CMS is hooked up correctly and information is being passed through. \n- **State**: Likely to have lots of bugs.\n- **UI**: Minimal or non-existent.\n- **Audience**: Internal developers.\n\n### 2. Alpha (Developer/UX) — 75-90% Complete\nInternal testing to check the application flow. This serves as a functional test where behaviors can be validated.\n- **State**: Mostly complete functionality.\n- **UI**: Work in Progress (WIP) but representative of the final look and feel.\n- **Audience**: Another developer and a UX designer.\n\n### 3. Beta (Core Team) — 90-95% Complete\nInternal testing where QA is performed across the whole application. UI and behaviors should mimic the design as closely as possible.\n- **Audience**: Developer, UX, and Creative lead.\n- **Action**: Issues are flagged and assigned to specific teams for resolution.\n\n### 4. Release Candidate (Client Review) — 95-100% Complete\nThe application is ready for client feedback. Internally, the team agrees the product is \"complete\" pending final client sign-off.\n- **Action**: Final bug-fixes based on client feedback.\n\n## Delivery & Handover\n\n### Release (Handover) — 100% Complete\nThe application is delivered to the client and they sign off on the delivery. \n- **Post-Handover**: Responsibility transitions to the long-term support specified in the SOW (Statement of Work).\n- **Scheduled Updates**: Content changes for specific dates may already be programmed into the system."
  },
  {
    "id": "glossary-platforms",
    "title": "Platforms & Components",
    "content": "This section defines the types of platforms we build and the atomic components used to assemble them.\n\n## Site & Platform Types\n\n### Holding Page\nA single-page website informing the user of an upcoming website or event. Content does not scroll or develop further past a single page view.\n\n### One-Pager\nA single-page website typically consisting of around 5 distinct components. It does not include additional sub-pages or navigation tabs.\n\n### SharePoint Site\nA website built using the SharePoint infrastructure as its CMS and hosting platform. These sites are made up of multiple components and sections. Cost and development time are dependent on the number of unique designs required.\n\n### Microsite\nA small website designed to deliver specific information, often working as a supplement to a primary website. These consist of multiple pages and sections.\n\n## Building Blocks\n\n### Content Management System (CMS)\nSoftware used to manage the creation and modification of digital content. Clients are typically granted access to their CMS to update content without requiring developer intervention.\n\n### Component\nA part of a website that is used multiple times. Components are designed to be responsive and reactive with their own unique behaviors. A modern website is essentially a collection of multiple components working in harmony."
  },
  {
    "id": "glossary-terminology",
    "title": "General Terminology",
    "content": "## Overview\nThis section contains standard industry terminology used across the Lumina ecosystem. \n\n*New terms are added regularly as our processes evolve.*"
  },
  {
    "id": "glossary",
    "title": "Glossary",
    "content": "## Key Terms\n**Architecture**: The fundamental structure of the system.\n**Data Flow**: The movement of information between modules.\n**Frontend**: The client-side application (Vue.js or React).\n**Backend**: Server-side logic and databases."
  },
  {
    "id": "software",
    "title": "Software",
    "content": "## Tools of the Trade\nLumina utilizes a curated stack of software to ensure seamless collaboration and high-quality output. \n\n### Creative Suite\n- **[Adobe Creative Cloud](/docs/software-adobe)**: Our standard for 2D, Video, and Motion.\n- **[Figma](/docs/software-figma)**: Central hub for UI/UX and design handoff.\n\n### Engineering & Interactive\n- **[Unity](/docs/software-unity)**: The engine for our 3D and interactive experiences.\n- **[VS Code](/docs/software-vscode)**: The recommended editor for all web and script development."
  },
  {
    "id": "software-3dsmax",
    "title": "3DS Max",
    "content": "## Installation\nLicenses are managed through the Autodesk Portal. Install via the **Autodesk Desktop App**.\n\n## Workflow\n- **Unit Scale**: Use Metric (Centimeters) for all Lumina projects.\n\n## Relevant Standards\n- **Modeling**: Follow the [Asset Standards](/docs/unity-project-standards) for scale and pivot points."
  },
  {
    "id": "software-blender",
    "title": "Blender",
    "content": "## Installation\nDownload the latest LTS version from [blender.org](https://www.blender.org/download/lts/).\n\n## Relevant Standards\n- **Exporting**: Use `.fbx` or `.glb` formats for Unity/Unreal integration."
  },
  {
    "id": "software-adobe",
    "title": "Adobe Creative Cloud",
    "content": "## Installation\nAll Lumina employees are entitled to a Creative Cloud Enterprise license. Install the **Creative Cloud Desktop App** to manage your software.\n\n## Preferred Versions\nTo ensure project compatibility, we standardize on the latest **Long-Term Support (LTS)** versions.\n- **Photoshop**: v25.0+\n- **After Effects**: v24.0+\n\n## Relevant Standards\n- **Motion Guidelines**: See the [Motion Team](/docs/team-motion) page.\n- **Asset Export**: Follow the [Asset Standards](/docs/unity-project-standards) for file naming."
  },
  {
    "id": "software-figma",
    "title": "Figma",
    "content": "## Access\nRequest access to the Lumina organization via the IT portal. You will be added to specific team projects (Vis, UX, or Dev).\n\n## Handoff Workflow\n1. **Design System**: Always use components from the [Lumina UI Library](https://figma.com/...)\n2. **Dev Mode**: Developers should use \"Dev Mode\" to inspect properties and export assets.\n\n## Relevant Standards\n- **Design System**: Refer to the [UI Components](/docs/components) reference."
  },
  {
    "id": "unity-development",
    "title": "Unity Development",
    "content": "## Overview\nThe Lumina Unity standards are designed to ensure that our game projects remain maintainable, performant, and collaborative across remote teams.\n\n## Navigation\n- **Project Organization**: Folder structures and Git setup.\n- **Asset Standards**: Naming and Prefab best practices.\n- **Coding Standards**: C# rules for Unity.\n- **Advanced Patterns**: Architecture and optimization."
  },
  {
    "id": "unity-advanced-patterns",
    "title": "Advanced Patterns",
    "content": "## ScriptableObject-Driven Architecture\nWe utilize ScriptableObjects (SOs) to decouple data from logic. This follows the **Data Flow** concepts discussed in our Core documentation.\n\n### Benefits\n- **Persistent Data**: Changes made to SOs in play mode persist after exiting.\n- **Reduced Dependencies**: Components talk to a shared \"GameEvent\" SO rather than finding each other via `FindObjectOfType`.\n\n## Optimization (The Golden Rules)\nTo maintain a steady 60 FPS, adhere to these technical standards:\n\n### 1. Draw Call Reduction\n- Use **GPU Instancing** for repetitive environmental objects.\n- Always use the **Sprite Packer** (for 2D) or **Texture Atlases** (for 3D).\n\n### 2. Memory Management\n- **Object Pooling**: For projectiles, particles, or enemies that spawn frequently, use a Pool pattern instead of `Instantiate` / `Destroy`.\n- **Coroutines vs Async**: Use `IEnumerator` for frame-tied delays; use `Task` (UniTask) for long-running non-Unity-API logic.\n\n### 3. Physics Optimization\n- Minimize the use of **Mesh Colliders**. Use primitive shapes (Box, Sphere) whenever possible.\n- Disable **Auto Sync Transforms** in Project Settings.\n\n## Technical Art Standards\n- **LOD Groups**: All static models must include Level of Detail groups.\n- **Occlusion Culling**: Static environments must be marked as \"Static\" and baked for culling."
  },
  {
    "id": "unity-coding-standards",
    "title": "C# Coding Standards",
    "content": "## C# Naming Conventions\nWe follow the standard Microsoft C# guidelines with specific Unity extensions.\n\n### General Rules\n- **PascalCase**: Classes, Methods, Public variables, and Properties.\n- **camelCase**: Local variables and Method arguments.\n- **_camelCase**: Private or Protected fields (e.g., `private int _health;`).\n\n## Member Access & Modifiers\nVisibility should be as restrictive as possible.\n- **Serialized Private**: Use `[SerializeField] private` instead of `public` for inspector access.\n- **Explicit Visibility**: Always define `private`, `public`, etc. (don't rely on defaults).\n\n## Unity Lifecycle Best Practices\nImproper use of lifecycle methods can lead to performance degradation.\n\n### 1. Update vs FixedUpdate\n- **Update**: For input handling and general frame-based logic.\n- **FixedUpdate**: For all physics calculations (`Rigidbody` movement).\n- **LateUpdate**: For camera following.\n\n### 2. GetComponent Caching\nNever call `GetComponent<T>()` inside `Update`. Always cache references in `Awake` or `Start`.\n```csharp\nprivate Rigidbody _rb;\n\nvoid Awake() {\n    _rb = GetComponent<Rigidbody>();\n}\n\nvoid FixedUpdate() {\n    _rb.AddForce(Vector3.up); // Correct\n}\n```\n\n### 3. Strings and Tags\nAvoid using string comparisons for tags or layers.\n- **Incorrect**: `if (other.tag == \"Player\")`\n- **Correct**: `if (other.CompareTag(\"Player\"))` (Allocates less memory)."
  },
  {
    "id": "unity-folder-structure",
    "title": "Project Organization",
    "content": "## Top-Level Root Structure\nUnity projects at Lumina must separate internal code from external plugins to avoid namespace collisions and ease version control management.\n\n```folder\nMyUnityProject/\n  Assets/\n    _Project/\n    Plugins/\n    Web3/\n  Packages/\n  ProjectSettings/\n  UserSettings/\n```\n\n### The /Assets/ Directory\nAll project assets must reside within a flat root structure inside `Assets/`:\n- **_Project/**: All internal game-specific assets (The underscore keeps it at the top).\n- **Plugins/**: Third-party assets from the Asset Store or external vendors.\n- **Web3/**: (Optional) SDKs related to decentralized infrastructure.\n\n## Internal /_Project/ Structure\nInside the `_Project/` folder, use the following categorical folders. This structure ensures that every team member knows exactly where to look for specific asset types.\n\n```folder\n_Project/\n  Animations/\n  Audio/\n  Code/\n    Scripts/\n    Shaders/\n  Editor/\n  Materials/\n  Models/\n  Prefabs/\n  Scenes/\n    Build/\n    Tests/\n  Settings/\n  Textures/\n```\n\n### 1. Code & Scripts\n- **/Scripts**: Main C# logic. Subfolders should match namespaces.\n- **/Shaders**: Custom HLSL or ShaderGraph assets.\n\n### 2. Visual Assets\n- **/Models**: FBX and OBJ files.\n- **/Textures**: Source PNG/TGA files.\n- **/Materials**: Material assets and physical materials.\n\n### 3. Engine Assets\n- **/Prefabs**: Reusable game objects.\n- **/Scenes**: Level files (categorized by Build vs Test).\n- **/Settings**: ScriptableObjects, URP Assets, and Input Actions.\n\n## Version Control (Git)\nAlways ensure a `.gitignore` specifically tailored for Unity is present in the root. \n- Use **Git LFS** for all Models, Textures, and Audio files.\n- Large binaries (>100MB) must never be committed without LFS tracking."
  },
  {
    "id": "unity-project-standards",
    "title": "Asset Standards",
    "content": "## Asset Naming Conventions\nConsistency in naming allows for automated batching scripts and easier searching. Use **PascalCase** for all names, with a designated prefix.\n\n### Prefix Registry\n| Category | Prefix | Example |\n| :--- | :--- | :--- |\n| **Prefab** | `PFB_` | `PFB_PlayerCharacter` |\n| **Material** | `MAT_` | `MAT_GlowBlue` |\n| **Texture** | `TEX_` | `TEX_Rock_Albedo` |\n| **Audio** | `SND_` | `SND_Explosion_Near` |\n| **Animation** | `ANI_` | `ANI_Walk_Loop` |\n| **Shader** | `SHD_` | `SHD_Water_Toon` |\n\n## Prefab Workflow\nNever edit root prefabs directly if they are meant to be reused with modifications.\n- **Prefab Variants**: Use variants for different types of the same base object (e.g., `PFB_Enemy_Fast` inherited from `PFB_Enemy_Base`).\n- **Unpack Prefabs**: Unpacking is strictly prohibited unless specifically approved. It breaks the link to source changes.\n\n## Scene Management\nLevels must be broken down into additive scenes to support collaborative editing:\n1. **Scene_Main**: Contains the Core game loop and lighting.\n2. **Scene_Environment**: Contains static geometry.\n3. **Scene_UI**: Contains the Canvas and Overlay elements.\n\nThis approach prevents merge conflicts in the binary `.unity` files."
  },
  {
    "id": "software-unreal",
    "title": "Unreal Engine",
    "content": "## Installation\nUse the **Epic Games Launcher** to install Unreal Engine. We standardize on **UE 5.3+** for new projects.\n\n## Project Setup\n- **Source Control**: Use Perforce (P4) or Git LFS.\n\n## Relevant Standards\n- **C++ Standards**: Follow the Unreal Engine [Coding Standard](https://docs.unrealengine.com/5.3/en-US/epic-cplusplus-coding-standard-for-unreal-engine/)."
  },
  {
    "id": "software-deadline",
    "title": "Deadline",
    "content": "## Setup\nInstall the **Deadline Client** on your workstation. Ensure the `Deadline Repository` path is correctly configured.\n\n## Submission\n1. **After Effects**: Use the Deadline submitter script.\n2. **3D Renders**: Use integrated submitters for 3DS Max or Blender."
  },
  {
    "id": "software-vscode",
    "title": "VS Code",
    "content": "## Extension Pack\nWe recommend:\n- **ESLint**: For JS/TS linting.\n- **Prettier**: For formatting.\n- **C# Dev Kit**: For Unity.\n\n## Relevant Standards\n- **Frontend Guide**: [Frontend Standards](/docs/frontend)\n- **Backend Guide**: [Backend Standards](/docs/backend-standards)"
  },
  {
    "id": "standards",
    "title": "Engineering Standards",
    "content": "## Code Standards\nStrict guidelines for Frontend and Backend development to ensure maintainability."
  },
  {
    "id": "360-viewer",
    "title": "360 Viewer",
    "content": "## Overview\nThe Lumina 360 Viewer is a specialized framework designed for rendering high-resolution panoramic environments with interactive hotspots. It is built on top of our **Real Time** rendering technology, supporting both WebGL and mobile platforms.\n\n## Key Features\n\n### 1. High-Resolution Panoramas\nSupports equirectangular textures up to 8K resolution. For performance optimization on web platforms, we utilize tile-based loading strategies.\n\n### 2. Interactive Hotspots\nHotspots can be placed anywhere in the 3D sphere to trigger:\n- **Navigation**: Jumping to another panoramic scene.\n- **Information**: Displaying localized [Tooltips]{!TIP: Use localized hotspots to prevent visual clutter} or modals.\n- **Media**: Playing audio or launching video overlays.\n\n### 3. Smooth Orchestration\nTransitions between nodes are handled via a specialized **Motion** engine to ensure user comfort and prevent \"simulator sickness\" in VR modes.\n\n## Implementation Guide\n\n### Component Setup\nImport the viewer into your **React** or **Vue.js** project:\n\n```tsx\nimport { ThreeSixtyViewer } from '@lumina/viewer-360';\n\nconst MyEnvironment = () => (\n  <ThreeSixtyViewer\n    source=\"/assets/panos/office-lobby.jpg\"\n    hotspots={lobbyHotspots}\n    fov={75}\n  />\n);\n```\n\n### Hotspot Definition (Props)\n```props\n[\n  {\n    \"name\": \"id\",\n    \"type\": \"string\",\n    \"required\": true,\n    \"description\": \"Unique ID for the hotspot.\"\n  },\n  {\n    \"name\": \"position\",\n    \"type\": \"object\",\n    \"description\": \"Vector3 coordinates (x, y, z) in the sphere.\"\n  },\n  {\n    \"name\": \"onActivate\",\n    \"type\": \"function\",\n    \"description\": \"Callback when the user clicks/taps the hotspot.\"\n  }\n]\n```\n\n## Best Practices\n\n### Asset Optimization\n- **Format**: Use `.jpg` for base panoramas to balance quality and load time.\n- **Size**: Always provide a low-res thumbnail for the initial **Data Flow** while the high-res texture loads in the background.\n\n### UI Consistency\nEnsure hotspot icons follow the **Design System** standards for scale and contrast. Refer to the [UI Components](/docs/components) section for standardized icon assets."
  },
  {
    "id": "design-system",
    "title": "Design System",
    "content": "## Overview\nThe Lumina Design System is a collection of reusable components, guided by clear standards, that can be assembled together to build any number of applications.\n\n## Goals\n1. **Consistency**: Create a uniform experience across all products.\n2. **Efficiency**: Reduce development time by reusing components.\n3. **Accessibility**: Ensure all users can use our products."
  },
  {
    "id": "components",
    "title": "UI Components",
    "content": "## Component Library\nThis library serves as a reference for all available UI components. Each component page details its props, usage variations, and accessibility notes.\n\n## Usage\nImport components from `@lumina/ui`.\n```tsx\nimport { Button, Input } from '@lumina/ui';\n```"
  },
  {
    "id": "buttons",
    "title": "Buttons",
    "content": "## Overview\nButtons allow users to take actions, and make choices, with a single tap.\n\n## Variants\n- **Primary**: Use for the main action in a section.\n- **Secondary**: Use for alternative actions.\n- **Ghost**: Use for less prominent actions, often in toolbars.\n\n## Code Example\n```tsx\n<Button variant=\"primary\" onClick={handleClick}>\n  Save Changes\n</Button>\n```"
  },
  {
    "id": "inputs",
    "title": "Inputs & Forms",
    "content": "## Text Fields\nText fields allow users to enter text into a UI. They typically appear in forms and dialogs.\n\n## Validation\nInputs should provide real-time validation feedback.\n- **Success**: Green border.\n- **Error**: Red border with helper text.\n\n## Accessibility\nAlways include a `<label>` for every input."
  },
  {
    "id": "principles",
    "title": "Design Principles",
    "content": "## 1. Clarity\nContent should be clear and concise. Use simple language and avoid jargon where possible.\n\n## 2. Efficiency\nStreamline workflows. The interface should help users achieve their goals with minimal friction.\n\n## 3. Consistency\nSimilar things should look and behave similarly. Follow the patterns defined in the Components section."
  },
  {
    "id": "frontend",
    "title": "Frontend Standards",
    "content": "## UI Engineering\nOur frontend stack is agnostic but opinionated. Whether you use Vue.js or React, we have specific guidelines."
  },
  {
    "id": "react-standards",
    "title": "React Standards",
    "content": "## Hooks Usage\nCustom hooks should be used to abstract logic. React components should remain presentational."
  },
  {
    "id": "vue-js",
    "title": "Vue.js Standards",
    "content": "## Component Structure\nIn Vue.js, use single-file components. Ensure you follow the Naming Conventions outlined in the Frontend section.\n\n## State Management\nUse Pinia for global state. Avoid prop drilling where possible. Refer to Data Flow for best practices."
  },
  {
    "id": "api-guidelines",
    "title": "API Guidelines",
    "content": "## RESTful Practices\nAll endpoints must return JSON. Error codes should follow standard HTTP status codes. See the Backend section for implementation details."
  },
  {
    "id": "backend-standards",
    "title": "Backend Standards",
    "content": "## C# & .NET\nWe use .NET 8 for all new services. Ensure dependency injection is used throughout the Architecture."
  },
  {
    "id": "mobile",
    "title": "Mobile Development",
    "content": "## React Native\nBuilding for iOS and Android with React Native."
  },
  {
    "id": "security",
    "title": "Security Protocols",
    "content": "## Auth\nOAuth2 and JWT standards."
  },
  {
    "id": "testing",
    "title": "Testing Frameworks",
    "content": "## Unit Tests\nJest and Vitest guidelines."
  }
];