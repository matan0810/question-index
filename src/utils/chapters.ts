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
