import { NavItem } from '../types';

/**
 * Recursive function to check if a specific path exists within a node's subtree
 */
const hasPathInSubtree = (item: NavItem, targetPath: string): boolean => {
  if (item.path === targetPath) return true;
  if (item.children) {
    return item.children.some(child => hasPathInSubtree(child, targetPath));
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
  
  const match = tree.find(root => hasPathInSubtree(root, normalizedPath));
  return match || tree[0];
};