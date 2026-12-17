import type { Chapter, Course, ExamFormat, QuestionType, Renamed, Trap } from '../types';

// ─────────────────────────────────────────────────────────────────────
//  src/courses/algebra2/config.ts
//  Course-level metadata: course identity, chapter mapping,
//  excluded topics, traps, latest exam format.
// ─────────────────────────────────────────────────────────────────────

export const COURSE: Course = {
  teacher: 'ד"ר שי אברה (תשפ"ה–תשפ"ו), אלכס גורביץ\' (קיץ תשפ"ד)',
  name: 'אלגברה לינארית 2',
  shortName: 'אלגברה 2',
  number: '80135',
  university: 'האוניברסיטה העברית בירושלים',
};

// Three chapters mirror the four chapters of the syllabus in the project files:
// chapters 1–2 (פולינומים + ערכים עצמיים) are taught and tested together,
// chapter 3 (ז'ורדן) is its own block,
// chapters 4–5 (מ\"מ פנימית + אופרטורים) are tested together.
export const CHAPTERS: Chapter[] = [
  {
    key: 'א',
    label: 'פרק א — פולינומים, ע"ע, לכסינות (פרקים 1+2)',
    color: '#2b4162',
  },
  {
    key: 'ב',
    label: "פרק ב — אופרטורים נילפוטנטיים וצורת ז'ורדן (פרק 3)",
    color: '#c1440e',
  },
  {
    key: 'ג',
    label: 'פרק ג — מכפלה פנימית ואופרטורים (פרקים 4+5)',
    color: '#3a5a40',
  },
];

// Topics that appear in old exams but are no longer in the current syllabus.
// Out of the current syllabus: kept in the data, dimmed, and left out of Insights.
export const EXCLUDED_TOPICS: ReadonlySet<string> = new Set([
  'bilinear_form', // תבנית בילינארית – הוסר מהסילבוס
  'dual_space', // מרחב דואלי / פונקציונלים – הוסר
  'volume_function', // פונקציית נפח – הוסר
  'sylvester_inertia', // משפט ההתמדה של סילבסטר / סיגנטורה – הוסר
  'quadratic_form', // תבנית ריבועית – הוסר/הוקטן
]);

// Recent in Insights and the heat map's trends: from this year on (CourseData).
export const RECENT_FROM_YEAR = 2021;

