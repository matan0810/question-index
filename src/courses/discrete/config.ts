import type { Chapter, Course, ExamFormat, QuestionType, Renamed, Trap } from '../types';

// ─────────────────────────────────────────────────────────────────────
//  src/courses/discrete/config.ts
//  Course-level metadata: identity, chapters, excluded topics, traps,
//  question types, and the latest exam format.
// ─────────────────────────────────────────────────────────────────────

export const COURSE: Course = {
  name: 'מתמטיקה דיסקרטית',
  shortName: 'דיסקרטית',
  number: '80181',
  university: 'האוניברסיטה העברית בירושלים',
};

// Course identity color = CHAPTERS[0].color (green here) — distinct from
// infi2 (orange) and algebra2 (navy). Each new course should get its own hue.
export const CHAPTERS: Chapter[] = [
  {
    key: 'א',
    label: 'פרק א — יסודות: לוגיקה, קבוצות, יחסים, פונקציות ועוצמות',
    color: '#2f7d4f',
  },
  {
    key: 'ב',
    label: 'פרק ב — מנייה: צירופים, בינום, שיקוף והכלה-הדחה',
    color: '#c1440e',
  },
  {
    key: 'ג',
    label: 'פרק ג — שובך היונים, אינדוקציה ורקורסיה',
    color: '#6a4c93',
  },
  {
    key: 'ד',
    label: 'פרק ד — תורת הגרפים',
    color: '#2b4162',
  },
];

// Topics of old exams that are out of the current syllabus (the university's catalogue, 2025
// and 2026): kept in the data, dimmed, and left out of Insights.
export const EXCLUDED_TOPICS: ReadonlySet<string> = new Set([
  'divisibility', // תורת המספרים
  'divisors_count',
  'modular_arithmetic',
  'euler_phi', // in the syllabus until 2024, under inclusion and exclusion; no longer named
  'generating_functions',
  'stable_matching',
  'asymptotics', // "קצב הגידול": not taught in 2024, gone from the syllabus since 2025
]);

// Recent in Insights and the heat map's trends: from this year on (CourseData).
export const RECENT_FROM_YEAR = 2020;

