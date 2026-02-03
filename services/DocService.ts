
import { docRegistry, navigationTree as initialTree } from '../data/docs';
import { DocPage, DocManifestItem, SearchResult, PullRequest, NavItem, DocMetadata, DocSection, DocTocItem } from '../types';

/**
 * PRODUCTION-SIMULATED DOC SERVICE
 * 
 * Fetches actual .md files from /public/docs/
 * Fetches search-index.json from /public/
 */

// Simulate slight network latency for realism
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// IN-MEMORY STATE
let currentTree: NavItem[] = JSON.parse(JSON.stringify(initialTree));
const registry: DocMetadata[] = JSON.parse(JSON.stringify(docRegistry));

// Cache the search index after first load
let searchIndexCache: { id: string, title: string, content: string }[] | null = null;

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
const parseMarkdown = (raw: string): { frontmatter: any, content: string, sections: DocSection[], toc: DocTocItem[] } => {
  let content = raw;
  const frontmatter: any = {};

  // 1. Strip Frontmatter (simple regex)
  const fmMatch = raw.match(/^---\n([\s\S]*?)\n---\n/);
  if (fmMatch) {
      content = raw.replace(fmMatch[0], '');
      // We could parse yaml here if we needed to override registry data dynamically
      // For now, we rely on the pre-built registry for metadata, but we must strip the block from content.
  }

  const lines = content.split('\n');
  const sections: DocSection[] = [];
  const toc: DocTocItem[] = [];
  
  // 2. Build Table of Contents & Parse Sections
  // We keep the "Section" logic (splitting by H2) for the layout, 
  // but we build a granular TOC for the sidebar.

  let currentSection: DocSection = { 
    id: 'overview', 
    title: 'Overview', 
    content: '' 
  };
  
  let hasContent = false;

  lines.forEach(line => {
    // TOC Extraction (H1 - H4)
    const headerMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headerMatch) {
      const level = headerMatch[1].length;
      const text = headerMatch[2].trim();
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      toc.push({ id, text, level });
    }

    // Section Splitting (Mainly driven by H2 for layout)
    const h2Match = line.match(/^##\s+(.+)$/);
    if (h2Match) {
      if (hasContent) {
        sections.push({ ...currentSection, content: currentSection.content.trim() });
      }
      const title = h2Match[1].trim();
      const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      currentSection = { id, title, content: '' };
      hasContent = false;
    } else {
      currentSection.content += line + '\n';
      if (line.trim()) hasContent = true;
    }
  });

  if (hasContent || sections.length === 0) {
     sections.push({ ...currentSection, content: currentSection.content.trim() });
  }

  return { frontmatter, content, sections, toc };
};


