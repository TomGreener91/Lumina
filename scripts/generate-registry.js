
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

function extractGlossaryTerms() {
    if (!fs.existsSync(GLOSSARY_DIR)) return [];
    
    const terms = [];
    const files = fs.readdirSync(GLOSSARY_DIR).filter(f => f.endsWith('.md') && f !== 'folder.md');
    
    for (const file of files) {
        const fullPath = path.join(GLOSSARY_DIR, file);
        const fileContent = fs.readFileSync(fullPath, 'utf-8');
        const { data, content } = matter(fileContent);
        const pathId = data.id || file.replace('.md', '');
        
        // Match `## Term Name` or `### Term Name` followed by its description
        const regex = /^#{2,3}\s+(.+)\r?\n([\s\S]*?)(?=\r?\n^#|$)/gm;
        let match;
        while ((match = regex.exec(content)) !== null) {
            const termName = match[1].trim();
            const description = match[2].trim();
            
            // Skip overview or category headers if they don't have descriptions, 
            // but the regex enforces some non-empty description. We just want to make sure it's valid.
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

function getFolderMetadata(dirName, relativePath, fullPath) {
    const normalizedPath = relativePath.replace(/\\/g, '/');
    
    // Default fallback
    let meta = {
        title: humanize(dirName),
        icon: 'Folder',
        color: 'slate',
        order: 9999
    };

    // 1. Check taxonomy.json
    if (taxonomy[normalizedPath]) {
        meta = { ...meta, ...taxonomy[normalizedPath] };
    }

    // 2. Check legacy folder.md for backward compatibility
    const indexPath = path.join(fullPath, 'folder.md');
    if (fs.existsSync(indexPath)) {
        try {
            const fileContent = fs.readFileSync(indexPath, 'utf-8');
            const { data } = matter(fileContent);
            meta = { ...meta, ...data };
        } catch (e) {
            console.warn(`Warning: Failed to parse ${indexPath}`);
        }
    }

    return meta;
}

function scanDirectory(dir, parentPath = '') {
    if (!fs.existsSync(dir)) {
        console.warn(`Directory not found: ${dir}`);
        return { nav: [], reg: [], searchIndex: [] };
    }

    const items = fs.readdirSync(dir, { withFileTypes: true });
    let navItems = [];
    let registryItems = [];
    let searchIndexItems = [];

    // Sort items: directories first, then files
    items.sort((a, b) => {
        if (a.isDirectory() && !b.isDirectory()) return -1;
        if (!a.isDirectory() && b.isDirectory()) return 1;
        return a.name.localeCompare(b.name);
    });

    for (const item of items) {
        const fullPath = path.join(dir, item.name);
        const relativePath = path.join(parentPath, item.name);
        
        if (item.isDirectory()) {
            // Recursive scan
            const { nav, reg, searchIndex } = scanDirectory(fullPath, relativePath);
            
            const folderMeta = getFolderMetadata(item.name, relativePath, fullPath);

            registryItems.push(...reg);
            searchIndexItems.push(...searchIndex);

            navItems.push({
                title: folderMeta.title,
                dirPath: relativePath.replace(/\\/g, '/'),
                icon: folderMeta.icon,
                color: folderMeta.color,
                order: folderMeta.order,
                children: nav
            });

        } else if (item.name.endsWith('.md') && item.name !== 'folder.md') {
            const fileContent = fs.readFileSync(fullPath, 'utf-8').trim();
            const { data, content } = matter(fileContent);
            
            const id = data.id || item.name.replace('.md', '');
            
            registryItems.push({
                id: id,
                title: data.title || id,
                category: data.category || (parentPath.split(path.sep).pop() || 'Doc'),
                fileName: relativePath.replace(/\\/g, '/'),
                ...data
            });

            searchIndexItems.push({
                id: id,
                title: data.title || id,
                content: content.trim().substring(0, 10000)
            });

            navItems.push({
                title: data.title || id,
                path: id,
                filePath: relativePath.replace(/\\/g, '/'),
                icon: data.icon,
                color: data.color,
                order: data.order
            });
        }
    }

    // Sort nav items based on 'order' field, falling back to directories first, then alphabetical
    navItems.sort((a, b) => {
        const orderA = a.order !== undefined ? a.order : 9999;
        const orderB = b.order !== undefined ? b.order : 9999;
        if (orderA !== orderB) return orderA - orderB;
        
        const isDirA = a.children !== undefined;
        const isDirB = b.children !== undefined;
        if (isDirA && !isDirB) return -1;
        if (!isDirA && isDirB) return 1;

        return (a.title || '').localeCompare(b.title || '');
    });

    return { nav: navItems, reg: registryItems, searchIndex: searchIndexItems };
}

// Execute
console.log('Scanning documentation in:', DOCS_DIR);
const { nav, reg, searchIndex } = scanDirectory(DOCS_DIR);

console.log('Extracting glossary terms...');
const glossaryTerms = extractGlossaryTerms();

const NAV_FILE = path.join(__dirname, '../data/navigation.ts');
const REGISTRY_FILE = path.join(__dirname, '../data/registry.ts');
const GLOSSARY_FILE = path.join(__dirname, '../data/glossary.ts');

const navContent = `// Auto-generated
import { NavItem } from '../types';

export const navigationTree: NavItem[] = ${JSON.stringify(nav, null, 2)};
`;

const regContent = `// Auto-generated
import { DocMetadata } from '../types';

export const docRegistry: DocMetadata[] = ${JSON.stringify(reg, null, 2)};
`;

const glossaryContent = `// Auto-generated
export const glossaryTerms = ${JSON.stringify(glossaryTerms, null, 2)};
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