export const TRAPS: Trap[] = [
  {
    id: 'set-inclusion',
    t: 'הכלה בין ביטויי קבוצות ומכפלות קרטזיות: הוכיחו או הפריכו',
    n: 'כמעט קבועה כשאלה הראשונה. בודקים קודם בדיאגרמת ון (או בכל צירופי השייכות); אם ההכלה נכשלת, דוגמה נגדית עם קבוצות של איבר אחד מספיקה. במכפלה קרטזית בודקים כל רכיב בנפרד.',
    questions: [
      '2006w_א_I__I',
      '2013w_א_I__1',
      '2013w_ב_I__1',
      '2014w_ב_I__1',
      '2015w_א_I__2',
      '2015w_ב_I__2',
      '2016w_א_I__1',
      '2016w_ב_I__1',
      '2018w_א_I__6',
      '2018w_ב_I__8',
      '2019w_ב_I__14',
    ],
  },
  {
    id: 'image-preimage',
    t: 'תמונה ותמונה הפוכה: $f(C_1\\setminus C_2)$, $f^{-1}(D\\setminus C)$ וחבריהן',
    n: 'תמונה הפוכה שומרת על כל פעולות הקבוצות; תמונה שומרת רק על איחוד. הדוגמה הנגדית הקלאסית: פונקציה קבועה על שני איברים. שימו לב להנחה (חח"ע או על) שמשנה את התשובה.',
    questions: [
      '2006w_א_I__XI',
      '2006w_ב_I__I',
      '2006w_ב_I__XI',
      '2014w_א_I__1',
      '2017w_א_I__2',
      '2017w_ב_I__2',
      '2019w_א_I__2',
      '2022w_ב_I__12',
      '2023s_א_I__6',
      '2024s_א_I__1',
      '2024s_ב_I__1',
      '2025w_ב_I__1',
      '2025s_א_I__1',
    ],
  },
  {
    id: 'composition-injective',
    t: 'הרכבת פונקציות: חח"ע ועל של $g\\circ f$ מול $f$ ו-$g$',
    n: '$g\\circ f$ חח"ע גורר ש-$f$ חח"ע; $g\\circ f$ על גורר ש-$g$ על, ולא יותר. דוגמה נגדית: קבוצות של שניים ושלושה איברים.',
    questions: ['2013w_א_I__2', '2014w_א_I__2', '2018w_א_I__1', '2024w_ב_I__2'],
  },
  {
    id: 'relation-properties',
    t: 'רפלקסיבי, סימטרי, אנטי-סימטרי, טרנזיטיבי: הוכיחו או הפריכו',
    n: 'לכל תכונה הוכחה כללית או דוגמה נגדית מספרית אחת. אנטי-סימטרי אינו "לא סימטרי": יחס יכול להיות שניהם או אף אחד.',
    questions: [
      '2013w_א_I__3',
      '2013w_ב_I__3',
      '2016w_א_I__2',
      '2017w_א_I__3',
      '2019w_א_I__11',
      '2022s_ב_I__2',
    ],
  },
  {
    id: 'hasse-diagram',
    t: 'יחס סדר חלקי: דיאגרמת הסה, איברים מינימליים ומקסימליים',
    n: 'מציירים רק את צלעות הכיסוי (בלי מעבר דרך איבר שלישי). מינימלי אינו בהכרח קטן ביותר: יכולים להיות כמה.',
    questions: ['2014w_א_I__3', '2015w_ב_I__3', '2016w_ב_I__3', '2020w_ב_I__5'],
  },
  {
    id: 'countable-functions',
    t: 'האם קבוצת פונקציות $\\mathbb{N}\\to\\{0,1,2\\}$ בת-מנייה?',
    n: 'תנאי של "סופית" או "מחזורית" נותן קבוצה בת-מנייה (איחוד בן-מנייה של קבוצות סופיות). בלי תנאי כזה: האלכסון של קנטור.',
    questions: ['2013w_ב_I__2', '2018w_א_I__3', '2019w_א_I__3'],
  },
  {
    id: 'explicit-bijection',
    t: 'בנו במפורש פונקציה חח"ע ועל',
    n: 'בין קבוצות של סדרות: מקבצים ספרות (שלוש ספרות בבסיס 2 הן ספרה אחת בבסיס 8). בין קטעים: פונקציה לינארית, ולנקודות קצה עודפות "הזזה" לאורך סדרה בת-מנייה.',
    questions: ['2018w_ב_I__13', '2019w_ב_I__15', '2019s_א_I__1', '2022w_ב_I__10', '2022s_א_I__12'],
  },
  {
    id: 'even-subsets',
    t: 'מספר תת-הקבוצות בגודל זוגי (או אי-זוגי)',
    n: 'בדיוק חצי מכל תת-הקבוצות, $2^{n-1}$: הוספה או הסרה של איבר קבוע מתאימה ביניהן.',
    questions: ['2007w_ב_I__5', '2008w_ב_I__10', '2010w_א_I__2', '2012w_א_I__14'],
  },
  {
    id: 'even-product-digits',
    t: 'מספרים תלת-ספרתיים שמכפלת ספרותיהם זוגית',
    n: 'משלים: כל המספרים פחות אלה שכל ספרותיהם אי-זוגיות. שימו לב אם החזרות מותרות.',
    questions: ['2019w_א_I__1', '2022s_א_I__5', '2025w_ב_I__8'],
  },
  {
    id: 'alternating-seating',
    t: 'הושבת גברים ונשים כך שאין שניים מאותו מין סמוכים',
    n: 'בשורה יש שני סדרים (גבר ראשון או אישה ראשונה); סביב שולחן מקבעים אדם אחד בגלל הסיבובים.',
    questions: ['2007w_א_I__6', '2007w_ב_I__3', '2008w_ג_I__8', '2008w_ג_I__9', '2009w_א_I__8'],
  },
  {
    id: 'fixed-points',
    t: 'סכום על $S_n$ של $\\binom{\\mathrm{fix}(\\sigma)}{k}$ (ספירת נקודות שבת)',
    n: 'ספירה כפולה: בוחרים קודם את $k$ הנקודות הקבועות, $\\sum_\\sigma\\binom{\\mathrm{fix}(\\sigma)}{k}=\\binom{n}{k}(n-k)!$.',
    questions: ['2007w_ב_I__8', '2008w_ג_I__10', '2010w_א_I__9'],
  },
  {
    id: 'binomial-identity',
    t: 'הוכחת זהות בינומית, כולל זהות פסקל',
    n: 'אלגברית (בינום ניוטון עם $x$ מתאים, או גזירה לפי $x$) או קומבינטורית (ספירת אותה קבוצה בשתי דרכים). כשמבקשים שתי הוכחות, צריך את שתיהן.',
    questions: [
      '2006w_א_I__II',
      '2013w_א_I__9',
      '2014w_א_I__7',
      '2014w_ב_I__8',
      '2018w_ב_I__6',
      '2019w_א_I__12',
      '2019s_ב_I__6',
      '2020w_א_I__6',
      '2020w_ב_I__6',
      '2022w_ב_I__2',
      '2022s_א_I__2',
      '2023w_א_I__2',
      '2023s_ב_I__2',
    ],
  },
  {
    id: 'binomial-sum',
    t: 'חישוב סכום של מקדמים בינומיים',
    n: 'ואנדרמונד, $\\sum\\binom{n}{k}=2^n$ וחצי סכום לפי סימטריה. המלכודת החוזרת: גבולות סכימה חלקיים ("שימו לב לגבולות הסכימה!").',
    questions: [
      '2006w_א_I__V',
      '2006w_ב_I__V',
      '2007w_א_I__3',
      '2009w_א_I__7',
      '2010w_ב_I__1',
      '2012w_א_I__8',
      '2012w_א_I__11',
      '2012w_ב_I__1',
      '2012w_ב_I__8',
    ],
  },
  {
    id: 'multinomial-coefficient',
    t: 'מקדם של איבר בפיתוח מולטינומי',
    n: 'בוחרים כמה פעמים נלקח כל מחובר כך שהחזקה תצא נכונה, ומכפילים במקדם המולטינומי ובקבועים (סימנים וחזקות). לפעמים יש כמה צירופים שצריך לסכם.',
    questions: [
      '2009w_ב_I__3',
      '2010w_ב_I__2',
      '2011w_ב_I__17',
      '2019s_ב_I__7',
      '2023s_א_I__7',
      '2023s_ב_I__7',
      '2024s_ב_I__3',
    ],
  },
  {
    id: 'bounded-solutions',
    t: 'פתרונות שלמים עם חסמים, או כדורים זהים במגרות',
    n: 'כוכבים ומקלות אחרי הזזת החסמים התחתונים, והכלה-הדחה על החסמים העליונים. "מספר אי-זוגי בכל מגרה": מציבים $x_i=2y_i+1$.',
    questions: [
      '2013w_א_I__8',
      '2014w_ב_I__6',
      '2015w_א_I__8',
      '2015w_ב_I__5',
      '2017w_ב_I__8',
      '2018w_א_I__11',
      '2018w_ב_I__10',
      '2020w_א_I__7',
      '2021s_א_I__6',
      '2022w_ב_I__7',
      '2025s_א_I__5',
    ],
  },
  {
    id: 'coprime-count',
    t: 'כמה מספרים עד $N$ זרים ל-$m$',
    n: 'הכלה-הדחה על הגורמים הראשוניים של $m$. $\\varphi(m)$ עצמו מתאים רק כש-$N$ הוא כפולה של $m$.',
    questions: ['2006w_א_I__VII', '2013w_ב_I__10', '2016w_א_I__8', '2020w_ב_I__10'],
  },
  {
    id: 'catalan',
    t: 'מספרי קטלן בתחפושת: מסלולים מתחת לאלכסון, סדרות $\\pm1$, טריאנגולציות',
    n: '$C_n=\\frac{1}{n+1}\\binom{2n}{n}$ ועקרון השיקוף: מסלולים שחוצים את הקו נספרים דרך המסלול המשוקף. מסלול "דרך נקודה" הוא מכפלה של שני חלקים. מצולע בן $n+2$ קודקודים: $C_n$ טריאנגולציות.',
    questions: [
      '2006w_א_I__XIII',
      '2006w_ב_I__X',
      '2006w_ב_I__XVI',
      '2007w_א_I__11',
      '2007w_ב_I__11',
      '2008w_ב_I__14',
      '2008w_ב_I__15',
      '2008w_ג_I__11',
      '2009w_ב_I__7',
      '2010w_א_I__3',
      '2010w_ב_I__4',
      '2011w_ב_I__5',
      '2012w_א_I__4',
      '2012w_א_I__16',
      '2013w_א_I__12',
      '2014w_א_I__11',
      '2015w_ב_I__12',
      '2016w_א_I__7',
      '2017w_א_I__7',
      '2017w_ב_I__7',
      '2018w_א_I__14',
      '2018w_ב_I__7',
      '2019w_א_I__7',
      '2019w_ב_I__7',
      '2019s_ב_I__3',
      '2020w_א_I__10',
      '2020w_ב_I__9',
      '2021s_א_I__13',
      '2022s_א_I__7',
      '2022s_ב_I__7',
      '2023w_א_I__7',
      '2023s_א_I__9',
      '2023s_ב_I__9',
      '2025w_ב_I__6',
      '2025s_א_I__7',
      '2025s_ב_I__6',
    ],
  },
  {
    id: 'forbidden-words',
    t: 'נוסחת נסיגה למילים בלי צירופים אסורים',
    n: 'מפרקים לפי האות האחרונה ומגדירים סדרת עזר לכל סוג סיום. את תנאי ההתחלה בודקים בספירה ישירה של $a_1,a_2$ (ולפעמים $a_3$). לפעמים מבקשים גם פתרון מפורש.',
    questions: [
      '2013w_א_I__13',
      '2013w_ב_I__13',
      '2014w_א_I__10',
      '2014w_ב_I__10',
      '2015w_ב_I__6',
      '2016w_ב_I__7',
      '2017w_ב_I__6',
      '2018w_א_I__13',
      '2019w_ב_I__6',
      '2019s_א_I__2',
      '2020w_ב_I__3',
      '2022s_א_I__6',
      '2022s_ב_I__6',
      '2024w_ב_I__4',
      '2024s_א_I__5',
      '2025s_א_I__6',
    ],
  },
  {
    id: 'linear-recurrence',
    t: 'פתרון מפורש לנסיגה לינארית (עם איבר חופשי)',
    n: 'פולינום אופייני לחלק ההומוגני, ופתרון פרטיקולרי קבוע לאיבר החופשי (אם 1 שורש, מנסים $cn$). את הקבועים קובעים מתנאי ההתחלה: שימו לב אם נתונים $a_0,a_1$ או $a_1,a_2$.',
    questions: [
      '2006w_א_I__X',
      '2006w_ב_I__IX',
      '2013w_א_I__14',
      '2013w_ב_I__14',
      '2015w_א_I__7',
      '2016w_א_I__6',
      '2017w_א_I__6',
      '2023s_ב_I__10',
    ],
  },
  {
    id: 'growth-order',
    t: 'סדר קצב הגידול של $a_n$ (כמה דרכים לחלק כדורים לתאים)',
    n: 'כותבים את $a_n$ כסכום של מקדמים בינומיים ב-$n$ ומוצאים את האיבר בעל החזקה הגבוהה ביותר; הקבועים לא משנים את הסדר.',
    questions: ['2022w_ב_I__1', '2022s_א_I__11', '2022s_ב_I__11', '2023w_א_I__11', '2023s_א_I__11'],
  },
  {
    id: 'pigeonhole-sums',
    t: 'שובך היונים על סכומים והפרשים: שתי תת-קבוצות בעלות סכום שווה, $a+b=c$, ארבעה מספרים שסכומם קבוע',
    n: 'סופרים את התאים לפני היונים: כמה ערכים יכול הסכום (או ההפרש) לקבל, מול כמה תת-קבוצות או זוגות יש. לזוגות שסכומם קבוע, כמו $\\{1,201\\},\\{2,200\\},\\ldots$, מחלקים את הטווח לזוגות משלימים; כשיש שני זוגות בעלי אותו סכום, בודקים שהם זרים.',
    questions: [
      '2007w_ב_I__9',
      '2009w_א_I__10',
      '2009w_א_I__12',
      '2012w_א_I__15',
      '2013w_א_I__11',
      '2013w_ב_I__11',
      '2015w_ב_I__8',
      '2018w_א_I__4',
      '2018w_ב_I__12',
      '2019s_א_I__4',
      '2020w_א_I__8',
      '2020w_ב_I__8',
      '2023w_א_I__4',
      '2023s_א_I__4',
      '2025w_ב_I__5',
    ],
  },
  {
    id: 'pigeonhole-grid',
    t: 'שובך היונים על נקודות בסריג: $S\\subseteq A\\times B$ גדולה מספיק מכילה שתי נקודות סמוכות',
    n: 'מחלקים את הסריג לתאים קטנים (זוגות סמוכים בעמודה, ריבועי $2\\times2$, שורות) כך ששתי נקודות באותו תא מקיימות את הדרוש, ומשווים את $|S|$ למספר התאים. בודקים שהחלוקה מכסה את כל הסריג גם כשהמידות אי-זוגיות.',
    questions: ['2014w_א_I__9', '2016w_ב_I__9', '2017w_ב_I__9', '2019w_ב_I__5', '2022w_ב_I__4'],
  },
  {
    id: 'pigeonhole-divisibility',
    t: 'שובך היונים על שאריות: מספר מהצורה $11\\ldots1$, $5^n-1$ או $1+2+\\cdots+2^n$ שמתחלק ב-$m$',
    n: 'מתבוננים ב-$m+1$ איברים ראשונים של הסדרה: לשניים מהם אותה שארית בחלוקה ב-$m$, וההפרש שלהם מתחלק ב-$m$. מפרקים את ההפרש לגורם זר ל-$m$ (חזקה של 10, של 5 או של 2) כפול איבר של הסדרה.',
    questions: ['2016w_א_I__9', '2019w_א_I__14', '2022s_א_I__4'],
  },
  {
    id: 'erdos-szekeres',
    t: 'קיום תת-סדרה מונוטונית (ארדש-סקרש): סדרה באורך $>n^2$ או בנייה באורך $n^2$',
    n: 'סדרה באורך $n^2{+}1$ מכריחה תת-סדרה מונוטונית באורך $n{+}1$, ובאורך $n^2$ יש בנייה בלעדיה (בלוקים יורדים בסדר עולה). בזוגות ובשלישיות מפעילים את המשפט פעמיים.',
    questions: [
      '2006w_א_I__XV',
      '2007w_ב_I__10',
      '2009w_א_I__5',
      '2009w_ב_I__2',
      '2009w_ב_I__12',
      '2010w_א_I__7',
      '2011w_א_I__18',
      '2012w_א_I__17',
      '2012w_ב_I__4',
      '2013w_ב_I__12',
      '2015w_א_I__9',
      '2017w_א_I__9',
      '2021s_ב_I__8',
      '2024w_א_I__9',
      '2025s_ב_I__7',
    ],
  },
  {
    id: 'labelled-trees',
    t: 'מספר העצים המתויגים עם צלע נתונה או דרגות נתונות',
    n: 'נוסחת קיילי $n^{n-2}$ וסדרות פרופר: דרגת קודקוד היא מספר הופעותיו בסדרה ועוד 1. עץ עם רצף דרגות $(d_i)$: $\\binom{n-2}{d_1-1,\\ldots,d_n-1}$. צלע נתונה: כל צלע מופיעה באותו מספר עצים.',
    questions: [
      '2008w_ב_I__9',
      '2008w_ג_I__6',
      '2010w_ב_I__3',
      '2011w_א_I__12',
      '2011w_א_I__13',
      '2011w_א_I__14',
      '2011w_ב_I__11',
      '2011w_ב_I__12',
      '2012w_ב_I__12',
      '2018w_א_I__8',
      '2018w_ב_I__14',
      '2019w_ב_I__13',
    ],
  },
  {
    id: 'forest-components',
    t: 'יער: מספר רכיבי הקשירות, העלים והצלעות',
    n: 'ביער $|E|=|V|-c$, כאשר $c$ מספר הרכיבים. למינימום ולמקסימום: סכום הדרגות $2|E|$, ודוגמה לכל קצה.',
    questions: [
      '2008w_ג_I__7',
      '2010w_א_I__4',
      '2014w_א_I__13',
      '2014w_ב_I__13',
      '2017w_ב_I__10',
      '2019s_ב_I__8',
      '2023w_א_I__9',
    ],
  },
  {
    id: 'euler-hamilton',
    t: 'מעגל אוילר מול מעגל המילטון באותו גרף',
    n: 'אוילר: קשיר וכל הדרגות זוגיות (מסילה: בדיוק שני קודקודים אי-זוגיים). להמילטון אין קריטריון: מוכיחים בבנייה או מפריכים בטיעון (גרף דו-צדדי עם צדדים לא שווים, קודקוד מדרגה 2 שכופה צלעות).',
    questions: [
      '2006w_א_I__VIII',
      '2006w_ב_I__VI',
      '2009w_א_I__14',
      '2009w_ב_I__13',
      '2012w_ב_I__9',
      '2013w_ב_I__18',
      '2015w_א_I__11',
      '2016w_א_I__11',
      '2016w_ב_I__11',
      '2017w_א_I__12',
      '2017w_ב_I__12',
      '2018w_א_I__9',
      '2018w_ב_I__9',
      '2020w_א_I__14',
      '2021s_ב_I__11',
      '2023w_א_I__10',
      '2024s_א_I__8',
      '2024s_ב_I__8',
    ],
  },
  {
    id: 'polyhedron-faces',
    t: 'פאון קמור: מספר הפאות, הקודקודים והצלעות',
    n: 'נוסחת אוילר $V-E+F=2$ ושתי ספירות כפולות: סכום צלעות הפאות $=2E$, סכום הדרגות $=2E$.',
    questions: [
      '2013w_ב_I__17',
      '2014w_א_I__12',
      '2015w_ב_I__11',
      '2017w_ב_I__11',
      '2018w_א_I__12',
      '2019w_א_I__6',
      '2019s_א_I__5',
    ],
  },
  {
    id: 'ramsey-two-colours',
    t: 'תורת רמזי: $R(3,3)=6$ וצביעת צלעות $K_n$ בשני צבעים',
    n: 'לא מספיק להוכיח ש-$K_6$ מכיל משולש מונוכרומטי; צריך גם להראות שב-$K_5$ יש צביעה בלעדיו ($C_5$ אדום, משלימו כחול). כשחלק מהצלעות צבועות מראש: מתחילים מקודקוד ומחלקים את שכניו לפי צבע.',
    questions: [
      '2009w_א_I__11',
      '2009w_ג_I__13',
      '2011w_א_I__3',
      '2011w_ב_I__3',
      '2012w_א_I__6',
      '2012w_א_I__10',
      '2012w_ב_I__13',
      '2016w_ב_I__13',
      '2019w_ב_I__12',
      '2020w_א_I__15',
      '2021s_א_I__12',
      '2022w_ב_I__8',
      '2024w_א_I__10',
      '2024s_א_I__10',
    ],
  },
  {
    id: 'ramsey-many-colours',
    t: 'צביעת $K_n$ בשלושה או ארבעה צבעים: $R(3,3,3)\\le17$ וחסמים דומים',
    n: 'מקודקוד אחד יוצאות $n-1$ צלעות, ולפי שובך היונים לפחות $\\lceil (n-1)/k\\rceil$ מהן באותו צבע; משם רדוקציה למספר רמזי קטן יותר. "$K_2$ אדום" הוא פשוט צלע אדומה אחת.',
    questions: [
      '2006w_ב_I__XIV',
      '2008w_ב_I__17',
      '2009w_ב_I__11',
      '2011w_ב_I__16',
      '2013w_א_I__18',
      '2019s_ב_I__5',
      '2022s_ב_I__10',
      '2023s_ב_I__12',
      '2024w_ב_I__10',
      '2024s_ב_I__10',
    ],
  },
  {
    id: 'hall',
    t: 'משפט הול: $|N(S)|\\ge|S|$ לכל $S\\subseteq A$, לא רק לאיברים בודדים',
    n: 'להיעדר שידוך: מוצאים $S$ עם $|N(S)|<|S|$ (לרוב $|S|=2$ מספיק). לקיום: אינדוקציה על $|A|$. בגרף דו-צדדי $k$-רגולרי תנאי הול מתקיים תמיד (ספירת צלעות).',
    questions: [
      '2009w_ב_I__14',
      '2010w_א_I__6',
      '2010w_ב_I__6',
      '2011w_ב_I__19',
      '2016w_א_I__13',
      '2019s_ב_I__4',
      '2020w_ב_I__15',
      '2022s_א_I__10',
      '2023w_א_I__12',
      '2023s_א_I__12',
      '2024s_ב_I__9',
      '2025w_ב_I__10',
    ],
  },
];

