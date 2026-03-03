
import { docRegistry, navigationTree as initialTree } from '../data/docs';
import { DocPage, DocManifestItem, SearchResult, PullRequest, NavItem, DocMetadata, DocSection, DocTocItem } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

let currentTree: NavItem[] = JSON.parse(JSON.stringify(initialTree));
const registry: DocMetadata[] = JSON.parse(JSON.stringify(docRegistry));
let searchIndexCache: { id: string, title: string, content: string }[] | null = null;

const parseMarkdown = (raw: string): { frontmatter: any, content: string, sections: DocSection[], toc: DocTocItem[] } => {
  // Trim leading whitespace to handle cases where files start with blank lines
  const trimmedRaw = raw.trimStart();
  let content = trimmedRaw;
  const frontmatter: any = {};
  
  // More robust regex for frontmatter (handles optional trailing newlines)
  const fmMatch = trimmedRaw.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  if (fmMatch) {
    content = trimmedRaw.substring(fmMatch[0].length).trimStart();
    // Frontmatter extraction logic could be added here if needed, 
    // but for now we focus on stripping it from the visible content.
  }

  const lines = content.split('\n');
  const sections: DocSection[] = [];
  const toc: DocTocItem[] = [];
  
  let currentSection: DocSection = { id: 'overview', title: 'Overview', content: '' };
  let hasContent = false;

  lines.forEach(line => {
    const headerMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headerMatch) {
      const level = headerMatch[1].length;
      const text = headerMatch[2].trim();
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      toc.push({ id, text, level });
    }

    const h2Match = line.match(/^##\s+(.+)$/);
    if (h2Match) {
      if (hasContent) sections.push({ ...currentSection, content: currentSection.content.trim() });
      const title = h2Match[1].trim();
      const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      currentSection = { id, title, content: '' };
      hasContent = false;
    } else {
      currentSection.content += line + '\n';
      if (line.trim()) hasContent = true;
    }
  });

  if (hasContent || sections.length === 0) sections.push({ ...currentSection, content: currentSection.content.trim() });
  return { frontmatter, content, sections, toc };
};

export const DocService = {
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

  async getDoc(id: string): Promise<any | null> {
    const metadata = registry.find(d => d.id === id);
    if (!metadata) return null;

    try {
        const response = await fetch(`/docs/${metadata.fileName}`);
        if (!response.ok) return null;
        const rawText = await response.text();
        const { content, sections, toc } = parseMarkdown(rawText);

        // Calculate Backlinks using the index cache
        if (!searchIndexCache) {
            const res = await fetch('/search-index.json');
            searchIndexCache = await res.json();
        }

        const backlinks = searchIndexCache!
            .filter(item => item.id !== id && item.content && item.content.toLowerCase().includes(id.toLowerCase()))
            .map(item => ({ id: item.id, title: item.title }));

        // Calculate Related (simple: same category or tag overlap)
        const related = registry
            .filter(d => d.id !== id && (d.category === metadata.category || d.tags?.some(t => metadata.tags?.includes(t))))
            .slice(0, 3);

        return { ...metadata, sections, toc, content, backlinks, related };
    } catch (error) {
        return null;
    }
  },

  async searchDocs(query: string): Promise<SearchResult[]> {
    if (!query.trim()) return [];
    if (!searchIndexCache) {
        try {
            const res = await fetch('/search-index.json');
            searchIndexCache = res.ok ? await res.json() : [];
        } catch { searchIndexCache = []; }
    }

    const q = query.toLowerCase();
    const scoredResults: { result: SearchResult, score: number }[] = [];

    // Combine registry and index for full search
    registry.forEach(doc => {
        let score = 0;
        const title = doc.title ? doc.title.toLowerCase() : '';
        
        if (title === q) score += 100;
        else if (title.startsWith(q)) score += 80;
        else if (title.includes(q)) score += 50;

        if (doc.tags?.some(t => t && t.toLowerCase() === q)) score += 70;
        else if (doc.tags?.some(t => t && t.toLowerCase().includes(q))) score += 30;

        const contentItem = searchIndexCache?.find(i => i.id === doc.id);
        let snippet = doc.summary;

        if (contentItem && contentItem.content) {
            const contentLower = contentItem.content.toLowerCase();
            if (contentLower.includes(q)) {
                score += 20;
                const idx = contentLower.indexOf(q);
                const start = Math.max(0, idx - 40);
                const end = Math.min(contentItem.content.length, idx + 60);
                snippet = (start > 0 ? '...' : '') + contentItem.content.substring(start, end) + (end < contentItem.content.length ? '...' : '');
            }
        }

        if (score > 0) {
            scoredResults.push({
                result: { pageId: doc.id, pageTitle: doc.title, matchSnippet: snippet },
                score
            });
        }
    });

    return scoredResults
        .sort((a, b) => b.score - a.score)
        .map(sr => sr.result)
        .slice(0, 8);
  },

  async submitChangeRequest(id: string, content: string, message: string, isPinned?: boolean, icon?: string, color?: string): Promise<void> {
    await delay(1000);
    console.debug(`Change request submitted for ${id}: ${message}`, { isPinned, icon, color });
  },

  async uploadAsset(file: File): Promise<string> {
    await delay(1500);
    return URL.createObjectURL(file);
  },

  async createNode(type: 'file' | 'folder', title: string, parent: string): Promise<void> {
    await delay(800);
    console.debug(`Node created: ${type} "${title}" under parent "${parent}"`);
  },

  async moveNode(id: string, target: string): Promise<void> {
    await delay(800);
    console.debug(`Node ${id} moved to ${target}`);
  }
};
