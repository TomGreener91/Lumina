/** Up to two initials from a name or email address. */
export const getInitials = (source: string | null | undefined): string =>
  (source || '?')
    .split(/[\s@._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
