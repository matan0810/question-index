/**
 * Every text the interface shows, in one place. Components that are still JavaScript keep
 * their texts inline until they are rebuilt (CLAUDE.md, section 13).
 */
export const STRINGS = {
  recurringTitle: 'שאלות שחוזרות',
  recurringSub: 'אותה שאלה בתחפושות שונות. לחצו לשיטה ולכל הגרסאות',
  recurringPitfall: 'מלכודת',
  recurringExams: 'מבחנים',
  recurringOpenAll: 'לכל השאלות',
  recurringShowAll: 'הצג את כולן',
  recurringShowFewer: 'הצג פחות',
  familyLinkLabel: 'חוזרת',
  familyLinkTitle: 'שאלה שחוזרת: לחצו לכל הגרסאות שלה',
  familyBannerLabel: 'שאלה שחוזרת',
  familyBannerClear: 'הסר',
  familyBannerClearTitle: 'הסר את סינון השאלה החוזרת',
} as const;

/** "ב-7 מבחנים" */
export const examCountText = (count: number) => (count === 1 ? 'במבחן אחד' : `ב-${count} מבחנים`);

/** "2006–2025", or a single year. */
export const yearSpanText = (first: number | null, last: number | null) =>
  first === null || last === null ? '' : first === last ? String(first) : `${first}–${last}`;