export const QUESTION_TYPES: Record<string, QuestionType> = {
  proof_theorem: { label: 'הוכחה מהקורס', kind: 'theorem' },
  proof_short: { label: 'הוכחה', kind: 'proof' },
  compute: { label: 'חישוב', kind: 'calc' },
  counterexample: { label: 'הוכח או הפרך', kind: 'ts' },
};

// RENAMED — the exam codes, topics and types of releases before the exam-code scheme, the
// derived chapters and the four question types; saved progress and old addresses follow it.
export const RENAMED: Renamed = {
  exams: {
    '2006_א_I': '2006w_א_I',
    '2006_ב_I': '2006w_ב_I',
    '2007_א_I': '2007w_א_I',
    '2007_ב_I': '2007w_ב_I',
    '2008_ב_I': '2008w_ב_I',
    '2008_ג_I': '2008w_ג_I',
    '2009_א_I': '2009w_א_I',
    '2009_ב_I': '2009w_ב_I',
    '2009_ג_I': '2009w_ג_I',
    '2010_א_I': '2010w_א_I',
    '2010_ב_I': '2010w_ב_I',
    '2011_א_I': '2011w_א_I',
    '2011_ב_I': '2011w_ב_I',
    '2012_א_I': '2012w_א_I',
    '2012_ב_I': '2012w_ב_I',
    '2013_א_I': '2013w_א_I',
    '2013_ב_I': '2013w_ב_I',
    '2014_א_I': '2014w_א_I',
    '2014_ב_I': '2014w_ב_I',
    '2015_א_I': '2015w_א_I',
    '2015_ב_I': '2015w_ב_I',
    '2016_א_I': '2016w_א_I',
    '2016_ב_I': '2016w_ב_I',
    '2017_א_I': '2017w_א_I',
    '2017_ב_I': '2017w_ב_I',
    '2018_א_I': '2018w_א_I',
    '2018_ב_I': '2018w_ב_I',
    '2019_א_I': '2019w_א_I',
    '2019_ב_I': '2019w_ב_I',
    '2019_קיץ_א_I': '2019s_א_I',
    '2019_קיץ_ב_I': '2019s_ב_I',
    '2020_א_I': '2020w_א_I',
    '2020_ב_I': '2020w_ב_I',
    '2021_א_I': '2021s_א_I',
    '2021_ב_I': '2021s_ב_I',
    '2022_ב_I': '2022w_ב_I',
    '2022_קיץ_א_I': '2022s_א_I',
    '2022_קיץ_ב_I': '2022s_ב_I',
    '2023_א_I': '2023w_א_I',
    '2023_קיץ_א_I': '2023s_א_I',
    '2023_קיץ_ב_I': '2023s_ב_I',
    '2024_א_I': '2024w_א_I',
    '2024_ב_I': '2024w_ב_I',
    '2024_קיץ_א_I': '2024s_א_I',
    '2024_קיץ_ב_I': '2024s_ב_I',
    '2025_ב_I': '2025w_ב_I',
    '2025_קיץ_א_I': '2025s_א_I',
    '2025_קיץ_ב_I': '2025s_ב_I',
  },
  topics: {
    set_identities: 'sets',
    countable: 'cardinality',
    cantor_diagonal: 'cardinality',
    fibonacci: 'recurrence',
    hanoi: 'recurrence',
    reflection_principle: 'lattice_paths',
    euler_formula: 'planar_graph',
    halls_theorem: 'matching',
  },
  // The old type "recurrence" is not listed: topics and types share one map of old names
  // (`renamer`), and "recurrence" is still a topic.
  types: {
    true_false: 'counterexample',
  },
  typeFormats: {
    multiple_choice: 'choice',
  },
};

