
export interface DocSection {
  id: string;
  title: string;
  content: string;
}

export interface DocTocItem {
  id: string;
  text: string;
  level: number; // 1, 2, 3, 4
}

// 1. THE MANIFEST ENTRY (Metadata only, small size)
// This represents what would be in a "docs.json" or "search-index.json"
export interface DocMetadata {
  id: string; // The URL slug
  title: string;
  category: string;
  summary: string; // A short excerpt for previews (not the full content)
  lastUpdated?: string;
  pinned?: boolean;
  tags?: string[];
  fileName: string; // The pointer to the static .md file
  icon?: string; // Icon name for the section/page
  color?: string; // Color theme for the section
}

// 2. THE CONTENT (Fetched on demand)
export interface DocContent {
  rawMarkdown: string;
}

// 3. THE UI MODEL (Metadata + Parsed Sections)
export interface DocPage extends DocMetadata {
  sections: DocSection[];
  toc: DocTocItem[]; // Hierarchical table of contents
  content: string; // The raw markdown content
}

// Lightweight metadata for the AutoLinker and Sidebar
export interface DocManifestItem {
  id: string;
  title: string;
  category: string;
  path: string;
}

export interface NavItem {
  title: string;
  path: string;
  children?: NavItem[];
  isOpen?: boolean;
  icon?: string;
  color?: string;
}

export interface SearchResult {
  pageId: string;
  pageTitle: string;
  sectionId?: string;
  sectionTitle?: string;
  matchSnippet: string;
}

export interface PullRequest {
  id: string;
  docId: string;
  status: 'open' | 'merged' | 'closed';
  title: string;
  timestamp: Date;
}
