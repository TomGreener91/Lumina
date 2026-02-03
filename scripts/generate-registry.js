
/**
 * DOCUMENTATION REGISTRY GENERATOR
 * 
 * This script is intended to be run during the build process (CI/CD).
 * It scans the public/docs directory, parses YAML frontmatter,
 * and generates the `src/data/docs.ts` file automatically.
 * 
 * Usage: node scripts/generate-registry.js
 */

const fs = require('fs');
const path = require('path');
const matter = require('gray-matter'); // Assuming gray-matter is installed

const DOCS_DIR = path.join(__dirname, '../public/docs');
const OUTPUT_FILE = path.join(__dirname, '../src/data/docs.ts');

function scanDirectory(dir, parentPath = '') {
    const items = fs.readdirSync(dir, { withFileTypes: true });
    let navItems = [];
    let registryItems = [];

    for (const item of items) {
        const fullPath = path.join(dir, item.name);
        
        if (item.isDirectory()) {
            // Recursive scan
            const { nav, reg } = scanDirectory(fullPath, path.join(parentPath, item.name));
            registryItems.push(...reg);
            
            // Check for index.md to get folder metadata
            const indexPath = path.join(fullPath, 'index.md');
            let folderMeta = { title: item.name, icon: 'Folder' };
            
            if (fs.existsSync(indexPath)) {
                const fileContent = fs.readFileSync(indexPath, 'utf-8');
                const { data } = matter(fileContent);
                folderMeta = { ...folderMeta, ...data };
                
                // Add index page to registry
                registryItems.push({
                    id: data.id || item.name,
                    title: data.title,
                    category: 'Root',
                    fileName: path.join(parentPath, item.name, 'index.md'),
                    ...data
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
            const { data } = matter(fileContent);
            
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
        }
    }
    return { nav: navItems, reg: registryItems };
}

// Execute
console.log('Scanning documentation...');
const { nav, reg } = scanDirectory(DOCS_DIR);

const fileContent = `
import { DocMetadata, NavItem } from '../types';

export const navigationTree: NavItem[] = ${JSON.stringify(nav, null, 2)};

export const docRegistry: DocMetadata[] = ${JSON.stringify(reg, null, 2)};
`;

fs.writeFileSync(OUTPUT_FILE, fileContent);
console.log(`Registry generated at ${OUTPUT_FILE}`);