// The exam's format depends on who sets it: each spring's lecturer, and the winter's team.
// Each format is written once, from the first year it was set (`fromYear`), its shape the
// latest exam in it; the card and the simulation take the format of the latest exam's
// lecturer until the student chooses theirs (`src/utils/formatChoice.ts`). A winter team is
// known by a member it alone has: Prof. Raz in 2024, Dr. Nitzan from 2025 (Prof. Nevo, also
// in it, set the spring of 2024). A row's points are its share of the paper's questions.

// Dr. Peled, spring 2025: nine questions of 13 points, eight answered, at most 100. The shape
// is the exam of 20.08.25.
const PELED: ExamFormat = {
  lecturer: 'ד״ר יובל פלד',
  lecturerMatch: 'יובל פלד',
  fromYear: 2025,
  summary: '9 שאלות, עונים על 8, 13 נק׳ לשאלה',
  chapters: [
    { key: 'א', points: 33, description: 'פונקציות, יחסים וסדר חלקי, עוצמות' },
    { key: 'ב', points: 45, description: 'הכלה-הדחה, מולטינום, בינום, מסלולים בסריג' },
    { key: 'ג', points: 11, description: 'ארדש-סקרש' },
    { key: 'ד', points: 11, description: 'עצים' },
  ],
  badges: [
    { label: '9 שאלות, ענו על 8', variant: 'accent' },
    { label: "13 נק' לשאלה · מקס' 100", variant: 'accent' },
    { label: 'מחשבון בלבד', variant: 'neutral' },
  ],
  shape: {
    hours: 3,
    parts: [
      {
        choose: 8,
        points: 104,
        chapters: [
          { chapter: 'א', questions: 3 },
          { chapter: 'ב', questions: 4 },
          { chapter: 'ג', questions: 1 },
          { chapter: 'ד', questions: 1 },
        ],
      },
    ],
  },
};

