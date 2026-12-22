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
export interface DocMetadata {
  id: string; // The URL slug
  title: string;
  category: string;
  summary: string; // A short excerpt for previews
  lastUpdated?: string;
  pinned?: boolean;
  tags?: string[];
  fileName: string; // The pointer to the static .md file
  icon?: string; // Icon name for the section/page
  color?: string; // Color theme for the section
  order?: number;
  section?: string; // Logical navigation section (e.g. standards/unity)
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
  rawContent?: string;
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
  path?: string; // The URL slug
  dirPath?: string; // The physical directory path (for folders)
  filePath?: string; // The physical file path (for files)
  children?: NavItem[];
  icon?: string;
  color?: string;
  order?: number;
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

export type UserRole = 'admin' | 'editor' | 'viewer';

export interface AdminUserRecord {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: UserRole;
  disabled: boolean;
  mustChangePassword: boolean;
  createdAt?: string;
  lastSignInAt?: string;
}

export interface LoadedDoc extends DocMetadata {
  sections: DocSection[];
  toc: DocTocItem[];
  content: string;
  rawContent?: string;
  backlinks?: { id: string; title: string }[];
  related?: DocMetadata[];
}

export interface StagedAsset {
  file: File;
  safeName: string;
}

export type ChangeType =
  'CREATE_FILE' | 'UPDATE_FILE' | 'DELETE_FILE' | 'CREATE_FOLDER' | 'DELETE_FOLDER' | 'MOVE_ITEM';

export interface PendingChange {
  id: string;
  type: ChangeType;
  path: string; // The file/folder path (e.g. "lumina-guide/new-folder")
  newPath?: string;
  content?: string;
  assetsData?: { name: string; content: string }[];
  metadata?: unknown;
  timestamp: number;
}

export interface PublishResult {
  simulated?: boolean;
  prUrl?: string;
}

export interface PageSettings {
  title: string;
  summary: string;
  tags: string;
  order: string;
  icon: string;
  color: string;
  pinned: boolean;
}
