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

  noData: 'אין נתונים',
  insightsBasedOn: 'מבוסס על',
  insightsAllLecturers: 'כל המרצים',
  insightsChange: 'שינוי',
  standingPractised: 'מהנושאים החשובים תרגלתם',
  standingNext: 'הבא בתור',
  standingAllDone: 'תרגלתם את כל הנושאים החשובים',
  standingGo: 'לשאלות',
  topTitle: 'מה הכי חשוב ללמוד',
  topPoints: 'נק׳',
  coverageTitle: 'כמה צריך ללמוד',
  coverageAxis: 'מספר הנושאים, מהשווה ביותר',
  askTitle: 'איך שואלים',
  askOther: 'אחר',
  changesTitle: 'מה השתנה לאחרונה',
  changesUp: 'בעלייה',
  changesDown: 'בירידה',
  changesNone: 'אין שינוי בולט',
  rareTitle: 'נדירים',
  rareSub: 'במבחן אחד או שניים',

  recurringTitle: 'שאלות שחוזרות',
  recurringPitfall: 'מלכודת',
  recurringShowFewer: 'הצג פחות',
  familyLinkLabel: 'חוזרת',
  familyLinkTitle: 'שאלה שחוזרת: לחצו לכל הגרסאות שלה',
  familyBannerLabel: 'שאלה שחוזרת',
  familyBannerClear: 'הסר',
  familyBannerClearTitle: 'הסר את סינון השאלה החוזרת',
} as const;

/** "5 מתוך 8" */
export const ofText = (part: number, whole: number) => `${part} מתוך ${whole}`;
/** "כ־5 נק׳" */
export const aboutPoints = (points: number) => `כ־${Math.round(points)} ${STRINGS.topPoints}`;
export const topSub = (exams: number) =>
  `מספר המבחנים, מתוך ${exams}, וכמה נקודות שווה הנושא במבחן`;
export const recurringSub = (firstYear: number) =>
  `אותה שאלה בתחפושות שונות. המספר: בכמה מבחנים הופיעה. כל ריבוע הוא שנה, מ־${firstYear} מימין`;
export const recurringOpenAll = (questions: number) => `לכל ${questions} השאלות`;
export const recurringShowAll = (families: number) => `כל ${families} השאלות החוזרות`;
export const coverageSub = (k10: number, k20: number | null) =>
  k20 === null
    ? `10 נושאים מכסים ${k10}% מהנקודות`
    : `20 נושאים מכסים ${k20}% מהנקודות, 10 נושאים ${k10}%`;
export const changesSub = (recent: number, earlier: number) =>
  `בכמה מ־${recent} המבחנים האחרונים הופיע הנושא, לעומת ${earlier} שלפניהם`;
export const changesVersus = (earlier: number, of: number) => `לעומת ${earlier} מתוך ${of}`;
export const askSub = (label: string, recent: number, earlier: number) =>
  `${label}: ${recent}% מהשאלות לאחרונה, ${earlier}% קודם`;
export const examsInView = (exams: number) => `${exams} מבחנים`;

/** "ב-7 מבחנים" */
export const examCountText = (count: number) => (count === 1 ? 'במבחן אחד' : `ב-${count} מבחנים`);

/** "2006–2025", or a single year. */
export const yearSpanText = (first: number | null, last: number | null) =>
  first === null || last === null ? '' : first === last ? String(first) : `${first}–${last}`;

/** "סימנתם 12 מתוך 332 שאלות" */
export const progressText = (done: number, total: number) => `סימנתם ${done} מתוך ${total} שאלות`;
