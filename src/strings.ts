import { daysBetween, weekday } from './utils/days.ts';
import type { QuestionReportKind } from '../shared/report';
import type { AnswerForm } from './courses/types';

/**
 * Every text the interface shows, in one place.
 */
export const STRINGS = {
  // The page around every tab.
  brandName: 'Pastpaper',
  homeLabel: 'Pastpaper: כל הקורסים',
  switchCourse: 'החלפת קורס',
  allCourses: 'כל הקורסים',
  tagline: 'ניתוח מבחנים, נושאים ומגמות',
  pickerContinue: 'ממשיכים מאיפה שעצרת',
  pickerGo: 'להמשיך',
  pickerChoose: 'בחרו קורס',
  loading: 'טוען…',
  loadFailed: 'לא הצלחנו לטעון. בדקו את החיבור לאינטרנט.',
  tryAgain: 'לנסות שוב',
  statYears: 'שנים',
  errorTitle: 'משהו השתבש',
  errorText: 'אירעה תקלה בלתי צפויה בעת הצגת העמוד.',
  settingsLabel: 'הגדרות',
  settingsClose: 'סגירת ההגדרות',
  settingsLook: 'מראה',
  settingsTheme: 'ערכת צבעים',
  settingsWording: 'שאלות',
  wordingChoiceFull: 'נוסח מלא',
  wordingChoiceShort: 'תקציר',
  themeDevice: 'לפי המכשיר',
  themeLight: 'בהיר',
  themeDark: 'כהה',
  settingsProgressNote: 'נשמרת רק בדפדפן הזה. איפוס לא נוגע בשאלות עצמן, ואי אפשר לבטל אותו.',
  settingsProgressNoteAccount: 'נשמרת בחשבון. איפוס לא נוגע בשאלות עצמן, ואי אפשר לבטל אותו.',
  settingsNothing: 'עוד לא סימנת שאלות בקורס הזה.',
  resetDone: 'איפוס ההתקדמות',
  resetDoneTitle: 'איפוס ההתקדמות בקורס',
  resetDoneBody:
    'סימוני "פתרתי" יימחקו מכל השאלות בקורס. סימוני "קשה" ו"להמשך" יישארו. אי אפשר לבטל.',
  resetDoneConfirm: 'איפוס',
  clearMarks: 'ניקוי הסימונים',
  clearMarksTitle: 'ניקוי הסימונים בקורס',
  clearMarksBody:
    'סימוני "קשה" ו"להמשך" יימחקו מכל השאלות בקורס. סימוני "פתרתי" יישארו. אי אפשר לבטל.',
  clearMarksConfirm: 'ניקוי',
  settingsAbout: 'אודות',
  settingsData: 'הנתונים שלי',
  settingsDataNote: 'ההתקדמות, הסימונים, תוכניות הלימוד והסימולציות שלכם נשמרים בדפדפן הזה בלבד.',
  settingsDataNoteAccount:
    'ההתקדמות, הסימונים, תוכניות הלימוד והסימולציות שלכם נשמרים בחשבון, בכל מכשיר שתתחברו ממנו.',
  downloadData: 'הורדת הנתונים שלי',
  eraseProgress: 'מחיקת ההתקדמות שלי',
  eraseProgressTitle: 'למחוק את ההתקדמות?',
  eraseProgressBody:
    'יימחקו מהדפדפן הזה ההתקדמות, הסימונים, תוכניות הלימוד והסימולציות בכל הקורסים. ההגדרות נשארות. אי אפשר לבטל.',
  eraseProgressBodyAccount:
    'יימחקו מהחשבון ומכל מכשיר שמחובר אליו ההתקדמות, הסימונים, תוכניות הלימוד והסימולציות בכל הקורסים. החשבון וההגדרות נשארים. אי אפשר לבטל.',
  eraseProgressWord: 'מחיקה',
  eraseProgressType: 'כדי לאשר, כתבו "מחיקה":',
  eraseProgressConfirm: 'מחיקה',
  eraseProgressFailed: 'לא הצלחנו למחוק. בדקו את החיבור ונסו שוב.',
  deleteAccount: 'מחיקת החשבון וההתקדמות שלי',
  deleteAccountTitle: 'למחוק את החשבון וההתקדמות?',
  deleteAccountBody:
    'החשבון וכל מה שנשמר בו (ההתקדמות, הסימונים, תוכניות הלימוד והסימולציות בכל הקורסים) יימחקו מהשרת ומהמכשיר הזה, וכל המכשירים ינותקו. אי אפשר לבטל.',
  signIn: 'התחברות',
  signOut: 'התנתקות',
  accountLabel: 'החשבון וההגדרות',
  aboutBody:
    'כל שאלות המבחנים הקודמים, לפי נושא, שנה וסוג, עם המגמות והמלכודות שחוזרות. המבחנים הוזנו מקובצי המקור, ורובם נבדקו מולם עמוד אחר עמוד.',
  courseKicker: 'קורס',
  statExams: 'מבחנים',
  statQuestions: 'שאלות',
  statTopics: 'נושאים',
  filtersLabel: 'סינון לכל הטאבים',
  yearsLabel: 'שנים',
  clearYears: 'הסרת סינון השנים',
  yearsQuestion: 'אילו שנים להציג?',
  yearsFrom: 'משנת',
  yearsTo: 'עד שנת',
  yearsEvery: 'כל השנים',
  allLecturers: 'כל המרצים',
  lecturerLabel: 'מרצה',
  formatTitle: 'איך נראה המבחן',
  formatChapter: 'פרק',
  formatPickTitle: 'מי מלמד אתכם?',
  formatLatestTag: 'המבחן האחרון',
  formatCourseDefault: 'המבנה הרגיל',
  formatDefaultTag: 'ברירת מחדל',
  formatOwnAdd: '+ המרצה שלי לא ברשימה',
  formatOwnTitle: 'המבחן שלכם',
  formatOwnName: 'שם המרצה (לא חובה)',
  formatOwnHours: 'כמה שעות',
  formatOwnSave: 'שמירה',
  formatOwnBack: 'חזרה לרשימה',
  formatOwnLabel: 'המבנה שלי',
  formatOwnRow: 'המבחן',
  formatOwnLess: 'פחות',
  formatOwnMore: 'יותר',
  formatPartQuestions: 'שאלות בחלק',
  formatPartAnswer: 'על כמה עונים',
  formatPartPoints: 'נקודות לחלק',
  formatPartRemove: 'הסרה',
  formatPartAdd: '+ הוספת חלק',
  formatPartAny: 'שאלות מכל החומר',
  formatMaterial: 'חומר עזר',
  formatMaterialUnknown: 'לא צוין',
  formatMaterialAllowed: 'מותר',
  formatMaterialNone: 'ללא חומר עזר',
  formatMaterialAllowedBadge: 'מותר חומר עזר',
  formatPartChange: 'שינוי',
  formatPartClose: 'סגירה',
  formatAskChapter: 'פרק',
  formatAskType: 'סוג שאלה',
  formatAskForm: 'צורה',
  formatAskTopic: 'נושא',
  formatAskAll: 'הכל',
  formatFormOpen: 'פתוחות',
  formatFormAmerican: 'אמריקאיות',
  formatFormMulti: 'רב-ברירה',
  formatTopicsAll: 'כל הנושאים',
  formatTopicsChoose: 'בחירה',
  formatChange: 'החלפת מרצה',
  writeUs: 'כתבו לנו',
  writeUsHint: 'מרצה שחסר, מבנה מבחן שהשתנה, רעיון או טעות',
  tabsLabel: 'טאבים של הקורס',
  tabOverview: 'סקירה',
  tabExams: 'מבחנים',
  tabQuestions: 'שאלות',
  tabPractice: 'תרגול',
  practiceBack: 'לתרגול',
  practiceHard: 'שאלות קשות',
  practiceHardNone: 'אין עכשיו שאלות שסימנתם קשות.',
  practiceMix: 'תרגול לפי בחירה',
  practiceMixHint: 'כמה נושאים, וממה שסימנתם.',
  mixTopics: 'נושאים',
  mixAll: 'בחירת הכול',
  mixClear: 'ניקוי',
  mixInclude: 'מה לכלול',
  mixSeveral: 'אפשר כמה',
  mixUndone: 'לא נפתרו',
  mixDone: 'נפתרו',
  mixHard: 'קשות',
  mixLater: 'להמשך',
  mixGoNone: 'בחרו נושא',
  mixLess: 'פחות נושאים',
  mixEmpty: 'אין שאלות בבחירה הזאת.',
  practiceTopic: 'נושא לבחירה',
  practiceTopicHint: 'כמה שאלות מנושא אחד, מהקלה לקשה.',
  sessionTopic: 'נושא',
  sessionToday: 'שאלות היום',
  sessionReview: 'שאלת חזרה',
  sessionEnd: 'סוף',
  sessionSteps: 'השאלות',
  practiceGo: 'לתרגל',
  practiceMore: 'עוד דרכים לתרגל',
  practiceQuizHint: 'כמה שאלות מנושא אחד, בזמן.',
  practiceSimHint: 'מבחן שלם בזמן אמת, ובסוף בודקים לבד.',
  tabInsights: 'תובנות',
  footerSource: 'סיווג ידני',
  footerUse: 'לשימוש אישי לצורכי לימוד',
  footerPrivacy: 'פרטיות',
  cancel: 'ביטול',

  noData: 'אין נתונים',
  labelHard: 'קשה',
  labelLater: 'להמשך',
  unknownLecturer: 'לא ידוע',
  semesterWinter: 'חורף',
  semesterSpring: 'אביב',
  semesterSummer: 'קיץ',
  semesterAnnual: 'שנתי',
  /** Marks a winter exam in a short label: "2024ח/א". */
  winterMark: 'ח',
  overviewTopics: 'דירוג נושאים',
  overviewTopicsSub: 'לחצו על נושא לשאלות שלו',
  overviewChapters: 'פרקים',
  overviewChaptersSub: 'חלוקת השאלות בין הפרקים',
  overviewTypes: 'סוג שאלה',
  overviewTypesSub: 'לחצו על סוג לשאלות שלו',
  overviewExcluded: 'נושאים שלא בחומר',
  overviewFewer: 'פחות נושאים',
  heatTitle: 'מפת חום',
  heatSub:
    'כמה שאלות היו בכל נושא בכל שנה. לחצו על פרק כדי לראות את הנושאים שלו, ועל שנה כדי לפרק אותה למועדים.',
  heatTopic: 'נושא',
  heatTotal: 'סה״כ',
  heatWholeChapter: 'כל הפרק',
  heatLess: 'פחות',
  showLess: 'הצגת פחות',
  heatMore: 'יותר',
  heatUp: 'עולה',
  heatDown: 'יורד',
  heatScroll: 'החליקו לשנים קודמות',
  insightsBasedOn: 'מבוסס על',
  insightsAllLecturers: 'כל המרצים',
  insightsChange: 'שינוי',
  standingPractised: 'מהנושאים החשובים תרגלתם',
  standingNext: 'הבא בתור',
  startHere: 'מאיפה להתחיל',
  // The study plan.
  planTitle: 'התוכנית שלי',
  planAsk: 'מתי המבחן? נחלק את כל הנושאים על הימים שנשארו, השכיחים קודם, וכל יום תדעו מה לתרגל.',
  planOver: 'המבחן עבר. יש עוד מבחן בקורס?',
  planDate: 'תאריך המבחן',
  planBuild: 'בניית התוכנית',
  planToday: 'היום',
  planGo: 'לשאלות',
  planGoQuestion: 'לשאלה',
  planReviewTag: 'חזרה',
  planHardTag: 'קשה',
  planFinish: 'סיימתי את הנושא',
  planMoreTopic: 'עוד נושא להיום',
  planPickTopic: 'בחירת נושא',
  ladderMore: 'עוד שאלה בנושא',
  planStart: 'להתחיל את היום',
  planContinue: 'להמשיך',
  walkPrev: 'הקודמת',
  walkNext: 'הבאה',
  walkNextTopic: 'לנושא הבא',
  walkDone: 'לסיום',
  walkEndBody: 'אפשר לסמן נושאים שסיימתם, או להמשיך עוד.',
  walkFinished: 'סיימתי',
  planMoveTomorrow: 'להעביר למחר',
  planMoveToday: 'להעביר להיום',
  planMoveDay: 'ליום אחר',
  planDrop: 'להוריד מהתוכנית',
  planSpreadMore: 'עוד יום לנושא',
  planSpreadLess: 'יום פחות לנושא',
  planDropped: 'הורדו מהתוכנית',
  planRestore: 'להחזיר',
  planTodayEmpty: 'אין נושאים להיום. אפשר להוסיף, או לנוח.',
  planTodayOff: 'היום יום חופש. אפשר להוסיף נושא, אם בא לך.',
  planTuning: 'להתאים את התוכנית',
  planOff: 'ימים בלי לימוד',
  planOffHint: 'לחיצה על יום מפנה אותו. לחיצה על שם של יום בשבוע מפנה אותו בכל השבועות.',
  planOffAll: 'כל הימים עד המבחן',
  planOffLegendOff: 'בלי לימוד',
  planOffLegendReview: 'חזרה אחרונה',
  planOffLegendToday: 'היום',
  planOffExam: 'מבחן',
  planGoal: 'מה המטרה?',
  planGoalFull: 'ציון 100',
  planGoalFullHint: 'כל הנושאים של המבחן.',
  planScope: 'על מה המבחן?',
  planScopeHint: 'לבוחן אמצע או למבחן על חלק מהחומר: בחרו את הנושאים, והתוכנית תתמקד רק בהם.',
  planScopeAll: 'כל הקורס',
  planScopePart: 'רק חלק מהנושאים',
  planScopePick: 'סמנו את הנושאים שייכללו במבחן. עד שתסמנו, התוכנית תהיה על כל הקורס.',
  simScope: 'על מה?',
  simScopeHint: 'הנושאים שבחרתם בתוכנית הלימוד.',
  planGoalPass: 'לעבור את המבחן',
  planKnown: 'מה כבר יש לי ביד',
  planKnownHint: 'נושאים שאתם כבר שולטים בהם לא ייכנסו לימים, אבל ייתכן שתקבלו מהם שאלת חזרה.',
  topicsChapter: 'כל הפרק',
  topicsOther: 'נושאים נוספים',
  planChange: 'שינוי',
  planManage: 'ניהול',
  planManageLabel: 'ניהול התוכנית',
  planChangeDate: 'שינוי תאריך המבחן',
  planReservedMenu: 'מבחנים שנשמרים לסימולציה',
  planDeleted: 'התוכנית נמחקה.',
  planStartWhen: 'מתי מתחילים?',
  planStartToday: 'היום',
  planStartTomorrow: 'מחר',
  planReviewDays: 'ימי חזרה לפני המבחן',
  planReviewFewer: 'יום חזרה אחד פחות',
  planReviewMore: 'עוד יום חזרה',
  planChangedMoved: 'הנושא הועבר.',
  planChangedDropped: 'הנושא הוצא מהתוכנית.',
  planChangedRestored: 'הנושא חזר לתוכנית.',
  planChangedFinished: 'סימנתם שסיימתם את הנושא.',
  planChangedUnfinished: 'הנושא חזר לרשימה הפתוחה.',
  planChangedAdded: 'הנושא נוסף להיום.',
  planChangedLonger: 'הנושא יקבל עוד יום.',
  planChangedShorter: 'הנושא יקבל יום אחד פחות.',
  planUndo: 'לבטל',

  // Exams kept for a simulation.
  reservedTag: 'לסימולציה',
  reservedTitle: 'מבחנים לסימולציה',
  reservedNote:
    'מבחנים שנשמרים נקיים לסימולציה בסוף, עם שעון ובלי עזרה, כמו במבחן האמיתי. תוכנית הלימוד לא משתמשת בהם.',
  reservedCount: 'כמה מהאחרונים',
  reservedNone: 'בלי',
  reservedNoneLeft: 'אין מבחנים לסימולציה.',
  reservedOther: 'בחירה',
  reservedPick: 'המבחנים לסימולציה',
  reservedEarlier: 'שנים קודמות',
  reservedShown: 'בלשוניות מבחנים ושאלות',
  reservedShownNote:
    'מוסתרים: לא מופיעים בכלל. מכוסים: התוכן מוסתר עד שלוחצים. גלויים: מופיעים כרגיל, רק עם התג.',
  reservedCovered: 'מכוסים',
  reservedHidden: 'מוסתרים',
  reservedOpen: 'גלויים',
  reservedFacet: 'מבחני סימולציה',
  reservedFacetCovered: 'מטושטשות',
  reservedFacetOpen: 'גלויות',
  reservedFacetHidden: 'מוסתרות',
  facetDefault: 'ברירת המחדל',
  reservedLeftOut: 'בלי מבחני הסימולציה',
  coveredTap: 'לחיצה להצגה',
  coveredShow: 'הצגת השאלה',
  coveredHide: 'הסתרת השאלה',
  coveredShowAll: 'הצגת השאלות',
  coveredHideAll: 'הסתרת השאלות',
  ladderAll: 'לכל השאלות בנושא',
  datePick: 'בחירת תאריך',
  datePrevMonth: 'החודש הקודם',
  dateNextMonth: 'החודש הבא',
  planCancel: 'ביטול',
  planSave: 'שמירה',
  planTomorrow: 'מחר',
  planReview: 'חזרה: השאלות שסימנתם קשות ומבחן שלם',
  planReviewTitle: 'חזרה אחרונה',
  planReviewOff: 'היום יום חופש. אם בא לך, החזרה כאן.',
  planReviewBody: 'בימים האחרונים: השאלות שסימנתם קשות, ומבחן שלם אחד בזמן אמת.',
  planAlmostAll: 'כמעט בכל מבחן',
  planFew: 'במבחנים מעטים',
  planHide: 'פחות',
  planDelete: 'מחיקת התוכנית',
  shareCourse: 'שיתוף הקורס',
  shareCopied: 'הקישור הועתק',
  infoLabel: 'איך לקרוא את זה',
  partCancelledLabel: 'סעיף שבוטל',
  partCancelled: 'הסעיף בוטל.',
  infoTopics:
    'כל נושא בחומר, לפי מספר השאלות עליו במבחנים שבתצוגה. ליד השם: בכמה מבחנים הופיע. שאלה עם כמה נושאים נספרת בכל אחד מהם.',
  infoHeat:
    'כל משבצת היא מספר השאלות בנושא באותה שנה: ככל שהיא כהה יותר, היו יותר. במסך רחב, חץ בסוף השורה מסמן נושא שמופיע לאחרונה בהרבה יותר או בהרבה פחות מבחנים מבעבר.',
  infoTop:
    'הנושאים שהופיעו בהכי הרבה מבחנים. המספר: כמה נקודות שווה הנושא בממוצע בכל מבחן. הפס: בכמה מהמבחנים הוא הופיע.',
  infoRecurring:
    'אותה שאלה שחוזרת בניסוח אחר: אותה שיטה, מספרים אחרים. כל שורה מראה בכמה מבחנים ובאילו שנים היא הופיעה, ונפתחת לשיטה ולכל השאלות שלה.',
  infoAsk: 'איך מתחלקות השאלות בין סוגי השאלה, במבחנים האחרונים לעומת המוקדמים.',
  infoCoverage:
    'כמה מכל הנקודות במבחנים מכסים יחד הנושאים השווים ביותר. כך רואים כמה נושאים צריך כדי לכסות את רוב המבחן.',
  infoChanges:
    'נושא בעלייה מופיע לאחרונה בהרבה יותר מבחנים מבעבר, ונושא בירידה בהרבה פחות. נדירים: נושאים שהופיעו במבחן אחד או שניים בלבד.',
  standingAllDone: 'תרגלתם את כל הנושאים החשובים',
  standingGo: 'לשאלות',
  topTitle: 'מה הכי חשוב ללמוד',
  topPoints: 'נק׳',
  coverageTitle: 'כמה צריך ללמוד',
  coverageAxis: 'מספר הנושאים, מהשווה ביותר',
  coverageOpen: 'לשאלות שלהם',
  askTitle: 'איך שואלים',
  askOther: 'אחר',
  changesTitle: 'מה השתנה לאחרונה',
  changesUp: 'בעלייה',
  changesDown: 'בירידה',
  changesNone: 'אין שינוי בולט',
  changesWiden: 'הצגת כל השנים',
  rareTitle: 'נדירים',
  rareSub: 'במבחן אחד או שניים',

  // A practice exam in real time.
  planSimStart: 'להתחיל סימולציה',
  simContinue: 'להמשיך סימולציה',
  simTitle: 'סימולציה של מבחן',
  simIntro: 'מבחן שלם בזמן אמת. בזמן המבחן רואים רק את השאלות והניקוד, ובסוף בודקים לבד.',
  simWhich: 'איזה מבחן',
  simMix: 'מבחן מלא',
  simQuiz: 'בוחן',
  simQuizTopic: 'נושא הבוחן',
  simQuizAdjust: 'להתאים את הבוחן',
  simQuizTopics: 'נושאים',
  simQuizAll: 'בלי נושא שנבחר, הבוחן מכל הנושאים, קודם הצפויים במבחן.',
  simTimed: 'עם זמן',
  simUntimed: 'בלי זמן',
  simQuizOnTopic: 'בוחן על הנושא',
  simReservedHint: 'מבחן שנשמר לסימולציה, כמו שהוא.',
  simShape: 'צורת המבחן',
  simShapeReset: 'לצורה הרגילה',
  print: 'להדפסה',
  printHeld: 'כדי להדפיס, קודם מציגים את השאלות',
  simCount: 'מספר שאלות',
  simCountFewer: 'פחות שאלות',
  simCountMore: 'עוד שאלה',
  simTime: 'זמן',
  simHours: 'שעות',
  simMinutes: 'דקות',
  simStart: 'להתחיל',
  simClock: 'הזמן שעבר מתוך הזמן שהוגדר',
  simClockUntimed: 'הזמן שעבר',
  simTimeUp: 'הזמן נגמר.',
  simToCheck: 'לבדיקה',
  simGoOn: 'עוד קצת',
  simFinish: 'סיימתי',
  simCheckTitle: 'בדיקה',
  simCheckIntro: 'לכל שאלה: עד כמה פתרתם אותה?',
  simFull: 'פתרתי',
  simPartly: 'חלקית',
  simNone: 'לא',
  simWeak: 'נושאים לחזור אליהם',
  simAddToday: 'להוסיף להיום',
  simAdded: 'נוסף להיום',
  simClose: 'לסיים',
  simResume: 'חזרה למבחן',
  simCancel: 'לבטל את הסימולציה',
  simCancelAsk: 'לבטל בלי לסמן אף שאלה?',
  simCancelYes: 'כן, לבטל',
  simCancelNo: 'לא',
  simCloseHint: 'שאלות שפתרתם יסומנו "פתרתי" ויצאו מהקשות, והשאר יסומנו "קשה" ויחזרו בתוכנית.',
  examsSearch: 'חיפוש במבחנים',
  examsFilters: 'סינון',
  examsAllYears: 'כל השנים',
  examsAllSessions: 'כל המועדים',
  examsAllSemesters: 'כל הסמסטרים',
  examsYear: 'שנה',
  examsSession: 'מועד',
  examsSemester: 'סמסטר',
  examsNewestFirst: 'מהחדש לישן',
  examsOldestFirst: 'מהישן לחדש',
  examsClear: 'ניקוי',
  examsListLabel: 'המבחנים',
  examsBack: 'כל המבחנים',
  examsPrev: 'המבחן הקודם',
  examsNext: 'המבחן הבא',
  examsPrevShort: 'מבחן קודם',
  examsNextShort: 'מבחן הבא',
  examsPager: 'מעבר בין מבחנים',
  examsVerified: 'נבדק מול המקור',
  examsMissing: 'תוכן השאלה אבד ואינו זמין במקורות',
  wordingFull: 'לנוסח המלא',
  wordingShort: 'לתקציר',
  examsExcluded: 'לא בחומר',
  studyDone: 'פתרתי',
  studyHard: 'קשה',
  studyLater: 'להמשך',
  studyMarks: 'סימון השאלה',
  report: 'דיווח על טעות',
  reportAsk: 'מה לא נכון?',
  reportSend: 'שליחה',
  reportSending: 'שולחים…',
  reportSent: 'נשלח ✓',
  reportThanks: 'הדיווח נשלח, תודה',
  reportPrivate: 'נשלח ללא פרטים מזהים — נא לא להזין מידע אישי',
  reportLimited: 'יותר מדי דיווחים. נסו שוב בעוד שעה.',
  reportFailed: 'לא נשלח. נסו שוב.',
  guideSkip: 'דלגו',
  guideNext: 'הבא',
  guideDone: 'מתחילים',
  guideTabsTitle: 'כל שאלה מכל מבחן',
  guideTabsBody:
    'כאן כל השאלות שהופיעו במבחני הקורס, לפי נושא, שנה וסוג. כל לשונית מסדרת אותן אחרת: סקירה, תרגול, המבחנים עצמם, השאלות ותובנות.',
  guideFiltersTitle: 'מסננים פעם אחת',
  guideFiltersBody: 'טווח השנים והמרצה חלים על כל הלשוניות יחד. השנים שבחרתם נשמרות לפעם הבאה.',
  guidePlanTitle: 'תוכנית עד המבחן',
  guidePlanBody:
    'בלשונית תרגול בוחרים את תאריך המבחן, והאתר מחלק את הנושאים על הימים שנשארו, השכיחים קודם. כל יום רואים שם מה לתרגל.',
  guideMarksTitle: 'מסמנים תוך כדי',
  guideMarksBody:
    'בכפתור שליד כל שאלה מסמנים: פתרתי, קשה או להמשך. הכל נשמר רק בדפדפן הזה, בלי הרשמה.',
  settingsGuide: 'הצגת המדריך שוב',

  questionsSearch: 'חיפוש שאלה או נוסחה',
  questionsSort: 'מיון',
  questionsNewest: 'מהחדשה לישנה',
  questionsOldest: 'מהישנה לחדשה',
  questionsByLecturer: 'לפי מרצה',
  questionsFilters: 'סינון',
  questionsClear: 'ניקוי',
  questionsClearAll: 'ניקוי הכול',
  questionsRemove: 'הסרה',
  questionsTopic: 'נושא',
  questionsType: 'סוג שאלה',
  questionsFormat: 'צורת שאלה',
  formatOpen: 'פתוחה',
  formatAmerican: 'אמריקאית',
  formatMulti: 'רב-ברירה',
  questionsFormatInfo:
    'אמריקאית: בוחרים תשובה אחת מכמה. רב-ברירה: מכריעים על כל טענה אם היא נכונה, וכמה יכולות להיות נכונות. בשתיהן בלי נימוק.',
  questionsYear: 'שנה',
  questionsSession: 'מועד',
  questionsLecturer: 'מרצה',
  questionsSemester: 'סמסטר',
  questionsProgress: 'ההתקדמות שלי',
  questionsDone: 'תורגלו',
  questionsUndone: 'טרם תורגלו',
  excludedFacet: 'נושאים שלא בחומר',
  excludedHidden: 'מוסתרים',
  excludedShown: 'מוצגים',
  questionsOtherTopics: 'נושאים נוספים',
  questionsNone: 'לא נמצאו שאלות',
  questionsChosen: 'הסינון שנבחר',
  questionsOpenExam: 'פתיחת המבחן',

  recurringTitle: 'שאלות שחוזרות',
  recurringPitfall: 'מלכודת',
  recurringShowFewer: 'הצג פחות',
  familyLinkLabel: 'חוזרת',
  familyLinkTitle: 'שאלה שחוזרת: לחצו לכל הגרסאות שלה',
  familyBannerLabel: 'שאלה שחוזרת',
  familyBannerClear: 'הסר',
  familyBannerClearTitle: 'הסר את סינון השאלה החוזרת',
} as const;

