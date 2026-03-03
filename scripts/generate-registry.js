
/**
 * DOCUMENTATION REGISTRY GENERATOR
 * 
 * This script is intended to be run during the build process (CI/CD).
 * It scans the public/docs directory, parses YAML frontmatter,
 * and generates the `src/data/docs.ts` file automatically.
 * 
 * Usage: node scripts/generate-registry.js
 */

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DOCS_DIR = path.join(__dirname, '../public/docs');
const OUTPUT_FILE = path.join(__dirname, '../data/docs.ts');
const SEARCH_INDEX_FILE = path.join(__dirname, '../public/search-index.json');

function scanDirectory(dir, parentPath = '') {
    const items = fs.readdirSync(dir, { withFileTypes: true });
    let navItems = [];
    let registryItems = [];
    let searchIndex = [];

    for (const item of items) {
        const fullPath = path.join(dir, item.name);
        
        if (item.isDirectory()) {
            // Recursive scan
            const { nav, reg, search } = scanDirectory(fullPath, path.join(parentPath, item.name));
            registryItems.push(...reg);
            searchIndex.push(...search);
            
            // Check for index.md to get folder metadata
            const indexPath = path.join(fullPath, 'index.md');
            let folderMeta = { title: item.name, icon: 'Folder' };
            
            if (fs.existsSync(indexPath)) {
                const fileContent = fs.readFileSync(indexPath, 'utf-8');
                const { data, content } = matter(fileContent);
                folderMeta = { ...folderMeta, ...data };
                
                const id = data.id || item.name;
                // Add index page to registry
                registryItems.push({
                    id: id,
                    title: data.title,
                    category: 'Root',
                    fileName: path.join(parentPath, item.name, 'index.md'),
                    ...data
                });
                
                searchIndex.push({
                    id: id,
                    title: data.title || id,
                    content: content.replace(/#+\s/g, '').replace(/\n/g, ' ').trim().substring(0, 1000)
                });
            }

            navItems.push({
                title: folderMeta.title,
                path: item.name,
                icon: folderMeta.icon,
                color: folderMeta.color,
                children: nav
            });

        } else if (item.name.endsWith('.md') && item.name !== 'index.md') {
            const fileContent = fs.readFileSync(fullPath, 'utf-8');
            const { data, content } = matter(fileContent);
            
            const id = data.id || item.name.replace('.md', '');
            
            registryItems.push({
                id: id,
                title: data.title || id,
                category: 'Doc',
                fileName: path.join(parentPath, item.name),
                ...data
            });

            navItems.push({
                title: data.title || id,
                path: id,
                icon: data.icon,
                color: data.color // Captured color for leaf nodes
            });
            
            searchIndex.push({
                id: id,
                title: data.title || id,
                content: content.replace(/#+\s/g, '').replace(/\n/g, ' ').trim().substring(0, 1000)
            });
        }
    }
    return { nav: navItems, reg: registryItems, search: searchIndex };
}

// Execute
console.log('Scanning documentation...');
const { nav, reg, search } = scanDirectory(DOCS_DIR);

const fileContent = `
import { DocMetadata, NavItem } from '../types';

export const navigationTree: NavItem[] = ${JSON.stringify(nav, null, 2)};

export const docRegistry: DocMetadata[] = ${JSON.stringify(reg, null, 2)};
`;

fs.writeFileSync(OUTPUT_FILE, fileContent);
console.log(`Registry generated at ${OUTPUT_FILE}`);

fs.writeFileSync(SEARCH_INDEX_FILE, JSON.stringify(search, null, 2));
console.log(`Search index generated at ${SEARCH_INDEX_FILE}`);
