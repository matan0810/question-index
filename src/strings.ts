import type { UsePart } from '../shared/usage.ts';
import { daysBetween, weekday } from './utils/days.ts';
import type { Access, WordingAccess } from '../shared/access';
import type { QuestionReportKind } from '../shared/report';
import type { AnswerForm } from './courses/types';
import type { SimResult } from './utils/simulation';

/** Where students write to the site's operator: privacy, access to a course, anything. */
export const SUPPORT_EMAIL = 'my-apps-support@googlegroups.com';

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
  pickerMine: 'הקורסים שלי',
  pickerMore: 'עוד קורסים',
  homeIntro: 'כל שאלות המבחנים הקודמים, ממוינות ומוכנות לתרגול.',
  homePointQuestions: 'כל שאלה לפי נושא, שנה וסוג',
  homePointPlan: 'תוכנית לימוד עד יום המבחן',
  homePointSimulation: 'סימולציה כמו במבחן האמיתי',
  homeSignInTitle: 'מתחברים, וממשיכים מכל מקום',
  homeSignInSync: 'ההתקדמות נשמרת בכל מכשיר',
  homeSignInCourses: 'גישה לקורסים הפתוחים למחוברים',
  homeSignInNote: 'אפשר גם בלי: הכל נשמר במכשיר הזה.',
  homeProgress: 'ההתקדמות בקורס',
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
  settingsProgressNav: 'ההתקדמות בקורס',
  settingsBack: 'לכל ההגדרות',
  settingsParts: 'חלקי ההגדרות',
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
  signOutOffline: 'אין חיבור, נסו שוב',
  accountCode: 'קוד החשבון',
  accountCodeShort: 'קוד',
  settingsAccount: 'החשבון',
  accountCodeNote: 'הקוד מזהה את החשבון. שולחים אותו למפעיל האתר כדי לקבל גישה לקורס.',
  copy: 'העתקה',
  copied: 'הועתק',
  adminLink: 'מסך ניהול',
  lockSignIn: 'פתוח למחוברים',
  lockGrant: 'פתוח בהרשאה',
  lockedSignInTitle: 'נדרשת התחברות',
  lockedSignIn: 'התחברות עם Google',
  lockedGrantTitle: 'נדרשת הרשאה',
  lockedMail: 'שליחה במייל',
  lockedBack: 'לכל הקורסים',
  adminTitle: 'מסך ניהול',
  adminBack: 'חזרה',
  adminSave: 'שמירה',
  adminDenied: 'המסך הזה למנהל האתר בלבד.',
  adminAccounts: 'חשבונות',
  adminActive: 'פעילים (30 יום)',
  adminWaiting: 'דיווחים',
  adminCourses: 'קורסים',
  adminAccess: 'מי רואה',
  adminWording: 'נוסח מלא',
  adminGrants: 'הרשאות',
  adminNoGrants: 'אין עדיין הרשאות.',
  adminGrantAdd: 'מתן גישה',
  adminGrantRemove: 'הסרה',
  adminGrantBad: 'הקוד לא תקין.',
  adminGrantMissing: 'אין חשבון עם הקוד הזה.',
  adminReports: 'דיווחים',
  adminNoReports: 'אין דיווחים.',
  adminHandled: 'טופל',
  adminMarkHandled: 'סימון כטופל',
  adminMarkWaiting: 'החזרה לממתינים',
  adminDelete: 'מחיקה',
  adminMessage: 'פנייה',
  adminErrors: 'תקלות במכשירים',
  adminNoErrors: 'אין תקלות שקרו ביותר ממכשיר אחד.',
  adminCrash: 'המסך נפל',
  adminErrorsFew: 'רק מה שקרה ביותר ממכשיר אחד',
  errorScreenHome: 'דף הבית',
  errorScreenSignIn: 'התחברות',
  adminUses: 'שימוש באתר',
  adminUsesNote: 'כל מכשיר נספר פעם אחת ביום. כשהחשבון שלך מחובר, הכניסות שלך לא נספרות.',
  adminVisits: 'כניסות',
  adminVisitsAccount: 'מהן בחשבון מחובר',
  adminFailed: 'לא הצלחנו לשמור. נסו שוב.',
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
  history: 'ההיסטוריה שלי',
  historyBack: 'להיסטוריה',
  historySims: 'סימולציות',
  historyPlans: 'תוכניות לימוד',
  historyEmpty: 'עוד אין היסטוריה. סימולציה שתסיימו תופיע כאן.',
  historyGone: 'השאלות של הסימולציה כבר לא בקורס.',
  historyFinished: 'נושאים שסיימתם',
  historyLeft: 'נושאים שנשארו',
  historyDelete: 'מחיקה מההיסטוריה',
  historyDeleteAsk: 'למחוק מההיסטוריה?',
  historyDeleteBody: 'אי אפשר לשחזר אחרי המחיקה. השאלות שסימנתם לא ישתנו.',
  historyDeleteYes: 'מחיקה',
  practiceHard: 'שאלות קשות',
  practiceHardNone: 'אין עכשיו שאלות שסימנתם קשות.',
  practiceMix: 'שאלות לפי נושא',
  practiceMixHint: 'בוחרים נושאים, בקצב שלכם',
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
  practiceNow: 'או תרגול עכשיו',
  practiceMore: 'עוד דרכים לתרגל',
  practiceQuiz: 'בוחן קצר',
  practiceQuizHint: 'כמה שאלות מנושא אחד, עם זמן או בלי',
  practiceSim: 'סימולציה',
  practiceSimHint: 'מבחן שלם, בזמן אמת',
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
  planIntro: 'בוחרים את תאריך המבחן, ומקבלים כל יום מה לתרגל.',
  planOpen: 'מתי המבחן?',
  planAsk: 'מתי המבחן? נחלק את כל הנושאים על הימים שנשארו, השכיחים קודם, וכל יום תדעו מה לתרגל.',
  planOver: 'המבחן עבר. יש עוד מבחן בקורס?',
  planDate: 'תאריך המבחן',
  planNoDate: 'קודם בוחרים תאריך',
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
  reportPrivate: 'נא לא להזין פרטים אישיים',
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
export const homeDone = (done: number, total: number) => `${ofText(done, total)} שאלות`;
/** The continue card's line, with the student's first name when signed in. */
export const pickerContinueNamed = (name: string) =>
  name ? `${name}, ${STRINGS.pickerContinue}` : STRINGS.pickerContinue;