/** How a question is answered, as a chip and a tag name it. */
export const FORMAT_NAME: Readonly<Record<AnswerForm, string>> = {
  open: STRINGS.formatOpen,
  american: STRINGS.formatAmerican,
  multi: STRINGS.formatMulti,
};

/** The questions a part of an exam asks, by their form. */
export const FORM_NAME: Readonly<Record<AnswerForm, string>> = {
  open: STRINGS.formatFormOpen,
  american: STRINGS.formatFormAmerican,
  multi: STRINGS.formatFormMulti,
};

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
export const coverageAt = (topics: number, share: number) =>
  topics === 1 ? `נושא אחד מכסה ${share}% מהנקודות` : `${topics} נושאים מכסים ${share}% מהנקודות`;
export const askOpen = (part: string, years: string) => `${part} · ${years}: לשאלות`;
export const coveragePoint = (topics: number, share: number) => `${topics} נושאים · ${share}%`;
export const changesSub = (recent: number, earlier: number) =>
  `בכמה מ־${recent} המבחנים האחרונים הופיע הנושא, לעומת ${earlier} שלפניהם`;
export const changesShort = (from: number, min: number, narrowed: boolean) =>
  `כדי להשוות את השנים האחרונות לקודמות צריך לפחות ${min} מבחנים מ־${from} והלאה ולפחות ${min} לפני ${from}` +
  (narrowed ? '. בשנים שבחרת אין מספיק.' : '. עדיין אין מספיק מבחנים.');