export const DocService = {
  
  // --- READ OPERATIONS ---

  async getNavigationTree(): Promise<NavItem[]> {
      return currentTree;
  },

  async getBreadcrumbs(docId: string): Promise<NavItem[]> {
    const findPath = (nodes: NavItem[], targetId: string): NavItem[] | null => {
      for (const node of nodes) {
        if (node.path === targetId) return [node];
        if (node.children) {
          const childPath = findPath(node.children, targetId);
          if (childPath) return [node, ...childPath];
        }
      }
      return null;
    };
    return findPath(currentTree, docId) || [];
  },

  async getManifest(): Promise<DocManifestItem[]> {
    return registry.map(doc => ({
      id: doc.id,
      title: doc.title,
      category: doc.category,
      path: doc.id
    }));
  },

  /**
   * FETCHES ACTUAL MARKDOWN FILE
   */
  async getDoc(id: string): Promise<DocPage | null> {
    // 1. Get Metadata
    const metadata = registry.find(d => d.id === id);
    if (!metadata) return null;

    // 2. Fetch Content via HTTP
    try {
        const response = await fetch(`/docs/${metadata.fileName}`);
        
        if (!response.ok) {
            console.error(`Failed to fetch doc: ${response.statusText}`);
            return null;
        }

        const rawText = await response.text();

        // 3. Parse
        const { content, sections, toc } = parseMarkdown(rawText);

        return {
            ...metadata,
            sections,
            toc,
            content // Return stripped content
        };
    } catch (error) {
        console.error("Network error loading doc", error);
        return null;
    }
  },

  /**
   * SEARCHES VIA INDEX.JSON
   */
  async searchDocs(query: string): Promise<SearchResult[]> {
    if (!query.trim()) return [];
    
    // Load search index if not cached
    if (!searchIndexCache) {
        try {
            const res = await fetch('/search-index.json');
            if (res.ok) {
                searchIndexCache = await res.json();
            } else {
                searchIndexCache = []; // Fallback empty
            }
        } catch (e) {
            console.error("Failed to load search index", e);
            searchIndexCache = [];
        }
    }

    const results: SearchResult[] = [];
    const q = query.toLowerCase();

    // 1. Search Metadata (Registry) - Prioritize Title Matches
    registry.forEach(doc => {
        if (doc.title.toLowerCase().includes(q)) {
             results.push({
                pageId: doc.id,
                pageTitle: doc.title,
                matchSnippet: `Page matching "${query}"`
             });
        } else if (doc.tags?.some(tag => tag.toLowerCase().includes(q))) {
            const matchedTag = doc.tags.find(tag => tag.toLowerCase().includes(q));
            results.push({
                pageId: doc.id,
                pageTitle: doc.title,
                matchSnippet: `Tagged with "${matchedTag}"`
             });
        }
    });

    // 2. Search Content (Full Text Index)
    if (searchIndexCache) {
        searchIndexCache.forEach(item => {
            // Avoid duplicates if we already matched the title in step 1
            if (results.some(r => r.pageId === item.id)) return;

            const contentLower = item.content.toLowerCase();
            if (contentLower.includes(q)) {
                const idx = contentLower.indexOf(q);
                const start = Math.max(0, idx - 40);
                const end = Math.min(item.content.length, idx + 60);
                const snippet = (start > 0 ? '...' : '') + item.content.substring(start, end) + (end < item.content.length ? '...' : '');
                
                results.push({
                    pageId: item.id,
                    pageTitle: item.title,
                    matchSnippet: snippet
                });
            }
        });
    }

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

    if (type === 'file') {
        const fileName = `${slug}.md`;
        registry.push({
            id: slug,
            title: title,
            category: 'New',
            summary: 'New document',
            fileName: fileName,
            lastUpdated: new Date().toISOString().split('T')[0],
            tags: []
        });
        // Note: We cannot actually write a file to the server in this demo
        console.log(`[Simulated] Created file public/docs/${fileName}`);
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
    const { node, parentArray, index } = findNodeAndParent(currentTree, itemPath);
    if (!node || !parentArray) throw new Error("Item not found");
    parentArray.splice(index, 1);

    if (newParentPath === 'root') {
        currentTree.push(node);
    } else {
        const { node: parentNode } = findNodeAndParent(currentTree, newParentPath);
        if (parentNode && parentNode.children) {
            parentNode.children.push(node);
        } else {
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

  async submitChangeRequest(
    docId: string, 
    newContent: string, 
    summary: string, 
    pinned: boolean, 
    icon?: string, 
    color?: string
  ): Promise<PullRequest> {
    await delay(1500);
    
    // Update local state for immediate feedback
    const docMeta = registry.find(d => d.id === docId);
    if (docMeta) {
        docMeta.pinned = pinned;
        docMeta.lastUpdated = new Date().toISOString().split('T')[0];
        if (icon !== undefined) docMeta.icon = icon;
        if (color) docMeta.color = color;
        
        console.log(`[Simulated] Pull Request submitted. Content for ${docMeta.fileName} updated.`);
    }

    // Update Navigation Tree Icons/Colors if they exist there too
    // (In a real app, nav tree is rebuilt from registry, but here we sync partially)
    const updateNode = (nodes: NavItem[]) => {
      for (const node of nodes) {
        if (node.path === docId) {
          if (icon !== undefined) node.icon = icon;
          if (color) node.color = color;
          return;
        }
        if (node.children) updateNode(node.children);
      }
    };
    updateNode(currentTree);

    return {
      id: Math.random().toString(36).substr(2, 9),
      docId,
      status: 'open',
      title: summary,
      timestamp: new Date()
    };
  }
};