// The winter team of 2025 (Dr. Nitzan, Prof. Nevo, Prof. Gurevich): ten questions of 10
// points, all answered, each a short answer with its reason. The shape is the exam of 13.03.25.
const WINTER_2025: ExamFormat = {
  lecturer: 'צוות חורף 2025 (ניצן, נבו, גורביץ׳)',
  lecturerMatch: 'נעה ניצן',
  fromYear: 2025,
  summary: '10 שאלות, עונים על כולן, 10 נק׳ לשאלה',
  chapters: [
    { key: 'א', points: 20, description: 'פונקציות' },
    { key: 'ב', points: 20, description: 'מנייה, מסלולים בסריג' },
    { key: 'ג', points: 30, description: 'נוסחאות נסיגה, שובך היונים' },
    { key: 'ד', points: 30, description: 'גרף מישורי, מסלול אוילר, זיווגים' },
  ],
  badges: [
    { label: '10 שאלות, עונים על כולן', variant: 'accent' },
    { label: '10 נק׳ לשאלה: תשובה קצרה והסבר', variant: 'accent' },
  ],
  shape: {
    hours: 3,
    parts: [
      {
        points: 100,
        chapters: [
          { chapter: 'א', questions: 2 },
          { chapter: 'ב', questions: 2 },
          { chapter: 'ג', questions: 3 },
          { chapter: 'ד', questions: 3 },
        ],
      },
    ],
  },
};