export const changesVersus = (earlier: number, of: number) => `לעומת ${earlier} מתוך ${of}`;
/** What can be wrong in a question, as the report dialog offers it (`shared/report.ts`). */
export const REPORT_KIND_NAMES = {
  topic: 'הנושא',
  wording: 'הנוסח',
  other: 'משהו אחר',
} satisfies Record<QuestionReportKind, string>;
/** The box under the answers: what would help to fix it, by the answer chosen, or before one. */
export const REPORT_TEXT_HINTS = {
  topic: 'איזה נושא מתאים?',
  wording: 'מה צריך לתקן?',
  other: 'מה לא נכון?',
} satisfies Record<QuestionReportKind, string>;
export const REPORT_TEXT_HINT = 'אפשר גם לכתוב במילים שלך';
export const reportQuestion = (n: number | string) => `שאלה ${n}`;
export const examTitle = (year: number, session: string, semester: string) =>
  [year, session, semester].filter(Boolean).join(' · ');
/** A length of time as h:mm, or h:mm:ss with seconds. */
export const clockText = (seconds: number, withSeconds = false) => {
  const pad = (n: number) => String(n).padStart(2, '0');
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  return withSeconds ? `${h}:${pad(m)}:${pad(seconds % 60)}` : `${h}:${pad(m)}`;
};
export const simMixHint = (questions: number) =>
  `${questions} שאלות במבנה של המבחן, מהנושאים הצפויים, קודם כאלה שעוד לא פתרתם.`;
