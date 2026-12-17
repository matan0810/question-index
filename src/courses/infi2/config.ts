import type { Chapter, Course, ExamFormat, QuestionType, Renamed, Trap } from '../types';

export const COURSE: Course = {
  teacher: 'פרופ׳ יורם לסט',
  name: 'חשבון אינפיניטסימלי 2',
  shortName: 'אינפי 2',
  number: '80132',
  university: 'האוניברסיטה העברית בירושלים',
};

// The four units of the syllabus (topics.ts), not the parts of a paper: only some lecturers
// split the paper into parts, and each splits it differently (EXAM_FORMATS).
export const CHAPTERS: Chapter[] = [
  {
    key: 'א',
    label: 'פרק א — השלמות מאינפי 1: lim sup, רציפות במ"ש, נגזרות ולופיטל',
    color: '#c1440e',
  },
  {
    key: 'ב',
    label: 'פרק ב — טורים',
    color: '#2b4162',
  },
  {
    key: 'ג',
    label: 'פרק ג — האינטגרל: רימן, המשפט היסודי, שיטות ואינטגרלים לא אמיתיים',
    color: '#3a5a40',
  },
  {
    key: 'ד',
    label: 'פרק ד — סדרות וטורים של פונקציות, טורי חזקות וטיילור',
    color: '#6a4c93',
  },
];

// Multivariable calculus (2006–2009) and the applications (curves, areas, Fourier) are no
// longer taught.
export const EXCLUDED_TOPICS: ReadonlySet<string> = new Set(['multivariable', 'applications']);

// Recent in Insights and the heat map's trends: from this year on (CourseData).
export const RECENT_FROM_YEAR = 2021;

// RENAMED — the exam codes, question ids and types of releases before the exam-code scheme,
// the syllabus chapters and the four question types; saved progress and old addresses follow
// it. Part ג of 2006 was numbered from 1; the paper numbers it on from 6. Questions 4 and 5 of
// 2019 moed ב are in part ב.
export const RENAMED: Renamed = {
  exams: {
    '2006_ב_I': '2006s_א_I',
    '2006_ב_II': '2006s_ב_I',
    '2013_ב_II': '2013s_א_I',
    '2013_ב_I': '2013s_ב_I',
    '2017_א_I': '2017s_א_I',
    '2017_ב_II': '2017s_ב_I',
    '2018_א_I': '2018s_א_I',
    '2018_ב_II': '2018s_ב_I',
    '2019_א_I': '2019s_א_I',
    '2019_ב_II': '2019s_ב_I',
    '2021_ב_I': '2021s_א_I',
    '2021_ב_II': '2021s_ב_I',
    '2022_א_I': '2022w_א_I',
    '2022_א_II': '2022w_ב_I',
    '2023_ב_II': '2023w_א_I',
    '2023_א_I': '2023w_ב_I',
    '2026_א_I': '2026w_א_I',
  },
  questions: {
    '2006_ב_I__ג1': '2006s_א_I__ג6',
    '2006_ב_I__ג2': '2006s_א_I__ג7',
    '2006_ב_I__ג3': '2006s_א_I__ג8',
    '2006_ב_I__ג4': '2006s_א_I__ג9',
    '2006_ב_I__ג5': '2006s_א_I__ג10',
    '2006_ב_I__ג6': '2006s_א_I__ג11',
    '2006_ב_I__ג7': '2006s_א_I__ג12',
    '2006_ב_II__ג1': '2006s_ב_I__ג6',
    '2006_ב_II__ג2': '2006s_ב_I__ג7',
    '2006_ב_II__ג3': '2006s_ב_I__ג8',
    '2006_ב_II__ג4': '2006s_ב_I__ג9',
    '2006_ב_II__ג5': '2006s_ב_I__ג10',
    '2006_ב_II__ג6': '2006s_ב_I__ג11',
    '2006_ב_II__ג7': '2006s_ב_I__ג12',
    '2019_ב_II__א4': '2019s_ב_I__ב4',
    '2019_ב_II__א5': '2019s_ב_I__ב5',
  },
  types: {
    הוכחה: 'proof_short',
    חישוב: 'compute',
    'חישוב+הוכחה': 'compute',
  },
  // The true-or-false part was multiple choice in every exam these releases had.
  typeFormats: {
    'אמת/שקר': 'choice',
  },
};