export const TRAPS: Trap[] = [
  {
    id: 'vector-min-poly-jordan',
    t: "שאלת חובה על מטריצה $3\\times3$: $\\min_{e_1}(A)$ או וקטור ציקלי, בסיס ז'ורדן, ותת-מרחב מקסימלי שצמצום $A$ אליו לכסין",
    n: "שאלת חובה (16 נק') במבחני סמסטר א' מ-2022. הפולינום המינימלי של וקטור: מפעילים את $A$ על $e_1$ שוב ושוב עד תלות לינארית. הסעיף השלישי הוא בדרך כלל הטריקי.",
    questions: ['2022w_א_I__Q1', '2022w_ב_I__Q1', '2023w_א_I__Q1', '2023w_ב_I__Q1'],
  },
  {
    id: 'cyclic-vectors-independent',
    t: '$(v,fv,\\ldots,f^{h-1}v)$ בת"ל כאשר $f^hv=0\\neq f^{h-1}v$',
    n: 'מניחים צירוף $\\sum a_if^iv=0$ ומפעילים עליו $f^{h-1}$: נשאר $a_0f^{h-1}v=0$, ולכן $a_0=0$. ממשיכים עם $f^{h-2}$ וכן הלאה. בגרסה הכללית ($k$ מינימלי שבו הסדרה תלויה) אותו רעיון נותן תת-מרחב ציקלי ואינווריאנטי.',
    questions: [
      '2014s_ב_I__א1',
      '2018s_א_I__Q2',
      '2019w_א_I__Q3',
      '2022w_א_I__Q8',
      '2023w_א_I__Q6',
      '2026w_א_I__Q2',
    ],
  },
  {
    id: 'kernel-decomposition',
    t: 'פירוק $V=\\ker P(f)\\oplus\\ker Q(f)$ כאשר $\\gcd(P,Q)=1$ ו-$P(f)Q(f)=0$',
    n: 'הוכחה דרך זהות בזו ($up+vq=1$): כל וקטור $v=u(f)p(f)v+v(f)q(f)v$. אדפטציה של משפט הפירוק הראשוני.',
    questions: [
      '2014s_א_I__א4',
      '2014s_ג_I__א2',
      '2019s_א_I__Q3',
      '2019w_ב_I__Q3',
      '2023w_א_I__Q7',
    ],
  },
  {
    id: 'projection-kernel-image',
    t: '$P^2=P$ ⟹ $V=\\ker P\\oplus\\mathrm{Im}\\,P$',
    n: 'כל וקטור: $v=(v-Pv)+Pv$. החיתוך אפס כי על התמונה $P$ הוא הזהות. הטלה לכסינה עם ע"ע 0 ו-1 בלבד.',
    questions: [
      '2010s_ב_I__א1',
      '2011s_א_I__ב2',
      '2019w_ב_I__Q2',
      '2023w_ב_I__Q6',
      '2024w_א_I__Q2',
    ],
  },
  {
    id: 'eigenvalue-kernel',
    t: '$\\lambda$ ע"ע של $T$ ↔ $\\ker(\\lambda I-T)\\neq\\{0\\}$',
    n: "וריאציות הופיעו ב-2014 ב' (q7), 2019 ב', 2011, 2010; הוכחה דו-כיוונית",
  },
  {
    id: 'eigenvectors-independent',
    t: 'ו"ע לע"ע שונים הם בת"ל, ולכן $\\dim V$ ע"ע שונים ⟹ לכסין',
    n: 'אינדוקציה על מספר הווקטורים: מפעילים $T-\\lambda_k I$ על צירוף לינארי שמתאפס. הסעיף השני הוא בדרך כלל לכסון של מטריצה נתונה.',
    questions: [
      '2011s_ב_I__א1',
      '2013s_ב_I__א1',
      '2014s_א_I__א1',
      '2015s_ב_I__א1',
      '2019s_א_I__Q5',
      '2019w_ב_I__Q4',
      '2022w_א_I__Q9',
      '2024w_ב_I__Q4',
    ],
  },
  {
    id: 'perp-invariant',
    t: '$T$ צמוד לעצמו, $W$ $T$-אינווריאנטי ⟹ $W^\\perp$ אינווריאנטי',
    n: 'ההוכחה דרך $T^*=T$: לכל $u\\in W^\\perp$ ו-$w\\in W$, $\\langle Tu,w\\rangle=\\langle u,Tw\\rangle=0$. באופן כללי $W^\\perp$ הוא $T^*$-אינווריאנטי.',
    questions: ['2010s_ב_I__ג6', '2012s_ב_I__ג3', '2015s_א_I__ג1', '2017s_א_I__Q4'],
  },
  {
    id: 'cauchy-schwarz-proof',
    t: 'נסחו והוכיחו את אי-שוויון קושי-שוורץ',
    n: 'ההוכחה: $\\|u-tv\\|^2\\ge0$ עם $t=\\langle u,v\\rangle/\\|v\\|^2$. לא לשכוח את מקרה השוויון (תלות לינארית) ואת $v=0$.',
    questions: ['2009s_ב_I__Q1', '2010s_א_I__ג3', '2011s_ג_I__ג1', '2019s_א_I__Q1'],
  },
  {
    id: 'cauchy-schwarz-inequality',
    t: 'אי-שוויונות אלגבריים שמוכחים דרך קושי-שוורץ',
    n: 'בוחרים שני וקטורים כך שהמכפלה הפנימית תהיה אגף אחד והנורמות האגף השני (לפעמים עם מכפלה פנימית ממושקלת). הכלי: $|\\langle u,v\\rangle|\\leq\\|u\\|\\cdot\\|v\\|$.',
    questions: [
      '2017s_ב_I__Q5',
      '2018s_א_I__Q5',
      '2021s_א_I__Q3',
      '2021s_ב_I__Q3',
      '2022s_א_I__Q4',
      '2022s_ב_I__Q4',
      '2024w_א_I__Q3',
      '2024w_ב_I__Q3',
      '2024s_ב_I__Q5',
      '2025w_א_I__Q3',
      '2025w_ב_I__Q3',
      '2025s_א_I__Q6',
      '2025s_ב_I__Q6',
      '2026w_א_I__Q6',
      '2026w_ב_I__Q6',
    ],
  },
  {
    id: 'orthogonal-operator',
    t: 'אופרטור אורתוגונלי: שומר נורמה, ו-$\\det=\\pm1$ מכריח ע"ע $\\pm1$',
    n: '$\\|Tv\\|=\\|v\\|$ לכל $v$ שקול לשמירת מכפלה פנימית (זהות הפולריזציה). כל ע"ע ממשי הוא $\\pm1$; בממד אי-זוגי ו-$\\det=1$ קיים $v$ עם $Tv=v$.',
    questions: [
      '2007s_א_I__Q6',
      '2010s_ב_I__ג5',
      '2011s_ג_I__ג6',
      '2013s_ב_I__ג1',
      '2014s_ג_I__ג5',
      '2017s_א_I__Q2',
      '2019w_א_I__Q5',
      '2024s_ב_I__Q4',
      '2026w_א_I__Q8',
      '2026w_ב_I__Q2',
    ],
  },
  {
    id: 'normal-spectral',
    t: '$T$ נורמלי ⟺ קיים בסיס אורתונורמלי שמלכסן את $T$ (מעל $\\mathbb{C}$)',
    n: 'אינדוקציה על הממד: ו"ע אחד קיים מעל $\\mathbb{C}$, והמשלים האורתוגונלי שלו אינווריאנטי (כי ו"ע של $T$ הוא גם ו"ע של $T^*$).',
    questions: [
      '2006s_א_I__Q2',
      '2006s_ב_I__Q2',
      '2008s_ב_I__Q2',
      '2010s_א_I__ג5',
      '2011s_א_I__ג2',
      '2014s_א_I__ג1',
      '2022w_ב_I__Q5',
      '2023w_ב_I__Q5',
    ],
  },
  {
    id: 'self-adjoint-properties',
    t: 'צמוד לעצמו: ע"ע ממשיים, ו"ע לע"ע שונים אורתוגונליים (והאם ההפך נכון?)',
    n: 'ההפך לא נכון: מטריצה משולשית עם אלכסון ממשי שאינה צמודה לעצמה היא דוגמה נגדית. ההפך נכון רק לאופרטור נורמלי.',
    questions: [
      '2011s_א_I__א3',
      '2011s_ג_I__ג2',
      '2013s_ב_I__ג3',
      '2019s_ב_I__Q2',
      '2019w_ב_I__Q5',
      '2020w_א_I__Q5',
      '2023w_ב_I__Q9',
      '2025w_א_I__Q1',
      '2025w_ב_I__Q4',
    ],
  },
  {
    id: 'orthogonal-diagonalization',
    t: 'לכסון אורתוגונלי של מטריצה סימטרית: מצאו $P$ אורתוגונלית',
    n: 'ע"ע, בסיס למרחב עצמי, ואז גרם-שמידט בתוך כל מרחב עצמי (בין מרחבים שונים הם כבר אורתוגונליים). לנרמל כל עמודה.',
    questions: [
      '2006s_א_I__Q4',
      '2009s_א_I__Q6',
      '2011s_א_I__ג3',
      '2011s_ב_I__ג2',
      '2012s_א_I__ג2',
      '2014s_ב_I__ג1',
      '2015s_ב_I__ג3',
      '2023w_ב_I__Q2',
      '2024w_א_I__Q4',
      '2024s_ב_I__Q9',
    ],
  },
  {
    id: 'unitary-diagonalization',
    t: 'לכסון אוניטרי: מצאו $U$ אוניטרית ו-$D$ אלכסונית',
    n: 'קודם לבדוק נורמליות ($AA^*=A^*A$). ע"ע מרוכבים, ו"ע מנורמלים, ומכפלה פנימית מרוכבת עם הצמדה בגרם-שמידט.',
    questions: [
      '2007s_ב_I__Q9',
      '2009s_ב_I__Q6',
      '2011s_ג_I__ג3',
      '2012s_ב_I__ג2',
      '2022w_א_I__Q2',
      '2022w_ב_I__Q2',
      '2023w_א_I__Q2',
      '2026w_א_I__Q9',
    ],
  },
  {
    id: 'jordan-basis',
    t: "צורת ז'ורדן ומטריצה מעבירה $P$",
    n: 'גודל הבלוקים לפי $\\dim\\ker(A-\\lambda I)^k$ לכל $k$. את הבסיס בונים משרשראות: מתחילים בווקטור שאינו בגרעין של החזקה הקודמת.',
    questions: [
      '2009s_א_I__Q4',
      '2011s_ב_I__ב3',
      '2012s_א_I__ב1',
      '2012s_ב_I__ב3',
      '2014s_ג_I__ב2',
      '2023w_ב_I__Q1',
    ],
  },
  {
    id: 'gram-schmidt-projection',
    t: 'גרם-שמידט והטלה אורתוגונלית על מישור ב-$\\mathbb{R}^3$',
    n: 'בסיס אורתוגונלי למישור, ואז $P_U(v)=\\sum\\frac{\\langle v,u_i\\rangle}{\\|u_i\\|^2}u_i$. בדיקה: $v-P_U(v)$ ניצב למישור. שיקוף: $2P_U-I$.',
    questions: ['2014s_א_I__ג2', '2015s_א_I__ג3', '2022w_א_I__Q3', '2023w_א_I__Q3'],
  },
  {
    id: 'symmetric-power',
    t: '$A$ סימטרית ממשית ו-$A^k=I$ ⟹ $A^2=I$',
    n: 'לכסינה עם ע"ע ממשיים; $\\lambda^k=1$ ממשי נותן $\\lambda=\\pm1$, ולכן $D^2=I$. באותו אופן $A^{13}=A^{12}$ ⟹ $A^2=A$.',
    questions: ['2011s_א_I__ג5', '2012s_א_I__ג6', '2012s_ב_I__ג5'],
  },
  {
    id: 'commuting-invariant',
    t: '$S,T$ מתחלפות ⟹ $\\ker S$ (ומרחבים עצמיים של $S$) $T$-אינווריאנטיים',
    n: '$S(Tv)=T(Sv)=0$. ההפך לא נכון: תת-מרחב $T$-אינווריאנטי כלשהו אינו בהכרח $S$-אינווריאנטי (דוגמה עם $T=I$).',
    questions: ['2011s_ב_I__ג6', '2012s_ב_I__א2', '2013s_ב_I__ג5'],
  },
  {
    id: 'dual-basis',
    t: 'מרחב דואלי: הבסיס הדואלי לפונקציונלים על פולינומים',
    n: 'רושמים את הפונקציונלים כשורות של מטריצה (ערכם על בסיס הפולינומים) ומהפכים: עמודות ההופכית הן הבסיס שהם דואליים לו.',
    questions: ['2014s_ב_I__ב3', '2015s_א_I__ב1', '2015s_ב_I__ג2'],
  },
  {
    id: 'matrix-power',
    t: 'חזקה ושורש של מטריצה: $A^{100}$, $B^2=A$, $B^3=A$',
    n: 'לכסון: $A=PDP^{-1}$ ולכן $A^{k}=PD^kP^{-1}$, ולשורש לוקחים שורש לכל ע"ע (למטריצה סימטרית או צמודה לעצמה: לכסון אורתוגונלי, והשורש יוצא סימטרי). לנילפוטנטית בדרך כלל אין שורש: משווים את אינדקס הנילפוטנטיות.',
    questions: [
      '2006s_ב_I__Q6',
      '2010s_ב_I__ב1',
      '2011s_א_I__ג3',
      '2015s_א_I__ג2',
      '2018s_א_I__Q4',
      '2019w_א_I__Q3',
      '2020w_א_I__Q1',
      '2021w_ב_I__Q1',
      '2023w_א_I__Q2',
      '2023w_ב_I__Q2',
      '2024w_א_I__Q3',
      '2024w_א_I__Q5',
      '2024w_ב_I__Q2',
      '2024w_ב_I__Q5',
      '2025w_א_I__Q4',
    ],
  },
  {
    id: 'unitary-eigenvalues',
    t: 'אופרטור אוניטרי: $|\\lambda|=1$ וו"ע לע"ע שונים אורתוגונליים',
    n: '$\\|v\\|=\\|fv\\|=|\\lambda|\\|v\\|$. אורתוגונליות: $\\langle u,v\\rangle=\\langle fu,fv\\rangle=\\lambda\\bar\\mu\\langle u,v\\rangle$.',
    questions: ['2014s_ג_I__ג2', '2022w_א_I__Q7', '2023w_א_I__Q9'],
  },
  {
    id: 'similarity-check',
    t: 'האם שתי מטריצות דומות?',
    n: "שמורות: פולינום אופייני, פולינום מינימלי, דרגות של $(A-\\lambda I)^k$. אם כולן שוות ושתיהן לכסינות או בעלות אותה צורת ז'ורדן, הן דומות.",
    questions: [
      '2007s_ב_I__Q10',
      '2008s_ב_I__Q5',
      '2009s_ב_I__Q4',
      '2011s_ב_I__ב5',
      '2018s_א_I__Q3',
      '2019s_א_I__Q1',
      '2021w_ב_I__Q2',
      '2022s_א_I__Q2',
      '2024w_ב_I__Q3',
      '2024s_ב_I__Q3',
      '2025w_א_I__Q3',
    ],
  },
  {
    id: 'similar-transpose',
    t: '$A$ דומה ל-$A^t$',
    n: "דרך צורת ז'ורדן: כל בלוק ז'ורדן דומה לשחלוף שלו (היפוך סדר הבסיס), ולכן $J\\sim J^t$, ומ-$A=PJP^{-1}$ יוצא $A^t=(P^t)^{-1}J^tP^t$. למטריצה נילפוטנטית מספיק להשוות את הדרגות $\\mathrm{rk}(A^k)=\\mathrm{rk}((A^t)^k)$.",
    questions: ['2010s_ב_I__ב2', '2022s_ב_I__Q1', '2025w_א_I__Q5'],
  },
  {
    id: 'kernel-image-diagonalizable',
    t: 'לכסינות ו-$\\ker\\cap\\mathrm{Im}$: $T$ לכסין ⟹ $\\ker T\\cap\\mathrm{Im}\\,T=\\{0\\}$, וההפך כשזה נכון לכל $T-\\lambda I$',
    n: 'בבסיס של ו"ע, $\\ker T$ נפרש על ידי הו"ע של $0$ ו-$\\mathrm{Im}\\,T$ על ידי השאר. בכיוון ההפוך: אם $(T-\\lambda I)^2v=0$ אז $(T-\\lambda I)v$ נמצא בחיתוך ולכן הוא $0$. אין בלוקי ז\'ורדן גדולים מ-$1$, ולכן $T$ לכסין מעל $\\mathbb{C}$.',
    questions: ['2014s_ב_I__א4', '2024w_ב_I__Q2', '2025s_ב_I__Q1'],
  },
];
// Maps question type keys → { label: Hebrew display string, kind: style variant }
// kind values: "proof" | "theorem" | "ts" | "calc" | "mixed"
// What each type means, and how a question gets one, is in DESIGN.md (Algebra 2: topics and
// types).
// The names of 1.11 and before, and what they are now (December 2026): every exam's code now
// names its semester (`w` winter, `s` spring); 2024's "moed ג" is the spring's moed ב, as its
// paper says; topics merged into broader ones, and two question types into others.
export const RENAMED: Renamed = {
  exams: {
    '2006_א_I': '2006s_א_I',
    '2006_ב_I': '2006s_ב_I',
    '2007_א_I': '2007s_א_I',
    '2007_ב_I': '2007s_ב_I',
    '2008_ב_I': '2008s_ב_I',
    '2009_א_I': '2009s_א_I',
    '2009_ב_I': '2009s_ב_I',
    '2010_א_I': '2010s_א_I',
    '2010_ב_I': '2010s_ב_I',
    '2011_א_I': '2011s_א_I',
    '2011_ב_I': '2011s_ב_I',
    '2011_ג_I': '2011s_ג_I',
    '2012_א_I': '2012s_א_I',
    '2012_ב_I': '2012s_ב_I',
    '2013_ב_I': '2013s_ב_I',
    '2014_א_I': '2014s_א_I',
    '2014_ב_I': '2014s_ב_I',
    '2014_ג_I': '2014s_ג_I',
    '2015_א_I': '2015s_א_I',
    '2015_ב_I': '2015s_ב_I',
    '2016_א_I': '2016s_א_I',
    '2016_ב_I': '2016s_ב_I',
    '2017_א_I': '2017s_א_I',
    '2017_ב_I': '2017s_ב_I',
    '2018_א_I': '2018s_א_I',
    '2018_ב_I': '2018s_ב_I',
    '2019_א_I': '2019s_א_I',
    '2019_ב_I': '2019s_ב_I',
    '2020_א_I': '2020w_א_I',
    '2021_א_I': '2021s_א_I',
    '2021_ב_I': '2021s_ב_I',
    '2022_א_I': '2022s_א_I',
    '2022_ב_I': '2022s_ב_I',
    '2024_א_I': '2024w_א_I',
    '2024_ב_I': '2024w_ב_I',
    '2024_ג_I': '2024s_ב_I',
    '2025_א_I': '2025w_א_I',
    '2025_ב_I': '2025w_ב_I',
    '2026_ב_I': '2026w_ב_I',
    '2026_א_I': '2026w_א_I',
  },
  topics: {
    generalized_eigenspace: 'primary_decomposition',
    self_adjoint_invariant: 'self_adjoint',
    riesz_representation: 'adjoint_operator',
    alg_geo_multiplicity: 'diagonalization',
    unitary_diagonalization: 'spectral_theorem_complex',
  },
  types: {
    true_false: 'counterexample',
    definition_apply: 'proof_theorem',
  },
};