export const simPartText = (choose: number | undefined, questions: number) =>
  choose !== undefined && choose < questions
    ? `ענו על ${choose} מתוך ${questions}`
    : `${questions} שאלות`;
export const simQuizHardOnly = (n: number) => `רק שאלות קשות · ${n}`;
/** The line above the start: how many questions, what each is worth in a quiz, how long. */
export const simSummary = (questions: number, each: number | null, minutes: number) =>
  [
    questions === 1 ? 'שאלה אחת' : `${questions} שאלות`,
    each !== null && `${Math.round(each * 10) / 10} נק׳ כל אחת`,
    minutes ? `${clockText(minutes * 60)} שעות` : STRINGS.simUntimed,
  ]
    .filter(Boolean)
    .join(' · ');
export const simFewer = (chapter: string) => `פחות שאלות: ${chapter}`;
export const simMoreOf = (chapter: string) => `עוד שאלה: ${chapter}`;
export const simPartName = (n: number) => `חלק ${n}`;
export const simScoreText = (score: number) => `ציון משוער: ${score}`;
export const simTook = (seconds: number) => `לקח ${clockText(seconds)} שעות`;
export const simQuestionResult = (n: string) => `שאלה ${n}: עד כמה פתרתם?`;
export const hoursText = (hours: number) => (hours === 1 ? 'שעה' : `${hours} שעות`);
export const pointsText = (points: number) => `${points} ${STRINGS.topPoints}`;
export const sectionText = (choose: number | undefined, of: number, points: number | undefined) =>
  [
    choose && choose < of ? `ענו על ${choose} מתוך ${of}` : `${of} שאלות`,
    points && pointsText(points),
  ]
    .filter(Boolean)
    .join(' · ');
