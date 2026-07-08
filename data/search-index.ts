export const searchIndex = [
  {
    "id": "community",
    "title": "Community",
    "content": "Welcome to the Lumina community section. This area contains everything you need to help grow our knowledge base.\r\n\r\nYou can find detailed instructions on how to [add or move documentation](/docs/contributing) in our contributing guide, or explore our [Markdown guidance](/docs/markdown-guidance-overview) for technical formatting standards."
  },
  {
    "id": "markdown-showcase-interactive",
    "title": "Interactive Features",
    "content": "## Block Callouts (Admonitions)\r\nUse block callouts for highlighting important information. We support five distinct types.\r\n\r\n> [!NOTE]\r\n> This is a standard note. It's perfect for neutral, supplementary information.\r\n\r\n> [!TIP]\r\n> This is a tip! Use it to suggest better workflows or shortcuts.\r\n\r\n> [!IMPORTANT]\r\n> This indicates critical information that users must not miss.\r\n\r\n> [!WARNING]\r\n> Use warnings to inform users of potential pitfalls or \"gotchas\".\r\n\r\n> [!CAUTION]\r\n> Use caution for actions that might result in data loss or system failure.\r\n\r\n## Inline Callouts (Tooltips)\r\nHover over the underlined text to see supplementary information without interrupting the reading flow.\r\n\r\n- Check the [deployment strategy]{!IMPORTANT: Always use blue-green deployments for production to ensure zero downtime} before proceeding.\r\n- The [state management]{!TIP: We recommend using Pinia over Vuex for all new projects} should be centralized.\r\n- Review [lifecycle methods]{!NOTE: C# scripts use Awake() and Start() for initialization} in Unity.\r\n- Beware of [recursion]{!WARNING: Infinite recursion will lead to a stack overflow} in your logic.\r\n- Avoid [hard resets]{!CAUTION: Hard resetting a branch will delete all uncommitted changes} unless necessary.\r\n\r\n## Tabbed Content\r\nTabs are perfect for showing multiple ways to do something, like different languages or platforms.\r\n\r\n```tabs\r\n[React]\r\nUse standard hooks for state management.\r\n```tsx\r\nconst [state, setState] = useState(0);\r\n```\r\n\r\n[Vue.js]\r\nUse the composition API with `ref` or `reactive`.\r\n```javascript\r\nconst state = ref(0);\r\n```\r\n```\r\n\r\n## Mermaid Diagrams\r\nLumina renders Mermaid syntax into sharp, themed SVG diagrams.\r\n\r\n### Flowchart\r\n```mermaid\r\ngraph TD\r\n  A[User Action] --> B{Valid?}\r\n  B -->|Yes| C[Process Update]\r\n  B -->|No| D[Show Error]\r\n  C --> E[Sync State]\r\n  E --> F[Update View]\r\n  F --> G[End]\r\n```\r\n\r\n### Sequence Diagram\r\nPerfect for documenting API calls or multi-actor interactions.\r\n\r\n```mermaid\r\nsequenceDiagram\r\n    participant Client\r\n    participant API\r\n    participant DB\r\n    Client->>API: GET /v1/user/profile\r\n    API->>DB: Fetch user metadata\r\n    DB-->>API: User Data (JSON)\r\n    API-->>Client: 200 OK (Profile Data)\r\n```\r\n\r\n### Gantt Chart\r\nVisualizing project timelines and roadmaps directly in docs.\r\n\r\n```mermaid\r\ngantt\r\n    title Lumina Platform Roadmap\r\n    dateFormat  YYYY-MM-DD\r\n    section Core Development\r\n    Markdown Engine    :a1, 2023-10-01, 30d\r\n    Auto-Linker        :after a1, 20d\r\n    section Interactive Features\r\n    Mermaid Support    :2023-11-15, 15d\r\n    Tabbed Content     :12d\r\n```"
  },
  {
    "id": "markdown-showcase-media",
    "title": "Media & Visuals",
    "content": "## Images\r\nLumina handles standard Markdown images with automatic figure wrapping and alt-text captions.\r\n\r\n![A scenic mountain view](https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200)\r\n\r\n## Videos\r\nLumina supports video embedding with standard controls. Simply point to a direct video link.\r\n\r\n![Lumina Platform Demo](https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4)\r\n\r\n## Figure Handling\r\nNote how both images and videos are wrapped in a `figure` tag with a caption pulled from the alt-text. On hover, a type badge appears in the top right corner."
  },
  {
    "id": "markdown-showcase-overview",
    "title": "Showcase Overview",
    "content": "Welcome to the Lumina Markdown Showcase. This document demonstrates our engine's ability to handle standard GFM (GitHub Flavored Markdown) alongside our specialized technical extensions.\r\n\r\n## 1. Typography\r\nDocumentation relies on visual hierarchy and emphasis to guide the reader through complex technical specifications.\r\n\r\n### Text Emphasis\r\n- **Bold Text**: Use `**text**` to create strong emphasis.\r\n- *Italic Text*: Use `*text*` or `_text_` for subtle emphasis or terms.\r\n- **_Combined Emphasis_**: Nested styles like `**_text_**` are fully supported.\r\n- ~~Strikethrough~~: Use `~~text~~` to indicate deprecated or removed content.\r\n\r\n### Inline Code\r\nUse backticks to denote `const variables = \"inline\";` or shell commands like `npm install`. This provides a clear visual distinction from standard prose.\r\n\r\n\r\n## 2. Lists & Hierarchy\r\nStructured data is essential for step-by-step guides and feature breakdowns.\r\n\r\n### Unordered Lists\r\n- **Main Category**\r\n  - Sub-category for deep nesting\r\n    - Tertiary levels for extreme detail\r\n  - Back to the second level\r\n- Another top-level item\r\n\r\n### Ordered Lists (Steps)\r\n1. **Prepare Environment**: Ensure all prerequisites are met.\r\n2. **Execute Command**: Run the installation script.\r\n3. **Verify Status**: Check the output for success logs.\r\n   1. *Optional*: Run the extended test suite.\r\n   2. *Optional*: Synchronize with the remote registry.\r\n\r\n\r\n## 3. Hyperlinks & Navigation\r\nLumina handles links in two distinct ways to maximize efficiency and control.\r\n\r\n### Auto-linking (Wiki-style)\r\nLumina scans your text for known terms from the **Glossary** or **Architecture** documentation. If a term matches a page title in our manifest, it is automatically transformed into a smart link without manual tagging.\r\n\r\n### Manual Hyperlinks\r\nStandard Markdown links allow you to point to specific resources or external sites directly within your prose. \r\n\r\nYou can create [links within text](https://google.com) easily.\r\n- **Internal Manual**: [View Installation Guide](/docs/installation)\r\n- **External Resource**: [GitHub Repository](https://github.com) (Opens in a new tab)\r\n\r\n\r\n## 4. Blockquotes\r\nUse blockquotes to pull out specific quotes or create manual callouts for legacy content.\r\n\r\n> \"Lumina represents a shift in how engineering teams manage knowledge, moving from static files to a truly interconnected knowledge graph.\"\r\n> — *Engineering Lead at Lumina*\r\n\r\n> This is a multi-line blockquote.\r\n> It maintains its vertical border and styling across line breaks, ensuring that large chunks of quoted text are clearly differentiated from the main content."
  },
  {
    "id": "markdown-showcase-technical",
    "title": "Technical Reference",
    "content": "## Interactive Props Table\r\nLumina provides a structured way to document components or API parameters. Hover over the types to see their unique color coding.\r\n\r\n```props\r\n[\r\n  { \r\n    \"name\": \"id\", \r\n    \"type\": \"string\", \r\n    \"required\": true, \r\n    \"description\": \"Unique identifier for the element.\" \r\n  },\r\n  { \r\n    \"name\": \"count\", \r\n    \"type\": \"number\", \r\n    \"default\": 0, \r\n    \"description\": \"The number of items to display.\" \r\n  },\r\n  { \r\n    \"name\": \"isVisible\", \r\n    \"type\": \"boolean\", \r\n    \"default\": true, \r\n    \"description\": \"Whether the component is rendered to the DOM.\" \r\n  },\r\n  { \r\n    \"name\": \"config\", \r\n    \"type\": \"object\", \r\n    \"description\": \"A nested configuration object for advanced settings.\" \r\n  },\r\n  { \r\n    \"name\": \"items\", \r\n    \"type\": \"array\", \r\n    \"description\": \"A list of strings to be rendered as children.\" \r\n  },\r\n  { \r\n    \"name\": \"onClick\", \r\n    \"type\": \"function\", \r\n    \"description\": \"Callback triggered when the user interacts with the component.\" \r\n  }\r\n]\r\n```\r\n\r\n## Advanced Code Blocks\r\nLumina supports syntax highlighting and special blocks like the folder structure visualizer.\r\n\r\n### Folder Structure\r\n```folder\r\nProjectRoot/\r\n  src/\r\n    components/\r\n      Button.tsx\r\n    services/\r\n      DocService.ts\r\n    App.tsx\r\n```\r\n\r\n### Standard Code Blocks\r\n```typescript\r\ninterface User {\r\n  id: string;\r\n  name: string;\r\n}\r\n\r\nconst greet = (user: User) => {\r\n  console.log(`Hello, ${user.name}!`);\r\n};\r\n```"
  },
  {
    "id": "contributing",
    "title": "Contributing",
    "content": "## Overview\r\nLumina is designed to be a living knowledge base. Contributions are not limited to code; maintaining an accurate, well-organized hierarchy of documentation is just as vital. This guide covers how to manage the content structure.\r\n\r\n## 1. Adding a New Page\r\n\r\n### Manual Creation (File-Based)\r\n1. **Create the File**: Add a new `.md` file in the appropriate directory under `public/docs/`.\r\n2. **Add Frontmatter**: Every page must start with a YAML block (see [Frontmatter Guide](#frontmatter-reference) below).\r\n3. **Register the Doc**: Open `src/data/docs.ts` and add an entry to the `docRegistry` array. This ensures the search engine and auto-linker can find your page.\r\n4. **Update Navigation**: Add the page's `id` to the `navigationTree` in `src/data/docs.ts` to make it appear in the sidebar.\r\n\r\n### Using the Structure Manager\r\nFor a more visual approach, use the **Structure Manager** tool within the app:\r\n1. Click the **Settings/Gear icon** at the top of the sidebar.\r\n2. Select **\"Create New\"**.\r\n3. Choose between a **Page** or a **Folder**.\r\n4. Enter the title and select the parent location. \r\n*Note: In the development environment, this tool simulates the changes; for persistence, manual file updates are required.*\r\n\r\n## 2. Modifying Content\r\n\r\n### Using the Lumina Editor\r\n1. Navigate to the page you wish to edit.\r\n2. Click the **Edit this page** (Pencil icon) in the bottom-right Table of Contents panel.\r\n3. Use the **Write** tab for Markdown and the **Preview** tab to see real-time rendering.\r\n4. Use the **Wizards** in the toolbar to quickly insert complex elements like Mermaid diagrams or Folder trees.\r\n\r\n### Manual File Edits\r\nFor bulk changes or complex restructuring, you can edit the `.md` files directly in your IDE. The app will automatically pick up changes to the file content, though changes to the `id` or `title` will require an update to `src/data/docs.ts`.\r\n\r\n## 3. Organizing Folders & Hierarchy\r\n\r\n### Creating Folders\r\nFolders are used to group related documents. \r\n- **Physical Folders**: Create a directory in `public/docs/`. It is recommended to add an `index.md` in the new folder to act as the \"Category Home\".\r\n- **Logical Grouping**: Update the `navigationTree` in `src/data/docs.ts`. You can nest `children` arrays infinitely to create a deep hierarchy.\r\n\r\n### Moving Items\r\nTo move a page:\r\n1. Relocate the `.md` file to the new directory.\r\n2. Update the `fileName` property in the `docRegistry`.\r\n3. Move the item's entry in the `navigationTree` to its new parent node.\r\n*Tip: Use the **Structure Manager** (Move Item tab) to visualize where the item should live before making manual file moves.*\r\n\r\n## Frontmatter Reference\r\nAll `.md` files must include the following metadata at the very top:\r\n\r\n```yaml\r\n---\r\ntitle: Page Display Name\r\nid: unique-url-slug\r\ncategory: Group Name (e.g., Standards)\r\nsummary: A one-sentence description for search results.\r\nicon: LucideIconName (Optional)\r\ncolor: BrandColor (Optional: blue, emerald, rose, etc.)\r\ntags: [tag1, tag2] (Optional)\r\npinned: true (Optional: shows on homepage)\r\n---\r\n```"
  },
  {
    "id": "core-concepts",
    "title": "Core Concepts",
    "content": "## Deep Dive\r\nUnderstand the underlying Architecture and patterns that power the system."
  },
  {
    "id": "analytics",
    "title": "Analytics Integration",
    "content": "## Tracking\r\nEvent schema definition."
  },
  {
    "id": "architecture",
    "title": "Architecture",
    "content": "## System Overview\r\nThe system follows a microservices Architecture. It relies heavily on strict Data Flow patterns to ensure consistency.\r\n\r\n## Modules\r\nKey modules include the Auth Service, the Payment Gateway, and the Notification Engine. All modules adhere to our API Guidelines."
  },
  {
    "id": "cloud",
    "title": "Cloud Infrastructure",
    "content": "## AWS\r\nTerraform modules."
  },
  {
    "id": "data-flow",
    "title": "Data Flow",
    "content": "## Unidirectional Flow\r\nWe strictly enforce unidirectional Data Flow. This is similar to how React handles state, preventing race conditions."
  },
  {
    "id": "database",
    "title": "Database Schema",
    "content": "## SQL Standards\r\nNaming conventions for tables."
  },
  {
    "id": "deployment",
    "title": "Deployment Strategies",
    "content": "## CI/CD\r\nAutomated pipelines."
  },
  {
    "id": "getting-started",
    "title": "Getting Started",
    "content": "This section guides you through the initial setup and philosophy of Lumina. We recommend reading the Introduction first.\r\n\r\n## Contents\r\n- Introduction\r\n- Installation"
  },
  {
    "id": "team-dev",
    "title": "Development",
    "content": "## Team Overview\r\nThe Development team builds the core infrastructure and interactive experiences. We value clean code, unidirectional data flow, and high-performance rendering.\r\n\r\n## Members\r\n- **John Developer** — Senior Engineer\r\n- **Li Wei** — Fullstack Developer\r\n- **Raj Patel** — Unity Developer\r\n\r\n## Key Guidance\r\n- **Web Standards**: Review our [Vue.js Standards](/docs/vue-js) and [React Standards](/docs/react-standards).\r\n- **Unity Engineering**: See the [C# Coding Standards](/docs/unity-coding-standards).\r\n- **API Implementation**: Follow the [API Guidelines](/docs/api-guidelines)."
  },
  {
    "id": "team-motion",
    "title": "Motion & Animation",
    "content": "## Team Overview\r\nThe Motion team brings static designs to life. We focus on cinematic storytelling, interface micro-interactions, and high-fidelity 3D animations.\r\n\r\n## Members\r\n- **James Vance** — Motion Lead\r\n- **Elena Rodriguez** — 3D Generalist\r\n- **Toby Miller** — Animator\r\n\r\n## Key Guidance\r\n- **Software**: We primarily use [Adobe Creative Cloud](/docs/software-adobe) (After Effects) and [Unity](/docs/software-unity).\r\n- **Unity Animation**: Refer to our [Advanced Patterns](/docs/unity-advanced-patterns) for optimization techniques."
  },
  {
    "id": "team-ux",
    "title": "User Experience",
    "content": "## Team Overview\r\nThe UX team ensures that our products are usable, accessible, and delightful. We conduct research, build prototypes, and define the user journey from discovery to completion.\r\n\r\n## Members\r\n- **Sasha Ivanov** — UX Lead\r\n- **Chloe Baker** — UX Researcher\r\n- **Daniel Kim** — Interaction Designer\r\n\r\n## Key Guidance\r\n- **Process**: Our workflow is documented in the [Project Lifecycle](/docs/glossary-lifecycle).\r\n- **Prototyping**: We primarily use [Figma](/docs/software-figma) for wireframing and interactive mocks."
  },
  {
    "id": "team-vis",
    "title": "Visual Design",
    "content": "## Team Overview\r\nThe Visual Design team at Lumina is responsible for the aesthetic identity and brand consistency across all digital and physical touchpoints. We transform complex concepts into intuitive visual narratives.\r\n\r\n## Members\r\n- **Alex Rivers** — Creative Director\r\n- **Sarah Chen** — Lead UI Designer\r\n- **Morgan Smith** — Senior Visual Designer\r\n\r\n## Key Guidance\r\n- **Design System**: Explore our [Principles](/docs/principles) and [UI Components](/docs/components).\r\n- **Asset Standards**: Follow the [Naming Conventions](/docs/unity-project-standards) for production files."
  },
  {
    "id": "comprehensive-guide",
    "title": "The Comprehensive Guide to Lumina",
    "content": "## 1. Introduction to Orchestration\r\nWelcome to the most detailed guide in the Lumina ecosystem. This document is designed to test every facet of our rendering engine, from the high-contrast typography in dark mode to the granular tracking of the Table of Contents.\r\n\r\nIn this section, we explore how documentation is no longer a static asset but a dynamic data structure. When we talk about **Architecture**, we aren't just discussing servers; we are discussing the flow of information across the **Frontend** and **Backend**.\r\n\r\n### 1.1 The Core Philosophy\r\nOur philosophy is built on three pillars: Interconnectivity, Discoverability, and Performance. By using an **Auto-Linker**, we remove the manual burden of cross-referencing.\r\n\r\n### 1.2 Prerequisites for Advanced Users\r\nBefore diving into the complex **Deployment** strategies discussed in Section 4, ensure you have a firm grasp on the **Installation** basics.\r\n\r\n## 2. Architecture Deep Dive\r\nThe Lumina engine relies on a modular architecture that separates concerns between content parsing and UI rendering.\r\n\r\n### 2.1 The Parsing Pipeline\r\nThe pipeline begins by fetching raw Markdown from the edge. We use a custom regular expression engine to identify metadata and section boundaries.\r\n\r\n#### 2.1.1 Frontmatter Extraction\r\nFrontmatter is the \"brain\" of the document. It dictates the **Security** protocols and tags used for discovery.\r\n\r\n#### 2.1.2 Section Partitioning\r\nEach `##` header generates a new scrollable section. This is critical for the **Reading Progress Bar** accuracy.\r\n\r\n### 2.2 Data Consistency Patterns\r\nMaintaining a single source of truth is vital. We utilize unidirectional **Data Flow** to ensure that when a title changes in the registry, it propagates everywhere.\r\n\r\n## 3. Interconnectivity & Auto-linking\r\nThe \"Wikipedia-style\" links are what make Lumina unique. \r\n\r\n### 3.1 Regular Expression Logic\r\nThe linker scans text for terms found in the **Glossary**. It avoids recursive loops by checking the current document ID against the target ID.\r\n\r\n### 3.2 Performance Optimization\r\nScanning a 10,000-word document for links can be expensive. We use memoization and deferred execution to keep the **Vue.js** and **React** components responsive.\r\n\r\n#### 3.2.1 Text Splitting Strategies\r\nBy splitting text into parts based on a generated pattern, we can inject `<Link>` components without re-rendering the entire paragraph.\r\n\r\n## 4. Deployment Workflows\r\nMoving documentation from local dev to production should be seamless.\r\n\r\n### 4.1 CI/CD Pipelines\r\nOur GitHub Actions workflow automatically triggers a rebuild of the **Search Index** every time a PR is merged.\r\n\r\n### 4.2 Environment Parity\r\nIt is essential that the **Cloud Infrastructure** mirrors the local environment to avoid \"it works on my machine\" syndromes.\r\n\r\n#### 4.2.1 Terraform Modules\r\nWe provide pre-built Terraform modules for AWS and Azure.\r\n\r\n#### 4.2.2 Containerization\r\nDockerizing the documentation site allows for offline access in restricted environments, effectively a **Mobile Development** approach for desktop browsers.\r\n\r\n## 5. Security & Governance\r\nAs your documentation grows, so does the need for strict controls.\r\n\r\n### 5.1 Authentication Protocols\r\nWe support OAuth2 and JWT. Every edit made in the **DocEditor** is attributed to a verified user.\r\n\r\n### 5.2 Permission Scoping\r\nNot all docs should be public. Some are restricted to the **Core Concepts** team.\r\n\r\n## 6. Advanced Styling & Focus Mode\r\nReading long docs like this one can be tiring. This is why we introduced **Focus Mode**.\r\n\r\n### 6.1 Typography Standards\r\nWe follow the **Design System** principles: Clarity, Efficiency, and Consistency.\r\n\r\n### 6.2 Visual Hierarchy\r\nUsing H2, H3, and H4 headers allows for a clear mental map of the content. Note how the **Table of Contents** on the right handles this deep nesting.\r\n\r\n## 7. Conclusion & Next Steps\r\nYou have reached the end of this comprehensive guide. Your **Reading Progress Bar** should now be at 100%.\r\n\r\nFrom here, we recommend exploring:\r\n- **API Guidelines** for technical integration.\r\n- **Testing Frameworks** to ensure document integrity.\r\n- **Analytics Integration** to track which sections users find most useful.\r\n\r\nThank you for building with Lumina."
  },
  {
    "id": "demo-hierarchy",
    "title": "Hierarchy Feature Demo",
    "content": "## Global Configuration\r\nThis section (H2) represents a high-level topic. In the Lumina renderer, H2 headers create distinct, navigable sections with their own anchor links.\r\n\r\n### Environment Variables\r\nThis subsection (H3) dives deeper into the configuration. It is rendered within the \"Global Configuration\" block but appears indented in the Table of Contents on the right.\r\n\r\n#### .env.local\r\nSpecific details about local overrides (H4). These headers are useful for listing specific parameters or deep-dive details without breaking the flow of the main section.\r\n\r\n#### .env.production\r\nSpecific details about production builds (H4). Note how the Table of Contents tracks your scroll position even for these smaller headers.\r\n\r\n### API Keys\r\nAnother H3 subsection. It helps visually separate distinct topics within the same parent section.\r\n\r\n## Module Configuration\r\nA second H2 header to demonstrate the separation of major sections.\r\n\r\n### Authentication Module\r\nThe authentication module handles user sessions.\r\n\r\n#### JWT Tokens\r\nDetails about token expiration and rotation.\r\n\r\n#### OAuth Providers\r\nSupported providers include Google, GitHub, and Microsoft.\r\n\r\n### Database Module\r\nThe database module manages connections and pooling.\r\n\r\n## Advanced Styling\r\nWe can also nest things deeply to test the layout engine.\r\n\r\n### Typography\r\nTypography is handled by the `Inter` font family.\r\n\r\n#### Headings\r\nHeadings use the `text-slate-900` color.\r\n\r\n#### Paragraphs\r\nParagraphs use `text-slate-600` for better readability."
  },
  {
    "id": "how-to-use",
    "title": "How to Use",
    "content": "## Navigation & Discovery\r\nLumina is designed for speed and interconnectivity. Here is how you can find what you need quickly.\r\n\r\n### Global Search\r\nPress `Cmd + K` (Mac) or `Ctrl + K` (Windows) at any time to open the global search modal. You can search for page titles, specific sections, or tags.\r\n\r\n### Intelligent Sidebar\r\nThe sidebar on the left reflects the project hierarchy.\r\n- **Root Sections**: Use the top navigation bar to switch between major areas like *Software* or *Standards*.\r\n- **Sub-folders**: Click the chevron icons to expand or collapse nested documentation.\r\n\r\n## Reading Features\r\nDocumentation in Lumina is more than just static text.\r\n\r\n### The Auto-Linker\r\nLumina automatically identifies key technical terms. If you see a term that looks like a button (e.g., **Architecture** or **Data Flow**), clicking it will take you directly to its definition or source documentation.\r\n\r\n### Table of Contents (TOC)\r\nOn larger screens, the right-hand panel shows the current page's structure.\r\n- **Scroll Tracking**: The TOC automatically highlights the section you are currently reading.\r\n- **Deep Anchors**: Click any heading in the TOC to jump directly to that section.\r\n\r\n## Contributing Content\r\nLumina is built for the community.\r\n\r\n### Live Editor\r\nEvery page has an **Edit this page** button at the bottom of the TOC. This opens our visual Markdown editor, featuring:\r\n- **Real-time Preview**: See how your documentation looks as you type.\r\n- **Content Wizards**: Use the toolbar to insert complex elements like [Mermaid diagrams](/docs/markdown-guidance-interactive) or [Props Tables](/docs/markdown-guidance-technical) without writing JSON manually.\r\n\r\n### Prototyping Structure\r\nUse the **Structure Manager** (gear icon in the sidebar) to experiment with moving pages or creating new folder hierarchies. Note that in this environment, physical file changes must still be committed to the repository."
  },
  {
    "id": "installation",
    "title": "Installation",
    "content": "## Prerequisites\r\nBefore starting, ensure you have Node.js installed. You will also need a basic understanding of Architecture concepts.\r\n\r\n## Quick Setup\r\nRun `npm install @lumina/core` to get started. This will pull in all necessary dependencies for the Frontend and Backend."
  },
  {
    "id": "introduction",
    "title": "Introduction",
    "content": "## Welcome to Lumina\r\nLumina is a next-generation documentation platform designed to make technical knowledge accessible. Unlike traditional static site generators, Lumina features an intelligent Auto-Linker that connects concepts automatically.\r\n\r\n## Philosophy\r\nWe believe that documentation should be living. When you read about Data Flow, you should be able to instantly jump to the definition of API Guidelines without manual linking."
  },
  {
    "id": "reference",
    "title": "Reference",
    "content": "## About\r\nGlossary and other reference materials."
  },
  {
    "id": "glossary",
    "title": "Glossary",
    "content": "## Key Terms\r\n**Architecture**: The fundamental structure of the system.\r\n**Data Flow**: The movement of information between modules.\r\n**Frontend**: The client-side application (Vue.js or React).\r\n**Backend**: Server-side logic and databases."
  },
  {
    "id": "glossary-data-viz",
    "title": "Data & Visualization",
    "content": "Modern digital experiences rely on how data is fetched and how pixels are drawn on the screen.\r\n\r\n## Data Set Types\r\n\r\n### Live Data\r\nData is fetched as often as the source refreshes. The viewer automatically updates this information without user interaction.\r\n\r\n### Semi-Live Data\r\nData is fetched upon accessing the viewer. The viewer may allow manual refreshes, but this requires the user to trigger the update.\r\n\r\n### Static / Historical Data\r\nInformation is fed into the viewer during production and never refreshed from the source. To update this, the viewer needs to be re-issued with a new data package.\r\n\r\n### Non-Numerical Data\r\nData represented in complex formats such as 3D models, technical drawings, or video assets rather than standard strings or numbers.\r\n\r\n## Rendering Technologies\r\n\r\n### Real Time\r\nFrames are rendered on demand as the application is running (e.g., Unity, WebGL). This allows for dynamic interaction and perspective changes.\r\n\r\n### Pre-Rendered\r\nFrames are rendered ahead of time for playback in the future. This provides the highest possible visual fidelity but zero dynamic interaction with the camera or scene (e.g., standard Video)."
  },
  {
    "id": "glossary-lifecycle",
    "title": "Project Lifecycle",
    "content": "Effective project delivery relies on distinct phases of verification. This guide outlines how products move from initial prototyping to final client delivery.\r\n\r\n## Quality Assurance (QA) Phases\r\n\r\n### 1. Pre Alpha or Prototyping (Developer)\r\nTesting a particular function within the application. For example, testing that a CMS is hooked up correctly and information is being passed through. \r\n- **State**: Likely to have lots of bugs.\r\n- **UI**: Minimal or non-existent.\r\n- **Audience**: Internal developers.\r\n\r\n### 2. Alpha (Developer/UX) — 75-90% Complete\r\nInternal testing to check the application flow. This serves as a functional test where behaviors can be validated.\r\n- **State**: Mostly complete functionality.\r\n- **UI**: Work in Progress (WIP) but representative of the final look and feel.\r\n- **Audience**: Another developer and a UX designer.\r\n\r\n### 3. Beta (Core Team) — 90-95% Complete\r\nInternal testing where QA is performed across the whole application. UI and behaviors should mimic the design as closely as possible.\r\n- **Audience**: Developer, UX, and Creative lead.\r\n- **Action**: Issues are flagged and assigned to specific teams for resolution.\r\n\r\n### 4. Release Candidate (Client Review) — 95-100% Complete\r\nThe application is ready for client feedback. Internally, the team agrees the product is \"complete\" pending final client sign-off.\r\n- **Action**: Final bug-fixes based on client feedback.\r\n\r\n## Delivery & Handover\r\n\r\n### Release (Handover) — 100% Complete\r\nThe application is delivered to the client and they sign off on the delivery. \r\n- **Post-Handover**: Responsibility transitions to the long-term support specified in the SOW (Statement of Work).\r\n- **Scheduled Updates**: Content changes for specific dates may already be programmed into the system."
  },
  {
    "id": "glossary-platforms",
    "title": "Platforms & Components",
    "content": "This section defines the types of platforms we build and the atomic components used to assemble them.\r\n\r\n## Site & Platform Types\r\n\r\n### Holding Page\r\nA single-page website informing the user of an upcoming website or event. Content does not scroll or develop further past a single page view.\r\n\r\n### One-Pager\r\nA single-page website typically consisting of around 5 distinct components. It does not include additional sub-pages or navigation tabs.\r\n\r\n### SharePoint Site\r\nA website built using the SharePoint infrastructure as its CMS and hosting platform. These sites are made up of multiple components and sections. Cost and development time are dependent on the number of unique designs required.\r\n\r\n### Microsite\r\nA small website designed to deliver specific information, often working as a supplement to a primary website. These consist of multiple pages and sections.\r\n\r\n## Building Blocks\r\n\r\n### Content Management System (CMS)\r\nSoftware used to manage the creation and modification of digital content. Clients are typically granted access to their CMS to update content without requiring developer intervention.\r\n\r\n### Component\r\nA part of a website that is used multiple times. Components are designed to be responsive and reactive with their own unique behaviors. A modern website is essentially a collection of multiple components working in harmony."
  },
  {
    "id": "glossary-terminology",
    "title": "General Terminology",
    "content": "## Overview\r\nThis section contains standard industry terminology used across the Lumina ecosystem. \r\n\r\n*New terms are added regularly as our processes evolve.*"
  },
  {
    "id": "software",
    "title": "Software",
    "content": "## Tools of the Trade\r\nLumina utilizes a curated stack of software to ensure seamless collaboration and high-quality output. \r\n\r\n### Creative Suite\r\n- **[Adobe Creative Cloud](/docs/software-adobe)**: Our standard for 2D, Video, and Motion.\r\n- **[Figma](/docs/software-figma)**: Central hub for UI/UX and design handoff.\r\n\r\n### Engineering & Interactive\r\n- **[Unity](/docs/software-unity)**: The engine for our 3D and interactive experiences.\r\n- **[VS Code](/docs/software-vscode)**: The recommended editor for all web and script development."
  },
  {
    "id": "software-3dsmax",
    "title": "3DS Max",
    "content": "## Installation\r\nLicenses are managed through the Autodesk Portal. Install via the **Autodesk Desktop App**.\r\n\r\n## Workflow\r\n- **Unit Scale**: Use Metric (Centimeters) for all Lumina projects.\r\n\r\n## Relevant Standards\r\n- **Modeling**: Follow the [Asset Standards](/docs/unity-project-standards) for scale and pivot points."
  },
  {
    "id": "software-blender",
    "title": "Blender",
    "content": "## Installation\r\nDownload the latest LTS version from [blender.org](https://www.blender.org/download/lts/).\r\n\r\n## Relevant Standards\r\n- **Exporting**: Use `.fbx` or `.glb` formats for Unity/Unreal integration."
  },
  {
    "id": "software-adobe",
    "title": "Adobe Creative Cloud",
    "content": "## Installation\r\nAll Lumina employees are entitled to a Creative Cloud Enterprise license. Install the **Creative Cloud Desktop App** to manage your software.\r\n\r\n## Preferred Versions\r\nTo ensure project compatibility, we standardize on the latest **Long-Term Support (LTS)** versions.\r\n- **Photoshop**: v25.0+\r\n- **After Effects**: v24.0+\r\n\r\n## Relevant Standards\r\n- **Motion Guidelines**: See the [Motion Team](/docs/team-motion) page.\r\n- **Asset Export**: Follow the [Asset Standards](/docs/unity-project-standards) for file naming."
  },
  {
    "id": "software-figma",
    "title": "Figma",
    "content": "## Access\r\nRequest access to the Lumina organization via the IT portal. You will be added to specific team projects (Vis, UX, or Dev).\r\n\r\n## Handoff Workflow\r\n1. **Design System**: Always use components from the [Lumina UI Library](https://figma.com/...)\r\n2. **Dev Mode**: Developers should use \"Dev Mode\" to inspect properties and export assets.\r\n\r\n## Relevant Standards\r\n- **Design System**: Refer to the [UI Components](/docs/components) reference."
  },
  {
    "id": "unity-development",
    "title": "Unity Development",
    "content": "## Overview\r\nThe Lumina Unity standards are designed to ensure that our game projects remain maintainable, performant, and collaborative across remote teams.\r\n\r\n## Navigation\r\n- **Project Organization**: Folder structures and Git setup.\r\n- **Asset Standards**: Naming and Prefab best practices.\r\n- **Coding Standards**: C# rules for Unity.\r\n- **Advanced Patterns**: Architecture and optimization."
  },
  {
    "id": "unity-advanced-patterns",
    "title": "Advanced Patterns",
    "content": "## ScriptableObject-Driven Architecture\r\nWe utilize ScriptableObjects (SOs) to decouple data from logic. This follows the **Data Flow** concepts discussed in our Core documentation.\r\n\r\n### Benefits\r\n- **Persistent Data**: Changes made to SOs in play mode persist after exiting.\r\n- **Reduced Dependencies**: Components talk to a shared \"GameEvent\" SO rather than finding each other via `FindObjectOfType`.\r\n\r\n## Optimization (The Golden Rules)\r\nTo maintain a steady 60 FPS, adhere to these technical standards:\r\n\r\n### 1. Draw Call Reduction\r\n- Use **GPU Instancing** for repetitive environmental objects.\r\n- Always use the **Sprite Packer** (for 2D) or **Texture Atlases** (for 3D).\r\n\r\n### 2. Memory Management\r\n- **Object Pooling**: For projectiles, particles, or enemies that spawn frequently, use a Pool pattern instead of `Instantiate` / `Destroy`.\r\n- **Coroutines vs Async**: Use `IEnumerator` for frame-tied delays; use `Task` (UniTask) for long-running non-Unity-API logic.\r\n\r\n### 3. Physics Optimization\r\n- Minimize the use of **Mesh Colliders**. Use primitive shapes (Box, Sphere) whenever possible.\r\n- Disable **Auto Sync Transforms** in Project Settings.\r\n\r\n## Technical Art Standards\r\n- **LOD Groups**: All static models must include Level of Detail groups.\r\n- **Occlusion Culling**: Static environments must be marked as \"Static\" and baked for culling."
  },
  {
    "id": "unity-coding-standards",
    "title": "C# Coding Standards",
    "content": "## C# Naming Conventions\r\nWe follow the standard Microsoft C# guidelines with specific Unity extensions.\r\n\r\n### General Rules\r\n- **PascalCase**: Classes, Methods, Public variables, and Properties.\r\n- **camelCase**: Local variables and Method arguments.\r\n- **_camelCase**: Private or Protected fields (e.g., `private int _health;`).\r\n\r\n## Member Access & Modifiers\r\nVisibility should be as restrictive as possible.\r\n- **Serialized Private**: Use `[SerializeField] private` instead of `public` for inspector access.\r\n- **Explicit Visibility**: Always define `private`, `public`, etc. (don't rely on defaults).\r\n\r\n## Unity Lifecycle Best Practices\r\nImproper use of lifecycle methods can lead to performance degradation.\r\n\r\n### 1. Update vs FixedUpdate\r\n- **Update**: For input handling and general frame-based logic.\r\n- **FixedUpdate**: For all physics calculations (`Rigidbody` movement).\r\n- **LateUpdate**: For camera following.\r\n\r\n### 2. GetComponent Caching\r\nNever call `GetComponent<T>()` inside `Update`. Always cache references in `Awake` or `Start`.\r\n```csharp\r\nprivate Rigidbody _rb;\r\n\r\nvoid Awake() {\r\n    _rb = GetComponent<Rigidbody>();\r\n}\r\n\r\nvoid FixedUpdate() {\r\n    _rb.AddForce(Vector3.up); // Correct\r\n}\r\n```\r\n\r\n### 3. Strings and Tags\r\nAvoid using string comparisons for tags or layers.\r\n- **Incorrect**: `if (other.tag == \"Player\")`\r\n- **Correct**: `if (other.CompareTag(\"Player\"))` (Allocates less memory)."
  },
  {
    "id": "unity-folder-structure",
    "title": "Project Organization",
    "content": "## Top-Level Root Structure\r\nUnity projects at Lumina must separate internal code from external plugins to avoid namespace collisions and ease version control management.\r\n\r\n```folder\r\nMyUnityProject/\r\n  Assets/\r\n    _Project/\r\n    Plugins/\r\n    Web3/\r\n  Packages/\r\n  ProjectSettings/\r\n  UserSettings/\r\n```\r\n\r\n### The /Assets/ Directory\r\nAll project assets must reside within a flat root structure inside `Assets/`:\r\n- **_Project/**: All internal game-specific assets (The underscore keeps it at the top).\r\n- **Plugins/**: Third-party assets from the Asset Store or external vendors.\r\n- **Web3/**: (Optional) SDKs related to decentralized infrastructure.\r\n\r\n## Internal /_Project/ Structure\r\nInside the `_Project/` folder, use the following categorical folders. This structure ensures that every team member knows exactly where to look for specific asset types.\r\n\r\n```folder\r\n_Project/\r\n  Animations/\r\n  Audio/\r\n  Code/\r\n    Scripts/\r\n    Shaders/\r\n  Editor/\r\n  Materials/\r\n  Models/\r\n  Prefabs/\r\n  Scenes/\r\n    Build/\r\n    Tests/\r\n  Settings/\r\n  Textures/\r\n```\r\n\r\n### 1. Code & Scripts\r\n- **/Scripts**: Main C# logic. Subfolders should match namespaces.\r\n- **/Shaders**: Custom HLSL or ShaderGraph assets.\r\n\r\n### 2. Visual Assets\r\n- **/Models**: FBX and OBJ files.\r\n- **/Textures**: Source PNG/TGA files.\r\n- **/Materials**: Material assets and physical materials.\r\n\r\n### 3. Engine Assets\r\n- **/Prefabs**: Reusable game objects.\r\n- **/Scenes**: Level files (categorized by Build vs Test).\r\n- **/Settings**: ScriptableObjects, URP Assets, and Input Actions.\r\n\r\n## Version Control (Git)\r\nAlways ensure a `.gitignore` specifically tailored for Unity is present in the root. \r\n- Use **Git LFS** for all Models, Textures, and Audio files.\r\n- Large binaries (>100MB) must never be committed without LFS tracking."
  },
  {
    "id": "unity-project-standards",
    "title": "Asset Standards",
    "content": "## Asset Naming Conventions\r\nConsistency in naming allows for automated batching scripts and easier searching. Use **PascalCase** for all names, with a designated prefix.\r\n\r\n### Prefix Registry\r\n| Category | Prefix | Example |\r\n| :--- | :--- | :--- |\r\n| **Prefab** | `PFB_` | `PFB_PlayerCharacter` |\r\n| **Material** | `MAT_` | `MAT_GlowBlue` |\r\n| **Texture** | `TEX_` | `TEX_Rock_Albedo` |\r\n| **Audio** | `SND_` | `SND_Explosion_Near` |\r\n| **Animation** | `ANI_` | `ANI_Walk_Loop` |\r\n| **Shader** | `SHD_` | `SHD_Water_Toon` |\r\n\r\n## Prefab Workflow\r\nNever edit root prefabs directly if they are meant to be reused with modifications.\r\n- **Prefab Variants**: Use variants for different types of the same base object (e.g., `PFB_Enemy_Fast` inherited from `PFB_Enemy_Base`).\r\n- **Unpack Prefabs**: Unpacking is strictly prohibited unless specifically approved. It breaks the link to source changes.\r\n\r\n## Scene Management\r\nLevels must be broken down into additive scenes to support collaborative editing:\r\n1. **Scene_Main**: Contains the Core game loop and lighting.\r\n2. **Scene_Environment**: Contains static geometry.\r\n3. **Scene_UI**: Contains the Canvas and Overlay elements.\r\n\r\nThis approach prevents merge conflicts in the binary `.unity` files."
  },
  {
    "id": "software-unreal",
    "title": "Unreal Engine",
    "content": "## Installation\r\nUse the **Epic Games Launcher** to install Unreal Engine. We standardize on **UE 5.3+** for new projects.\r\n\r\n## Project Setup\r\n- **Source Control**: Use Perforce (P4) or Git LFS.\r\n\r\n## Relevant Standards\r\n- **C++ Standards**: Follow the Unreal Engine [Coding Standard](https://docs.unrealengine.com/5.3/en-US/epic-cplusplus-coding-standard-for-unreal-engine/)."
  },
  {
    "id": "software-deadline",
    "title": "Deadline",
    "content": "## Setup\r\nInstall the **Deadline Client** on your workstation. Ensure the `Deadline Repository` path is correctly configured.\r\n\r\n## Submission\r\n1. **After Effects**: Use the Deadline submitter script.\r\n2. **3D Renders**: Use integrated submitters for 3DS Max or Blender."
  },
  {
    "id": "software-vscode",
    "title": "VS Code",
    "content": "## Extension Pack\r\nWe recommend:\r\n- **ESLint**: For JS/TS linting.\r\n- **Prettier**: For formatting.\r\n- **C# Dev Kit**: For Unity.\r\n\r\n## Relevant Standards\r\n- **Frontend Guide**: [Frontend Standards](/docs/frontend)\r\n- **Backend Guide**: [Backend Standards](/docs/backend-standards)"
  },
  {
    "id": "standards",
    "title": "Engineering Standards",
    "content": "## Code Standards\r\nStrict guidelines for Frontend and Backend development to ensure maintainability."
  },
  {
    "id": "360-viewer",
    "title": "360 Viewer",
    "content": "## Overview\r\nThe Lumina 360 Viewer is a specialized framework designed for rendering high-resolution panoramic environments with interactive hotspots. It is built on top of our **Real Time** rendering technology, supporting both WebGL and mobile platforms.\r\n\r\n## Key Features\r\n\r\n### 1. High-Resolution Panoramas\r\nSupports equirectangular textures up to 8K resolution. For performance optimization on web platforms, we utilize tile-based loading strategies.\r\n\r\n### 2. Interactive Hotspots\r\nHotspots can be placed anywhere in the 3D sphere to trigger:\r\n- **Navigation**: Jumping to another panoramic scene.\r\n- **Information**: Displaying localized [Tooltips]{!TIP: Use localized hotspots to prevent visual clutter} or modals.\r\n- **Media**: Playing audio or launching video overlays.\r\n\r\n### 3. Smooth Orchestration\r\nTransitions between nodes are handled via a specialized **Motion** engine to ensure user comfort and prevent \"simulator sickness\" in VR modes.\r\n\r\n## Implementation Guide\r\n\r\n### Component Setup\r\nImport the viewer into your **React** or **Vue.js** project:\r\n\r\n```tsx\r\nimport { ThreeSixtyViewer } from '@lumina/viewer-360';\r\n\r\nconst MyEnvironment = () => (\r\n  <ThreeSixtyViewer\r\n    source=\"/assets/panos/office-lobby.jpg\"\r\n    hotspots={lobbyHotspots}\r\n    fov={75}\r\n  />\r\n);\r\n```\r\n\r\n### Hotspot Definition (Props)\r\n```props\r\n[\r\n  {\r\n    \"name\": \"id\",\r\n    \"type\": \"string\",\r\n    \"required\": true,\r\n    \"description\": \"Unique ID for the hotspot.\"\r\n  },\r\n  {\r\n    \"name\": \"position\",\r\n    \"type\": \"object\",\r\n    \"description\": \"Vector3 coordinates (x, y, z) in the sphere.\"\r\n  },\r\n  {\r\n    \"name\": \"onActivate\",\r\n    \"type\": \"function\",\r\n    \"description\": \"Callback when the user clicks/taps the hotspot.\"\r\n  }\r\n]\r\n```\r\n\r\n## Best Practices\r\n\r\n### Asset Optimization\r\n- **Format**: Use `.jpg` for base panoramas to balance quality and load time.\r\n- **Size**: Always provide a low-res thumbnail for the initial **Data Flow** while the high-res texture loads in the background.\r\n\r\n### UI Consistency\r\nEnsure hotspot icons follow the **Design System** standards for scale and contrast. Refer to the [UI Components](/docs/components) section for standardized icon assets."
  },
  {
    "id": "design-system",
    "title": "Design System",
    "content": "## Overview\r\nThe Lumina Design System is a collection of reusable components, guided by clear standards, that can be assembled together to build any number of applications.\r\n\r\n## Goals\r\n1. **Consistency**: Create a uniform experience across all products.\r\n2. **Efficiency**: Reduce development time by reusing components.\r\n3. **Accessibility**: Ensure all users can use our products."
  },
  {
    "id": "components",
    "title": "UI Components",
    "content": "## Component Library\r\nThis library serves as a reference for all available UI components. Each component page details its props, usage variations, and accessibility notes.\r\n\r\n## Usage\r\nImport components from `@lumina/ui`.\r\n```tsx\r\nimport { Button, Input } from '@lumina/ui';\r\n```"
  },
  {
    "id": "buttons",
    "title": "Buttons",
    "content": "## Overview\r\nButtons allow users to take actions, and make choices, with a single tap.\r\n\r\n## Variants\r\n- **Primary**: Use for the main action in a section.\r\n- **Secondary**: Use for alternative actions.\r\n- **Ghost**: Use for less prominent actions, often in toolbars.\r\n\r\n## Code Example\r\n```tsx\r\n<Button variant=\"primary\" onClick={handleClick}>\r\n  Save Changes\r\n</Button>\r\n```"
  },
  {
    "id": "inputs",
    "title": "Inputs & Forms",
    "content": "## Text Fields\r\nText fields allow users to enter text into a UI. They typically appear in forms and dialogs.\r\n\r\n## Validation\r\nInputs should provide real-time validation feedback.\r\n- **Success**: Green border.\r\n- **Error**: Red border with helper text.\r\n\r\n## Accessibility\r\nAlways include a `<label>` for every input."
  },
  {
    "id": "principles",
    "title": "Design Principles",
    "content": "## 1. Clarity\r\nContent should be clear and concise. Use simple language and avoid jargon where possible.\r\n\r\n## 2. Efficiency\r\nStreamline workflows. The interface should help users achieve their goals with minimal friction.\r\n\r\n## 3. Consistency\r\nSimilar things should look and behave similarly. Follow the patterns defined in the Components section."
  },
  {
    "id": "frontend",
    "title": "Frontend Standards",
    "content": "## UI Engineering\r\nOur frontend stack is agnostic but opinionated. Whether you use Vue.js or React, we have specific guidelines."
  },
  {
    "id": "react-standards",
    "title": "React Standards",
    "content": "## Hooks Usage\r\nCustom hooks should be used to abstract logic. React components should remain presentational."
  },
  {
    "id": "vue-js",
    "title": "Vue.js Standards",
    "content": "## Component Structure\r\nIn Vue.js, use single-file components. Ensure you follow the Naming Conventions outlined in the Frontend section.\r\n\r\n## State Management\r\nUse Pinia for global state. Avoid prop drilling where possible. Refer to Data Flow for best practices."
  },
  {
    "id": "api-guidelines",
    "title": "API Guidelines",
    "content": "## RESTful Practices\r\nAll endpoints must return JSON. Error codes should follow standard HTTP status codes. See the Backend section for implementation details."
  },
  {
    "id": "backend-standards",
    "title": "Backend Standards",
    "content": "## C# & .NET\r\nWe use .NET 8 for all new services. Ensure dependency injection is used throughout the Architecture."
  },
  {
    "id": "mobile",
    "title": "Mobile Development",
    "content": "## React Native\r\nBuilding for iOS and Android with React Native."
  },
  {
    "id": "security",
    "title": "Security Protocols",
    "content": "## Auth\r\nOAuth2 and JWT standards."
  },
  {
    "id": "testing",
    "title": "Testing Frameworks",
    "content": "## Unit Tests\r\nJest and Vitest guidelines."
  }
];