/** Sets `key: value` in a frontmatter block, adding the line if the key is missing. */
export const setFrontmatterValue = (content: string, key: string, value: string): string => {
  const regex = new RegExp(`^${key}:.*$`, 'm');
  return regex.test(content)
    ? content.replace(regex, `${key}: ${value}`)
    : content.replace(/^(---[\s\S]+?)(---)/, `$1${key}: ${value}\n$2`);
};

/** Separates the frontmatter block (kept verbatim) from the editable body. */
export const splitFrontmatter = (raw: string): { frontmatter: string; body: string } => {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  return match
    ? { frontmatter: match[0] + '\n', body: raw.substring(match[0].length).trimStart() }
    : { frontmatter: '', body: raw };
};
