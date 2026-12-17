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

// Families of recurring questions (DESIGN.md, "Questions that keep coming back"): the same
// question asked again in other words, chosen by hand; scripts/families.ts only suggests.
export const TRAPS: Trap[] = [
  {
    id: 'uniform-limit-continuous',
    t: '$f_n \\to f$ במ"ש ⟹ $f$ רציפה',
    n: 'ההוכחה ב-$\\varepsilon/3$: $|f(x)-f(x_0)|\\le|f(x)-f_n(x)|+|f_n(x)-f_n(x_0)|+|f_n(x_0)-f(x_0)|$. אותה הוכחה על קטע פתוח, ולרציפות במ"ש של הגבול (2019).',
    questions: [
      '2017s_א_I__א2',
      '2019s_א_I__א1',
      '2021s_א_I__א1',
      '2023w_ב_I__א1',
      '2026w_א_I__א2',
      '2009s_א_I__א1',
      '2010s_א_I__4',
      '2011s_א_I__א3',
      '2013s_ב_I__א2',
      '2016s_א_I__א1',
      '2019w_א_I__3',
    ],
  },
  {
    id: 'power-trig-integral',
    t: '$\\int x^\\alpha \\sin/\\cos(x^\\beta)\\,dx$: מתי מתכנס',
    n: 'הצבה $t=x^\\beta$ מעבירה ל-$\\int t^\\gamma\\sin t\\,dt$ (או $\\cos$) עם $\\gamma=\\frac{\\alpha+1}\\beta-1$. בקצה שבו $t\\to\\infty$ מתכנס אם ורק אם $\\gamma<0$ (דיריכלה); בקצה שבו $t\\to0$ משווים: $t^\\gamma\\sin t\\approx t^{\\gamma+1}$, $t^\\gamma\\cos t\\approx t^\\gamma$. ל-$\\sin$ יוצא: $\\int_0^1$ מתכנס אם ורק אם $\\alpha>-|\\beta|-1$, ו-$\\int_1^\\infty$ אם ורק אם $\\alpha<|\\beta|-1$. ל-$\\cos$ זה שונה בקצה שבו $x^\\beta\\to0$: שם צריך $\\alpha>-1$ (ליד 0, כש-$\\beta>0$) או $\\alpha<-1$ (באינסוף, כש-$\\beta<0$).',
    questions: [
      '2019s_א_I__ג6',
      '2021s_א_I__ג6',
      '2022w_א_I__ג5',
      '2022w_ב_I__ג5',
      '2023w_ב_I__ג5',
      '2023w_א_I__ג5',
      '2026w_א_I__ג5',
      '2015s_ב_I__ג8',
    ],
  },
  {
    id: 'improper-consequences',
    t: 'אם $\\int_1^\\infty f$ מתכנס, מה נובע? ($\\lim f=0$? $\\int f(x^2)$? $\\sum f(n)$?)',
    n: 'גם $f\\ge0$ רציפה לא מספיקה: "שיניים" צרות וגבוהות נותנות $\\int f$ מתכנס בלי $\\lim f=0$, בלי חסימות ובלי $\\int f^2$. מונוטוניות כן עוזרת: אז $f\\to0$, ו-$f\\ge0$ יורדת נותנת גם $\\int f^2$ ו-$\\sum f(n)$ (המבחן האינטגרלי). גם רציפות במ"ש עם $\\int f$ מתכנס נותנת $f\\to0$.',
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
      '2009s_א_I__ג6',
      '2010s_ב_I__3',
      '2011s_ב_I__ב5',
      '2012s_ב_I__ג10',
      '2014s_א_I__ג8',
      '2014s_ב_I__ג9',
      '2015s_א_I__ג8',
      '2016s_א_I__ג8',
      '2022s_ב_I__2',
      '2024w_ב_I__א2',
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
      '2006s_א_I__ג8',
      '2011s_א_I__א2',
      '2024s_ב_I__3',
    ],
  },
  {
    id: 'trig-power-integral',
    t: 'אינטגרל של חזקות סינוס וקוסינוס, כמו $\\int\\sin^3 t/\\cos^5 t\\,dt$',
    n: 'חזקה אי-זוגית של $\\sin$: מפרידים גורם $\\sin t$ ומציבים $u=\\cos t$; חזקה אי-זוגית של $\\cos$: להפך. מנה כמו $\\frac{\\sin^3t}{\\cos^5t}=\\tan^3t\\cdot\\frac1{\\cos^2t}$: הצבה $u=\\tan t$. חזקות זוגיות בלבד: נוסחאות הזווית הכפולה.',
    questions: [
      '2021s_א_I__ג8',
      '2021s_ב_I__ג8',
      '2022w_א_I__ג7',
      '2022w_ב_I__ג7',
      '2023w_ב_I__ג7',
      '2026w_א_I__ג7',
      '2017s_ב_I__ג8',
      '2018s_ב_I__ג10',
    ],
  },
  {
    id: 'limsup-quantifiers',
    t: '$\\limsup \\leq M \\Rightarrow \\exists N\\,\\forall n>N\\; a_n \\leq M$?',
    n: 'לא: $\\limsup\\le M$ נותן רק $a_n<M+\\varepsilon$ מ-$N$ מסוים. הכיוון ההפוך נכון. אותה שאלה בכל פעם, בניסוחים שונים.',
    questions: ['2018s_א_I__ג8', '2019s_א_I__ג12', '2026w_א_I__ג11', '2019s_ב_I__ג12'],
  },
  {
    id: 'riemann-function',
    t: 'פונקציית רימן $f(\\frac pq)=\\frac1q$, וכל $f:[0,1]\\to[0,1]$ ש-$\\{f>\\varepsilon\\}$ שלה סופית',
    n: 'אינטגרבילית ו-$\\int_0^1f=0$: לכל $\\varepsilon$ רק מספר סופי של נקודות עם $f>\\varepsilon$; מכסים אותן בקטעים שאורכם הכולל קטן, ובשאר $f\\le\\varepsilon$. אותו נימוק לכל צירוף שגם בו הקבוצה סופית: $\\sqrt f$, $Df=f$, $f(\\sqrt2x)$, $D(\\sqrt2x)f(x)$; אבל דיריכלה $D$ עצמה לא אינטגרבילית. ו-$\\sum_{x\\in[0,1]}f(x)=\\infty$ (לכל $q$ יש כמה שברים עם $f=\\frac1q$), בעוד $\\sum f^3$ סופי.',
    questions: [
      '2017s_ב_I__ג7',
      '2018s_א_I__ג9',
      '2021s_א_I__ג12',
      '2022w_ב_I__ג13',
      '2026w_א_I__ג9',
      '2010s_א_I__2',
      '2019s_א_I__ב4',
      '2019s_ב_I__ג13',
      '2021s_א_I__ב4',
      '2021s_ב_I__ב4',
      '2025w_ב_I__2',
    ],
  },
  {
    id: 'power-series-radius',
    t: 'טור חזקות עם רדיוס $R>0$: $\\sum(n+1)a_{n+1}x^n$, $\\sum a_n R^n$ ו-$\\sum x^n/a_n$',
    n: 'גזירה ואינטגרציה איבר-איבר לא משנות את הרדיוס. על השפה $x=R$ לא נובע כלום (דוגמאות: $\\sum\\frac{x^n}n$, $\\sum\\frac{x^n}{n^2}$). הרדיוס של $\\sum\\frac{x^n}{a_n}$ אינו בהכרח $\\frac1R$: $\\limsup$ לא מתהפך ל-$\\liminf$. מקדמים מחזוריים: $R=1$.',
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
      '2009s_ב_I__ג7',
      '2010s_ב_I__6',
      '2014s_א_I__ג9',
      '2019s_ב_I__ג11',
      '2022w_א_I__ג13',
      '2023s_ב_I__4',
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
      '2009s_א_I__ג9',
      '2012s_ב_I__ג7',
    ],
  },
  {
    id: 'sum-f-one-over-n',
    t: "$f(0)=f'(0)=0$: האם $\\sum f(1/n)$ מתכנס?",
    n: "אם $f$ גזירה פעמיים ב-0, טיילור נותן $f(\\frac1n)=\\frac{f''(0)}{2n^2}+o(\\frac1{n^2})$, ולכן הטור מתכנס בהחלט. עם נגזרת אחת בלבד לא: $f(x)=\\frac x{\\ln(1/x)}$ נותנת $\\sum\\frac1{n\\ln n}$, שמתבדר. ו-$\\sum f'(\\frac1n)$ הוא $\\sum(\\frac{f''(0)}n+o(\\frac1n))$: מתבדר כש-$f''(0)\\ne0$.",
    questions: ['2013s_א_I__ג10', '2023w_ב_I__ג10', '2023w_א_I__ג10', '2021s_א_I__ב5'],
  },
  {
    id: 'flat-function',
    t: 'טור טיילור של $e^{-1/x^2}$ סביב 0',
    n: 'כל הנגזרות ב-0 מתאפסות, ולכן טור טיילור הוא אפס בעוד הפונקציה לא: פונקציה חלקה שאינה אנליטית.',
    questions: [
      '2013s_ב_I__ג12',
      '2019s_א_I__ג10',
      '2022w_ב_I__ג11',
      '2022w_א_I__ג9',
      '2023w_ב_I__ג14',
    ],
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
    n: 'לכל גבול (גם $\\pm\\infty$) יש סידור שמתכנס אליו. קבוצת הגבולות החלקיים של סידור היא תמיד קטע סגור (אולי נקודה או אינסופי), כי האיברים שואפים ל-0, וכל קטע כזה אפשרי; $\\{0,1\\}$ או $(-1,0)$ לא. סדרת הסכומים אינה מונוטונית מאיזשהו מקום, כי יש אינסוף איברים מכל סימן.',
    questions: ['2022w_ב_I__ג10', '2023w_ב_I__ג9', '2023w_א_I__ג9', '2022w_א_I__ב4'],
  },
  {
    id: 'radius-compute',
    t: 'חישוב רדיוס ההתכנסות',
    n: 'קושי-הדמר: $1/R=\\limsup\\sqrt[n]{|a_n|}$; מבחן המנה כשהגבול קיים. מקדמים מחזוריים או פולינומיים: $R=1$.',
    questions: [
      '2013s_ב_I__ג9',
      '2019s_א_I__ג11',
      '2019s_ב_I__ג6',
      '2009s_א_I__ב5',
      '2010s_א_I__6',
      '2012s_ב_I__ב6',
      '2019w_א_I__4',
      '2022s_ב_I__6',
    ],
  },
  {
    id: 'one-sided-derivatives-darboux',
    t: "נגזרות חד-צדדיות בקצוות, $f'_+(a)<0<f'_-(b)$, ומשפט דרבו",
    n: "נניח $f(a)<f(b)$. מ-$f'_+(a)<0$ יש נקודה מיד אחרי $a$ שבה $f<f(a)$, וליד $b$ הערכים קרובים ל-$f(b)>f(a)$: ערך הביניים נותן $c\\in(a,b)$ עם $f(c)=f(a)$. משני התנאים גם המינימום של $f$ על $[a,b]$ לא בקצוות, ושם $f'(c)=0$: זה משפט דרבו. לכן לנגזרת אין קפיצות, ונגזרת מונוטונית רציפה.",
    questions: ['2022s_ב_I__1', '2025w_א_I__2', '2025w_ב_I__1'],
  },
  {
    id: 'continuous-with-limit-uniform',
    t: 'רציפה על $[0,\\infty)$ עם גבול באינסוף, או קרובה באינסוף לרציפה במ"ש, היא רציפה במ"ש',
    n: 'מפצלים: מ-$M$ מסוים $|f(x)-L|<\\frac\\varepsilon2$, ולכן שם $|f(x)-f(y)|<\\varepsilon$; על $[0,M+1]$ קנטור, עם $\\delta<1$ כדי שכל זוג קרוב ייפול באחד החלקים. אותו פיצול כש-$g-f\\to0$ ו-$f$ רציפה במ"ש: $|g(x)-g(y)|\\le|g(x)-f(x)|+|f(x)-f(y)|+|f(y)-g(y)|$.',
    questions: ['2014s_ב_I__ג6', '2024w_א_I__א2', '2025w_א_I__1', '2025s_ב_I__4'],
  },
  {
    id: 'limsup-n-an',
    t: '$a_n\\ge0$ ו-$\\limsup na_n>0$: האם $\\sum a_n$ מתבדר?',
    n: 'לא בהכרח: $\\limsup$ נותן רק תת-סדרה עם $a_n\\ge\\frac cn$. $a_n=\\frac1n$ כש-$n$ ריבוע ו-$\\frac1{n^2}$ אחרת: $\\limsup na_n=1$ והטור מתכנס; $a_{k^2}=\\frac{\\ln k}{k^2}$ נותנת $\\limsup na_n=\\infty$ וטור מתכנס. עם $\\liminf na_n>0$ הטור כן מתבדר, בהשוואה לטור ההרמוני.',
    questions: ['2014s_ב_I__ג7', '2021s_ב_I__ג9', '2024s_ב_I__4'],
  },
  {
    id: 'leibniz',
    t: 'מבחן לייבניץ והחסמים: $0\\le S\\le a_1$ ו-$|r_n|\\le a_{n+1}$',
    n: 'הסכומים החלקיים הזוגיים עולים והאי-זוגיים יורדים, וההפרש ביניהם $a_{2n+1}\\to0$: שתי סדרות מונוטוניות וחסומות עם אותו גבול. הזנב הוא בעצמו טור לייבניץ, ולכן $|r_n|\\le a_{n+1}$ וסימנו כסימן האיבר הראשון שלו. כך גם כשטור לייבניץ מופיע בתוך שאלה אחרת.',
    questions: [
      '2009s_א_I__א2',
      '2012s_ב_I__א2',
      '2013s_ב_I__א1',
      '2014s_ב_I__א1',
      '2016s_א_I__ב5',
      '2018s_ב_I__א1',
      '2019s_ב_I__א1',
      '2024w_א_I__א3',
      '2025w_ב_I__4',
      '2025s_ב_I__1',
    ],
  },
  {
    id: 'cauchy-product',
    t: 'מכפלת טורים: מרטנס (אחד מהם בהחלט), ושני טורים מתכנסים בהחלט בכל סדר',
    n: 'שניהם בהחלט: הסכומים החלקיים של $\\sum|a_jb_k|$ חסומים ב-$\\sum|a_j|\\cdot\\sum|b_k|$, ולכן כל סידור מתכנס בהחלט, ובסידור לפי ריבועים רואים שהסכום $AB$. מרטנס: $C_N=\\sum_{n\\le N}a_nB_{N-n}$, וכותבים $B_k=B+\\beta_k$ עם $\\beta_k\\to0$. בלי התכנסות בהחלט מכפלת קושי יכולה להתבדר: $a_n=b_n=\\frac{(-1)^n}{\\sqrt{n+1}}$.',
    questions: [
      '2017s_א_I__א1',
      '2018s_א_I__א1',
      '2021s_ב_I__א1',
      '2022w_ב_I__ג14',
      '2023w_א_I__א1',
    ],
  },
  {
    id: 'cauchy-condensation',
    t: 'מבחן העיבוי: $\\sum a_n$ ו-$\\sum2^ka_{2^k}$',
    n: 'רק ל-$a_n\\ge0$ יורדת: מקבצים את האיברים בגושים $[2^k,2^{k+1})$, וכל גוש בין $2^ka_{2^{k+1}}$ ל-$2^ka_{2^k}$. בלי מונוטוניות שני הכיוונים נופלים. בגרסה המוכללת הגושים $[n_k,n_{k+1})$, בתנאי $n_{k+1}-n_k\\le M(n_k-n_{k-1})$.',
    questions: ['2013s_ב_I__ג13', '2016s_ב_I__ג7', '2018s_ב_I__ב3'],
  },
  {
    id: 'parameter-by-taylor',
    t: 'לאיזה ערך של הפרמטר הטור או האינטגרל מתכנס? פיתוח טיילור של האיבר',
    n: 'מפתחים את האיבר בטיילור לפי $\\frac1n$ (או $\\frac1x$). כל מה שעד $\\frac1n$ חייב להתבטל: קבוע שאינו אפס פירושו שהאיבר לא שואף ל-0, ו-$\\frac cn$ עם $c\\ne0$ מתבדר בהשוואה לטור ההרמוני. בוחרים את הפרמטר כך שאלה יתאפסו, ואז האיבר $O(\\frac1{n^2})$ והטור מתכנס בהחלט.',
    questions: ['2019s_ב_I__ב3', '2023w_ב_I__ב3', '2025s_ב_I__3'],
  },
  {
    id: 'integrable-monotone-continuous',
    t: 'פונקציה מונוטונית, ופונקציה רציפה, על $[a,b]$ אינטגרביליות',
    n: 'מונוטונית: בחלוקה ל-$n$ קטעים שווים $U-L=\\frac{b-a}n|f(b)-f(a)|$, סכום טלסקופי. רציפה: רציפה במ"ש (קנטור), ולכן יש $\\delta$ שבחלוקה עם פרמטר קטן ממנו התנודה בכל קטע קטנה מ-$\\varepsilon$, ו-$U-L\\le\\varepsilon(b-a)$.',
    questions: [
      '2011s_א_I__א1',
      '2014s_א_I__א1',
      '2018s_א_I__א2',
      '2019w_א_I__1',
      '2019w_ב_I__1',
      '2022w_א_I__א1',
      '2022s_ב_I__3',
    ],
  },
  {
    id: 'zero-integral',
    t: '$f\\ge0$ רציפה ו-$\\int_a^bf=0$ ⟹ $f\\equiv0$',
    n: 'אם $f(x_0)>0$ אז מרציפות $f>\\frac{f(x_0)}2$ בקטע באורך $\\delta$ סביב $x_0$, והאינטגרל לפחות $\\frac{\\delta f(x_0)}2$. מכאן גם $\\int f^2=0$ ⟹ $f\\equiv0$, ו-$\\int f=\\int|f|$ ⟹ $f\\ge0$. בלי רציפות: $f=0$ בכל נקודת רציפות שלה, ואלה צפופות כי $f$ אינטגרבילית.',
    questions: ['2011s_ב_I__א2', '2017s_ב_I__ג9', '2020w_א_I__ב5', '2022w_ב_I__ב3', '2025s_ב_I__2'],
  },
  {
    id: 'ftc-derivative',
    t: "$F(x)=\\int_a^xf$ רציפה, וגזירה בכל נקודה שבה $f$ רציפה, עם $F'=f$",
    n: 'רציפות: $|F(x)-F(y)|\\le M|x-y|$ כש-$|f|\\le M$. גזירות: $\\frac{F(x_0+h)-F(x_0)}h-f(x_0)=\\frac1h\\int_{x_0}^{x_0+h}(f(t)-f(x_0))\\,dt$, והערך המוחלט קטן מ-$\\varepsilon$ כש-$|h|<\\delta$, מרציפות $f$ ב-$x_0$. רציפות מימין נותנת נגזרת מימין.',
    questions: [
      '2006s_ב_I__א1',
      '2009s_ב_I__א1',
      '2010s_א_I__1',
      '2011s_א_I__א2',
      '2013s_א_I__א2',
      '2014s_ב_I__א2',
      '2016s_א_I__א2',
      '2019w_ב_I__2',
      '2024w_א_I__א1',
    ],
  },
  {
    id: 'newton-leibniz',
    t: 'ניוטון-לייבניץ: $f$ אינטגרבילית עם קדומה $F$ ⟹ $\\int_a^bf=F(b)-F(a)$',
    n: "לכל חלוקה, לגראנז' בכל קטע: $F(x_i)-F(x_{i-1})=f(c_i)\\Delta x_i$, ולכן $F(b)-F(a)$ הוא סכום רימן של $f$, בין הסכום התחתון לעליון; מאינטגרביליות שניהם מתקרבים ל-$\\int f$. לא צריך רציפות של $f$, אבל כן אינטגרביליות: יש נגזרות לא חסומות.",
    questions: [
      '2012s_ב_I__א1',
      '2014s_ב_I__א2',
      '2016s_א_I__ג9',
      '2016s_ב_I__א1',
      '2019w_א_I__2',
      '2022s_א_I__3',
      '2024w_ב_I__א1',
    ],
  },
  {
    id: 'riemann-sum-limit',
    t: 'גבול של סכום: לזהות סכום רימן $\\frac1n\\sum f(\\frac kn)\\to\\int_0^1f$',
    n: 'מוציאים $\\frac1n$ וכותבים את האיבר כפונקציה של $\\frac kn$: $\\sum_{k=1}^n\\frac n{k^2+n^2}=\\frac1n\\sum\\frac1{1+(k/n)^2}\\to\\int_0^1\\frac{dx}{1+x^2}$. במכפלה לוקחים לוגריתם. מספיק ש-$f$ אינטגרבילית.',
    questions: [
      '2006s_ב_I__ג8',
      '2009s_א_I__ג12',
      '2018s_א_I__ב4',
      '2021s_א_I__ב3',
      '2022s_א_I__5',
      '2023s_א_I__3',
      '2024w_א_I__א1',
      '2025w_א_I__4',
    ],
  },
  {
    id: 'reduction-formula',
    t: 'נוסחת נסיגה: $\\int\\sin^n$, $\\int(1-x^2)^n$, $\\int\\frac{dt}{(1+t^2)^n}$, $\\int\\tan^{2n}$',
    n: 'אינטגרציה בחלקים שמחזירה את $I_n$ או את $I_{n-2}$: ב-$I_n=\\int_0^{\\pi/2}\\sin^n$ מ-$\\sin^n=\\sin^{n-1}\\cdot\\sin$ יוצא $I_n=\\frac{n-1}nI_{n-2}$ (באינטגרל לא מסוים נשאר גם איבר שפה). ב-$I_n=\\int_0^{\\pi/4}\\tan^{2n}$ בלי חלקים: $\\tan^2=\\frac1{\\cos^2}-1$ נותן $I_{n+1}+I_n=\\frac1{2n+1}$.',
    questions: ['2006s_א_I__ב3', '2018s_ב_I__ב4', '2024w_א_I__ב5', '2024w_ב_I__ב5'],
  },
  {
    id: 'improper-both-ends',
    t: 'אינטגרל לא אמיתי בשני הקצוות, כמו $\\int_0^\\infty\\frac1{\\sqrt x}\\sin(x+\\frac1x)\\,dx$: כל קצה לחוד',
    n: 'מפצלים ב-1. ליד 0 חסם בערך מוחלט ($\\frac1{\\sqrt x}$ אינטגרבילית שם). באינסוף בהחלט כשאפשר, ואחרת דיריכלה או אינטגרציה בחלקים. האינטגרל מתכנס רק אם שני החלקים מתכנסים.',
    questions: ['2018s_א_I__ג6', '2019s_ב_I__ג9', '2026w_א_I__ג14'],
  },
  {
    id: 'explicit-uniform',
    t: 'סדרה מפורשת ($x^n-x^{2n}$, $(\\alpha x(1-x))^n$, $x^ng(x)$): גבול נקודתי, והאם ההתכנסות במ"ש',
    n: 'קודם הגבול הנקודתי $f$, ואז $\\sup|f_n-f|$: בנגזרת, או בנקודה $x_n$ שבה ההפרש לא קטן (למשל $x_n=1-\\frac1n$). גבול לא רציף של פונקציות רציפות מראה מיד שאין התכנסות במ"ש.',
    questions: [
      '2009s_א_I__ג11',
      '2009s_ב_I__ב5',
      '2011s_א_I__א3',
      '2015s_א_I__ב4',
      '2015s_ב_I__ב4',
      '2022s_ב_I__4',
      '2025w_ב_I__1',
      '2025s_ב_I__5',
    ],
  },
  {
    id: 'uniform-limit-integral',
    t: '$f_n\\to f$ במ"ש ו-$f_n$ אינטגרביליות ⟹ $f$ אינטגרבילית ו-$\\int f_n\\to\\int f$',
    n: "$|\\int f_n-\\int f|\\le(b-a)\\sup|f_n-f|$, ו-$U(f)-L(f)\\le U(f_n)-L(f_n)+2(b-a)\\sup|f_n-f|$. התכנסות נקודתית לא מספיקה (שיניים בגובה $n$ וברוחב $\\frac2n$), וגם במ\"ש לא שומרת גזירות ולא נותנת $f_n'\\to f'$.",
    questions: [
      '2009s_ב_I__ג8',
      '2014s_א_I__א2',
      '2018s_ב_I__א2',
      '2020w_א_I__א1',
      '2020w_א_I__ג8',
      '2023w_א_I__ג11',
      '2023w_ב_I__ג11',
    ],
  },
  {
    id: 'shift-uniform',
    t: '$f$ רציפה במ"ש ⟹ $f(x+\\frac1n)\\to f(x)$ במ"ש',
    n: 'זו הגדרת הרציפות במ"ש עם $\\delta=\\frac1n$: $\\sup_x|f(x+\\frac1n)-f(x)|\\to0$. דוגמה נגדית לרציפה שאינה רציפה במ"ש: $f(x)=x^2$ על $\\mathbb R$. $f(\\frac xn)\\to f(0)$ במ"ש על קטע חסום כבר מרציפות ב-0, ו-$g((1-\\frac1n)x)$ על $[0,1]$ מרציפות במ"ש של $g$ (קנטור).',
    questions: [
      '2014s_א_I__ב5',
      '2014s_ב_I__ב5',
      '2018s_א_I__ב5',
      '2019s_ב_I__ב5',
      '2023s_א_I__5',
      '2025w_ב_I__5',
    ],
  },
  {
    id: 'explicit-function-series',
    t: 'טור פונקציות מפורש: במ"ש הרחק מנקודה בעייתית, ולא בסביבתה',
    n: 'הרחק מהנקודה (למשל ב-$[a,\\infty)$): מבחן M עם $\\sup$ של האיבר על הקטע. לידה: טור במ"ש מחייב $\\sup|u_n|\\to0$ וזנב קטן במ"ש, ולכן בוחרים $x_n$ שמתקרבות לנקודה שבהן האיבר או הזנב גדולים; או מראים שהסכום לא רציף שם.',
    questions: ['2010s_א_I__4', '2011s_ב_I__ב4', '2012s_ב_I__ב5', '2023w_ב_I__ב4'],
  },
  {
    id: 'term-by-term-derivative',
    t: "גזירה איבר-איבר: $u_n'$ רציפות, $\\sum u_n$ מתכנס ו-$\\sum u_n'$ במ\"ש ⟹ $(\\sum u_n)'=\\sum u_n'$",
    n: "מהמשפט היסודי $u_n(x)=u_n(a)+\\int_a^xu_n'$, ומחליפים סכום ואינטגרל בזכות ההתכנסות במ\"ש של $\\sum u_n'$; הגבול רציף, ולכן שוב מהמשפט היסודי הנגזרת היא $\\sum u_n'$. בטורים כמו $\\sum\\frac{\\cos(2^nx)}{4^n}$: מבחן M על הנגזרות.",
    questions: [
      '2006s_א_I__ב4',
      '2013s_ב_I__ב4',
      '2019s_א_I__א2',
      '2019s_ב_I__א2',
      '2023w_א_I__ב4',
      '2026w_א_I__ג13',
    ],
  },
  {
    id: 'radius-theorem',
    t: 'משפט הרדיוס: בהחלט בתוך $|x|<R$, מתבדר מחוצה לו, ובמ"ש ב-$[-r,r]$ לכל $r<R$',
    n: 'הלמה של אבל: אם $\\sum c_n\\xi^n$ מתכנס אז $|c_n\\xi^n|\\le M$, ולכן $|c_nx^n|\\le M|x/\\xi|^n$, טור הנדסי. $R$ הוא החסם העליון של הנקודות שבהן הטור מתכנס. במ"ש ב-$[-r,r]$: מבחן M עם $M_n=|c_n|r^n$.',
    questions: ['2010s_א_I__6', '2015s_א_I__א2', '2015s_ב_I__א2', '2016s_ב_I__א2', '2019w_ב_I__5'],
  },
  {
    id: 'taylor-theorem',
    t: "פולינום טיילור: יחיד לפי $\\frac{f-P}{(x-a)^n}\\to0$, ושארית לגראנז'",
    n: 'יחידות: אם שני פולינומים ממעלה $\\le n$ מקיימים את התנאי, ההפרש $Q$ מקיים $\\frac{Q(x)}{(x-a)^n}\\to0$, ומ-$x\\to a$ המקדמים מתאפסים אחד אחרי השני. קיום: לופיטל $n-1$ פעמים. השארית: פונקציית עזר במשתנה $t$ ומשפט רול.',
    questions: ['2006s_א_I__א1', '2015s_ב_I__א1', '2019w_א_I__4', '2019w_ב_I__4', '2025w_א_I__5'],
  },
  {
    id: 'taylor-approximation',
    t: 'קירוב מספר בדיוק נתון: $\\arctan(0.1)$, $\\ln2$, $\\int_0^1\\sin(x^2)\\,dx$',
    n: "פולינום טיילור והשארית: לגראנז' $\\frac{f^{(n+1)}(c)}{(n+1)!}x^{n+1}$, ובטור לייבניץ $|r_n|\\le a_{n+1}$. מחפשים את ה-$n$ הקטן שבו החסם קטן מהדיוק הנדרש. לאינטגרל: מפתחים לטור חזקות ומבצעים אינטגרציה איבר-איבר.",
    questions: [
      '2015s_ב_I__ב3',
      '2019w_א_I__2',
      '2019w_ב_I__2',
      '2020w_א_I__ב4',
      '2022w_א_I__ב3',
      '2022s_א_I__6',
    ],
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
