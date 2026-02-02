import { docDatabase, navigationTree as initialTree } from '../data/docs';
import { DocPage, DocManifestItem, SearchResult, PullRequest, NavItem, StoredDoc, DocSection } from '../types';

/**
 * SIMULATED GITHUB API & ASSET SERVICE
 */

// Simulate network latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// IN-MEMORY STATE (Simulating a database/git repo state)
let currentTree: NavItem[] = JSON.parse(JSON.stringify(initialTree));
let currentDocs: StoredDoc[] = JSON.parse(JSON.stringify(docDatabase));

// Helper to find a node and its parent array in the tree
const findNodeAndParent = (tree: NavItem[], path: string): { node: NavItem | null, parentArray: NavItem[] | null, index: number } => {
  for (let i = 0; i < tree.length; i++) {
    if (tree[i].path === path) {
      return { node: tree[i], parentArray: tree, index: i };
    }
    if (tree[i].children) {
      const result = findNodeAndParent(tree[i].children!, path);
      if (result.node) return result;
    }
  }
  return { node: null, parentArray: null, index: -1 };
};

// --- MARKDOWN PARSER ---
// This splits raw markdown into sections based on H2 (##) headers
const parseMarkdownToSections = (markdown: string): DocSection[] => {
  const lines = markdown.split('\n');
  const sections: DocSection[] = [];
  
  // Default first section (if no H2 is found at start)
  let currentSection: DocSection = { 
    id: 'overview', 
    title: 'Overview', 
    content: '' 
  };
  
  let hasContent = false;

  lines.forEach(line => {
    const h2Match = line.match(/^##\s+(.+)$/);
    if (h2Match) {
      // If we have accumulated content in the previous section, push it
      if (hasContent) {
        sections.push({ ...currentSection, content: currentSection.content.trim() });
      }
      
      // Start new section
      const title = h2Match[1].trim();
      const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      currentSection = { id, title, content: '' };
      hasContent = false;
    } else {
      currentSection.content += line + '\n';
      if (line.trim()) hasContent = true;
    }
  });

  // Push the final section
  if (hasContent || sections.length === 0) {
     sections.push({ ...currentSection, content: currentSection.content.trim() });
  }

  return sections;
};


export const DocService = {
  
  // --- READ OPERATIONS ---

  async getNavigationTree(): Promise<NavItem[]> {
      await delay(100);
      return currentTree;
  },

  async getBreadcrumbs(docId: string): Promise<NavItem[]> {
    // Helper to find path recursively
    const findPath = (nodes: NavItem[], targetId: string): NavItem[] | null => {
      for (const node of nodes) {
        if (node.path === targetId) {
          return [node];
        }
        if (node.children) {
          const childPath = findPath(node.children, targetId);
          if (childPath) {
            return [node, ...childPath];
          }
        }
      }
      return null;
    };

    // Calculate immediately, no delay needed for this calc usually, but consistent with service
    return findPath(currentTree, docId) || [];
  },

  async getManifest(): Promise<DocManifestItem[]> {
    await delay(300);
    // Flatten tree or use database
    return currentDocs.map(doc => ({
      id: doc.id,
      title: doc.title,
      category: doc.category,
      path: doc.id
    }));
  },

  async getDoc(id: string): Promise<DocPage | null> {
    await delay(400);
    const doc = currentDocs.find(d => d.id === id);
    if (!doc) return null;

    // PARSE: Convert Raw Markdown -> Structured Sections for the UI
    const sections = parseMarkdownToSections(doc.content);

    return {
        ...doc,
        sections
    };
  },

  async searchDocs(query: string): Promise<SearchResult[]> {
    await delay(200);
    if (!query.trim()) return [];
    
    const results: SearchResult[] = [];
    const q = query.toLowerCase();

    currentDocs.forEach(doc => {
        let isMatch = false;
        let snippet = '';

        // Search Title
        if (doc.title.toLowerCase().includes(q)) {
            isMatch = true;
            snippet = `Page matching "${query}"`;
        }
        // Search Tags
        else if (doc.tags && doc.tags.some(tag => tag.toLowerCase().includes(q))) {
            isMatch = true;
            const matchedTag = doc.tags.find(tag => tag.toLowerCase().includes(q));
            snippet = `Tagged with "${matchedTag}"`;
        }
        
        // Search Content
        if (!isMatch) {
            const contentLower = doc.content.toLowerCase();
            if (contentLower.includes(q)) {
                 isMatch = true;
                 const idx = contentLower.indexOf(q);
                 const start = Math.max(0, idx - 40);
                 const end = Math.min(doc.content.length, idx + 60);
                 snippet = (start > 0 ? '...' : '') + doc.content.substring(start, end) + (end < doc.content.length ? '...' : '');
            }
        }

        if (isMatch) {
            results.push({
                pageId: doc.id,
                pageTitle: doc.title,
                matchSnippet: snippet
            });
        }
    });
    return results.slice(0, 8);
  },

  // --- WRITE OPERATIONS (STRUCTURE) ---

  async createNode(type: 'file' | 'folder', title: string, parentPath: string | 'root'): Promise<void> {
    await delay(500);
    
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const newNode: NavItem = {
        title,
        path: slug,
        children: type === 'folder' ? [] : undefined
    };

    // If it's a file, we also need a dummy entry in docDatabase
    if (type === 'file') {
        currentDocs.push({
            id: slug,
            title: title,
            category: 'New',
            content: `## Overview\nStart writing your new documentation here...`,
            lastUpdated: new Date().toISOString().split('T')[0],
            tags: []
        });
    }

    if (parentPath === 'root') {
        currentTree.push(newNode);
    } else {
        const { node } = findNodeAndParent(currentTree, parentPath);
        if (node && node.children) {
            node.children.push(newNode);
        } else {
            throw new Error("Parent folder not found");
        }
    }
  },

  async moveNode(itemPath: string, newParentPath: string | 'root'): Promise<void> {
    await delay(500);

    // 1. Remove from old location
    const { node, parentArray, index } = findNodeAndParent(currentTree, itemPath);
    if (!node || !parentArray) throw new Error("Item not found");
    
    // Remove
    parentArray.splice(index, 1);

    // 2. Add to new location
    if (newParentPath === 'root') {
        currentTree.push(node);
    } else {
        const { node: parentNode } = findNodeAndParent(currentTree, newParentPath);
        if (parentNode && parentNode.children) {
            parentNode.children.push(node);
        } else {
             // Fallback: put back in root if parent failed
             currentTree.push(node);
             throw new Error("Target parent not found");
        }
    }
  },

  // --- ASSET OPERATIONS ---

  async uploadAsset(file: File): Promise<string> {
    await delay(1500); 
    const isVideo = file.type.startsWith('video/');
    if (isVideo) {
        return "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";
    } else {
        const randomId = Math.floor(Math.random() * 1000);
        return `https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80&sig=${randomId}`;
    }
  },

  async submitChangeRequest(docId: string, newContent: string, summary: string, pinned: boolean): Promise<PullRequest> {
    await delay(1500);
    
    // Update local in-memory doc for immediate feedback
    const doc = currentDocs.find(d => d.id === docId);
    if (doc) {
        doc.content = newContent;
        doc.pinned = pinned;
        // Update lastUpdated to reflect the edit for "Recently Updated" list
        doc.lastUpdated = new Date().toISOString().split('T')[0];
    }

    return {
      id: Math.random().toString(36).substr(2, 9),
      docId,
      status: 'open',
      title: summary,
      timestamp: new Date()
    };
  }
};