export const TRAPS: Trap[] = [
  {
    id: 'uniform-limit-continuous',
    t: '$f_n \\to f$ במ"ש $\\Rightarrow$ $f$ רציפה',
    n: 'חובה בפרק א׳. ההוכחה ב-$\\varepsilon/3$: $|f(x)-f(x_0)|\\le|f(x)-f_n(x)|+|f_n(x)-f_n(x_0)|+|f_n(x_0)-f(x_0)|$.',
    questions: [
      '2013s_א_I__ג14',
      '2017s_א_I__א2',
      '2019s_א_I__א1',
      '2021s_א_I__א1',
      '2023w_ב_I__א1',
      '2026w_א_I__א2',
    ],
  },
  {
    id: 'power-trig-integral',
    t: '$\\int x^\\alpha \\sin/\\cos(x^\\beta)\\,dx$: מתי מתכנס',
    n: '$\\alpha > -|\\beta| - 1$ מתכנס: לדעת בעל פה. הצבה $t=x^\\beta$ מעבירה לאינטגרל של $t^\\gamma\\sin t$, ושם דיריכלה בקצה האינסופי.',
    questions: [
      '2019s_א_I__ג6',
      '2021s_א_I__ג6',
      '2022w_א_I__ג5',
      '2022w_ב_I__ג5',
      '2023w_ב_I__ג5',
      '2023w_א_I__ג5',
      '2026w_א_I__ג5',
    ],
  },
  {
    id: 'improper-consequences',
    t: 'אם $\\int_1^\\infty f$ מתכנס, מה נובע? ($\\lim f=0$? $\\int f(x^2)$? $\\sum f(n)$?)',
    n: 'בלי מונוטוניות כמעט שום דבר לא נובע: "שיניים" צרות וגבוהות הן הדוגמה הנגדית. עם מונוטוניות או אי-שליליות: מבחן ההשוואה והמבחן האינטגרלי.',
    questions: [
      '2006s_א_I__ג7',
      '2017s_א_I__ג9',
      '2018s_א_I__ג11',
      '2018s_ב_I__ג7',
      '2019s_א_I__ג7',
      '2019s_ב_I__ג7',
      '2021s_א_I__ג7',
      '2022w_א_I__ג6',
      '2022w_ב_I__ג12',
      '2023w_ב_I__ג6',
      '2023w_א_I__ג6',
      '2026w_א_I__ג6',
    ],
  },
  {
    id: 'limit-of-integral',
    t: 'גבול של אינטגרל עם גבולות משתנים, כמו $\\lim_{x\\to\\infty}\\int_x^{2x}$',
    n: 'המשפט היסודי ולופיטל, או משפט הערך הממוצע לאינטגרלים: $\\int_x^{2x}g=x\\cdot g(c)$ עבור $c$ בין $x$ ל-$2x$.',
    questions: [
      '2019s_א_I__ג8',
      '2019s_ב_I__ג10',
      '2021s_א_I__ב3',
      '2021s_ב_I__ג7',
      '2022w_א_I__ג8',
      '2022w_ב_I__ג8',
      '2023w_ב_I__ג8',
      '2023w_א_I__ג8',
      '2026w_א_I__ג8',
    ],
  },
  {
    id: 'trig-power-integral',
    t: 'אינטגרל של חזקות סינוס וקוסינוס, כמו $\\int\\sin^3 t/\\cos^5 t\\,dt$',
    n: 'חזקה אי-זוגית: מפרידים גורם אחד והצבה $u=\\cos t$ (או $\\sin t$). מנה של חזקות: הצבה $u=\\tan t$.',
    questions: [
      '2021s_א_I__ג8',
      '2021s_ב_I__ג8',
      '2022w_א_I__ג7',
      '2022w_ב_I__ג7',
      '2023w_ב_I__ג7',
      '2026w_א_I__ג7',
    ],
  },
  {
    id: 'limsup-quantifiers',
    t: '$\\limsup \\leq M \\Rightarrow \\exists N\\,\\forall n>N\\; a_n \\leq M$?',
    n: 'לא: $\\limsup\\le M$ נותן רק $a_n<M+\\varepsilon$ מ-$N$ מסוים. הכיוון ההפוך נכון. אותה שאלה בכל פעם, בניסוחים שונים.',
    questions: ['2018s_א_I__ג8', '2019s_א_I__ג12', '2021s_ב_I__ג9', '2026w_א_I__ג11'],
  },
  {
    id: 'riemann-function',
    t: 'פונקציית רימן $f(p/q)=1/q$',
    n: 'תמיד אינטגרבילית ו-$\\int_0^1 f=0$ (לכל $\\varepsilon$ רק מספר סופי של נקודות עם $f>\\varepsilon$). אבל $\\sum f(x)$ על הרציונליים ב-$[0,1]$ אינסופי. מכפלה בדיריכלה: לבדוק בנפרד.',
    questions: [
      '2017s_ב_I__ג7',
      '2018s_א_I__ג9',
      '2021s_א_I__ג12',
      '2022w_ב_I__ג13',
      '2026w_א_I__ג9',
    ],
  },
  {
    id: 'power-series-radius',
    t: 'טור חזקות עם רדיוס $R>0$: $\\sum(n+1)a_{n+1}x^n$, $\\sum a_n R^n$ ו-$\\sum x^n/a_n$',
    n: 'גזירה ואינטגרציה איבר-איבר לא משנות את הרדיוס. על השפה $x=R$ לא נובע כלום (לבדוק דוגמאות: $\\sum x^n/n$, $\\sum x^n/n^2$). מקדמים מחזוריים: $R=1$.',
    questions: [
      '2006s_ב_I__ג10',
      '2017s_א_I__ג10',
      '2017s_ב_I__ג10',
      '2018s_א_I__ג13',
      '2018s_ב_I__ג12',
      '2021s_א_I__ג11',
      '2022w_א_I__ג12',
      '2023w_א_I__ג13',
      '2026w_א_I__ג12',
    ],
  },
  {
    id: 'product-of-series',
    t: 'שני טורים מתכנסים: האם $\\sum a_n b_n$ מתכנס?',
    n: 'לא בהכרח: $a_n=b_n=(-1)^n/\\sqrt n$. כן אם אחד מתכנס בהחלט והשני חסום, או לפי דיריכלה ואבל (סדרה מונוטונית לאפס כפול סכומים חלקיים חסומים).',
    questions: [
      '2018s_ב_I__ג13',
      '2019s_ב_I__ג8',
      '2021s_א_I__ג13',
      '2022w_א_I__ג14',
      '2023w_ב_I__א2',
      '2023w_א_I__ג14',
    ],
  },
  {
    id: 'sum-f-one-over-n',
    t: "$f(0)=f'(0)=0$: האם $\\sum f(1/n)$ מתכנס?",
    n: "טיילור סביב 0: $f(1/n)=O(1/n^2)$, ולכן מתכנס בהחלט. $\\sum f'(1/n)$ הוא כבר $O(1/n)$, ולא בהכרח מתכנס.",
    questions: ['2013s_א_I__ג10', '2023w_ב_I__ג10', '2023w_א_I__ג10'],
  },
  {
    id: 'flat-function',
    t: 'טור טיילור של $e^{-1/x^2}$ סביב 0',
    n: 'כל הנגזרות ב-0 מתאפסות, ולכן טור טיילור הוא אפס בעוד הפונקציה לא: פונקציה חלקה שאינה אנליטית.',
    questions: ['2013s_ב_I__ג12', '2019s_א_I__ג10', '2022w_ב_I__ג11'],
  },
  {
    id: 'bounded-variation',
    t: 'השתנות חסומה: מונוטונית, והפרש של שתי מונוטוניות',
    n: 'פונקציה מונוטונית בעלת השתנות $|f(b)-f(a)|$. הפירוק: $f=V_f-(V_f-f)$, כאשר $V_f(x)$ ההשתנות על $[a,x]$.',
    questions: ['2021s_א_I__ג10', '2021s_ב_I__ג10', '2022w_א_I__א2', '2022w_ב_I__א2'],
  },
  {
    id: 'rearrangement',
    t: 'סידור מחדש של טור מתכנס בתנאי (משפט רימן)',
    n: 'לכל גבול (גם $\\pm\\infty$) יש סידור שמתכנס אליו, ובסידור טוב אפשר לקבל כל קבוצה סגורה של גבולות חלקיים.',
    questions: ['2022w_ב_I__ג10', '2023w_ב_I__ג9', '2023w_א_I__ג9'],
  },
  {
    id: 'radius-compute',
    t: 'חישוב רדיוס ההתכנסות',
    n: 'קושי-הדמר: $1/R=\\limsup\\sqrt[n]{|a_n|}$; מבחן המנה כשהגבול קיים. מקדמים מחזוריים או פולינומיים: $R=1$.',
    questions: ['2013s_ב_I__ג9', '2019s_א_I__ג11', '2019s_ב_I__ג6'],
  },
];

