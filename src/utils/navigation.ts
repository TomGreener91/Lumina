import type { NavItem } from '@/types';

/** First navigable doc path in a node's subtree, falling back to the node's own path. */
export const getResolvedPath = (node: NavItem): string | undefined => {
  if (!node.children || node.children.length === 0) return node.path;
  for (const child of node.children) {
    const resolved = getResolvedPath(child);
    if (resolved) return resolved;
  }
  return node.path;
};

/**
 * Recursive function to check if a specific path exists within a node's subtree
 */
const hasPathInSubtree = (item: NavItem, targetPath: string): boolean => {
  if (item.path === targetPath) return true;
  if (item.children) {
    return item.children.some((child) => hasPathInSubtree(child, targetPath));
  }
  return false;
};

/**
 * Finds the top-level root node that contains the given docId/path.
 * Returns the first matching root or the first root in the tree if none found (fallback).
 */
export const findActiveRoot = (tree: NavItem[], currentPath: string): NavItem => {
  // Normalize path (remove leading /docs/ if present, though we usually get just ID)
  const normalizedPath = currentPath.replace(/^\/docs\//, '');

  const match = tree.find((root) => hasPathInSubtree(root, normalizedPath));
  return match || tree[0];
};