/** A chapter's share of an exam, as its chip in the paper's head says it. */
export const chapterShare = (chapter: string, weight: number, byPoints: boolean) =>
  `פרק ${chapter}׳ · ${byPoints ? pointsText(weight) : questionCount(weight)}`;
export const formatSource = (exam: string) => `לפי המבחן האחרון · ${exam}`;
/** A part of an exam a student built: "חלק 2", or "המבחן" when it is the only one. */
export const formatPartName = (n: number, only: boolean) =>
  only ? STRINGS.formatOwnRow : `חלק ${n}`;
/** How many of a part's questions are answered: "ענו על 1 מתוך 2", or "5 שאלות" for all. */
export const formatAnswerText = (questions: number, answer: number) =>
  answer < questions ? `ענו על ${answer} מתוך ${questions}` : questionCount(questions);
/** The chapters a part asks: "פרק ג" or "פרקים ג, ד". */
export const formatChaptersText = (keys: readonly string[]) =>
  keys.length === 1 ? `פרק ${keys[0] ?? ''}` : `פרקים ${keys.join(', ')}`;
/** The topics a part asks: their names when few, else how many. */
export const formatTopicsText = (names: readonly string[]) =>
  names.length <= 2 ? names.join(', ') : topicCount(names.length);
export const formatTotalPoints = (points: number) => `${points} נק׳ אפשריות`;
/** An exam a student built, in one line: its questions, how many answered, and its length. */
export const formatOwnSummary = (questions: number, answer: number, parts: number, hours: number) =>
  [formatAnswerText(questions, answer), parts > 1 ? `${parts} חלקים` : '', hoursText(hours)]
    .filter(Boolean)
    .join(' · ');
export const practisedText = (done: number, total: number) => `תרגלת ${done} מתוך ${total}`;
export const examCountLine = (exams: number) => (exams === 1 ? 'מבחן אחד' : `${exams} מבחנים`);
export const questionCount = (n: number) => (n === 1 ? 'שאלה אחת' : `${n} שאלות`);
export const fromExams = (n: number) => (n === 1 ? 'ממבחן אחד' : `מתוך ${n} מבחנים`);
export const topicCount = (n: number) => (n === 1 ? 'נושא אחד' : `${n} נושאים`);
export const heatTrendNote = (from: number) =>
  `עולה או יורד: מאז ${from} הנושא הופיע בהרבה יותר, או בהרבה פחות, מבחנים מבעבר. ריחוף מראה את המספרים.`;
export const heatTrendTitle = (recent: number, of: number, earlier: number, ofEarlier: number) =>
  `ב־${recent} מתוך ${of} המבחנים האחרונים, לעומת ${earlier} מתוך ${ofEarlier} קודם`;
// In digits, as the cell shows it, so a voice command naming the number finds the cell.
export const heatCellTitle = (name: string, when: string, n: number) =>
  `${name} · ${when} · ${n === 1 ? '1 שאלה' : questionCount(n)}`;