export const QUESTION_TYPES: Record<string, QuestionType> = {
  proof_theorem: { label: 'הוכחה מהקורס', kind: 'theorem' },
  proof_short: { label: 'הוכחה', kind: 'proof' },
  compute: { label: 'חישוב', kind: 'calc' },
  counterexample: { label: 'הוכח או הפרך', kind: 'ts' },
};

// The exam's format depends on who sets it. Each format is written once, from the first year
// its lecturer set it (`fromYear`), its shape the lecturer's latest exam; the card and the
// simulation take the format of the latest exam's lecturer until the student chooses theirs
// (`src/utils/formatChoice.ts`). A row's points are its share of the paper's questions.
// Prof. Gurevich sets a different exam in the spring and, since
// 2026, in the winter: two formats under one name, the newer from 2026.

// Prof. Gurevich, winter 2026: ten questions, seven answered. The rows are the course's
// chapters by their weight in his papers, for the next exam: chapter ב (Jordan form) had two
// questions in the moed א of 13.02.26 and none in the moed ב of 19.03.26, so it keeps its
// place, and the simulation asks one of it (the owner, 2026-12-17).
const GUREVICH_WINTER: ExamFormat = {
  lecturer: 'פרופ׳ אלכס גורביץ׳ (חורף)',
  lecturerMatch: 'גורביץ',
  fromYear: 2026,
  summary: '10 שאלות, עונים על 7 (במועד א׳: 1 מ-2 ו-6 מ-7)',
  chapters: [
    {
      key: 'א',
      points: 40,
      description: 'פולינום אופייני, קיילי-המילטון, לכסינות, ע"ע ומ"ע',
    },
    { key: 'ב', points: 15, description: "צורת ז'ורדן, אופרטורים נילפוטנטיים" },
    {
      key: 'ג',
      points: 45,
      description: 'מכפלה פנימית, אורתוגונליות, קושי-שוורץ, היטל, צמוד לעצמו, אורתוגונלי',
    },
  ],
  badges: [
    { label: '10 שאלות, ענו על 7', variant: 'accent' },
    { label: 'מקסימום 100 נקודות', variant: 'accent' },
    { label: 'ללא חומר עזר', variant: 'neutral' },
  ],
  shape: {
    hours: 3,
    parts: [
      {
        choose: 7,
        points: 100,
        chapters: [
          { chapter: 'א', questions: 4 },
          { chapter: 'ב', questions: 1 },
          { chapter: 'ג', questions: 5 },
        ],
      },
    ],
  },
};

