
export interface DocSection {
  id: string;
  title: string;
  content: string;
}

// The shape of the data as it exists in the "Database" (or file system)
export interface StoredDoc {
  id: string;
  title: string;
  category: string;
  content: string; // Raw Markdown content
  lastUpdated?: string;
  pinned?: boolean;
  tags?: string[];
}

// The shape of the data consumed by the UI (parsed)
export interface DocPage extends StoredDoc {
  sections: DocSection[];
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
}

export interface SearchResult {
  pageId: string;
  pageTitle: string;
  sectionId?: string;
  sectionTitle?: string;
  matchSnippet: string;
}

// Simulates a GitHub Pull Request
export interface PullRequest {
  id: string;
  docId: string;
  status: 'open' | 'merged' | 'closed';
  title: string;
  timestamp: Date;
}
