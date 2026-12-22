/** Anchor id for a heading, matching the ids in the table of contents. */
export const headingId = (text: string): string =>
  text
    .replace(/[*_~`]/g, '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/** Splits the body of a ```tabs block on its [Title] lines. */
export const parseTabs = (content: string): { title: string; content: string }[] => {
  const result: { title: string; content: string }[] = [];
  let current: { title: string; content: string } | null = null;
  for (const line of content.split('\n')) {
    const match = line.match(/^\[(.*?)\]$/);
    if (match) {
      if (current) result.push(current);
      current = { title: match[1], content: '' };
    } else if (current) {
      current.content += line + '\n';
    }
  }
  if (current) result.push(current);
  return result;
};
