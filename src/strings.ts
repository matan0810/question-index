/**
 * Every text the interface shows, in one place. Components that are still JavaScript keep
 * their texts inline until they are rebuilt (CLAUDE.md, section 13).
 */
export const STRINGS = {
  // The page around every tab.
  brandName: 'מדד שאלות',
  homeLabel: 'מדד שאלות: כל הקורסים',
  switchCourse: 'החלפת קורס',
  allCourses: 'כל הקורסים',
  studyMode: 'מצב למידה',
  studyModeShort: 'למידה',
  themeToDark: 'מעבר למצב לילה',
  themeToLight: 'מעבר למצב יום',
  courseKicker: 'קורס',
  statExams: 'מבחנים',
  statQuestions: 'שאלות',
  statTopics: 'נושאים',
  filtersLabel: 'סינון לכל הטאבים',
  yearsLabel: 'שנים',
  yearFrom: 'משנה',
  yearTo: 'עד שנה',
  clearYears: 'הסרת סינון השנים',
  allLecturers: 'כל המרצים',
  lecturerLabel: 'מרצה',
  progressReset: 'איפוס',
  progressResetTitle: 'איפוס כל הסימונים',
  progressResetBody:
    'כל הסימונים יוסרו: בוצע, קשה ולחזור אליה. השאלות עצמן לא ישתנו. אי אפשר לבטל.',
  progressResetConfirm: 'איפוס הכול',
  formatTitle: 'מבנה המבחן האחרון',
  formatChapter: 'פרק',
  formatPoints: 'נק׳',
  tabsLabel: 'טאבים של הקורס',
  tabOverview: 'סקירה',
  tabExams: 'מבחנים',
  tabQuestions: 'שאלות',
  tabHeatmap: 'מפת חום',
  tabInsights: 'תובנות',
  footerSource: 'סיווג ידני',
  footerUse: 'לשימוש אישי לצורכי לימוד',
  cancel: 'ביטול',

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

/** "סימנתם 12 מתוך 332 שאלות" */
export const progressText = (done: number, total: number) => `סימנתם ${done} מתוך ${total} שאלות`;
