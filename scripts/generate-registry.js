
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import matter from 'gray-matter';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DOCS_DIR = path.join(__dirname, '../public/docs');
const GLOSSARY_DIR = path.join(__dirname, '../public/docs/reference/glossary');
const OUTPUT_FILE = path.join(__dirname, '../data/docs.ts');
const SEARCH_INDEX_FILE = path.join(__dirname, '../data/search-index.ts');

function extractGlossaryTerms(rawDocs = []) {
    const terms = [];
    
    // Find all docs in the reference/glossary section
    const glossaryDocs = rawDocs.filter(d => 
        d.section === 'reference/glossary' || 
        (d.category === 'Reference' && d.id && d.id.startsWith('glossary-'))
    );

    for (const doc of glossaryDocs) {
        const pathId = doc.path;
        const regex = /^#{2,3}\s+(.+)\r?\n([\s\S]*?)(?=\r?\n^#|$)/gm;
        let match;
        while ((match = regex.exec(doc.content || '')) !== null) {
            const termName = match[1].trim();
            const description = match[2].trim();
            
            if (termName && description && description.length > 10) {
                terms.push({
                    term: termName,
                    description: description,
                    path: pathId,
                    id: termName.toLowerCase().replace(/[^a-z0-9]+/g, '-')
                });
            }
        }
    }
    return terms;
}

const TAXONOMY_FILE = path.join(__dirname, '../data/taxonomy.json');
let taxonomy = {};
if (fs.existsSync(TAXONOMY_FILE)) {
    try {
        taxonomy = JSON.parse(fs.readFileSync(TAXONOMY_FILE, 'utf-8'));
    } catch (err) {
        console.warn('Warning: Could not parse data/taxonomy.json:', err.message);
    }
}