/** The days a sum on the admin screen covers. */
export const daysText = (n: number) => `${n} ימים`;
/** What is counted in a course, by the admin screen's table (`shared/usage.ts`). */
export const USE_PART_NAMES = {
  open: 'פתיחת הקורס',
  practice: STRINGS.tabPractice,
  plan: 'עם תוכנית לימוד',
  sim: 'סימולציה',
  exams: STRINGS.tabExams,
  search: STRINGS.tabQuestions,
  insights: STRINGS.tabInsights,
} satisfies Record<UsePart, string>;
/** The reports waiting, beside the reports' heading on the admin screen. */
export const adminWaitingText = (n: number) => `${n} ממתינים`;
/** An error on the admin screen: how many devices met it, and on which screen. */
export const errorDevicesText = (n: number) => (n === 1 ? 'מכשיר אחד' : `${n} מכשירים`);
export const errorsAllText = (n: number) =>
  n === 1 ? 'עוד אחת, ממכשיר אחד בלבד' : `עוד ${n}, כל אחת ממכשיר אחד בלבד`;
const ERROR_SCREENS: Readonly<Record<string, string>> = {
  home: STRINGS.errorScreenHome,
  admin: STRINGS.adminTitle,
  privacy: 'פרטיות',
  'sign-in': STRINGS.errorScreenSignIn,
  'signed-in': STRINGS.errorScreenSignIn,
  overview: STRINGS.tabOverview,
  practice: STRINGS.tabPractice,
  exams: STRINGS.tabExams,
  search: STRINGS.tabQuestions,
  insights: STRINGS.tabInsights,
};
export const errorScreenText = (screen: string, courseName: (id: string) => string) => {
  const [first = '', course = '', tab = ''] = screen.split('/');
  return first === 'course'
    ? `${courseName(course)}, ${ERROR_SCREENS[tab] ?? tab}`
    : (ERROR_SCREENS[first] ?? first);
};
export const lockedMailSubject = (course: string) => `בקשת גישה לקורס ${course}`;
export const lockedMailBody = (code: string) => `קוד החשבון שלי: ${code}`;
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
/** Who sees a course, as the admin screen offers it (`shared/access.ts`). */
export const ACCESS_NAMES = {
  public: 'כולם',
  'signed-in': 'מחוברים',
  invited: 'בהרשאה בלבד',
  closed: 'אף אחד (חסום)',
} satisfies Record<Access, string>;
/** Who gets the papers' own wording of a course. */
export const WORDING_ACCESS_NAMES = {
  full: 'מלא',
  'signed-in': 'למחוברים',
  summary: 'תקציר בלבד',
} satisfies Record<WordingAccess, string>;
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
export const SIM_RESULT_NAME = {
  full: 'נפתרה',
  part: 'חלקית',
  none: 'לא נפתרה',
} satisfies Record<SimResult, string>;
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
/** An exam's cell read out: its name, how much of it is solved, and whether it is kept. */
export const examCellLabel = (
  name: string,
  solved: { done: number; total: number } | null,
  kept: boolean,
) =>
  [
    name,
    solved && solved.done > 0 && `נפתרו ${solved.done} מתוך ${solved.total}`,
    kept && STRINGS.reservedTag,
  ]
    .filter(Boolean)
    .join(', ');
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
export const shortDate = (day: string) => {
  const [, m = '', d = ''] = day.split('-');
  return `${Number(d)}.${Number(m)}`;
};
/** d.m.yyyy of a YYYY-MM-DD day. */
export const historyDate = (day: string) => `${shortDate(day)}.${day.slice(0, 4)}`;
export const historyDates = (from: string, to: string) =>
  `${historyDate(from)} עד ${historyDate(to)}`;