export const QUESTION_TYPES: Record<string, QuestionType> = {
  proof_theorem: { label: 'הוכחה מהקורס', kind: 'theorem' },
  proof_short: { label: 'הוכחה', kind: 'proof' },
  compute: { label: 'חישוב', kind: 'calc' },
  counterexample: { label: 'הוכח או הפרך', kind: 'ts' },
};

// The exam's format depends on who sets it. Each lecturer's format is written once, from the
// first year they set it (`fromYear`); the card and the simulation take the format of the
// latest exam's lecturer, and name the others in a line each (`src/utils/examFormat.ts`).
// A new lecturer or a new format is one more entry here (README, "A new exam format").

// Prof. Last, winter 2022–2026: a proof from the course, a shorter proof or computation, and
// ten multiple-choice questions. The shape is the exam of 02.02.26.
const LAST: ExamFormat = {
  lecturer: 'פרופ׳ יורם לסט',
  lecturerMatch: 'לסט',
  fromYear: 2022,
  summary: 'הוכחה מהקורס (1 מ-2), הוכחה או חישוב (1 מ-2) ו-10 שאלות רב-ברירה',
  chapters: [
    { key: 'א', label: 'חלק א׳', points: 26, description: 'הוכחת משפט מהקורס, 1 מתוך 2' },
    { key: 'ב', label: 'חלק ב׳', points: 26, description: 'הוכחה קצרה או חישוב, 1 מתוך 2' },
    {
      key: 'ג',
      label: 'חלק ג׳',
      points: 50,
      description: '10 שאלות רב-ברירה × 5 נק׳: מסמנים את כל הפסוקים הנכונים',
      warning: 'פסוק שקרי מסומן = 0 על כל השאלה!',
    },
  ],
  badges: [
    { label: '102 נק׳ אפשריות', variant: 'accent' },
    { label: 'מקסימום 100', variant: 'accent' },
    { label: 'חומר סגור', variant: 'neutral' },
  ],
  shape: {
    hours: 3,
    parts: [
      {
        choose: 1,
        points: 26,
        types: ['proof_theorem'],
        chapters: [
          { chapter: 'ג', questions: 1 },
          { chapter: 'ד', questions: 1 },
        ],
      },
      {
        choose: 1,
        points: 26,
        multipleChoice: false,
        chapters: [
          { chapter: 'ב', questions: 1 },
          { chapter: 'ג', questions: 1 },
        ],
      },
      {
        points: 50,
        multipleChoice: true,
        chapters: [
          { chapter: 'א', questions: 1 },
          { chapter: 'ב', questions: 1 },
          { chapter: 'ג', questions: 6 },
          { chapter: 'ד', questions: 2 },
        ],
      },
    ],
  },
};

