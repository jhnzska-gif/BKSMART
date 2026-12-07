export function normalizeClassName(value?: string): string {
  return (value || '')
    .trim()
    .replace(/\s+/g, ' ')
    .toUpperCase()
    .replace(/\bPPLG\b/g, 'RPL');
}

export function isSameClassName(a?: string, b?: string): boolean {
  const normA = normalizeClassName(a);
  const normB = normalizeClassName(b);
  if (!normA || !normB) return false;
  return normA === normB;
}
