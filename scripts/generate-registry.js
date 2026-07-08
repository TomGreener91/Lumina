
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import matter from 'gray-matter';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DOCS_DIR = path.join(__dirname, '../public/docs');
const OUTPUT_FILE = path.join(__dirname, '../data/docs.ts');
const SEARCH_INDEX_FILE = path.join(__dirname, '../data/search-index.ts');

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
            
            // Check for folder.md to get folder metadata
            const indexPath = path.join(fullPath, 'folder.md');
            let folderMeta = { title: item.name, icon: 'Folder' };
            
            if (fs.existsSync(indexPath)) {
                const fileContent = fs.readFileSync(indexPath, 'utf-8');
                const { data } = matter(fileContent);
                folderMeta = { ...folderMeta, ...data };
            }

            registryItems.push(...reg);
            searchIndexItems.push(...searchIndex);

            // Determine the path by linking to the first child's path (recursive)
            const findFirstPath = (items) => {
                for (const item of items) {
                    if (!item.children) return item.path;
                    const childPath = findFirstPath(item.children);
                    if (childPath) return childPath;
                }
                return null;
            };
            
            let folderPath = findFirstPath(nav);

            navItems.push({
                title: folderMeta.title,
                path: folderPath,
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
                fileName: relativePath,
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

const fileContent = `
import { DocMetadata, NavItem } from '../types';

export const navigationTree: NavItem[] = ${JSON.stringify(nav, null, 2)};

export const docRegistry: DocMetadata[] = ${JSON.stringify(reg, null, 2)};
`;

// Ensure directory exists
const outputDir = path.dirname(OUTPUT_FILE);
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

fs.writeFileSync(OUTPUT_FILE, fileContent);
console.log(`Registry generated successfully with ${reg.length} documents.`);

// Write search index
const searchIndexContent = `export const searchIndex = ${JSON.stringify(searchIndex, null, 2)};`;
fs.writeFileSync(SEARCH_INDEX_FILE, searchIndexContent);
console.log(`Search index generated successfully with ${searchIndex.length} entries.`);
console.log(`Output files: ${OUTPUT_FILE}, ${SEARCH_INDEX_FILE}`);