// Spring 2022–2025 (Prof. Goral-Gurevich or Prof. Sela, with Dr. Godin): five or six open
// questions, all of them answered. The shape is the exam of 14.08.25.
const SPRING: ExamFormat = {
  lecturer: 'סמסטר ב׳ (ד״ר איב גודין)',
  lecturerMatch: 'גודין',
  fromYear: 2022,
  summary: '5 שאלות פתוחות, עונים על כולן, 20 נק׳ לשאלה',
  chapters: [
    { key: 'א', points: 20, description: 'שאלה פתוחה: רציפות במ"ש או נגזרות' },
    { key: 'ב', points: 20, description: 'שאלה פתוחה על טורים' },
    { key: 'ג', points: 20, description: 'שאלה פתוחה על האינטגרל' },
    { key: 'ד', points: 40, description: '2 שאלות: טיילור וסדרות פונקציות' },
  ],
  badges: [
    { label: '5 שאלות, עונים על כולן', variant: 'accent' },
    { label: '20 נק׳ לשאלה', variant: 'accent' },
  ],
  shape: {
    hours: 3,
    parts: [
      {
        points: 100,
        multipleChoice: false,
        chapters: [
          { chapter: 'א', questions: 1 },
          { chapter: 'ב', questions: 1 },
          { chapter: 'ג', questions: 1 },
          { chapter: 'ד', questions: 2 },
        ],
      },
    ],
  },
};