// Prof. Nevo, spring 2024: ten questions of 11 points, nine answered, and a point as a gift.
// The shape is the exam of 18.09.24.
const NEVO: ExamFormat = {
  lecturer: 'פרופ׳ ערן נבו',
  lecturerMatch: 'ערן נבו',
  fromYear: 2024,
  summary: '10 שאלות, עונים על 9, 11 נק׳ לשאלה ועוד נקודה',
  chapters: [
    { key: 'א', points: 30, description: 'פונקציות, סדר חלקי, קבוצות' },
    { key: 'ב', points: 30, description: 'מולטינום, תמורות וצירופים, הכלה-הדחה' },
    { key: 'ג', points: 10, description: 'אינדוקציה' },
    { key: 'ד', points: 30, description: 'מסלול אוילר, זיווגים, רמזי' },
  ],
  badges: [
    { label: '10 שאלות, ענו על 9', variant: 'accent' },
    { label: '11 נק׳ לשאלה ועוד נקודת מתנה', variant: 'accent' },
  ],
  shape: {
    hours: 3,
    parts: [
      {
        choose: 9,
        points: 100,
        chapters: [
          { chapter: 'א', questions: 3 },
          { chapter: 'ב', questions: 3 },
          { chapter: 'ג', questions: 1 },
          { chapter: 'ד', questions: 3 },
        ],
      },
    ],
  },
};

