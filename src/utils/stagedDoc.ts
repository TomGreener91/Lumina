import type { PendingChange } from '@/types';

/** The staged change (if any) that overrides the published version of a doc. */
export const findStagedDoc = (changes: PendingChange[], docId: string): PendingChange | undefined =>
  changes.find((c) => {
    const normalizedPath = c.path.replace(/\\/g, '/');
    if (c.type === 'UPDATE_FILE' || c.type === 'CREATE_FILE') {
      return (
        normalizedPath.split('/').pop()?.replace(/\.md$/, '') === docId || normalizedPath === docId
      );
    }
    if (c.type === 'MOVE_ITEM' && c.newPath) {
      const normalizedNewPath = c.newPath.replace(/\\/g, '/');
      return (
        normalizedNewPath
          .split('/')
          .pop()
          ?.replace(/\.md$/, '')
          .replace(/\/folder$/, '') === docId || normalizedNewPath === docId
      );
    }
    return false;
  });

/** Frontmatter tags arrive as a comma-separated string; fall back to the published tags. */
export const parseTags = (value: string | undefined, fallback?: string[]): string[] | undefined =>
  typeof value === 'string' ? value.split(',').map((t) => t.trim()) : fallback;
