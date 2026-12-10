import type { Chapter, Course, ExamFormat, QuestionType, Trap } from '../types';

export const COURSE: Course = {
  teacher: 'פרופ׳ יורם לסט',
  name: 'חשבון אינפיניטסימלי 2',
  shortName: 'אינפי 2',
  number: '80132',
  university: 'האוניברסיטה העברית בירושלים',
};

export const CHAPTERS: Chapter[] = [
  {
    key: 'א',
    label: 'פרק א — הוכחות',
    color: '#c1440e',
  },
  {
    key: 'ב',
    label: 'פרק ב — חישוב והוכחה',
    color: '#2b4162',
  },
  {
    key: 'ג',
    label: 'פרק ג — אמת/שקר',
    color: '#3a5a40',
  },
];

export const EXCLUDED_TOPICS: ReadonlySet<string> = new Set(['multivariable']);

// Recent in Insights and the heat map's trends: from this year on (CourseData).
export const RECENT_FROM_YEAR = 2021;

export const TRAPS: Trap[] = [
  {
    id: 'uniform-limit-continuous',
    t: '$f_n \\to f$ במ"ש $\\Rightarrow$ $f$ רציפה',
    n: 'חובה בפרק א׳. ההוכחה ב-$\\varepsilon/3$: $|f(x)-f(x_0)|\\le|f(x)-f_n(x)|+|f_n(x)-f_n(x_0)|+|f_n(x_0)-f(x_0)|$.',
    questions: [
      '2013_ב_II__ג14',
      '2017_א_I__א2',
      '2019_א_I__א1',
      '2021_ב_I__א1',
      '2023_א_I__א1',
      '2026_א_I__א2',
    ],
  },
  {
    id: 'power-trig-integral',
    t: '$\\int x^\\alpha \\sin/\\cos(x^\\beta)\\,dx$: מתי מתכנס',
    n: '$\\alpha > -|\\beta| - 1$ מתכנס: לדעת בעל פה. הצבה $t=x^\\beta$ מעבירה לאינטגרל של $t^\\gamma\\sin t$, ושם דיריכלה בקצה האינסופי.',
    questions: [
      '2019_א_I__ג6',
      '2021_ב_I__ג6',
      '2022_א_I__ג5',
      '2022_א_II__ג5',
      '2023_א_I__ג5',
      '2023_ב_II__ג5',
      '2026_א_I__ג5',
    ],
  },
  {
    id: 'improper-consequences',
    t: 'אם $\\int_1^\\infty f$ מתכנס, מה נובע? ($\\lim f=0$? $\\int f(x^2)$? $\\sum f(n)$?)',
    n: 'בלי מונוטוניות כמעט שום דבר לא נובע: "שיניים" צרות וגבוהות הן הדוגמה הנגדית. עם מונוטוניות או אי-שליליות: מבחן ההשוואה והמבחן האינטגרלי.',
    questions: [
      '2006_ב_I__ג2',
      '2017_א_I__ג9',
      '2018_א_I__ג11',
      '2018_ב_II__ג7',
      '2019_א_I__ג7',
      '2019_ב_II__ג7',
      '2021_ב_I__ג7',
      '2022_א_I__ג6',
      '2022_א_II__ג12',
      '2023_א_I__ג6',
      '2023_ב_II__ג6',
      '2026_א_I__ג6',
    ],
  },
  {
    id: 'limit-of-integral',
    t: 'גבול של אינטגרל עם גבולות משתנים, כמו $\\lim_{x\\to\\infty}\\int_x^{2x}$',
    n: 'המשפט היסודי ולופיטל, או משפט הערך הממוצע לאינטגרלים: $\\int_x^{2x}g=x\\cdot g(c)$ עבור $c$ בין $x$ ל-$2x$.',
    questions: [
      '2019_א_I__ג8',
      '2019_ב_II__ג10',
      '2021_ב_I__ב3',
      '2021_ב_II__ג7',
      '2022_א_I__ג8',
      '2022_א_II__ג8',
      '2023_א_I__ג8',
      '2023_ב_II__ג8',
      '2026_א_I__ג8',
    ],
  },
  {
    id: 'trig-power-integral',
    t: 'אינטגרל של חזקות סינוס וקוסינוס, כמו $\\int\\sin^3 t/\\cos^5 t\\,dt$',
    n: 'חזקה אי-זוגית: מפרידים גורם אחד והצבה $u=\\cos t$ (או $\\sin t$). מנה של חזקות: הצבה $u=\\tan t$.',
    questions: [
      '2021_ב_I__ג8',
      '2021_ב_II__ג8',
      '2022_א_I__ג7',
      '2022_א_II__ג7',
      '2023_א_I__ג7',
      '2026_א_I__ג7',
    ],
  },
  {
    id: 'limsup-quantifiers',
    t: '$\\limsup \\leq M \\Rightarrow \\exists N\\,\\forall n>N\\; a_n \\leq M$?',
    n: 'לא: $\\limsup\\le M$ נותן רק $a_n<M+\\varepsilon$ מ-$N$ מסוים. הכיוון ההפוך נכון. אותה שאלה בכל פעם, בניסוחים שונים.',
    questions: ['2018_א_I__ג8', '2019_א_I__ג12', '2021_ב_II__ג9', '2026_א_I__ג11'],
  },
  {
    id: 'riemann-function',
    t: 'פונקציית רימן $f(p/q)=1/q$',
    n: 'תמיד אינטגרבילית ו-$\\int_0^1 f=0$ (לכל $\\varepsilon$ רק מספר סופי של נקודות עם $f>\\varepsilon$). אבל $\\sum f(x)$ על הרציונליים ב-$[0,1]$ אינסופי. מכפלה בדיריכלה: לבדוק בנפרד.',
    questions: ['2017_ב_II__ג7', '2018_א_I__ג9', '2021_ב_I__ג12', '2022_א_II__ג13', '2026_א_I__ג9'],
  },
  {
    id: 'power-series-radius',
    t: 'טור חזקות עם רדיוס $R>0$: $\\sum(n+1)a_{n+1}x^n$, $\\sum a_n R^n$ ו-$\\sum x^n/a_n$',
    n: 'גזירה ואינטגרציה איבר-איבר לא משנות את הרדיוס. על השפה $x=R$ לא נובע כלום (לבדוק דוגמאות: $\\sum x^n/n$, $\\sum x^n/n^2$). מקדמים מחזוריים: $R=1$.',
    questions: [
      '2006_ב_II__ג5',
      '2017_א_I__ג10',
      '2017_ב_II__ג10',
      '2018_א_I__ג13',
      '2018_ב_II__ג12',
      '2021_ב_I__ג11',
      '2022_א_I__ג12',
      '2023_ב_II__ג13',
      '2026_א_I__ג12',
    ],
  },
  {
    id: 'product-of-series',
    t: 'שני טורים מתכנסים: האם $\\sum a_n b_n$ מתכנס?',
    n: 'לא בהכרח: $a_n=b_n=(-1)^n/\\sqrt n$. כן אם אחד מתכנס בהחלט והשני חסום, או לפי דיריכלה ואבל (סדרה מונוטונית לאפס כפול סכומים חלקיים חסומים).',
    questions: [
      '2018_ב_II__ג13',
      '2019_א_I__ג13',
      '2019_ב_II__ג8',
      '2021_ב_I__ג13',
      '2022_א_I__ג14',
      '2023_א_I__א2',
      '2023_ב_II__ג14',
    ],
  },
  {
    id: 'sum-f-one-over-n',
    t: "$f(0)=f'(0)=0$: האם $\\sum f(1/n)$ מתכנס?",
    n: "טיילור סביב 0: $f(1/n)=O(1/n^2)$, ולכן מתכנס בהחלט. $\\sum f'(1/n)$ הוא כבר $O(1/n)$, ולא בהכרח מתכנס.",
    questions: ['2013_ב_II__ג10', '2023_א_I__ג10', '2023_ב_II__ג10'],
  },
  {
    id: 'flat-function',
    t: 'טור טיילור של $e^{-1/x^2}$ סביב 0',
    n: 'כל הנגזרות ב-0 מתאפסות, ולכן טור טיילור הוא אפס בעוד הפונקציה לא: פונקציה חלקה שאינה אנליטית.',
    questions: ['2013_ב_I__ג12', '2019_א_I__ג10', '2022_א_II__ג11'],
  },
  {
    id: 'bounded-variation',
    t: 'השתנות חסומה: מונוטונית, והפרש של שתי מונוטוניות',
    n: 'פונקציה מונוטונית בעלת השתנות $|f(b)-f(a)|$. הפירוק: $f=V_f-(V_f-f)$, כאשר $V_f(x)$ ההשתנות על $[a,x]$.',
    questions: ['2021_ב_I__ג10', '2021_ב_II__ג10', '2022_א_I__א2', '2022_א_II__א2'],
  },
  {
    id: 'rearrangement',
    t: 'סידור מחדש של טור מתכנס בתנאי (משפט רימן)',
    n: 'לכל גבול (גם $\\pm\\infty$) יש סידור שמתכנס אליו, ובסידור טוב אפשר לקבל כל קבוצה סגורה של גבולות חלקיים.',
    questions: ['2022_א_II__ג10', '2023_א_I__ג9', '2023_ב_II__ג9'],
  },
  {
    id: 'radius-compute',
    t: 'חישוב רדיוס ההתכנסות',
    n: 'קושי-הדמר: $1/R=\\limsup\\sqrt[n]{|a_n|}$; מבחן המנה כשהגבול קיים. מקדמים מחזוריים או פולינומיים: $R=1$.',
    questions: ['2013_ב_I__ג9', '2019_א_I__ג11', '2019_ב_II__ג6'],
  },
];

