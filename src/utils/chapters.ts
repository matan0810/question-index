/**
 * A chapter's name where room is short (the heat map, the filters): without the syllabus
 * reference in brackets at its end, and with a dot after "פרק א" instead of a dash. The full
 * name stays the tooltip.
 */
export const chapterShortName = (label: string): string =>
  label
    .replace(/\s*\([^()]*\)\s*$/, '')
    .replace(/^(פרק \S+)\s+[—–-]\s+/, '$1 · ')
    .trim() || label;

/** A chapter's colour by its key, or the text colour for a key the course does not have. */
export const chapterColorOf =
  (chapters: readonly { key: string; color: string }[]) =>
  (key: string | undefined): string =>
    chapters.find((c) => c.key === key)?.color ?? 'var(--dark)';