export const examsOf = (n: number, of: number) => `${n}/${of} מבחנים`;
export const percent = (share: number) => `${Math.round(share * 100)}%`;
/** A course's tab title: its name first, since a tab shows only its start. */
/** The guide's place, for screen readers: "שלב 1 מתוך 3". */
export const guideStep = (n: number, of: number) => `שלב ${n} מתוך ${of}`;
export const settingsProgress = (course: string) => `ההתקדמות שלי · ${course}`;
export const settingsDone = (n: number) => (n === 1 ? 'פתרתי שאלה אחת' : `פתרתי ${n} שאלות`);
export const settingsMarks = (hard: number, later: number) =>
  `סימנתי ${hard} כקשות ו־${later} להמשך`;
export const versionText = (version: string) => `גרסה ${version}`;
export const courseTitle = (name: string) => `${name} · ${STRINGS.brandName}`;
export const lastYearsText = (n: number) => `${n} אחרונות`;
export const moreTopics = (n: number) => `עוד ${n} נושאים`;
export const moreValues = (n: number) => `עוד ${n}`;
/** The plan card's line about the exams kept for a simulation. */
export const reservedLine = (n: number) =>
  n === 1 ? 'מבחן אחד נשמר לסימולציה' : `${n} מבחנים נשמרים לסימולציה`;
export const showQuestions = (n: number) => `הצגת ${questionCount(n)}`;
export const showMore = (n: number) => `הצגת עוד ${n}`;
export const questionNumber = (n: number | string) => `שאלה ${n}`;
/** A topic's parts, read aloud: "סעיפים א, ב". */
export const partsLabel = (labels: readonly string[]) =>
  `${labels.length === 1 ? 'סעיף' : 'סעיפים'} ${labels.join(', ')}`;
export const askSub = (label: string, recent: number, earlier: number) =>
  `${label}: ${recent}% מהשאלות לאחרונה, ${earlier}% קודם`;
export const examsInView = (exams: number) => `${exams} מבחנים`;

/** "ב-7 מבחנים" */
export const mixMore = (n: number) => `עוד ${n} נושאים`;
export const mixGo = (n: number) => `לתרגל · ${n === 1 ? 'שאלה אחת' : `${n} שאלות`}`;
export const examCountText = (count: number) => (count === 1 ? 'במבחן אחד' : `ב-${count} מבחנים`);

/**
 * "2006–2025", or a single year. Isolated left to right, or a Hebrew line would show the
 * span backwards ("2025–2006").
 */
export const yearSpanText = (first: number | null, last: number | null) =>
  first === null || last === null
    ? ''
    : first === last
      ? String(first)
      : `\u2066${first}–${last}\u2069`;

/** "סימנתם 12 מתוך 332 שאלות" */
/** The link card of a course (scripts/brand.ts). */
export const cardCourse = (number: string, university: string) => `קורס ${number} · ${university}`;
export const cardCounts = (exams: number, questions: number) =>
  `${questions} שאלות מ־${exams} מבחנים, לפי נושא`;
export const progressText = (done: number, total: number) => `פתרתם ${done} מתוך ${total} שאלות`;

/** "מועד ב", and "מועד מיוחד" for a session that is not numbered. */
export const sessionName = (moed: string) => `מועד ${moed}`;

// The study plan.
const WEEKDAYS = ['יום א׳', 'יום ב׳', 'יום ג׳', 'יום ד׳', 'יום ה׳', 'יום ו׳', 'שבת'];
export const weekdayName = (day: number) => WEEKDAYS[day] ?? '';
/** The weekdays' letters over the date picker's columns, from Sunday. */
export const WEEKDAY_LETTERS = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'];
const WEEKDAYS_LONG = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
const MONTHS = [
  'ינואר',
  'פברואר',
  'מרץ',
  'אפריל',
  'מאי',
  'יוני',
  'יולי',
  'אוגוסט',
  'ספטמבר',
  'אוקטובר',
  'נובמבר',
  'דצמבר',
];
/** "דצמבר 2026" */
export const monthTitle = (year: number, month: number) => `${MONTHS[month - 1] ?? ''} ${year}`;
/** "יום ראשון, 20 בדצמבר 2026" for a YYYY-MM-DD day. */
export const longDate = (day: string) => {
  const [y = '', m = '', d = ''] = day.split('-');
  const name = WEEKDAYS_LONG[weekday(day)] ?? '';
  const prefix = name === 'שבת' ? 'שבת' : `יום ${name}`;
  return `${prefix}, ${Number(d)} ב${MONTHS[Number(m) - 1] ?? ''} ${y}`;
};
/** dd.mm of a YYYY-MM-DD day. */
const shortDate = (day: string) => {
  const [, m = '', d = ''] = day.split('-');
  return `${Number(d)}.${Number(m)}`;
};
/** A day of the plan: "tomorrow", else its weekday and date. */
export const planDayName = (day: string, today: string) =>
  daysBetween(today, day) === 1
    ? STRINGS.planTomorrow
    : `${weekdayName(weekday(day))} ${shortDate(day)}`;
export const planDaysLeft = (days: number) =>
  days === 0 ? 'המבחן היום' : days === 1 ? 'המבחן מחר' : `עוד ${days} ימים למבחן`;
export const planWhen = (days: number, exam: string) =>
  `${planDaysLeft(days)} · ${shortDate(exam)}`;
export const planShare = (share: number) => {
  const tenths = Math.round(share * 10);
  if (tenths >= 9) return STRINGS.planAlmostAll;
  return tenths < 1 ? STRINGS.planFew : `ב־${tenths} מכל 10 מבחנים`;
};
export const planAll = (days: number) => `כל התוכנית · ${days} ימים`;
export const planHard = (n: number) => `${n} שאלות שסימנתם קשות`;
export const planStartMeta = (n: number) => (n === 1 ? 'שאלה אחת' : `${n} שאלות, אחת אחרי השנייה`);
export const weekdayShort = (day: number) => weekdayName(day).replace('יום ', '');
export const planOffDay = (day: string) => `${weekdayName(weekday(day))} ${shortDate(day)}`;
export const reservedKept = (names: readonly string[]) => `נשמרים: ${names.join(', ')}`;
export const planScopeSome = (count: number) => `רק הנושאים של התוכנית (${count})`;
export const planOffCount = (study: number, review: number) =>
  `${study === 1 ? 'יום לימוד אחד' : `${study} ימי לימוד`}${review ? ` ו־${review === 1 ? 'יום חזרה אחד' : `${review} ימי חזרה`}` : ''} עד המבחן`;
export const planPassCost = (left: number, cost: { mean: number; worst: number } | null) =>
  `${left === 1 ? 'מדלגים על הנושא שנשאל הכי מעט.' : `מדלגים על ${left} הנושאים שנשאלים הכי מעט.`}${cost ? ` במבחנים קודמים מה שנשאר כיסה בממוצע ${Math.round(cost.mean * 100)}% מהמבחן, ובמבחן הכי פחות נוח ${Math.round(cost.worst * 100)}%.` : ''}`;
export const topicsChapterAll = (chapter: string) => `כל הפרק: ${chapter}`;
export const topicsCount = (known: number, total: number) =>
  known ? `${known} מתוך ${total}` : `${total} נושאים`;
