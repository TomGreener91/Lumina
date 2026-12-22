import type { NavItem, PendingChange } from '@/types';

/** Applies staged (unpublished) changes on top of the generated navigation tree. */
export function patchNavigationTree(
  baseTree: NavItem[],
  stagedChanges: PendingChange[],
): NavItem[] {
  // Deep clone to avoid mutating base tree
  let tree = JSON.parse(JSON.stringify(baseTree)) as NavItem[];

  for (let change of stagedChanges) {
    change = { ...change, path: change.path.replace(/\\/g, '/') };
    if (change.newPath) change.newPath = change.newPath.replace(/\\/g, '/');

    if (change.type === 'CREATE_FOLDER' || change.type === 'CREATE_FILE') {
      // Path might be "parentFolder/new-item" or "new-item"
      // If it ends with .md or /folder.md, remove it for title/path extraction
      let cleanPath = change.path;
      if (cleanPath.endsWith('/folder.md')) cleanPath = cleanPath.replace('/folder.md', '');
      if (cleanPath.endsWith('.md')) cleanPath = cleanPath.replace('.md', '');

      const parts = cleanPath.split('/');
      const itemName = parts.pop()!;
      let fileTitle = itemName;
      let fileIcon = change.type === 'CREATE_FOLDER' ? 'Folder' : 'FileText';
      let fileColor = 'slate';
      let fileOrder = 999;

      if (change.content) {
        const titleMatch = change.content.match(/^title:\s*(.+)$/m);
        const iconMatch = change.content.match(/^icon:\s*(.+)$/m);
        const colorMatch = change.content.match(/^color:\s*(.+)$/m);

        if (titleMatch) fileTitle = titleMatch[1].replace(/['"]/g, '').trim();
        if (iconMatch) fileIcon = iconMatch[1].replace(/['"]/g, '').trim();
        if (colorMatch) fileColor = colorMatch[1].replace(/['"]/g, '').trim();

        const orderMatch = change.content.match(/^order:\s*(.+)$/m);
        if (orderMatch) {
          const parsedOrder = parseInt(orderMatch[1].replace(/['"]/g, '').trim(), 10);
          if (!isNaN(parsedOrder)) fileOrder = parsedOrder;
        }
      }

      const newNode: NavItem = {
        title: fileTitle,
        path: change.type === 'CREATE_FOLDER' ? undefined : itemName, // Use flattened slug for docs
        dirPath: change.type === 'CREATE_FOLDER' ? cleanPath : undefined,
        filePath: change.type === 'CREATE_FILE' ? cleanPath + '.md' : undefined,
        children: change.type === 'CREATE_FOLDER' ? [] : undefined,
        icon: fileIcon,
        color: fileColor,
        order: fileOrder,
      };

      if (parts.length === 0) {
        // Root level
        tree.push(newNode);
      } else {
        // Find parent
        const parentPath = parts.join('/');
        const parentNode = findNodeByPath(tree, parentPath, true);
        if (parentNode) {
          if (!parentNode.children) parentNode.children = [];
          parentNode.children.push(newNode);
        } else {
          // If parent not found, just push to root for now
          tree.push(newNode);
        }
      }
    } else if (change.type === 'UPDATE_FILE') {
      const cleanPath = change.path.replace(/\.md$/, '').replace(/\/folder$/, '');
      const nodeToUpdate = findNodeByPath(tree, cleanPath);
      if (nodeToUpdate && change.content) {
        // Extract basic frontmatter without full parser
        const titleMatch = change.content.match(/^title:\s*(.+)$/m);
        const iconMatch = change.content.match(/^icon:\s*(.+)$/m);
        const colorMatch = change.content.match(/^color:\s*(.+)$/m);

        if (titleMatch) nodeToUpdate.title = titleMatch[1].replace(/['"]/g, '').trim();
        if (iconMatch) nodeToUpdate.icon = iconMatch[1].replace(/['"]/g, '').trim();
        if (colorMatch) nodeToUpdate.color = colorMatch[1].replace(/['"]/g, '').trim();

        const orderMatch = change.content.match(/^order:\s*(.+)$/m);
        if (orderMatch) {
          const parsedOrder = parseInt(orderMatch[1].replace(/['"]/g, '').trim(), 10);
          if (!isNaN(parsedOrder)) nodeToUpdate.order = parsedOrder;
        }
      }
    } else if (change.type === 'DELETE_FILE' || change.type === 'DELETE_FOLDER') {
      tree = deleteNodeByPath(tree, change.path.replace(/\.md$/, '').replace(/\/folder$/, ''));
    } else if (change.type === 'MOVE_ITEM' && change.newPath) {
      const cleanOldPath = change.path.replace(/\.md$/, '').replace(/\/folder$/, '');
      const nodeToMove = findNodeByPath(tree, cleanOldPath);
      if (nodeToMove) {
        tree = deleteNodeByPath(tree, cleanOldPath);

        const cleanNewPath = change.newPath.replace(/\.md$/, '').replace(/\/folder$/, '');
        const parts = cleanNewPath.split('/');
        const newItemName = parts.pop()!;
        nodeToMove.path = nodeToMove.children ? undefined : newItemName; // Folders undefined, files flattened
        nodeToMove.dirPath = nodeToMove.children ? cleanNewPath : undefined;
        nodeToMove.filePath = !nodeToMove.children ? cleanNewPath + '.md' : undefined;

        if (parts.length === 0) {
          tree.push(nodeToMove);
        } else {
          const parentPath = parts.join('/');
          const parentNode = findNodeByPath(tree, parentPath, true);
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

  const sortTree = (nodes: NavItem[]) => {
    nodes.sort((a, b) => {
      const orderA = a.order ?? 999;
      const orderB = b.order ?? 999;
      if (orderA !== orderB) return orderA - orderB;

      const isFolderA = a.children !== undefined;
      const isFolderB = b.children !== undefined;

      if (isFolderA && !isFolderB) return -1;
      if (!isFolderA && isFolderB) return 1;

      return a.title.localeCompare(b.title);
    });
    nodes.forEach((node) => {
      if (node.children) sortTree(node.children);
    });
  };
  sortTree(tree);

  return tree;
}

function findNodeByPath(
  nodes: NavItem[],
  targetPath: string,
  isFolderOnly = false,
): NavItem | undefined {
  // A clean recursive scan for dirPath or filePath
  const search = (ns: NavItem[]): NavItem | undefined => {
    for (const n of ns) {
      if (n.dirPath === targetPath) return n;
      if (!isFolderOnly && n.filePath === targetPath + '.md') return n;
      // Fallback: if no filePath (maybe root level generated issue), check if dirPath matches parent and path matches name
      if (
        !isFolderOnly &&
        !n.children &&
        n.path === targetPath.split('/').pop() &&
        targetPath.split('/').length === 1
      )
        return n;

      if (n.children) {
        const found = search(n.children);
        if (found) return found;
      }
    }
    return undefined;
  };
  return search(nodes);
}

function deleteNodeByPath(nodes: NavItem[], targetPath: string): NavItem[] {
  return nodes.filter((node) => {
    if (node.dirPath === targetPath) return false;
    if (node.filePath === targetPath + '.md') return false;
    // Fallback for root level slug matching
    if (
      !node.children &&
      node.path === targetPath.split('/').pop() &&
      targetPath.split('/').length === 1
    )
      return false;

    if (node.children) {
      node.children = deleteNodeByPath(node.children, targetPath);
    }
    return true;
  });
}
