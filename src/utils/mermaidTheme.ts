/** Blends a hex colour over white, because Mermaid cannot read CSS colour functions. */
function tint(hex: string, percent: number): string {
  const channels = [1, 3, 5].map((start) => {
    const value = parseInt(hex.slice(start, start + 2), 16);
    return Math.round(255 - ((255 - value) * percent) / 100)
      .toString(16)
      .padStart(2, '0');
  });
  return `#${channels.join('')}`;
}

/** Mermaid draws with its own palette, so it needs the brand handed to it. */
export function mermaidTheme(
  colors: Partial<Record<string, string>>,
): Record<string, string> | null {
  if (!colors.primary && !colors.neutral) return null;
  const primary = colors.primary ?? '#0284c7';
  return {
    primaryColor: tint(primary, 12),
    primaryBorderColor: primary,
    lineColor: colors.neutral ?? '#64748b',
  };
}