export const planTopicActions = (topic: string) => `פעולות על הנושא: ${topic}`;
export const planRestoreTopic = (topic: string) => `${STRINGS.planRestore}: ${topic}`;
export const planPart = (at: number, of: number) => `יום ${at} מתוך ${of}`;
export const walkCount = (at: number, of: number) => `שאלה ${at} מתוך ${of}`;
export const walkStepLabel = (n: number, done: boolean) => `שאלה ${n}${done ? ', פתרתי' : ''}`;
export const sessionDone = (n: number) => (n === 1 ? 'סיימתם שאלה אחת' : `סיימתם ${n} שאלות`);
/** The marks over a session's questions, those there are: solved, hard, for later. */
export const sessionTally = (t: { done: number; hard: number; later: number }) =>
  [
    t.done && `נפתרו ${t.done}`,
    t.hard && `${STRINGS.studyHard} ${t.hard}`,
    t.later && `${STRINGS.studyLater} ${t.later}`,
  ]
    .filter(Boolean)
    .join(' · ');
export const sessionNextTopic = (topic: string) => `${STRINGS.walkNextTopic}: ${topic}`;
export const walkFinishTopic = (topic: string) => `${STRINGS.planFinish}: ${topic}`;
export const planExamOn = (exam: string) => `המבחן ב־${shortDate(exam)}`;

/**
 * A run of the privacy page's text: `**bold**` and `` `code` `` inside, rendered as text
 * (`src/utils/richText.ts`); a code run with an @ is a mail address, and a link.
 */
export type PrivacyText = string;
export type PrivacyBlock =
  | { kind: 'p'; text: PrivacyText }
  | { kind: 'note'; text: PrivacyText }
  | { kind: 'list'; items: readonly { text: PrivacyText; sub?: readonly PrivacyText[] }[] }
  | { kind: 'table'; head: readonly string[]; rows: readonly (readonly PrivacyText[])[] };

/**
 * The privacy page (`#/privacy`), the owner's text (2026-12-19). Every fact in it is one of
 * SECURITY.md, "What the server stores", and SERVER.md, "Deletion on time": change them
 * together.
 */