// Prof. Gurevich, spring 2024–2025: nine questions of 13 points, eight answered, at most 100.
// The shape is the exam of 10.08.25.
const GUREVICH_SPRING: ExamFormat = {
  lecturer: 'פרופ׳ אלכס גורביץ׳ (אביב)',
  lecturerMatch: 'גורביץ',
  fromYear: 2024,
  summary: '9 שאלות, עונים על 8, 13 נק׳ לשאלה',
  chapters: [
    { key: 'א', points: 22, description: '2 שאלות: לכסינות, פולינום מינימלי' },
    { key: 'ב', points: 22, description: "2 שאלות: נילפוטנטיות, צורת ז'ורדן" },
    {
      key: 'ג',
      points: 56,
      description: '5 שאלות: מכפלה פנימית, קושי-שוורץ, גרם-שמידט, אופרטור אורתוגונלי',
    },
  ],
  badges: [
    { label: '9 שאלות, ענו על 8', variant: 'accent' },
    { label: '13 נק׳ לשאלה · מקסימום 100', variant: 'accent' },
  ],
  shape: {
    hours: 3,
    parts: [
      {
        choose: 8,
        points: 104,
        chapters: [
          { chapter: 'א', questions: 2 },
          { chapter: 'ב', questions: 2 },
          { chapter: 'ג', questions: 5 },
        ],
      },
    ],
  },
};

// Dr. Avra, winter 2024–2025: five questions of 25 points, four answered. The shape is the
// exam of 19.03.25, all of it on chapter א; the one of 23.02.25 also asked two on Jordan form.
const AVRA: ExamFormat = {
  lecturer: 'ד״ר שי אברה',
  lecturerMatch: 'אברה',
  fromYear: 2024,
  summary: '5 שאלות, עונים על 4, 25 נק׳ לשאלה',
  chapters: [
    {
      key: 'א',
      points: 100,
      description: '5 שאלות: פולינום אופייני, לכסינות, קיילי-המילטון, תת-מרחב ציקלי',
    },
  ],
  badges: [
    { label: '5 שאלות, ענו על 4', variant: 'accent' },
    { label: '25 נק׳ לשאלה', variant: 'accent' },
  ],
  shape: {
    hours: 3,
    parts: [{ choose: 4, points: 100, chapters: [{ chapter: 'א', questions: 5 }] }],
  },
};

export const EXAM_FORMATS: ExamFormat[] = [GUREVICH_WINTER, GUREVICH_SPRING, AVRA];

// The format when the latest exam's lecturer has none of their own.
export const EXAM_FORMAT: ExamFormat = GUREVICH_WINTER;