// Prof. Mangoubi, winter 2024: four questions to answer and one of two more. The shape is the
// exam of 03.05.24.
const MANGOUBI: ExamFormat = {
  lecturer: 'פרופ׳ דן מנגובי',
  lecturerMatch: 'מנגובי',
  fromYear: 2024,
  summary: '4 שאלות חובה ועוד 1 מתוך 2, 20 נק׳ לשאלה',
  chapters: [
    { key: 'א', label: 'חלק א׳', points: 80, description: '4 שאלות חובה × 20 נק׳' },
    { key: 'ב', label: 'חלק ב׳', points: 20, description: 'שאלה 1 מתוך 2' },
  ],
  badges: [
    { label: '6 שאלות, עונים על 5', variant: 'accent' },
    { label: '20 נק׳ לשאלה', variant: 'accent' },
  ],
  shape: {
    hours: 3,
    parts: [
      {
        points: 80,
        multipleChoice: false,
        chapters: [
          { chapter: 'א', questions: 1 },
          { chapter: 'ב', questions: 2 },
          { chapter: 'ג', questions: 1 },
        ],
      },
      {
        choose: 1,
        points: 20,
        multipleChoice: false,
        chapters: [
          { chapter: 'א', questions: 1 },
          { chapter: 'ג', questions: 1 },
        ],
      },
    ],
  },
};

// Yonatan Breuer, winter 2025: four of five open questions. The shape is the exam of 06.03.25.
const BREUER: ExamFormat = {
  lecturer: 'יונתן ברויאר',
  lecturerMatch: 'ברויאר',
  fromYear: 2025,
  summary: '4 מתוך 5 שאלות פתוחות, 25 נק׳ לשאלה',
  chapters: [
    { key: 'א', points: 50, description: '2 שאלות: נגזרות ורציפות במ"ש' },
    { key: 'ב', points: 25, description: 'שאלה על טורים' },
    { key: 'ג', points: 25, description: 'שאלה על האינטגרל' },
    { key: 'ד', points: 25, description: 'שאלה על טיילור או סדרות פונקציות' },
  ],
  badges: [
    { label: '5 שאלות, עונים על 4', variant: 'accent' },
    { label: '25 נק׳ לשאלה', variant: 'accent' },
  ],
  shape: {
    hours: 3,
    parts: [
      {
        choose: 4,
        points: 100,
        multipleChoice: false,
        chapters: [
          { chapter: 'א', questions: 2 },
          { chapter: 'ב', questions: 1 },
          { chapter: 'ג', questions: 1 },
          { chapter: 'ד', questions: 1 },
        ],
      },
    ],
  },
};

export const EXAM_FORMATS: ExamFormat[] = [LAST, SPRING, MANGOUBI, BREUER];

// The format when the latest exam's lecturer has none of their own.
export const EXAM_FORMAT: ExamFormat = LAST;