export const historySimHint = (day: string, seconds: number) =>
  `${historyDate(day)} · ${clockText(Math.max(0, seconds))} שעות`;
export const historyShare = (done: number, of: number) => `${Math.round((done * 100) / of)}%`;
export const historyPlanName = (exam: string) => `מבחן ב־${historyDate(exam)}`;
export const planTopicsDone = (done: number, of: number) => `${done} מתוך ${of} נושאים`;
/** The history in a line: how many simulations and the last grade, how many plans. */
export const historySummary = (sims: number, last: number, plans: number) =>
  [
    sims && (sims === 1 ? `סימולציה אחת · ציון ${last}` : `${sims} סימולציות · ציון אחרון ${last}`),
    plans && (plans === 1 ? 'תוכנית אחת' : `${plans} תוכניות`),
  ]
    .filter(Boolean)
    .join(' · ');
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
 * The privacy page (`#/privacy`), the owner's text (2026-12-19, shortened with the course
 * access). Every fact in it is one of SECURITY.md, "What the server stores", and SERVER.md,
 * "Deletion on time": change them together. The date is the day of the release.
 */
export const PRIVACY: {
  title: string;
  summary: PrivacyText;
  sections: readonly { heading: string; blocks: readonly PrivacyBlock[] }[];
  updated: string;
} = {
  title: 'מדיניות פרטיות',
  summary:
    'Pastpaper הוא כלי לימוד חינמי ולא מסחרי. בשימוש ללא התחברות הנתונים נשמרים בדפדפן שלך בלבד. בעת התחברות עם Google, נשמור בשרת רק מזהה חד־כיווני (מגובב), נתוני הלמידה והרשאות הגישה שלך — ללא כתובת מייל, ללא תמונה, ללא עוגיות, ללא פרסומות וללא כלי מעקב. השימוש באתר נמדד באמצעות מונים יומיים אנונימיים בלבד, ללא זיהוי משתמשים.',
  sections: [
    {
      heading: '1. מפעיל האתר ויצירת קשר',
      blocks: [
        {
          kind: 'p',
          text: 'האתר מופעל כיוזמה פרטית וחינמית ללא כוונת רווח ("מפעיל האתר").',
        },
        { kind: 'p', text: `ליצירת קשר בנושאי פרטיות: \`${SUPPORT_EMAIL}\`` },
      ],
    },
    {
      heading: '2. מסירת מידע מרצון',
      blocks: [
        {
          kind: 'p',
          text: 'אין חובה חוקית למסור לנו מידע. בקורסים פתוחים ניתן להשתמש ללא התחברות (שמירה מקומית במכשיר בלבד); התחברות עם Google נדרשת לסנכרון בין מכשירים ולגישה לקורסים הדורשים התחברות או הרשאה.',
        },
      ],
    },
    {
      heading: '3. איזה מידע נשמר ולכמה זמן',
      blocks: [
        {
          kind: 'table',
          head: ['סוג מידע', 'פירוט ומטרה', 'מיקום ותקופת שמירה'],
          rows: [
            [
              '**שימוש ללא התחברות**',
              'התקדמות, סימונים, תוכנית לימוד, סימולציות והגדרות — לתפקוד האתר',
              'בדפדפן שלך בלבד (`localStorage`), עד שתמחק או תאפס',
            ],
            [
              '**חשבון מחובר (Google)**',
              'מזהה חשבון מגובב, אסימון התחברות מגובב, נתוני הלמידה, הרשאות גישה לקורסים ומועדי פעילות/תפוגה — לזיהוי החשבון, סנכרון ואכיפת גישה',
              'שרתי Cloudflare (D1). שם התצוגה נשמר במכשירך בלבד. נמחק לפי בקשתך או אוטומטית לאחר 24 חודשים ללא פעילות (אסימון התחברות פג לאחר שנה)',
            ],
            [
              '**דיווחים ו"כתבו לנו"**',
              'קורס, שאלה, תוכן הדיווח ומועד השליחה (ללא פרטים מזהים או IP) — לתיקון טעויות ושיפור האתר',
              'שרתי Cloudflare (D1), לטיפול מפעיל האתר בלבד. נמחק אוטומטית לאחר 90 יום',
            ],
            [
              '**תקלות טכניות באתר**',
              'הודעת השגיאה, המסך שבו קרתה, גרסת האתר, סוג הדפדפן ומערכת ההפעלה (ללא פרטים מזהים או IP) — לאיתור תקלות ולתיקונן',
              'שרתי Cloudflare (D1), לטיפול מפעיל האתר בלבד. נמחק אוטומטית לאחר 90 יום',
            ],
            [
              '**ספירת שימוש**',
              'מונים יומיים אנונימיים של כניסות, פתיחת קורסים ולשוניות, ושימוש בתוכנית הלימוד ובסימולציה — לצורך תחזוקת מאגר התרגול ושיפורו. ללא מזהים, ללא שמירת כתובת IP וללא שיוך לחשבון.',
              'נשמר ב־Cloudflare (D1) לגישת מנהלי האתר בלבד ונמחק אוטומטית לאחר כ־13 חודשים. למניעת ספירה כפולה נשמר חיווי יומי מקומי בדפדפן בלבד.',
            ],
            [
              '**פנייה במייל**',
              'כתובת המייל ותוכן הפנייה — למתן מענה',
              'תיבת הפניות הפרטית של המפעיל (Google Groups, גישה לבעלים בלבד), עד לסיום המעקב או לבקשת מחיקה',
            ],
            [
              '**אבטחה ומניעת הצפה**',
              'מזהים טכניים מגובבים (IP ומזהה חשבון) למניעת עומס; יומן בקשות מינימלי (שיטה, נתיב וסטטוס ללא IP וללא תוכן)',
              'שרתי Cloudflare. מזהי הגבלת קצב נמחקים אוטומטית בתוך כשעה–שעתיים; יומן הבקשות נשמר עד 7 ימים לפי Cloudflare',
            ],
          ],
        },
        { kind: 'note', text: 'נא לא להזין פרטים אישיים בטפסי הדיווח ו"כתבו לנו".' },
      ],
    },
    {
      heading: '4. התחברות עם Google',
      blocks: [
        {
          kind: 'p',
          text: 'האתר אינו טוען סקריפטים מ־Google ואינו פונה אליה אלא בלחיצה על "התחברות". אנו מבקשים הרשאת `openid profile` בלבד (ללא כתובת מייל). קישור תמונת הפרופיל אינו נשמר ואינו מעובד, השם מועבר לתצוגה במכשירך בלבד ואינו נשמר בשרת, ומזהה החשבון נשמר מגובב עם מפתח סודי בלבד. השימוש במידע מ־Google מוגבל אך ורק לזיהוי החשבון, סנכרון נתוני הלמידה ואכיפת הרשאות גישה, בהתאם למדיניות Google API Services User Data Policy (כולל דרישות Limited Use).',
        },
      ],
    },
    {
      heading: '5. ספקי תשתית והעברת מידע לחו"ל',
      blocks: [
        {
          kind: 'p',
          text: 'המידע אינו נמכר ואינו משמש לפרסום, ונגיש למפעיל האתר בלבד. לצורך התפעול הטכני האתר נעזר בספקים הבאים (ששרתיהם פועלים גם מחוץ לישראל): **GitHub Pages** (אירוח קובצי האתר — מקבלת IP בטעינה), **Cloudflare** (שרת ומסד נתונים), ו־**Google** (התחברות ותיבת תמיכה, רק אם השתמשת בהן). מידע יימסר לצד שלישי רק אם נידרש לכך לפי דין או צו שיפוטי.',
        },
      ],
    },
    {
      heading: '6. הזכויות שלך, ייצוא ומחיקה',
      blocks: [
        {
          kind: 'p',
          text: 'בהתאם לחוק הגנת הפרטיות, התשמ"א–1981, תוכל לעיין, לתקן ולמחוק את המידע שלך ישירות מהאתר:',
        },
        {
          kind: 'list',
          items: [
            {
              text: '**הורדת נתונים:** בהגדרות, **"הורדת הנתונים שלי"** מורידה מיד קובץ JSON עם כל נתוניך (למחובר ולאורח).',
            },
            { text: '**תיקון:** ישירות בממשק האתר.' },
            {
              text: '**התנתקות:** מוחקת את הנתונים מהמכשיר הנוכחי בלבד (החשבון והנתונים בשרת נשמרים).',
            },
            {
              text: '**מחיקת ההתקדמות שלי:** מוחקת את נתוני הלמידה (למחובר — מהחשבון ומכל המכשירים, כשהחשבון נשאר; לאורח — מהדפדפן).',
            },
            {
              text: '**מחיקת החשבון וההתקדמות שלי:** מוחקת מיד ובצורה בלתי הפיכה את החשבון, הנתונים וההתחברויות מהשרת ומהמכשיר.',
            },
            { text: `למחיקת פניות שנשלחו למייל, פנה ל־\`${SUPPORT_EMAIL}\`.` },
          ],
        },
      ],
    },
    {
      heading: '7. אבטחת מידע, תחולה ועדכונים',
      blocks: [
        {
          kind: 'p',
          text: 'אנו נוקטים אמצעי אבטחה מקובלים (HTTPS, מדיניות אבטחת תוכן, גיבוב מזהים ואסימונים עם מפתח סודי וצמצום מידע למינימום), אך אף מערכת מקוונת אינה חסינה לחלוטין. השירות ניתן בחינם וכפי שהוא (As-Is). האתר כפוף לדיני מדינת ישראל ועשוי לעדכן מדיניות זו מעת לעת.',
        },
      ],
    },
  ],
  updated: 'עודכן לאחרונה: 23 בדצמבר 2026',
};