function humanize(str) {
    return str.replace(/[-_]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

function getFolderMeta(relPath) {
    const normalizedPath = relPath.replace(/\\/g, '/');
    const baseName = normalizedPath.split('/').pop() || '';
    
    // Default fallback
    let meta = {
        title: humanize(baseName),
        icon: 'Folder',
        color: 'slate',
        order: 9999
    };

    if (taxonomy[normalizedPath]) {
        meta = { ...meta, ...taxonomy[normalizedPath] };
    }

    return meta;
}

function ingestDocs(dir, parentPath = '') {
    if (!fs.existsSync(dir)) {
        console.warn(`Directory not found: ${dir}`);
        return { docs: [], reg: [], searchIndex: [] };
    }

    const items = fs.readdirSync(dir, { withFileTypes: true });
    let docs = [];
    let registryItems = [];
    let searchIndexItems = [];

    for (const item of items) {
        const fullPath = path.join(dir, item.name);
        const relativePath = path.join(parentPath, item.name);

        if (item.isDirectory()) {
            const nested = ingestDocs(fullPath, relativePath);
            docs.push(...nested.docs);
            registryItems.push(...nested.reg);
            searchIndexItems.push(...nested.searchIndex);
        } else if (item.name.endsWith('.md') && item.name !== 'folder.md') {
            const fileContent = fs.readFileSync(fullPath, 'utf-8').trim();
            const { data, content } = matter(fileContent);
            const id = data.id || item.name.replace('.md', '');
            const normalizedParent = parentPath.replace(/\\/g, '/');
            const targetSection = (data.section !== undefined ? data.section : normalizedParent).replace(/\\/g, '/').trim();

            const normalizedTags = Array.isArray(data.tags)
                ? data.tags.map(t => String(t).trim()).filter(Boolean)
                : typeof data.tags === 'string'
                    ? data.tags.split(',').map(t => t.trim()).filter(Boolean)
                    : [];

            const regItem = {
                id: id,
                title: data.title || id,
                category: data.category || (parentPath.split(path.sep).pop() || 'Doc'),
                fileName: relativePath.replace(/\\/g, '/'),
                ...data,
                tags: normalizedTags
            };
            registryItems.push(regItem);

            searchIndexItems.push({
                id: id,
                title: data.title || id,
                content: content.trim().substring(0, 10000)
            });

            docs.push({
                title: data.title || id,
                path: id,
                filePath: relativePath.replace(/\\/g, '/'),
                section: targetSection,
                content: content,
                icon: data.icon,
                color: data.color,
                order: data.order
            });
        }
    }

    return { docs, reg: registryItems, searchIndex: searchIndexItems };
}

function buildNavTree(docs) {
    const root = [];
    const nodeMap = new Map();

    // 1. Initialize all folders from taxonomy.json
    const taxKeys = Object.keys(taxonomy).sort((a, b) => a.split('/').length - b.split('/').length);
    for (const key of taxKeys) {
        const meta = getFolderMeta(key);
        const node = {
            title: meta.title,
            dirPath: key,
            icon: meta.icon,
            color: meta.color,
            order: meta.order,
            children: []
        };
        nodeMap.set(key, node);

        const parts = key.split('/');
        if (parts.length === 1) {
            root.push(node);
        } else {
            const parentKey = parts.slice(0, -1).join('/');
            const parentNode = nodeMap.get(parentKey);
            if (parentNode) {
                parentNode.children.push(node);
            } else {
                root.push(node);
            }
        }
    }

    // 2. Slot docs into their designated sections
    for (const doc of docs) {
        const docItem = {
            title: doc.title,
            path: doc.path,
            filePath: doc.filePath,
            icon: doc.icon,
            color: doc.color,
            order: doc.order
        };

        if (!doc.section) {
            root.push(docItem);
            continue;
        }

        let targetFolder = nodeMap.get(doc.section);
        if (!targetFolder) {
            // Dynamic folder creation with fallback if not explicitly in taxonomy.json
            const parts = doc.section.split('/');
            let accumulated = '';
            let currentParent = null;

            for (const part of parts) {
                accumulated = accumulated ? `${accumulated}/${part}` : part;
                let existing = nodeMap.get(accumulated);
                if (!existing) {
                    const meta = getFolderMeta(accumulated);
                    existing = {
                        title: meta.title,
                        dirPath: accumulated,
                        icon: meta.icon,
                        color: meta.color,
                        order: meta.order,
                        children: []
                    };
                    nodeMap.set(accumulated, existing);
                    if (currentParent) {
                        currentParent.children.push(existing);
                    } else {
                        root.push(existing);
                    }
                }
                currentParent = existing;
            }
            targetFolder = currentParent;
        }

        targetFolder.children.push(docItem);
    }

    // 3. Recursive sort: by order, directories first, alphabetical fallback
    function sortNodes(nodes) {
        nodes.sort((a, b) => {
            const orderA = a.order !== undefined ? a.order : 9999;
            const orderB = b.order !== undefined ? b.order : 9999;
            if (orderA !== orderB) return orderA - orderB;

            const isDirA = a.children !== undefined;
            const isDirB = b.children !== undefined;
            if (isDirA && !isDirB) return -1;
            if (!isDirA && isDirB) return 1;

            return (a.title || '').localeCompare(b.title || '');
        });

        for (const n of nodes) {
            if (n.children) sortNodes(n.children);
        }
    }

    sortNodes(root);
    return root;
}

// Execute
console.log('Scanning documentation in:', DOCS_DIR);
const { docs, reg, searchIndex } = ingestDocs(DOCS_DIR);
const nav = buildNavTree(docs);

console.log('Extracting glossary terms...');
const glossaryTerms = extractGlossaryTerms(docs);

const NAV_FILE = path.join(__dirname, '../data/navigation.ts');
const REGISTRY_FILE = path.join(__dirname, '../data/registry.ts');
const GLOSSARY_FILE = path.join(__dirname, '../data/glossary.ts');

const navContent = `// Auto-generated
import type { NavItem } from '../src/types';

export const navigationTree: NavItem[] = ${JSON.stringify(nav, null, 2)};
`;

const regContent = `// Auto-generated
import type { DocMetadata } from '../src/types';

export const docRegistry: DocMetadata[] = ${JSON.stringify(reg, null, 2)};
`;

const glossaryContent = `// Auto-generated
export const glossaryTerms: { term: string; description: string; path: string; id: string }[] = ${JSON.stringify(glossaryTerms, null, 2)};
`;

const outputDir = path.dirname(NAV_FILE);
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

fs.writeFileSync(NAV_FILE, navContent);
fs.writeFileSync(REGISTRY_FILE, regContent);
fs.writeFileSync(GLOSSARY_FILE, glossaryContent);

console.log(`Registry generated successfully with ${reg.length} documents.`);

// Write search index
const searchIndexContent = `export const searchIndex = ${JSON.stringify(searchIndex, null, 2)};`;
fs.writeFileSync(SEARCH_INDEX_FILE, searchIndexContent);
console.log(`Search index generated successfully with ${searchIndex.length} entries.`);
console.log(`Output files: ${NAV_FILE}, ${REGISTRY_FILE}, ${GLOSSARY_FILE}, ${SEARCH_INDEX_FILE}`);
