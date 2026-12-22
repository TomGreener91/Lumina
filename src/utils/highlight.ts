/** Splits text around case-insensitive matches; odd indices are the matches. */
export const splitMatches = (text: string, query: string): string[] => {
  if (!query) return [text];
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return text.split(new RegExp(`(${escaped})`, 'gi'));
};