// The winter team of 2024 (Prof. Gurevich, Dr. Nitzan, Prof. Raz): five open questions of 15
// points and five multiple-choice of 6, in two hours. The shape is the exam of 10.05.24.
const WINTER_2024: ExamFormat = {
  lecturer: 'צוות חורף 2024 (גורביץ׳, ניצן, רז)',
  lecturerMatch: 'אורית רז',
  fromYear: 2024,
  summary: '5 שאלות פתוחות ו-5 רב-ברירה, שעתיים',
  chapters: [
    {
      key: 'open',
      label: 'שאלות פתוחות',
      points: 75,
      description: '5 שאלות × 15 נק׳: פונקציות, נסיגה, קשירות, גרפים דו-צדדיים, רמזי',
    },
    {
      key: 'choice',
      label: 'רב-ברירה',
      points: 30,
      description: '5 שאלות × 6 נק׳: מנייה, תמורות, הבעיה הרביעית',
    },
  ],
  badges: [
    { label: '10 שאלות, עונים על כולן', variant: 'accent' },
    { label: 'מקסימום 100', variant: 'accent' },
  ],
  shape: {
    hours: 2,
    parts: [
      {
        points: 75,
        multipleChoice: false,
        chapters: [
          { chapter: 'א', questions: 1 },
          { chapter: 'ג', questions: 1 },
          { chapter: 'ד', questions: 3 },
        ],
      },
      {
        points: 30,
        multipleChoice: true,
        chapters: [
          { chapter: 'א', questions: 1 },
          { chapter: 'ב', questions: 4 },
        ],
      },
    ],
  },
};

export const EXAM_FORMATS: ExamFormat[] = [PELED, WINTER_2025, NEVO, WINTER_2024];

// The format when the latest exam's lecturer has none of their own.
export const EXAM_FORMAT: ExamFormat = PELED;