export const PRIVACY: {
  title: string;
  summaryHeading: string;
  summary: PrivacyText;
  sections: readonly { heading: string; blocks: readonly PrivacyBlock[] }[];
  updated: string;
} = {
  title: 'מדיניות פרטיות',
  summaryHeading: 'בקצרה',
  summary:
    'Pastpaper הוא כלי לימוד חינמי ולא מסחרי. אפשר להשתמש באתר במלואו בלי להתחבר — ואז כל המידע נשאר רק בדפדפן שלך. אם תבחר להתחבר עם Google לצורך סנכרון בין מכשירים, נשמור בשרת רק מזהה מוצפן ואת נתוני הלמידה שלך, בלי כתובת מייל, בלי תמונה, בלי פרסומות ובלי כלי מעקב.',
  sections: [
    {
      heading: '1. מי מפעיל את האתר',
      blocks: [
        {
          kind: 'p',
          text: 'האתר מופעל כיוזמה פרטית, חינמית ולא מסחרית לשימוש אישי לצורכי לימוד ("מפעיל האתר").',
        },
        {
          kind: 'p',
          text: 'ליצירת קשר בכל נושא הקשור לפרטיות: `my-apps-support@googlegroups.com`',
        },
      ],
    },
    {
      heading: '2. אין חובה למסור מידע',
      blocks: [
        {
          kind: 'p',
          text: 'אין עליך כל חובה חוקית למסור לנו מידע. כל כלי התרגול, הסימולציות ותוכנית הלימוד פועלים גם ללא התחברות, כשהנתונים נשמרים מקומית במכשירך בלבד. התחברות עם Google נדרשת רק אם ברצונך לסנכרן את ההתקדמות בין מכשירים.',
        },
      ],
    },
    {
      heading: '3. איזה מידע נאסף, מדוע והיכן הוא נשמר',
      blocks: [
        {
          kind: 'table',
          head: ['אופן השימוש', 'מה נשמר בפועל', 'מטרה', 'היכן נשמר', 'תקופת שמירה'],
          rows: [
            [
              '**שימוש ללא התחברות**',
              'התקדמות, סימונים, תוכנית לימוד, סימולציות והגדרות',
              'תפקוד האתר על המכשיר',
              'בדפדפן שלך בלבד (`localStorage`). שום מידע לא נשלח לשרת',
              'עד שתמחק נתוני דפדפן או תאפס בהגדרות',
            ],
            [
              '**התחברות עם Google**',
              'מזהה חשבון מגובב (`HMAC-SHA256`), תאריך יצירה ומועד פעילות אחרון, נתוני הלמידה ומועד עדכון אחרון, וגיבוב של אסימון התחברות (`session`) עם מועד יצירתו ותפוגתו. בזמן ההתחברות עצמה נשמרת גם רשומה זמנית (גיבוב של קוד חד־פעמי, קוד אימות ודף החזרה)',
              'זיהוי החשבון וסנכרון ההתקדמות בין מכשירים',
              'שרתי Cloudflare (מסד נתונים D1). שם התצוגה נשמר במכשירך בלבד ואינו נשמר בשרת',
              'עד למחיקה על־ידך, או מחיקה אוטומטית לאחר 24 חודשים ללא פעילות. אסימון התחברות פג לאחר שנה; הרשומה הזמנית נמחקת לאחר 10 דקות',
            ],
            [
              '**דיווח על טעות ו"כתבו לנו"**',
              'קורס, שאלה, סוג הדיווח, הטקסט שהזנת, מועד השליחה ומועד העברתו לטיפול (ללא שם, מייל, מזהה משתמש או IP)',
              'תיקון טעויות במאגר השאלות ושיפור האתר',
              'נמחק אוטומטית משרת האתר לאחר 90 יום; תוכן הדיווח האנונימי מועתק לרשימת משימות פנימית ופרטית של מפעיל האתר לטיפול בתקלות',
              '90 יום בשרת; עותק אנונימי ברשימת המשימות הפנימית לצורך מעקב ותיקון',
            ],
            [
              '**פנייה ישירה במייל**',
              'כתובת המייל שלך ותוכן ההודעה',
              'מענה לפנייתך',
              'תיבת הפניות הפרטית של מפעיל האתר (Google Groups, גישה לבעלים בלבד)',
              'לצורך טיפול ומעקב, או עד שתבקש למחוק',
            ],
            [
              '**נתונים טכניים ואבטחה**',
              'גיבוב מאובטח (`HMAC-SHA256`) של כתובת IP, ולמשתמש מחובר גם של מזהה החשבון המגובב, למניעת הצפה (Rate Limiting); יומן בקשות מינימלי (שיטה, נתיב וקוד סטטוס בלבד, ללא IP וללא תוכן)',
              'הגנה מפני שימוש לרעה ותפעול תקין של השרת',
              'שרתי Cloudflare',
              'גיבוב IP: נמחק אוטומטית לכל המאוחר 70 דקות אחרי הבקשה האחרונה. יומן הבקשות: עד 7 ימים, לפי Cloudflare',
            ],
          ],
        },
        {
          kind: 'note',
          text: 'נא לא להזין פרטים אישיים או מזהים בטפסי "דיווח על טעות" ו"כתבו לנו".',
        },
      ],
    },
    {
      heading: '4. התחברות עם Google (והגבלת שימוש במידע)',
      blocks: [
        {
          kind: 'list',
          items: [
            {
              text: 'הדפדפן שלך אינו פונה ל־Google ואינו טוען סקריפטים ממנה כל עוד לא לחצת על "התחברות".',
            },
            {
              text: 'בעת ההתחברות אנו מבקשים מ־Google הרשאת `openid profile` בלבד — איננו מבקשים ואיננו מקבלים את כתובת המייל שלך.',
            },
            {
              text: 'Google מעבירה במסגרת ההתחברות את מזהה החשבון, השם וקישור לתמונת הפרופיל. **אנו מתעלמים מקישור התמונה והוא אינו נשמר בשום מקום.** **השם** מועבר חזרה לדפדפן שלך לתצוגה מקומית בלבד ואינו נשמר בשרת. **מזהה החשבון** מומר בשרת לקוד מגובב עם מפתח סודי (`HMAC-SHA256`), כך שגם המזהה הגולמי אינו נשמר.',
            },
            {
              text: 'השימוש במידע המתקבל מ־Google מוגבל אך ורק לזיהוי החשבון ולסנכרון נתוני הלמידה שלך באתר, ואינו משמש לפרסום, למכירה, לבניית פרופיל או לשיתוף עם צד שלישי, בהתאם למדיניות Google API Services User Data Policy (כולל דרישות Limited Use).',
            },
          ],
        },
      ],
    },
    {
      heading: '5. אחסון מקומי, עוגיות וכלי מעקב',
      blocks: [
        {
          kind: 'list',
          items: [
            {
              text: '**אין באתר עוגיות (Cookies), אין פרסומות, ואין כלי מעקב או ניתוח תנועה (Analytics).**',
            },
            {
              text: 'האתר שומר במכשירך נתונים באמצעות `localStorage` (לשמירת התקדמות, הגדרות ואסימון ההתחברות) ו־Service Worker (ששומר עותק מקומי של קובצי האתר ומידע הקורסים הציבורי לטעינה מהירה — ואינו שומר את נתוני החשבון הפרטיים).',
            },
            {
              text: 'האתר אינו טוען גופנים או סקריפטים מאתרים חיצוניים, וקישורי השיתוף באתר מכילים כתובת קורס בלבד ללא מידע אישי.',
            },
          ],
        },
      ],
    },
    {
      heading: '6. שיתוף מידע, ספקי תשתית והעברת מידע לחו"ל',
      blocks: [
        {
          kind: 'p',
          text: 'איננו מוכרים, משכירים או מוסרים את המידע שלך לצדדים שלישיים לצורכי שיווק או פרסום. המידע נגיש אך ורק למפעיל האתר, ומועבר לספקי התשתית הטכניים הבאים בלבד לצורך הפעלת השירות:',
        },
        {
          kind: 'list',
          items: [
            {
              text: '**GitHub Pages** — אירוח קובצי האתר הסטטיים (מקבלת את כתובת ה־IP בעת טעינת האתר, כמקובל בכל אתר).',
            },
            {
              text: '**Cloudflare** — הפעלת השרת ומסד הנתונים (Workers ו־D1), כולל הגנה מפני עומס והתקפות.',
            },
            {
              text: '**GitHub (מאגר פרטי)** — קליטת דיווחים אנונימיים על טעויות לטיפול המפעיל בלבד.',
            },
            {
              text: '**Google** — שירות ההתחברות (רק אם בחרת להתחבר) ותיבת התמיכה (רק אם שלחת אלינו מייל).',
            },
          ],
        },
        {
          kind: 'p',
          text: 'שרתי ספקים אלה פועלים גם מחוץ לישראל, ועיבוד המידע כפוף למדיניות האבטחה והפרטיות שלהם. מידע עשוי להימסר לגורם מוסמך רק אם נהיה מחויבים לכך לפי צו שיפוטי או דרישת דין.',
        },
      ],
    },
    {
      heading: '7. הזכויות שלך, ייצוא ומחיקת מידע',
      blocks: [
        {
          kind: 'p',
          text: 'בהתאם לחוק הגנת הפרטיות, התשמ"א–1981, עומדות לך זכויות עיון, תיקון ומחיקה של המידע הנוגע אליך — ותוכל לממש אותן ישירות מהאתר בכל רגע:',
        },
        {
          kind: 'list',
          items: [
            {
              text: '**עיון והורדת מידע:** במסך ההגדרות, לחיצה על **"הורדת הנתונים שלי"** מורידה מיד קובץ JSON עם כל הנתונים השמורים שלך (עובד גם למשתמש מחובר וגם לאורח).',
            },
            {
              text: '**תיקון מידע:** ניתן לעדכן ולשנות את נתוני הלמידה וההגדרות ישירות בממשק האתר.',
            },
            {
              text: '**מחיקת חשבון ונתונים:**',
              sub: [
                '**התנתקות** מוחקת את הנתונים מהמכשיר הנוכחי בלבד.',
                'לחיצה על **"מחיקת ההתקדמות שלי"** בהגדרות מוחקת את נתוני הלמידה: למשתמש מחובר מהחשבון ומכל המכשירים, והחשבון נשאר; לאורח מהדפדפן.',
                'לחיצה על **"מחיקת החשבון וההתקדמות שלי"** בהגדרות (למשתמש מחובר) מוחקת מיד ובצורה בלתי הפיכה את החשבון, כל נתוני ההתקדמות וכל ההתחברויות הפעילות מהשרת ומהמכשיר, ומנתקת אותך.',
              ],
            },
            {
              text: '**מחיקה אוטומטית:** חשבון שאין בו פעילות במשך 24 חודשים (פתיחת האתר במצב מחובר או שמירת נתונים) נמחק אוטומטית לחלוטין.',
            },
            {
              text: 'לבקשת מחיקה של פניות שנשלחו ישירות למייל או לכל שאלה אחרת, ניתן לפנות לכתובת `my-apps-support@googlegroups.com`.',
            },
          ],
        },
      ],
    },
    {
      heading: '8. אבטחת מידע',
      blocks: [
        {
          kind: 'p',
          text: 'אנו נוקטים אמצעי אבטחה סבירים ומקובלים להגנה על המידע, בהם הצפנת תקשורת (HTTPS), מדיניות אבטחת תוכן (CSP), גיבוב מזהים ואסימונים (`HMAC-SHA256` עם מפתח סודי), וצמצום המידע הנאסף למינימום ההכרחי. עם זאת, אף מערכת מקוונת אינה חסינה לחלוטין מפני תקלות או חדירות. השירות ניתן בחינם וכפי שהוא (As-Is).',
        },
      ],
    },
    {
      heading: '9. תחולה ושינויים במדיניות',
      blocks: [
        {
          kind: 'p',
          text: 'האתר מיועד לסטודנטים בישראל וכפוף לדיני מדינת ישראל (שימוש על־ידי קטינים בחשבון Google כפוף לתנאי Google). אנו עשויים לעדכן מדיניות זו מעת לעת; תאריך העדכון האחרון יופיע בתחתית הדף.',
        },
      ],
    },
  ],
  updated: 'עודכן לאחרונה: 19 בדצמבר 2026',
};
