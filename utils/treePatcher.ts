import { NavItem } from '../types';
import { PendingChange } from '../contexts/WorkspaceContext';

export function patchNavigationTree(baseTree: NavItem[], stagedChanges: PendingChange[]): NavItem[] {
  // Deep clone to avoid mutating base tree
  let tree: NavItem[] = JSON.parse(JSON.stringify(baseTree));

  for (const change of stagedChanges) {
    if (change.type === 'CREATE_FOLDER' || change.type === 'CREATE_FILE') {
      // Path might be "parentFolder/new-item" or "new-item"
      // If it ends with .md or /folder.md, remove it for title/path extraction
      let cleanPath = change.path;
      if (cleanPath.endsWith('/folder.md')) cleanPath = cleanPath.replace('/folder.md', '');
      if (cleanPath.endsWith('.md')) cleanPath = cleanPath.replace('.md', '');

      const parts = cleanPath.split('/');
      const itemName = parts.pop()!;
      
      const newNode: NavItem = {
        title: itemName,
        path: change.type === 'CREATE_FOLDER' ? undefined : itemName, // Use flattened slug for docs
        dirPath: change.type === 'CREATE_FOLDER' ? cleanPath : undefined,
        children: change.type === 'CREATE_FOLDER' ? [] : undefined,
        icon: change.type === 'CREATE_FOLDER' ? 'Folder' : 'FileText',
        color: 'slate',
        order: 999
      };

      if (parts.length === 0) {
        // Root level
        tree.push(newNode);
      } else {
        // Find parent
        const parentPath = parts.join('/');
        let parentNode = findNode(tree, parentPath);
        if (parentNode) {
          if (!parentNode.children) parentNode.children = [];
          parentNode.children.push(newNode);
        } else {
          // If parent not found, just push to root for now
          tree.push(newNode);
        }
      }
    } else if (change.type === 'DELETE_FILE' || change.type === 'DELETE_FOLDER') {
       tree = deleteNode(tree, change.path.replace(/\.md$/, '').replace(/\/folder$/, ''));
    } else if (change.type === 'MOVE_ITEM' && change.newPath) {
       const cleanOldPath = change.path.replace(/\.md$/, '').replace(/\/folder$/, '');
       const nodeToMove = findNode(tree, cleanOldPath);
       if (nodeToMove) {
          tree = deleteNode(tree, cleanOldPath);
          
          let cleanNewPath = change.newPath.replace(/\.md$/, '').replace(/\/folder$/, '');
          const parts = cleanNewPath.split('/');
          const newItemName = parts.pop()!;
          nodeToMove.title = newItemName;
          nodeToMove.path = nodeToMove.children ? undefined : newItemName; // Folders undefined, files flattened
          nodeToMove.dirPath = nodeToMove.children ? cleanNewPath : undefined; // Folders have dirPath, files undefined

          if (parts.length === 0) {
             tree.push(nodeToMove);
          } else {
             const parentPath = parts.join('/');
             const parentNode = findNode(tree, parentPath);
             if (parentNode) {
                if (!parentNode.children) parentNode.children = [];
                parentNode.children.push(nodeToMove);
             } else {
                tree.push(nodeToMove);
             }
          }
       }
    }
  }

  return tree;
}

function findNode(nodes: NavItem[], targetPath: string): NavItem | undefined {
  for (const node of nodes) {
    if (node.dirPath === targetPath) return node; // Matches folder
    if (!node.children && node.path === targetPath) return node; // Matches file
    if (node.children) {
      const found = findNode(node.children, targetPath);
      if (found) return found;
    }
  }
  return undefined;
}

function deleteNode(nodes: NavItem[], targetPath: string): NavItem[] {
  return nodes.filter(node => {
    if (node.dirPath === targetPath) return false;
    if (!node.children && node.path === targetPath) return false;
    if (node.children) {
      node.children = deleteNode(node.children, targetPath);
      if (node.children.length === 0 && !node.dirPath) return false;
    }
    return true;
  });
}
