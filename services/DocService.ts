
import { docRegistry } from '../data/registry';
import { navigationTree as initialTree } from '../data/navigation';
import { searchIndex } from '../data/search-index';
import { DocPage, DocManifestItem, SearchResult, PullRequest, NavItem, DocMetadata, DocSection, DocTocItem } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

let currentTree: NavItem[] = JSON.parse(JSON.stringify(initialTree));
const registry: DocMetadata[] = JSON.parse(JSON.stringify(docRegistry));

export const parseMarkdown = (raw: string): { frontmatter: any, content: string, sections: DocSection[], toc: DocTocItem[] } => {
  // Trim leading whitespace to handle cases where files start with blank lines
  const trimmedRaw = raw.trimStart();
  let content = trimmedRaw;
  const frontmatter: any = {};
  
  // More robust regex for frontmatter (handles optional trailing newlines)
  const fmMatch = trimmedRaw.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (fmMatch) {
    content = trimmedRaw.substring(fmMatch[0].length).trimStart();
    const fmText = fmMatch[1];
    const lines = fmText.split(/\r?\n/);
    lines.forEach(line => {
      const match = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
      if (match) {
        let key = match[1].trim();
        let value = match[2].trim().replace(/^['"](.*)['"]$/, '$1'); // strip quotes
        frontmatter[key] = value;
      }
    });
  }

  const lines = content.split('\n');
  const sections: DocSection[] = [];
  const toc: DocTocItem[] = [];
  
  let currentSection: DocSection = { id: 'overview', title: 'Overview', content: '' };
  let hasContent = false;
  let inCodeBlock = false;

  lines.forEach(lineRaw => {
    const line = lineRaw.replace(/\r$/, '');
    const trimmed = line.trim();
    if (trimmed.startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      currentSection.content += line + '\n';
      hasContent = true;
      return;
    }

    if (!inCodeBlock) {
      const headerMatch = line.match(/^(#{1,4})\s+(.+)$/);
      if (headerMatch) {
        const level = headerMatch[1].length;
        const text = headerMatch[2].trim();
        // Remove markdown formatting characters for the ID and text
        const cleanText = text.replace(/[*_~`]/g, '');
        const id = cleanText.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
        toc.push({ id, text: cleanText, level });
      }

      const h2Match = line.match(/^##\s+(.+)$/);
      if (h2Match) {
        if (hasContent) sections.push({ ...currentSection, content: currentSection.content.trim() });
        const title = h2Match[1].trim().replace(/[*_~`]/g, '');
        const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
        currentSection = { id, title, content: '' };
        hasContent = false;
        return;
      }
    }

    currentSection.content += line + '\n';
    if (line.trim()) hasContent = true;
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
    const normalize = (p: string) => p.replace(/\\/g, '/');
    const metadata = registry.find(d => 
      d.id === id || 
      normalize(d.fileName) === normalize(id) || 
      normalize(d.fileName) === normalize(id + '.md')
    );
    if (!metadata) return null;

    try {
        const response = await fetch(`/docs/${metadata.fileName}`);
        if (!response.ok) return null;
        const rawText = await response.text();
        const { content, sections, toc } = parseMarkdown(rawText);

        // Calculate Backlinks using the imported index
        const backlinks = searchIndex
            .filter(item => item.id !== metadata.id && item.content.toLowerCase().includes(metadata.id.toLowerCase()))
            .map(item => ({ id: item.id, title: item.title }));

        // Calculate Related (simple: same category or tag overlap)
        const related = registry
            .filter(d => d.id !== metadata.id && (d.category === metadata.category || d.tags?.some(t => metadata.tags?.includes(t))))
            .slice(0, 3);

        return { ...metadata, sections, toc, content, rawContent: rawText, backlinks, related };
    } catch (error) {
        return null;
    }
  },

  async searchDocs(query: string): Promise<SearchResult[]> {
    if (!query.trim()) return [];

    const q = query.toLowerCase();
    const scoredResults: { result: SearchResult, score: number }[] = [];

    // Combine registry and index for full search
    registry.forEach(doc => {
        let score = 0;
        const title = doc.title.toLowerCase();
        
        if (title === q) score += 100;
        else if (title.startsWith(q)) score += 80;
        else if (title.includes(q)) score += 50;

        if (doc.tags?.some(t => t.toLowerCase() === q)) score += 70;
        else if (doc.tags?.some(t => t.toLowerCase().includes(q))) score += 30;

        const contentItem = searchIndex.find(i => i.id === doc.id);
        let snippet = doc.summary;

        if (contentItem) {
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

  async submitChangeRequest(
    docId: string, 
    newContent: string, 
    summary: string, 
    pinned: boolean, 
    icon?: string, 
    color?: string,
    assetsData?: {name: string, content: string}[],
    authorName?: string,
    commitMessage?: string
  ): Promise<PullRequest> {
    const docMeta = registry.find(d => d.id === docId);
    if (!docMeta) {
        throw new Error("Document metadata not found");
    }

    const response = await fetch('/.netlify/functions/submit-pr', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        docId,
        fileName: docMeta.fileName,
        newContent,
        summary,
        pinned,
        icon,
        color,
        assetsData,
        authorName,
        commitMessage
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`Failed to submit PR: ${errorData.error || response.statusText}`);
    }

    const data = await response.json();
    console.log("PR Created:", data);

    // Update local state for immediate feedback
    docMeta.pinned = pinned;
    docMeta.lastUpdated = new Date().toISOString().split('T')[0];
    if (icon !== undefined) docMeta.icon = icon;
    if (color) docMeta.color = color;

    // Update Navigation Tree Icons/Colors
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
      id: data.prNumber?.toString() || Math.random().toString(36).substr(2, 9),
      docId,
      status: 'open',
      title: summary,
      timestamp: new Date()
    };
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