// Maps question type keys → { label: Hebrew display string, kind: style variant }
// kind values: "proof" | "theorem" | "ts" | "calc" | "mixed"
export const QUESTION_TYPES: Record<string, QuestionType> = {
  הוכחה: { label: 'הוכחה', kind: 'proof' },
  חישוב: { label: 'חישוב', kind: 'calc' },
  'אמת/שקר': { label: 'אמת/שקר', kind: 'ts' },
  'חישוב+הוכחה': { label: 'חישוב+הוכחה', kind: 'calc' },
};

export const EXAM_FORMAT: ExamFormat = {
  latestSession: 'מועד א׳ תשפ״ו',
  latestDate: '02.02.26',
  chapters: [
    { key: 'א', points: 26, description: '2 שאלות הוכחה, בחר 1' },
    { key: 'ב', points: 26, description: '2 שאלות חישוב+הוכחה, בחר 1' },
    {
      key: 'ג',
      points: 50,
      description: '10 שאלות × 5 נק׳',
      warning: 'פסוק שקרי = 0 על כל השאלה!',
    },
  ],
  badges: [
    { label: '102 נק׳ אפשריות', variant: 'accent' },
    { label: 'מקסימום 100', variant: 'accent' },
    { label: 'חומר סגור', variant: 'neutral' },
  ],
  // The exam of 02.02.26: one of 2 proofs, one of 2 computations, and 10 true-or-false.
  shape: {
    hours: 3,
    parts: [
      { choose: 1, points: 26, chapters: [{ chapter: 'א', questions: 2 }] },
      { choose: 1, points: 26, chapters: [{ chapter: 'ב', questions: 2 }] },
      { points: 50, chapters: [{ chapter: 'ג', questions: 10 }] },
    ],
  },
};
