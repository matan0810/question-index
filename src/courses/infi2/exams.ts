import type { ExamEntry } from '../types';

// The exams, oldest first, read page by page from the HUJI exam library (`source`); the
// shape is ExamEntry in ../types.ts. A question's chapters follow from its topics (topics.ts).
// 2017 and 02.02.26 have no library file yet and are not verified.

export const EXAMS: ExamEntry[] = [
  {
    code: '2006s_א_I',
    source: '80132_2006_2_1_1',
    year: 2006,
    moed: 'א',
    semester: 'spring',
    lecturers: ["פרופ' יורם לסט", 'מר איתמר צביק'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 25,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 40,
        choose: 2,
        from: ['ב3', 'ב4', 'ב5'],
        note: "ענו על 2 מתוך 3 — 20 נק' לשאלה",
      },
      {
        name: 'פרק ג',
        points: 35,
        from: ['ג6', 'ג7', 'ג8', 'ג9', 'ג10', 'ג11', 'ג12'],
        note: "רב-ברירה: ענו על כל השאלות — 5 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        type: 'proof_theorem',
        topic: 'taylor',
        points: 25,
        summary:
          '$f$ גזירה $n$ פעמים ב-$a$: קיים ויחיד פולינום $P$ ממעלה $\\le n$ עם $\\lim_{x\\to a}\\frac{f(x)-P(x)}{(x-a)^n}=0$, ונוסחה מפורשת (טיילור); קיום ויחידות',
        wording: {
          text: 'תהי $f$ פונקציה ממשית גזירה $n$ פעמים בנקודה $a$. הוכיחו שקיים פולינום $P(x)$ אחד ויחיד ממעלה קטנה או שווה ל-$n$ המקיים $\\lim_{x\\to a}\\frac{f(x)-P(x)}{(x-a)^n}=0$ וכתבו נוסחה מפורשת עבורו (נוסחת טיילור).\nהערה: יש להוכיח גם קיום וגם יחידות.',
        },
      },
      {
        id: 'א2',
        number: 2,
        type: 'proof_theorem',
        topic: 'func_sequences',
        points: 25,
        summary:
          'משפט Dini: סדרה מונוטונית של פונקציות רציפות על $[a,b]$ המתכנסת נקודתית לרציפה מתכנסת במ"ש',
        wording: {
          text: 'הוכיחו את משפט Dini: תהי $(f_n)_{n=1}^{\\infty}$ סדרה מונוטונית לא יורדת של פונקציות רציפות ב-$[a,b]$ (דהיינו $\\forall x\\in[a,b],\\ f_n(x)\\le f_{n+1}(x)$), המתכנסת נקודתית לפונקציה $f$ שהיא רציפה ב-$[a,b]$. אזי $(f_n)_{n=1}^{\\infty}$ מתכנסת ל-$f$ במידה שווה ב-$[a,b]$.',
        },
      },
      {
        id: 'ב3',
        number: 3,
        points: 20,
        summary:
          '$I_n=\\int_0^{\\pi/4}\\tan^{2n}x\\,dx$: א. $(I_n)$ מונוטונית יורדת · ב. $I_{n+1}+I_n=\\frac{1}{2n+1}$ · ג. הסיקו $I_n=O(1/n)$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'integration_techniques',
            summary: '$(I_n)$ מונוטונית יורדת',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'integration_techniques',
            summary: '$I_{n+1}+I_n=\\frac{1}{2n+1}$',
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'integration_techniques',
            summary: 'הסיקו $I_n=O(1/n)$',
          },
        ],
        wording: {
          text: 'יהי $n$ מספר טבעי. נסמן $I_n=\\int_0^{\\frac{\\pi}{4}}\\tan^{2n}x\\,dx$.',
          parts: [
            { id: 'א', text: 'הוכיחו ש-$(I_n)_{n=1}^{\\infty}$ סדרה מונוטונית יורדת.' },
            {
              id: 'ב',
              text: 'הוכיחו: $\\forall n\\in\\mathbb{N},\\ I_{n+1}+I_n=\\frac{1}{2n+1}$.',
            },
            { id: 'ג', text: 'הסיקו ש-$I_n=O(1/n)$.' },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        topics: ['taylor'],
        points: 20,
        summary:
          '$f(x)=\\sum\\frac{\\sin(2^nx)}{n!}$: א. הטור מתכנס לכל $x$ ו-$f$ גזירה מכל סדר · ב. חשבו $f(0)$ ו-$f^{(k)}(0)$ · ג. באילו נקודות מתכנס טור טיילור של $f$ סביב 0',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'func_series',
            summary: 'הטור מתכנס לכל $x$ ו-$f$ גזירה מכל סדר',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'func_series',
            summary: 'חשבו $f(0)$ ו-$f^{(k)}(0)$',
          },
          {
            id: 'ג',
            type: 'compute',
            topic: 'taylor',
            summary: 'באילו נקודות מתכנס טור טיילור של $f$ סביב 0',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'הראו כי הטור $\\sum_{n=1}^{\\infty}\\frac{\\sin(2^nx)}{n!}$ מתכנס לכל $x\\in\\mathbb{R}$ וכי הפונקציה $f(x)=\\sum_{n=1}^{\\infty}\\frac{\\sin(2^nx)}{n!}$ גזירה מכל סדר לכל $x\\in\\mathbb{R}$.',
            },
            { id: 'ב', text: 'חשבו את $f(0)$ ואת $f^{(k)}(0)$ לכל $k\\in\\mathbb{N}$.' },
            { id: 'ג', text: 'באילו נקודות מתכנס טור Taylor של הפונקציה $f$ סביב $a=0$?' },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        type: 'compute',
        topic: 'multivariable',
        points: 20,
        summary:
          '$f(x,y)=\\frac{\\sin x^2-\\sin y^2}{\\sqrt{x^2+y^2}}$, $f(0,0)=0$: נקודות רציפות, נגזרות חלקיות, דיפרנציאביליות',
        wording: {
          text: 'תהי $f(x,y)=\\begin{cases}\\frac{\\sin(x^2)-\\sin(y^2)}{\\sqrt{x^2+y^2}} & (x,y)\\neq(0,0)\\\\ 0 & (x,y)=(0,0)\\end{cases}$.\nא. מצאו את כל הנקודות $(x,y)$ בהן $f$ רציפה.\nב. מצאו את כל הנקודות $(x,y)$ בהן שתי הנגזרות החלקיות של $f$ קיימות וחשבו אותן.\nג. מצאו את כל הנקודות $(x,y)$ בהן $f$ דיפרנציאבילית.',
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        closed: 'american',
        topic: 'riemann_int',
        points: 5,
        summary:
          '$f$ חסומה על $[a,b]$; (i) תנאי קושי לסכומי רימן, (ii) תנאי הסכום העליון פחות התחתון: מה גורר מה',
        wording: {
          text: 'תהי $f:[a,b]\\to\\mathbb{R}$ פונקציה חסומה. נתבונן בשני התנאים הבאים:\n(i) לכל $0<\\varepsilon$ קיים $0<\\delta$ כך שלכל שני סכומי רימן $R_1,R_2$ של $f$ שפרמטר החלוקה שלהם קטן מ-$\\delta$ מתקיים $|R_1-R_2|<\\varepsilon$.\n(ii) לכל $0<\\varepsilon$ יש חלוקה $a=a_0<a_1<\\cdots<a_n=b$ כך ש-$\\sum_{i=1}^{n}(a_i-a_{i-1})\\left(\\sup_{x\\in[a_{i-1},a_i]}f(x)-\\inf_{x\\in[a_{i-1},a_i]}f(x)\\right)<\\varepsilon$.\nאזי',
          parts: [
            { id: 'א', text: '(i) לא גורר (ii) ו-(ii) לא גורר (i)' },
            { id: 'ב', text: '(i) לא גורר (ii) ו-(ii) גורר (i)' },
            { id: 'ג', text: '(i) גורר (ii) ו-(ii) לא גורר (i)' },
            { id: 'ד', text: '(i) גורר (ii) ו-(ii) גורר (i)' },
          ],
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'counterexample',
        closed: 'american',
        topic: 'improper_int',
        points: 5,
        summary:
          'איזה תנאי מספיק להתכנסות $\\int_0^\\infty f(x^2)dx$ (מחזורית, $\\int f(x^4)$ מתכנס, $\\int_0^t f$ מחזורית, $|f|\\le|\\sin x|$)',
        wording: {
          text: 'איזה תנאי מספיק להתכנסות $\\int_0^{\\infty}f(x^2)\\,dx$?',
          parts: [
            { id: 'א', text: '$f$ מחזורית.' },
            { id: 'ב', text: '$\\int_0^{\\infty}f(x^4)\\,dx$ מתכנס.' },
            { id: 'ג', text: '$g(t)=\\int_0^tf(x)\\,dx$ פונקציה מחזורית.' },
            { id: 'ד', text: '$|f(x)|\\le|\\sin x|$ לכל $x$.' },
          ],
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'compute',
        closed: 'american',
        topic: 'ftoc',
        topics: ['lhopital'],
        points: 5,
        summary: "$F(x)=\\int_x^{x^2}\\frac{\\sin t}{t}dt$: $\\lim_{x\\to0}F$ ו-$\\lim_{x\\to0}F'$",
        wording: {
          text: 'נתבונן בפונקציה: $F(x)=\\int_x^{x^2}\\frac{\\sin t}{t}\\,dt$. אזי:',
          parts: [
            { id: 'א', text: "$\\lim_{x\\to0}F(x)=1$ ו-$\\lim_{x\\to0}F'(x)=0$." },
            { id: 'ב', text: "$\\lim_{x\\to0}F(x)=1$ ו-$\\lim_{x\\to0}F'(x)=-1$." },
            { id: 'ג', text: "$\\lim_{x\\to0}F(x)=0$ ו-$\\lim_{x\\to0}F'(x)=0$." },
            { id: 'ד', text: "$\\lim_{x\\to0}F(x)=0$ ו-$\\lim_{x\\to0}F'(x)=-1$." },
          ],
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'compute',
        closed: 'american',
        topic: 'integration_techniques',
        points: 5,
        summary: '$\\int_0^{\\pi/2}\\frac{dx}{a\\sin x+b}=1$: ערכים אפשריים ל-$a,b$',
        wording: {
          text: 'נתון ש-$\\int_0^{\\pi/2}\\frac{dx}{a\\sin x+b}=1$. ערכים אפשריים עבור $a,b$ הם:',
          parts: [
            { id: 'א', text: '$a=b=1$.' },
            { id: 'ב', text: '$a=1,b=2$.' },
            { id: 'ג', text: '$a=2,b=1$.' },
            { id: 'ד', text: '$a=b=2$.' },
          ],
        },
      },
      {
        id: 'ג10',
        number: 10,
        type: 'counterexample',
        closed: 'american',
        topic: 'func_sequences',
        points: 5,
        summary:
          '$f_n$ גזירות אי-שליליות, $f_n\\to f$ נקודתית: מה נכון בהכרח על $f_n\'$ ועל התכנסות במ"ש',
        wording: {
          text: 'תהי $(f_n:[a,b]\\to\\mathbb{R})_{n=1}^{\\infty}$ סדרת פונקציות גזירות אי-שליליות המתכנסת נקודתית לפונקציה גזירה $f:[a,b]\\to R$. איזה מבין הבאים נכון בהכרח:',
          parts: [
            {
              id: 'א',
              text: "אם $f_n\\xrightarrow[n\\to\\infty]{}f$ במידה שווה ב-$[a,b]$ אזי $f_n'\\xrightarrow[n\\to\\infty]{}f'$ נקודתית.",
            },
            {
              id: 'ב',
              text: "אם לכל $x\\in[a,b]$ $|f_{n+1}'(x)-f_n'(x)|\\le\\frac{1}{n^2}$ אזי $f_n\\xrightarrow[n\\to\\infty]{}f$ במידה שווה ב-$[a,b]$.",
            },
            {
              id: 'ג',
              text: "אם $f_n'\\xrightarrow[n\\to\\infty]{}f'$ נקודתית אזי $f_n\\xrightarrow[n\\to\\infty]{}f$ במידה שווה ב-$[a,b]$.",
            },
            {
              id: 'ד',
              text: 'אם $(f_n\')_{n=1}^{\\infty}$ היא סדרה של פונקציות חסומות אזי $f_n\\xrightarrow[n\\to\\infty]{}f$ במ"ש ב-$[a,b]$.',
            },
          ],
        },
      },
      {
        id: 'ג11',
        number: 11,
        type: 'counterexample',
        closed: 'american',
        topic: 'power_series',
        topics: ['func_sequences'],
        points: 5,
        summary:
          'איזו טענה נכונה: $\\frac{x}{(1-x)^2}=\\sum nx^n$; $x^n(1-x^n)$ במ"ש ב-$[0,1]$; $\\sum\\frac{n!}{n^n}x^n$ לכל $x$; קירוב בפולינומים ⟹ אנליטית',
        wording: {
          text: 'איזו מבין הטענות הבאות נכונה:',
          parts: [
            { id: 'א', text: '$\\frac{x}{(1-x)^2}=\\sum_{n=1}^{\\infty}nx^n$ לכל $-1<x<1$.' },
            { id: 'ב', text: 'סדרת הפונקציות $f_n(x)=x^n(1-x^n)$ מתכנסת במ"ש ב-$[0,1]$.' },
            {
              id: 'ג',
              text: 'הטור $\\sum_{n=1}^{\\infty}\\frac{n!}{n^n}x^n$ מתכנס לכל $x\\in\\mathbb{R}$.',
            },
            {
              id: 'ד',
              text: 'תהי $f:[a,b]\\to\\mathbb{R}$. אם לכל $0<\\varepsilon$ קיים $n$ טבעי ומספרים ממשיים $a_0,a_1,\\ldots,a_n$ כך ש-$\\sup_{x\\in[a,b]}\\left|f(x)-\\sum_{k=0}^{n}a_kx^k\\right|<\\varepsilon$ אזי $f$ אנליטית בקטע $[a,b]$.',
            },
          ],
        },
      },
      {
        id: 'ג12',
        number: 12,
        type: 'compute',
        closed: 'american',
        topic: 'multivariable',
        points: 5,
        summary: '$f=x^2\\sin(y+\\pi/2)$: הפרש הגבולות הנשנים',
        wording: {
          text: 'תהי $f(x,y)=x^2\\sin(y+\\frac{\\pi}{2})$. ערכו של ההפרש $\\lim_{y\\to0}\\lim_{x\\to\\pi/2}f(x,y)-\\lim_{x\\to\\pi/2}\\lim_{y\\to0}f(x,y)$ הוא:',
          parts: [
            { id: 'א', text: '$-\\pi^2/4$' },
            { id: 'ב', text: '$\\pi^2/4$' },
            { id: 'ג', text: '$0$' },
            { id: 'ד', text: '$1$' },
          ],
        },
      },
    ],
  },
  {
    code: '2006s_ב_I',
    source: '80132_2006_2_2_1',
    year: 2006,
    moed: 'ב',
    semester: 'spring',
    lecturers: ["פרופ' יורם לסט", 'מר איתמר צביק'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 25,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 40,
        choose: 2,
        from: ['ב3', 'ב4', 'ב5'],
        note: "ענו על 2 מתוך 3 — 20 נק' לשאלה",
      },
      {
        name: 'פרק ג',
        points: 35,
        from: ['ג6', 'ג7', 'ג8', 'ג9', 'ג10', 'ג11', 'ג12'],
        note: "רב-ברירה: ענו על כל השאלות — 5 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        type: 'proof_theorem',
        topic: 'ftoc',
        points: 25,
        summary: "המשפט היסודי: $F(x)=\\int_a^xf$ רציפה, ואם $f$ רציפה ב-$x$ אז $F'(x)=f(x)$",
        wording: {
          text: "הוכיחו את המשפט: תהי $f$ פונקציה ממשית אינטגרבילית ב-$[a,b]$ ונגדיר $F(x)=\\int_a^xf(t)\\,dt$ לכל $x\\in[a,b]$. אזי $F$ פונקציה רציפה ב-$[a,b]$. יתר על כן, לכל $x\\in[a,b]$, אם $f$ רציפה ב-$x$ אזי $F$ גזירה ב-$x$ ומתקיים $F'(x)=f(x)$.",
        },
      },
      {
        id: 'א2',
        number: 2,
        type: 'proof_theorem',
        topic: 'lhopital',
        points: 25,
        summary:
          "כלל לופיטל: $f,g$ גזירות ב-$(a,b)$, $g'\\ne0$, $f,g\\to0$ ו-$f'/g'\\to l$ כש-$x\\to a^+$ ⟹ $f/g\\to l$",
        wording: {
          text: "הוכיחו את כלל לופיטל הבא: יהיו $f,g$ גזירות ב-$(a,b)$ כאשר $-\\infty<a<b<+\\infty$. נניח ש-: $g'(x)\\neq0$ לכל $x\\in(a,b)$, $\\lim_{\\substack{x\\to a\\\\a<x}}f(x)=0=\\lim_{\\substack{x\\to a\\\\a<x}}g(x)$, $\\lim_{\\substack{x\\to a\\\\a<x}}\\frac{f'(x)}{g'(x)}=l$ $l\\in\\mathbb{R}$. אזי $\\lim_{\\substack{x\\to a\\\\a<x}}\\frac{f(x)}{g(x)}=l$.",
        },
      },
      {
        id: 'ב3',
        number: 3,
        topics: ['improper_int'],
        points: 20,
        summary:
          'א. חשבו $\\int_{-1/2}^{1/2}\\frac{3x+5}{(x+1)(x-1)^2}dx$ · ב. בדקו התכנסות $\\int_0^\\infty\\frac{x+1}{\\sqrt{x+x^3}}dx$',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'integration_techniques',
            summary: 'חשבו $\\int_{-1/2}^{1/2}\\frac{3x+5}{(x+1)(x-1)^2}dx$',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'improper_int',
            summary: 'בדקו התכנסות $\\int_0^\\infty\\frac{x+1}{\\sqrt{x+x^3}}dx$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'חשבו: $\\int_{-\\frac{1}{2}}^{\\frac{1}{2}}\\frac{3x+5}{(x+1)(x-1)^2}\\,dx$.',
            },
            {
              id: 'ב',
              text: 'בדקו את התכנסות האינטגרל הלא אמיתי: $\\int_0^{\\infty}\\frac{x+1}{\\sqrt{x+x^3}}\\,dx$.',
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        topics: ['ftoc'],
        points: 20,
        summary:
          '$f_0\\ge0$ אינטגרבילית על $[0,1]$, $f_n(x)=\\int_0^xf_{n-1}$: א. $f_n\\ge0$, ומ-$N_1$ גזירה ברציפות · ב. מ-$N_2$ מונוטונית עולה · ג. מ-$N_3$: $f_{n+1}(x)\\le xf_n(x)$; הסיקו $f_n\\to0$ נקודתית · ד. האם ההתכנסות במ"ש?',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'ftoc',
            summary: '$f_n\\ge0$, ומ-$N_1$ גזירה ברציפות',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'ftoc',
            summary: 'מ-$N_2$ מונוטונית עולה',
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'func_sequences',
            summary: 'מ-$N_3$: $f_{n+1}(x)\\le xf_n(x)$; הסיקו $f_n\\to0$ נקודתית',
          },
          {
            id: 'ד',
            type: 'counterexample',
            topic: 'func_sequences',
            summary: 'האם ההתכנסות במ"ש?',
          },
        ],
        wording: {
          text: 'תהי $f_0:[0,1]\\to\\mathbb{R}$ פונקציה אינטגרבילית אי-שלילית. נגדיר $f_n(x)=\\int_0^xf_{n-1}(t)\\,dt$ עבור $n\\in\\mathbb{N}$, $x\\in[0,1]$.',
          parts: [
            {
              id: 'א',
              text: 'הראו ש-$f_n$ אי-שלילית, וכן שקיים $N_1$ טבעי כך שלכל $n>N_1$ טבעי מתקיים ש-$f_n$ גזירה ברציפות.',
            },
            {
              id: 'ב',
              text: 'הראו שקיים $N_2$ טבעי כך שלכל $n>N_2$ הפונקציה $f_n$ מונוטונית עולה בקטע $[0,1]$.',
            },
            {
              id: 'ג',
              text: 'הוכיחו כי קיים $N_3$ טבעי כך שלכל $n>N_3$ טבעי ולכל $x\\in[0,1]$ מתקיים $f_{n+1}(x)\\le xf_n(x)$. הסיקו כי $f_n\\xrightarrow[n\\to\\infty]{}0$ נקודתית.',
            },
            { id: 'ד', text: 'האם ההתכנסות היא במידה שווה?' },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        points: 20,
        summary:
          "$f\\ge0$ עם $f''$ רציפה ו-$|f''|\\le M$: א. $f(x)\\le f(a)+f'(a)(x-a)+\\frac M2(x-a)^2$ · ב. $0\\le f(a)+f'(a)t+\\frac M2t^2$ לכל $t$ · ג. הסיקו $|f'(a)|\\le\\sqrt{2Mf(a)}$",
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'taylor',
            summary: "$f(x)\\le f(a)+f'(a)(x-a)+\\frac M2(x-a)^2$",
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'taylor',
            summary: "$0\\le f(a)+f'(a)t+\\frac M2t^2$ לכל $t$",
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'taylor',
            summary: "הסיקו $|f'(a)|\\le\\sqrt{2Mf(a)}$",
          },
        ],
        wording: {
          text: "תהי $f:\\mathbb{R}\\to\\mathbb{R}$ פונקציה אי-שלילית ($\\forall x\\in\\mathbb{R}\\ \\ 0\\le f(x)$) בעלת נגזרת שנייה רציפה וחסומה: $\\forall x\\in\\mathbb{R}\\ \\ |f''(x)|\\le M$. יהי $a\\in\\mathbb{R}$.",
          parts: [
            {
              id: 'א',
              text: "הוכיחו: $f(x)\\le f(a)+f'(a)(x-a)+\\frac{M}{2}(x-a)^2\\quad\\forall x\\in\\mathbb{R}$.",
            },
            {
              id: 'ב',
              text: "הוכיחו: $0\\le f(a)+f'(a)t+\\frac{M}{2}t^2\\quad\\forall t\\in\\mathbb{R}$",
            },
            { id: 'ג', text: "הסיקו: $|f'(a)|\\le\\sqrt{2Mf(a)}$." },
          ],
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'compute',
        closed: 'american',
        topic: 'multivariable',
        points: 5,
        summary:
          '$f=x^2+2x+3xy$: הגבול $\\lim_{(x,y)\\to(1,2)}\\frac{f-9-10(x-1)-3(y-2)}{\\sqrt{(x-1)^2+(y-2)^2}}$',
        wording: {
          text: 'תהי $f(x,y)=x^2+2x+3xy$. אזי $\\lim_{(x,y)\\to(1,2)}\\frac{f(x,y)-9-10(x-1)-3(y-2)}{\\sqrt{(x-1)^2+(y-2)^2}}$ שווה ל-:',
          parts: [
            { id: 'א', text: '$1$.' },
            { id: 'ב', text: '$0$.' },
            { id: 'ג', text: '$\\infty$.' },
            { id: 'ד', text: 'הגבול לא קיים.' },
          ],
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'compute',
        closed: 'american',
        topic: 'multivariable',
        points: 5,
        summary: '$f=x/y$: באילו נקודות $f_x=f_y$',
        wording: {
          text: 'תהי $f(x,y)=\\frac{x}{y}$. עבור אלו נקודות $(x_0,y_0)$ מתקיים השוויון: $\\frac{\\partial f}{\\partial x}(x_0,y_0)=\\frac{\\partial f}{\\partial y}(x_0,y_0)$?',
          parts: [
            { id: 'א', text: '$0\\neq y_0=-x_0$.' },
            { id: 'ב', text: '$x_0=0,y_0\\neq0$.' },
            { id: 'ג', text: '$x_0=1,y_0\\neq0$.' },
            { id: 'ד', text: '$x_0=-1,y_0\\neq0$.' },
          ],
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'compute',
        closed: 'american',
        topic: 'riemann_sums',
        points: 5,
        summary: '$L=\\lim\\sum_{i=1}^n\\frac{1}{n+i}$',
        wording: {
          text: 'נתון: $L=\\lim_{n\\to\\infty}\\sum_{i=1}^{n}\\frac{1}{n+i}$, אזי:',
          parts: [
            { id: 'א', text: '$L=\\frac{e}{3}$.' },
            { id: 'ב', text: '$L=\\frac{\\sqrt{3}}{2}$.' },
            { id: 'ג', text: '$L=\\frac{\\pi}{4}$.' },
            { id: 'ד', text: '$L=\\ln2$.' },
          ],
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        closed: 'american',
        topic: 'improper_int',
        points: 5,
        summary:
          "איזה תנאי מספיק להתכנסות $\\int_0^\\infty f$ (תנאים על $\\int_x^{x+1}f$, $\\int_x^{x^2}f$ וכו')",
        wording: {
          text: 'איזה מהתנאים הבאים מספיק להתכנסות $\\int_0^{\\infty}f(x)\\,dx$?',
          parts: [
            { id: 'א', text: '$\\int_x^{x+1}f(t)\\,dt=0\\quad\\forall x>0$.' },
            { id: 'ב', text: '$\\int_x^{x+1}|f(t)|\\,dt<\\frac{1}{x}\\quad\\forall x>0$.' },
            {
              id: 'ג',
              text: '$\\left|\\int_x^{x^2}f(t)\\,dt\\right|<\\frac{1}{x}\\quad\\forall x>0$.',
            },
            {
              id: 'ד',
              text: '$\\int_x^{x+1}f(t)\\,dt=\\int_{x+1}^{x+2}f(t)\\,dt\\quad\\forall x>0$.',
            },
          ],
        },
      },
      {
        id: 'ג10',
        number: 10,
        type: 'counterexample',
        closed: 'american',
        topic: 'power_series',
        points: 5,
        summary:
          'טור חזקות $S(x)=\\sum a_nx^n$ עם רדיוס $R$: איזו טענה על $x=R$ אינה נכונה (אינטגרציה וגזירה איבר-איבר, במ"ש, אבל)',
        wording: {
          text: 'נתון טור חזקות $S(x)=\\sum_{n=1}^{\\infty}a_nx^n$ עם רדיוס התכנסות $R$. אילו מהטענות הבאות איננה נכונה?',
          parts: [
            {
              id: 'א',
              text: 'אם הטור $S(x)$ מתכנס ב-$x=R$ אז גם הטור $\\sum_{n=2}^{\\infty}\\frac{a_{n-1}}{n}x^n$ מתכנס בנקודה $x=R$ ל-$\\int_0^RS(x)\\,dx$.',
            },
            {
              id: 'ב',
              text: "אם הטור $S(x)$ מתכנס ב-$x=R$ אז גם הטור $\\sum_{n=0}^{\\infty}(n+1)a_{n+1}x^n$ מתכנס בנקודה $x=R$ ל-$S'(R)$.",
            },
            { id: 'ג', text: 'אם הטור $S(x)$ מתכנס ב-$x=R$ אז הוא מתכנס במידה שווה ב-$[0,R]$.' },
            { id: 'ד', text: 'אם הטור $S(x)$ מתכנס במידה שווה ב-$(0,R)$ אז הוא מתכנס ב-$x=R$.' },
          ],
        },
      },
      {
        id: 'ג11',
        number: 11,
        type: 'compute',
        closed: 'american',
        topic: 'ftoc',
        topics: ['derivatives'],
        points: 5,
        summary:
          '$F(x)=\\int_0^{x^2-1}\\arctan t\\,dt$ ב-$[-\\pi,\\pi]$: מספר נקודות הקיצון המקומי',
        wording: {
          text: 'בקטע $[-\\pi,\\pi]$ לפונקציה $F(x)=\\int_0^{x^2-1}\\arctan(t)\\,dt$:',
          parts: [
            { id: 'א', text: 'אין אף נקודת קיצון מקומי.' },
            { id: 'ב', text: 'יש נקודת קיצון מקומי אחת ויחידה.' },
            { id: 'ג', text: 'יש בדיוק שתי נקודות קיצון מקומי.' },
            { id: 'ד', text: 'יש בדיוק שלוש נקודות קיצון מקומי.' },
          ],
        },
      },
      {
        id: 'ג12',
        number: 12,
        type: 'counterexample',
        closed: 'american',
        topic: 'func_sequences',
        points: 5,
        summary:
          '$f_n\\to f$ נקודתית, $f=\\cos x$ ל-$x\\ge0$ ו-$-\\cos x$ ל-$x<0$: מה נכון (אינטגרלים, במ"ש, גזירות, רציפות)',
        wording: {
          text: 'תהי $(f_n)_{n=1}^{\\infty}$ סדרת פונקציות ב-$\\mathbb{R}$ המתכנסת נקודתית לפונקציה $f(x)=\\begin{cases}\\cos x & x\\ge0\\\\ -\\cos x & x<0\\end{cases}$. אזי',
          parts: [
            {
              id: 'א',
              text: 'אם כל $f_n$ אינטגרבילית אז $\\lim_{n\\to\\infty}\\int_{-1}^1f_n(x)\\,dx=0$.',
            },
            {
              id: 'ב',
              text: 'יתכן שכל $f_n$ רציפה ושההתכנסות היא במידה שווה ב-$(-\\infty,\\varepsilon]$ לכל $\\varepsilon>0$.',
            },
            { id: 'ג', text: 'אם כל $f_n$ גזירה, אז ההתכנסות היא לא במידה שווה ב-$[-1,1]$.' },
            { id: 'ד', text: 'בהכרח $f_n$ לא רציפה עבור $n$ מספיק גדול.' },
          ],
        },
      },
    ],
  },
  {
    code: '2009s_א_I',
    source: '80132_2009_2_1_1',
    year: 2009,
    moed: 'א',
    semester: 'spring',
    date: '07.07.09',
    lecturers: ['ד"ר נעם ברגר', 'מר איתמר צביק'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 25,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 40,
        choose: 2,
        from: ['ב3', 'ב4', 'ב5'],
        note: "ענו על 2 מתוך 3 — 20 נק' לשאלה",
      },
      {
        name: 'פרק ג',
        points: 35,
        from: ['ג6', 'ג7', 'ג8', 'ג9', 'ג10', 'ג11', 'ג12'],
        note: "רב-ברירה: ענו על כל השאלות — 5 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        type: 'proof_theorem',
        topic: 'func_sequences',
        points: 25,
        summary: '$f_n$ רציפות על $[a,b]$ ו-$f_n\\to f$ במ"ש ⟹ $f$ רציפה',
        wording: {
          text: 'יהיו $f_n:[a,b]\\to\\mathbb{R}$ פונקציות רציפות בקטע $[a,b]$. בנוסף נניח שהסדרה $(f_n)$ מתכנסת במידה שווה לפונקציה $f$ באותו קטע. הוכיחו ש-$f$ רציפה בקטע $[a,b]$.',
        },
      },
      {
        id: 'א2',
        number: 2,
        type: 'proof_theorem',
        topic: 'series_alt',
        points: 25,
        summary:
          '$a_n$ חיובית יורדת לאפס ⟹ $\\sum(-1)^na_n$ מתכנס וסכומו $S$ מקיים $a_0-a_1\\le S\\le a_0$ (לייבניץ)',
        wording: {
          text: 'תהי $(a_n)_{n=0}^{\\infty}$ סדרה ב-$\\mathbb{R}$, חיובית ומונוטונית יורדת לאפס. הוכיחו כי הטור $\\sum_{n=0}^{\\infty}(-1)^na_n$ מתכנס וסכומו $S$ מקיים $a_0-a_1\\le S\\le a_0$.',
        },
      },
      {
        id: 'ב3',
        number: 3,
        points: 20,
        summary:
          '$f(x,y)=g(x)+h(y)$: א. $g,h$ רציפות ⟹ $f$ רציפה · ב. $g,h$ גזירות ⟹ $f$ דיפרנציאבילית',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'multivariable',
            summary: '$g,h$ רציפות ⟹ $f$ רציפה',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'multivariable',
            summary: '$g,h$ גזירות ⟹ $f$ דיפרנציאבילית',
          },
        ],
        wording: {
          text: 'יהיו $h$ ו-$g$ פונקציות מ-$\\mathbb{R}$ ל-$\\mathbb{R}$, ותהי $f:\\mathbb{R}^2\\to\\mathbb{R}$ הפונקציה המוגדרת על ידי $f(x,y)=g(x)+h(y)$.',
          parts: [
            { id: 'א', text: 'הוכיחו שאם $h$ ו-$g$ רציפות בכל נקודה אז $f$ רציפה בכל נקודה.' },
            {
              id: 'ב',
              text: 'הוכיחו שאם $h$ ו-$g$ גזירות בכל נקודה אז $f$ גזירה (דיפרנציאבילית) בכל נקודה.',
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        topics: ['riemann_int'],
        points: 20,
        summary:
          'א. פונקציה קדומה ל-$\\frac{-2x+2}{x^2+6x+13}$ עם $F(-1)=-3\\ln2$ · ב. $\\frac{2}{3\\pi}\\le\\int_{2\\pi}^{3\\pi}\\frac{\\sin x}{x}dx\\le\\frac1\\pi$ (בלי פונקציה קדומה)',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'integration_techniques',
            summary: 'פונקציה קדומה ל-$\\frac{-2x+2}{x^2+6x+13}$ עם $F(-1)=-3\\ln2$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'riemann_int',
            summary:
              '$\\frac{2}{3\\pi}\\le\\int_{2\\pi}^{3\\pi}\\frac{\\sin x}{x}dx\\le\\frac1\\pi$ (בלי פונקציה קדומה)',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $f(x)=\\frac{-2x+2}{x^2+6x+13}$. מצאו פונקציה קדומה $F$ ל-$f$ כך ש-$F(-1)=-3\\ln2$.',
            },
            {
              id: 'ב',
              text: 'הראו ש-$\\frac{2}{3\\pi}\\le\\int_{2\\pi}^{3\\pi}\\frac{\\sin x}{x}\\,dx\\le\\frac{1}{\\pi}$. הערה: מומלץ לא לנסות לחשב את האינטגרל באמצעות פונקציה קדומה.',
            },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        type: 'compute',
        topic: 'power_series',
        points: 20,
        summary: 'רדיוס ותחום ההתכנסות של $\\sum\\frac{\\ln n}{\\sqrt{n^3-n+1}}x^n$',
        wording: {
          text: 'מצאו את רדיוס ההתכנסות ואת תחום ההתכנסות של טור החזקות $\\sum_{n=1}^{\\infty}\\frac{\\ln n}{\\sqrt{n^3-n+1}}x^n$.',
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        closed: 'american',
        topic: 'improper_int',
        points: 5,
        summary:
          '$f$ רציפה על $[0,\\infty)$: מה גורר התכנסות $\\int_0^\\infty f^2$ ($\\int f$ מתכנס וקיים $\\lim f$; $\\int f^3$; $f\\ge0$ יורדת; $\\int|f|$ ו-$\\int f^4$)',
        wording: {
          text: 'תהי $f:[0,\\infty)\\to\\mathbb{R}$ פונקציה רציפה. איזה מההיגדים הבאים גורר בהכרח שהאינטגרל $\\int_0^{\\infty}f^2(x)\\,dx$ מתכנס?',
          parts: [
            {
              id: 'א',
              text: '$\\int_0^{\\infty}f(x)\\,dx$ מתכנס וקיים הגבול $\\lim_{x\\to\\infty}f(x)$ ב-$\\mathbb{R}$.',
            },
            { id: 'ב', text: '$\\int_0^{\\infty}f^3(x)\\,dx$ מתכנס' },
            { id: 'ג', text: '$0\\le f$ ומונוטונית יורדת במובן החזק (יורדת ממש).' },
            {
              id: 'ד',
              text: '$\\int_0^{\\infty}|f(x)|\\,dx$ ו-$\\int_0^{\\infty}f^4(x)\\,dx$ מתכנסים.',
            },
          ],
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'compute',
        closed: 'american',
        topic: 'taylor',
        points: 5,
        summary: '$\\cos x=\\sum a_n(x-\\pi)^n$: מהו $a_2$',
        wording: {
          text: 'נרשום $\\cos x=\\sum_{n=0}^{\\infty}a_n(x-\\pi)^n$. מה הוא ערכו של $a_2$?',
          parts: [
            { id: 'א', text: '$1/2$' },
            { id: 'ב', text: '$0$' },
            { id: 'ג', text: '$-1/2$' },
            { id: 'ד', text: '$-1$' },
          ],
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'compute',
        closed: 'american',
        topic: 'improper_int',
        points: 5,
        summary: '$\\int_{-\\infty}^\\infty e^{-|x|}dx$',
        wording: {
          text: 'למה שווה $\\int_{-\\infty}^{\\infty}e^{-|x|}\\,dx$?',
          parts: [
            { id: 'א', text: 'האינטגרל איננו מתכנס.' },
            { id: 'ב', text: '$1$' },
            { id: 'ג', text: '$2$' },
            { id: 'ד', text: '$3$' },
          ],
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        closed: 'american',
        topic: 'series_basic',
        topics: ['series_alt'],
        points: 5,
        summary: '$\\sum a_n$ מתכנס: מה נכון בהכרח על $\\sum a_na_{n+1}$ ו-$\\sum(-1)^na_na_{n+1}$',
        wording: {
          text: 'יהי $\\sum_{n=1}^{\\infty}a_n$ טור מתכנס. איזה מההיגדים הבאים נכון בהכרח?',
          parts: [
            { id: 'א', text: '$\\sum_{n=1}^{\\infty}a_na_{n+1}$ אף פעם לא מתכנס בהחלט.' },
            {
              id: 'ב',
              text: 'אם $\\lim_{n\\to\\infty}a_n^2=0$ אז $\\sum_{n=1}^{\\infty}a_na_{n+1}$ מתכנס.',
            },
            { id: 'ג', text: '$\\sum_{n=1}^{\\infty}(-1)^na_na_{n+1}$ מתכנס.' },
            {
              id: 'ד',
              text: 'אם $\\sum_{n=1}^{\\infty}a_n$ טור מתכנס בהחלט אז $\\sum_{n=1}^{\\infty}a_na_{n+1}$ מתכנס בהחלט.',
            },
          ],
        },
      },
      {
        id: 'ג10',
        number: 10,
        type: 'counterexample',
        closed: 'american',
        topic: 'multivariable',
        points: 5,
        summary:
          '$g=(x^2+y^2)\\sin\\frac{1}{x^2+y^2}$, $g(0)=0$: רציפות, נגזרות חלקיות ודיפרנציאביליות בראשית',
        wording: {
          text: 'נגדיר $g:\\mathbb{R}^2\\to\\mathbb{R}$ ע"י $0$ בראשית ו-$g(x,y)=(x^2+y^2)\\sin\\left(\\frac{1}{x^2+y^2}\\right)$ בכל נקודה אחרת. איזה מההיגדים הבאים נכון?',
          parts: [
            { id: 'א', text: '$g$ איננה רציפה בראשית.' },
            { id: 'ב', text: 'ל-$g$ נגזרות חלקיות רציפות בראשית.' },
            { id: 'ג', text: '$g$ גזירה בראשית, אך נגזרותיה החלקיות אינן רציפות שם.' },
            { id: 'ד', text: '$g$ רציפה ובעלת נגזרות חלקיות בראשית, אולם אינה דיפרנציאבילית שם.' },
          ],
        },
      },
      {
        id: 'ג11',
        number: 11,
        type: 'counterexample',
        closed: 'american',
        topic: 'func_sequences',
        points: 5,
        summary: '$f_n(x)=e^{-(x-n)^2}$: איפה ההתכנסות במ"ש',
        wording: {
          text: 'נגדיר את סדרת הפונקציות $f_n(x)=e^{-(x-n)^2}$. איזה מההיגדים הבאים נכון?',
          parts: [
            { id: 'א', text: 'הסדרה מתכנסת במידה שווה ב-$\\mathbb{R}$.' },
            {
              id: 'ב',
              text: 'הסדרה $(f_n)$ מתכנסת לכל $x\\in\\mathbb{R}$, אך לא מתכנסת במידה שווה באף קטע פתוח.',
            },
            {
              id: 'ג',
              text: 'הסדרה מתכנסת במידה שווה בכל קטע חסום ופתוח המוכל ב-$\\mathbb{R}$ אך איננה מתכנסת במידה שווה בכל $\\mathbb{R}$.',
            },
            {
              id: 'ד',
              text: 'הסדרה מתכנסת במידה שווה בכל קרן מהצורה $[a,\\infty)$ המוכלת ב-$\\mathbb{R}$ אך איננה מתכנסת במידה שווה בכל $\\mathbb{R}$.',
            },
          ],
        },
      },
      {
        id: 'ג12',
        number: 12,
        type: 'counterexample',
        closed: 'american',
        topic: 'riemann_sums',
        points: 5,
        summary: '$f$ רציפה על $[0,1]$: איזה ביטוי שווה ל-$\\int_0^1f$ (סכומי רימן)',
        wording: {
          text: 'תהי $f:[0,1]\\to\\mathbb{R}$ פונקציה רציפה. איזה מהביטויים הבאים מתאר את $\\int_0^1f(x)\\,dx$?',
          parts: [
            { id: 'א', text: '$\\lim_{n\\to\\infty}\\sum_{k=1}^{n}f\\left(\\frac{k}{n}\\right)$' },
            {
              id: 'ב',
              text: '$\\lim_{n\\to\\infty}\\sum_{k=1}^{n}\\frac{1}{n}f\\left(\\frac{k^2}{n^2}\\right)$',
            },
            {
              id: 'ג',
              text: '$\\lim_{n\\to\\infty}\\sum_{k=1}^{n}\\frac{1}{k}f\\left(\\frac{k}{n}\\right)$',
            },
            {
              id: 'ד',
              text: '$\\lim_{n\\to\\infty}\\sum_{k=1}^{n}\\frac{1}{n}f\\left(\\frac{2k-1}{2n}\\right)$',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2009s_ב_I',
    source: '80132_2009_2_2_1',
    year: 2009,
    moed: 'ב',
    semester: 'spring',
    date: '03.09.09',
    lecturers: ['ד"ר נעם ברגר', 'מר איתמר צביק'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 25,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 40,
        choose: 2,
        from: ['ב3', 'ב4', 'ב5'],
        note: "ענו על 2 מתוך 3 — 20 נק' לשאלה",
      },
      {
        name: 'פרק ג',
        points: 35,
        from: ['ג6', 'ג7', 'ג8', 'ג9', 'ג10', 'ג11', 'ג12'],
        note: "רב-ברירה: ענו על כל השאלות — 5 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        points: 25,
        summary:
          '$f$ חסומה ואינטגרבילית, $F(t)=\\int_a^tf$: א. $F$ רציפה ב-$[a,b]$ · ב. $f$ רציפה ב-$x_0$ ⟹ $F$ גזירה ב-$x_0$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'ftoc',
            summary: '$F$ רציפה ב-$[a,b]$',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'ftoc',
            summary: '$f$ רציפה ב-$x_0$ ⟹ $F$ גזירה ב-$x_0$',
          },
        ],
        wording: {
          text: 'תהי $f$ פונקציה חסומה ואינטגרבילית בקטע $[a,b]$. נגדיר $F:[a,b]\\to\\mathbb{R}$ על ידי $F(t)=\\int_a^xf(t)\\,dt$.',
          parts: [
            { id: 'א', text: 'הוכיחו ש-$F$ רציפה בקטע $[a,b]$.' },
            { id: 'ב', text: 'הוכיחו שאם $f$ רציפה בנקודה $x_0\\in(a,b)$ אז $F$ גזירה ב-$x_0$.' },
          ],
        },
      },
      {
        id: 'א2',
        number: 2,
        type: 'proof_theorem',
        topic: 'multivariable',
        points: 25,
        summary: 'נגזרות חלקיות רציפות בסביבה של $(a,b)$ ⟹ $f$ דיפרנציאבילית ב-$(a,b)$',
        wording: {
          text: 'תהי $f:U\\subset\\mathbb{R}^2\\to\\mathbb{R}$ בעלת נגזרות חלקיות רציפות בסביבה פתוחה של הנקודה $(a,b)\\in U$. הוכיחו כי $f$ דיפרנציאבילית ב-$(a,b)$.',
        },
      },
      {
        id: 'ב3',
        number: 3,
        points: 20,
        summary:
          '$f=\\frac{x^5y^3}{x^4+y^2}$, $f(0,0)=0$: א. נקודות דיפרנציאביליות · ב. נגזרת כיוונית בכיוון $(0.8,-0.6)$ · ג. הראשית אינה קיצון מקומי (בלי משפט המיון)',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'multivariable',
            summary: 'נקודות דיפרנציאביליות',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'multivariable',
            summary: 'נגזרת כיוונית בכיוון $(0.8,-0.6)$',
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'multivariable',
            summary: 'הראשית אינה קיצון מקומי (בלי משפט המיון)',
          },
        ],
        wording: {
          text: 'תהי $f:\\mathbb{R}^2\\to\\mathbb{R}$ מוגדרת על ידי $f(x,y)=\\begin{cases}\\frac{x^5y^3}{x^4+y^2}; & (x,y)\\neq(0,0)\\\\ 0; & x=0=y\\end{cases}$.',
          parts: [
            { id: 'א', text: 'מצאו את כל הנקודות בהן $f$ דיפרנציאבילית.' },
            {
              id: 'ב',
              text: 'חשבו את הנגזרת הכיוונית של $f$ בכיוון הווקטור $\\vec{u}=\\begin{bmatrix}0.8\\\\-0.6\\end{bmatrix}$ בכל נקודה.',
            },
            {
              id: 'ג',
              text: 'הראו ללא שימוש במשפט המיון שהראשית איננה נקודת מקסימום מקומי ואיננה נקודת מינימום מקומי.',
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        topics: ['integration_techniques'],
        points: 20,
        summary:
          'א. ערכי $a,b$ שעבורם $\\frac1{1^b}+\\frac1{2^b}+\\frac a{3^b}+\\cdots$ (כל שלישי מוכפל ב-$a$) מתכנס · ב. חשבו $\\int_0^1\\ln(1+x^2)dx$',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'series_alt',
            summary:
              'ערכי $a,b$ שעבורם $\\frac1{1^b}+\\frac1{2^b}+\\frac a{3^b}+\\cdots$ (כל שלישי מוכפל ב-$a$) מתכנס',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'integration_techniques',
            summary: 'חשבו $\\int_0^1\\ln(1+x^2)dx$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'מצאו את כל הערכים של $a,b\\in\\mathbb{R}$ עבורם הטור $\\frac{1}{1^b}+\\frac{1}{2^b}+\\frac{a}{3^b}+\\cdots+\\frac{1}{(3k-2)^b}+\\frac{1}{(3k-1)^b}+\\frac{a}{(3k)^b}+\\cdots$ מתכנס.',
            },
            { id: 'ב', text: 'חשבו את $\\int_0^1\\ln(1+x^2)\\,dx$.' },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        points: 20,
        summary:
          'א. ערכי $x$ שבהם $(\\sin x)^n-(\\sin x)^{2n}$ מתכנסת נקודתית · ב. האם $x^n-x^{2n}$ מתכנסת במ"ש ב-$[0,1]$ · ג. האם $(\\sin x)^n-(\\sin x)^{2n}$ מתכנסת במ"ש ב-$[\\pi/4,3\\pi/4]$',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'func_sequences',
            summary: 'ערכי $x$ שבהם $(\\sin x)^n-(\\sin x)^{2n}$ מתכנסת נקודתית',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'func_sequences',
            summary: 'האם $x^n-x^{2n}$ מתכנסת במ"ש ב-$[0,1]$',
          },
          {
            id: 'ג',
            type: 'counterexample',
            topic: 'func_sequences',
            summary: 'האם $(\\sin x)^n-(\\sin x)^{2n}$ מתכנסת במ"ש ב-$[\\pi/4,3\\pi/4]$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'מצאו את כל הערכים של $x\\in\\mathbb{R}$ עבורם סדרת הפונקציות $\\left((\\sin x)^n-(\\sin x)^{2n}\\right)_{n=1}^{\\infty}$ מתכנסת נקודתית.',
            },
            {
              id: 'ב',
              text: 'האם סדרת הפונקציות $(x^n-x^{2n})_{n=1}^{\\infty}$ מתכנסת במידה שווה ב-$[0,1]$?',
            },
            {
              id: 'ג',
              text: 'האם הסדרה $\\left((\\sin x)^n-(\\sin x)^{2n}\\right)_{n=1}^{\\infty}$ מתכנסת במידה שווה ב-$\\left[\\frac{\\pi}{4},\\frac{3\\pi}{4}\\right]$?',
            },
          ],
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        closed: 'american',
        topic: 'riemann_int',
        points: 5,
        summary:
          '$h=g\\circ f$, $f:[0,1]\\to[2,3]$: מתי $h$ אינטגרבילית בהכרח (מונוטונית, רציפה, אינטגרבילית)',
        wording: {
          text: 'יהיו $f:[0,1]\\to[2,3]$ ו-$g:[2,3]\\to\\mathbb{R}$. תהי $h:[0,1]\\to\\mathbb{R}$ מוגדרת על ידי $h(x)=g(f(x))$. איזה מההיגדים הבאים בהכרח נכון?',
          parts: [
            { id: 'א', text: 'אם $g$ מונוטונית ו-$f$ אינטגרבילית אז $h$ אינטגרבילית.' },
            { id: 'ב', text: 'אם $f$ אינטגרבילית ו-$g$ רציפה אז $h$ אינטגרבילית.' },
            { id: 'ג', text: 'אם $f$ רציפה ו-$g$ אינטגרבילית אז $h$ אינטגרבילית.' },
            { id: 'ד', text: 'אם $g$ אינטגרבילית ו-$f$ מונוטונית אז $h$ אינטגרבילית.' },
          ],
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'compute',
        closed: 'american',
        topic: 'power_series',
        points: 5,
        summary:
          'רדיוסי ההתכנסות של $\\sum a_nx^n$ ו-$\\sum b_nx^n$ הם 1 ו-2: הרדיוס של $\\sum(a_n+b_n)x^n$',
        wording: {
          text: 'רדיוס ההתכנסות של $\\sum_{n=0}^{\\infty}a_nx^n$ הוא $1$ ורדיוס ההתכנסות של $\\sum_{n=0}^{\\infty}b_nx^n$ הוא $2$. מהו רדיוס ההתכנסות של $\\sum_{n=0}^{\\infty}(a_n+b_n)x^n$?',
          parts: [
            { id: 'א', text: 'אי אפשר לדעת מהנתונים.' },
            { id: 'ב', text: '$1$' },
            { id: 'ג', text: '$3/2$' },
            { id: 'ד', text: '$2$' },
          ],
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'counterexample',
        closed: 'american',
        topic: 'func_sequences',
        points: 5,
        summary:
          '$f_n\\to f$ במ"ש ב-$[0,1]$: מה אינו נכון בהכרח (חסומה, רציפה, גזירה, אינטגרבילית)',
        wording: {
          text: 'תהי $(f_n)_{n=1}^{\\infty}$ סדרה של פונקציות מ-$[0,1]$ ל-$\\mathbb{R}$. נניח שהסדרה מתכנסת במידה שווה ב-$[0,1]$ לפונקציה $f$. איזה מההיגדים הבאים איננו בהכרח נכון?',
          parts: [
            { id: 'א', text: 'אם $f_n$ חסומה לכל $n\\in\\mathbb{N}$ אז $f$ חסומה.' },
            { id: 'ב', text: 'אם $f_n$ רציפה לכל $n\\in\\mathbb{N}$ אז $f$ רציפה.' },
            { id: 'ג', text: 'אם $f_n$ גזירה לכל $n\\in\\mathbb{N}$ אז $f$ גזירה.' },
            {
              id: 'ד',
              text: 'אם $f_n$ אינטגרבילית ב-$[0,1]$ לכל $n\\in\\mathbb{N}$ אז $f$ אינטגרבילית ב-$[0,1]$.',
            },
          ],
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        closed: 'american',
        topic: 'power_series',
        points: 5,
        summary: '$A(x)=\\sum a_nx^n$: איזה תרחיש אינו אפשרי (התכנסות ב-1, ב-2, ב-$x>1$)',
        wording: {
          text: 'יהי $A(x)=\\sum_{n=0}^{\\infty}a_nx^n$. איזה מהתרחישים הבאים איננו אפשרי?',
          parts: [
            { id: 'א', text: '$A(1)$ מתכנס, $A(x)$ מתכנס עבור $1<x$.' },
            { id: 'ב', text: '$A(1)$ מתכנס, $A(2)$ מתבדר.' },
            { id: 'ג', text: '$A(x)$ מתכנס עבור $-1<x<1$, $A(1)$ מתבדר.' },
            { id: 'ד', text: '$A(x)$ מתכנס עבור $1<x$, $A(1)$ מתבדר.' },
          ],
        },
      },
      {
        id: 'ג10',
        number: 10,
        type: 'counterexample',
        closed: 'american',
        topic: 'multivariable',
        points: 5,
        summary: '$g$ דיפרנציאבילית עם $\\|\\nabla g\\|<1$: מה אינו נכון בהכרח',
        wording: {
          text: 'תהי $g:\\mathbb{R}^2\\to\\mathbb{R}$ פונקציה דיפרנציאבילית עם התכונה שלכל $z=(x,y)\\in\\mathbb{R}^2$ מתקיים $\\|\\nabla g(x,y)\\|<1$. איזה מההיגדים הבאים איננו בהכרח נכון?',
          parts: [
            {
              id: 'א',
              text: 'לכל $z\\in\\mathbb{R}^2$ קיים כיוון $\\vec{u}$ עבורו $D_{\\vec{u}}g(z)=0$.',
            },
            {
              id: 'ב',
              text: 'לכל שתי נקודות $z_1\\neq z_2\\in\\mathbb{R}^2$ מתקיים $|g(z_1)-g(z_2)|\\le\\|z_1-z_2\\|$.',
            },
            {
              id: 'ג',
              text: 'לכל נקודה $z\\in\\mathbb{R}^2$ ולכל כיוון $\\vec{u}$ מתקיים $|D_{\\vec{u}}g(z)|<1$.',
            },
            {
              id: 'ד',
              text: 'לכל שתי נקודות $z_1,z_2\\in\\mathbb{R}^2$, אם $g(z_1)=g(z_2)$. אז קיימת $z_3\\in\\mathbb{R}^2$ בקטע הישר שביניהן כך ש-$\\nabla g(z_3)=0$.',
            },
          ],
        },
      },
      {
        id: 'ג11',
        number: 11,
        type: 'counterexample',
        closed: 'american',
        topic: 'improper_int',
        points: 5,
        summary:
          '$\\int_0^{\\pi/2}\\frac{x^\\alpha}{(\\sin x)^\\beta}dx$: ההתכנסות תלויה רק ב-? ($\\beta$, $\\alpha-\\beta$, $\\alpha+\\beta$, $\\alpha$)',
        wording: {
          text: 'נתבונן באינטגרל הלא אמיתי $\\int_0^{\\frac{\\pi}{2}}\\frac{x^{\\alpha}}{(\\sin x)^{\\beta}}\\,dx$ ($\\alpha,\\beta$ פרמטרים ממשיים חיוביים). איזה מההיגדים הבאים נכון?',
          parts: [
            { id: 'א', text: 'התכנסות האינטגרל תלויה רק ב-$\\beta$.' },
            { id: 'ב', text: 'התכנסות האינטגרל תלויה רק ב-$\\alpha-\\beta$.' },
            { id: 'ג', text: 'התכנסות האינטגרל תלויה רק ב-$\\alpha+\\beta$.' },
            { id: 'ד', text: 'התכנסות האינטגרל תלויה רק ב-$\\alpha$.' },
          ],
        },
      },
      {
        id: 'ג12',
        number: 12,
        type: 'counterexample',
        closed: 'american',
        topic: 'riemann_int',
        topics: ['integration_techniques'],
        points: 5,
        summary: '$g(x)=f(cx)$, $I=\\int_{ca}^{cb}f$: הקשר בין $I$ ל-$\\int_a^bg$ (הצבה)',
        wording: {
          text: 'יהיו $a,b,c\\in\\mathbb{R}$ כך ש-$a<b$ ו-$0<c$. תהי $f:[ca,cb]\\to\\mathbb{R}$ פונקציה אינטגרבילית. נסמן $I=\\int_{ca}^{cb}f(x)\\,dx$ ותהי $g(x)=f(cx)$. איזה מההיגדים הבאים נכון?',
          parts: [
            { id: 'א', text: 'אי אפשר לקבוע אם $g$ אינטגרבילית ב-$[a,b]$.' },
            { id: 'ב', text: '$g$ אינטגרבילית ב-$[a,b]$ ו-$I=\\int_a^bg(x)\\,dx$.' },
            { id: 'ג', text: '$g$ אינטגרבילית ב-$[a,b]$ ו-$cI=\\int_a^bg(x)\\,dx$.' },
            { id: 'ד', text: '$g$ אינטגרבילית ב-$[a,b]$ ו-$\\frac{I}{c}=\\int_a^bg(x)\\,dx$.' },
          ],
        },
      },
    ],
  },
  {
    code: '2010s_א_I',
    source: '80132_2010_2_1_1',
    year: 2010,
    moed: 'א',
    semester: 'spring',
    date: '30.06.10',
    lecturers: ["פרופ' מתניה בן-ארצי", 'מר איתמר צביק'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל השאלות',
        points: 100,
        choose: 4,
        from: ['1', '2', '3', '4', '5', '6'],
        note: "ענו על 4 מתוך 6 — 25 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        points: 25,
        summary:
          "א. המשפט היסודי: $f$ רציפה בקטע פתוח ⟹ $F(x)=\\int_a^xf\\in C^1$ ו-$F'=f$ · ב. $f$ רציפה ו-$\\int_{-x}^xf=0$ לכל $x$ ⟹ $f$ אי-זוגית",
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'ftoc',
            points: 15,
            summary: "המשפט היסודי: $f$ רציפה בקטע פתוח ⟹ $F(x)=\\int_a^xf\\in C^1$ ו-$F'=f$",
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'ftoc',
            points: 10,
            summary: '$f$ רציפה ו-$\\int_{-x}^xf=0$ לכל $x$ ⟹ $f$ אי-זוגית',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: "תהי $f\\in C(I)$ פונקציה רציפה בקטע פתוח $I$ ותהי $a\\in I$. לכל $x\\in I$ נגדיר $F(x)=\\int_a^xf(t)\\,dt$. הוכיחו את המשפט היסודי של החשבון האינפיניטסימאלי: $F\\in C^1(I)$ (כלומר $F$ גזירה ברציפות) ולכל $x\\in I$ מתקיים: $F'(x)=f(x)$. (ניתן להשתמש בטענות בדבר אדיטיביות האינטגרל ביחס לאינטרוול האינטגרציה, תוך ציטוט מדויק!).",
            },
            {
              id: 'ב',
              text: 'תהי $f\\in C(\\mathbb{R})$ ונניח כי $\\int_{-x}^xf(t)\\,dt=0$ לכל $x\\in\\mathbb{R}$. הוכיחו כי $f$ היא אי-זוגית, כלומר: $f(x)=-f(-x)$ לכל $x\\in\\mathbb{R}$.',
            },
          ],
        },
      },
      {
        id: '2',
        number: 2,
        points: 25,
        summary:
          'א. הגדרת אינטגרביליות והוכחת התנאי: לכל $\\varepsilon$ חלוקה עם $\\sum(\\sup f-\\inf f)\\Delta x_k<\\varepsilon$ · ב. $f(p/q)=e^{1/q}-1$, $f=0$ באי-רציונליים: אינטגרבילית ב-$[0,1]$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'riemann_int',
            points: 15,
            summary:
              'הגדרת אינטגרביליות והוכחת התנאי: לכל $\\varepsilon$ חלוקה עם $\\sum(\\sup f-\\inf f)\\Delta x_k<\\varepsilon$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'riemann_int',
            points: 10,
            summary: '$f(p/q)=e^{1/q}-1$, $f=0$ באי-רציונליים: אינטגרבילית ב-$[0,1]$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $f$ פונקציה חסומה בקטע הסגור $[a,b]$. הגדירו את המושג "$f$ אינטגרבילית בקטע $[a,b]$" והשתמשו בהגדרה זאת על-מנת להוכיח כי תנאי מספיק לאינטגרביליות הוא שלכל $\\varepsilon>0$ קיימת חלוקה של הקטע $x_0=a<x_1<\\ldots<x_n=b$ כך ש-$\\sum_{k=1}^{n}\\left(\\sup_{[x_{k-1},x_k]}f-\\inf_{[x_{k-1},x_k]}f\\right)(x_k-x_{k-1})<\\varepsilon$.',
            },
            {
              id: 'ב',
              text: 'נגדיר פונקציה $f$ בקטע $[0,1]$ על-ידי: $f(x)=0$ אם $x\\in\\mathbb{R}\\setminus\\mathbb{Q}$, ו-$f(x)=e^{\\frac{1}{q}}-1$ אם $x=\\frac{p}{q}$ (שבר מצומצם, reduced). השתמשו בתנאי שבסעיף הקודם על מנת להוכיח כי $f$ אינטגרבילית בקטע $[0,1]$.',
            },
          ],
        },
      },
      {
        id: '3',
        number: 3,
        points: 25,
        summary:
          'פולינומים: א. $p(x)=\\sum\\frac{p^{(k)}(0)}{k!}x^k$ בלי משפט טיילור · ב. שני פולינומים שווים בכל $x$ ⟹ אותם מקדמים · ג. $p(2x+1)=p(x^2)$ לכל $x$ ⟹ $p$ קבוע',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'taylor',
            points: 5,
            summary: '$p(x)=\\sum\\frac{p^{(k)}(0)}{k!}x^k$ בלי משפט טיילור',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'taylor',
            points: 10,
            summary: 'שני פולינומים שווים בכל $x$ ⟹ אותם מקדמים',
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'taylor',
            points: 10,
            summary: '$p(2x+1)=p(x^2)$ לכל $x$ ⟹ $p$ קבוע',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $p$ פולינום מדרגה קטנה או שווה $n$. הוכיחו כי $p(x)=\\sum_{k=0}^{n}\\frac{p^{(k)}(0)}{k!}x^k$ (אין להסתמך כמובן על משפט טיילור).',
            },
            {
              id: 'ב',
              text: 'הוכיחו כי אם $p(x)=\\sum_{k=0}^{n}a_kx^k$ ו-$q(x)=\\sum_{k=0}^{m}b_kx^k$ הם שני פולינומים המקיימים $p(x)=q(x)\\ \\ \\forall x\\in\\mathbb{R}$, אזי $m=n$ ו-$a_k=b_k$ עבור $k=0,1,2,\\ldots,n$.',
            },
            {
              id: 'ג',
              text: 'יהי $p$ פולינום המקיים $p(2x+1)=p(x^2)$ לכל $x\\in\\mathbb{R}$. הוכיחו כי $p$ הוא קבוע.',
            },
          ],
        },
      },
      {
        id: '4',
        number: 4,
        topics: ['func_series'],
        points: 25,
        summary:
          'א. גבול במ"ש של רציפות הוא רציף · ב. טור במ"ש של רציפות רציף · ג. $g_k=\\frac{x^2}{(1+x^2)^k}$: $\\sum g_k$ במ"ש ב-$[a,\\infty)$ ולא ב-$[-a,a]$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'func_sequences',
            points: 10,
            summary: 'גבול במ"ש של רציפות הוא רציף',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'func_series',
            points: 5,
            summary: 'טור במ"ש של רציפות רציף',
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'func_series',
            points: 10,
            summary:
              '$g_k=\\frac{x^2}{(1+x^2)^k}$: $\\sum g_k$ במ"ש ב-$[a,\\infty)$ ולא ב-$[-a,a]$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'נתונה סדרה $(s_n(x))_{n=1}^{\\infty}$ של פונקציות רציפות בקטע סגור $[a,b]$ המתכנסת שם במידה שווה לפונקציה $s(x)$. הוכיחו כי $s$ רציפה בקטע $[a,b]$.',
            },
            {
              id: 'ב',
              text: 'נתון טור $\\sum_{k=1}^{\\infty}f_k(x)$ של פונקציות רציפות בקטע סגור $[a,b]$ המתכנס שם במידה שווה לפונקציה $f$. הוכיחו כי $f$ רציפה בקטע $[a,b]$.',
            },
            {
              id: 'ג.i',
              text: 'נגדיר סדרה $(g_k(x))_{k=1}^{\\infty}$ של פונקציות ב-$\\mathbb{R}$ ע"י $g_k(x)=\\frac{x^2}{(1+x^2)^k}$. הוכיחו כי: הטור $\\sum_{k=1}^{\\infty}g_k(x)$ מתכנס במידה שווה בכל קרן $[a,\\infty)$, כאשר $a>0$.',
            },
            {
              id: 'ג.ii',
              text: 'הטור $\\sum_{k=1}^{\\infty}g_k(x)$ אינו מתכנס במידה שווה באף קטע מהצורה $[-a,a]$, עבור $a>0$.',
            },
          ],
        },
      },
      {
        id: '5',
        number: 5,
        topics: ['riemann_int'],
        points: 25,
        summary:
          "כלל הטרפז: $g$ הקו הישר בין $(a,f(a))$ ל-$(b,f(b))$: א. $\\int_a^bg=\\frac{f(a)+f(b)}2(b-a)$ ופירושו הגאומטרי · ב. $f\\in C^2$: $f(x)-g(x)=\\frac12f''(\\xi)(x-a)(x-b)$ · ג. $|\\int(f-g)|\\le\\frac1{12}M(b-a)^3$",
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'riemann_int',
            points: 5,
            summary: '$\\int_a^bg=\\frac{f(a)+f(b)}2(b-a)$ ופירושו הגאומטרי',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'taylor',
            points: 10,
            summary: "$f\\in C^2$: $f(x)-g(x)=\\frac12f''(\\xi)(x-a)(x-b)$",
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'taylor',
            points: 10,
            summary: '$|\\int(f-g)|\\le\\frac1{12}M(b-a)^3$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $f$ פונקציה אינטגרבילית בקטע $[a,b]$. נגדיר: $g(x)=\\frac{f(b)-f(a)}{b-a}(x-a)+f(a)$. הוכיחו כי: $\\int_a^bg(x)\\,dx=\\frac{f(a)+f(b)}{2}(b-a)$. מה הפירוש הגיאומטרי של השוויון הזה?',
            },
            {
              id: 'ב',
              text: "יהי $I$ קטע פתוח ותהי $f\\in C^2(I)$ (כלומר $f$ גזירה פעמיים ברציפות ב-$I$). יהי $[a,b]\\subseteq I$. הוכיחו כי לכל $x\\in[a,b]$ קיימת $\\xi_x\\in[a,b]$ כך ש-$f(x)-g(x)=\\frac{1}{2}f''(\\xi_x)(x-a)(x-b)$.",
            },
            {
              id: 'ג',
              text: "נסמן: $M=\\max\\{|f''(x)|;x\\in[a,b]\\}$. הוכיחו: $\\left|\\int_a^b(f(x)-g(x))\\,dx\\right|\\le\\frac{1}{12}M(b-a)^3$.",
            },
          ],
        },
      },
      {
        id: '6',
        number: 6,
        topics: ['power_series'],
        points: 25,
        summary:
          'א. מבחן M של ויירשטראס · ב. טור חזקות מתכנס ב-$t>0$ ⟹ במ"ש ב-$[-a,a]$ ל-$a<t$ · ג. הגדרת רדיוס התכנסות וחישובו ל-$\\sum\\frac{x^n}{n^2+2^n}$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'func_series',
            points: 10,
            summary: 'מבחן M של ויירשטראס',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'power_series',
            points: 10,
            summary: 'טור חזקות מתכנס ב-$t>0$ ⟹ במ"ש ב-$[-a,a]$ ל-$a<t$',
          },
          {
            id: 'ג',
            type: 'compute',
            topic: 'power_series',
            points: 5,
            summary: 'הגדרת רדיוס התכנסות וחישובו ל-$\\sum\\frac{x^n}{n^2+2^n}$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'נתון טור $\\sum_{k=1}^{\\infty}f_k(x)$ של פונקציות בקטע $[a,b]$. נניח כי קיימת סדרה של קבועים אי-שליליים $(M_k)_{k=1}^{\\infty}$ כך ש-$|f_k(x)|\\le M_k\\quad\\forall k\\in\\mathbb{N}\\quad\\forall x\\in[a,b]$ וכך ש-$\\sum_{k=1}^{\\infty}M_k$ מתכנס. הוכיחו: טור הפונקציות $\\sum_{k=1}^{\\infty}f_k(x)$ מתכנס במידה שווה בקטע $[a,b]$.',
            },
            {
              id: 'ב',
              text: 'יהי $\\sum_{n=0}^{\\infty}a_nx^n$ טור חזקות המתכנס בנקודה $t>0$. הוכיחו כי $\\sum_{n=0}^{\\infty}a_nx^n$ מתכנס במידה שווה בכל קטע סגור $[-a,a]$, עבור $0<a<t$.',
            },
            {
              id: 'ג',
              text: 'הגדירו את רדיוס ההתכנסות של טור חזקות $\\sum_{n=0}^{\\infty}a_nx^n$ וחשבו רדיוס זה עבור הטור $\\sum_{n=0}^{\\infty}\\frac{x^n}{n^2+2^n}$.',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2010s_ב_I',
    source: '80132_2010_2_2_1',
    year: 2010,
    moed: 'ב',
    semester: 'spring',
    date: '03.08.10',
    lecturers: ["פרופ' מתניה בן-ארצי", 'מר איתמר צביק'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל השאלות',
        points: 100,
        choose: 4,
        from: ['1', '2', '3', '4', '5', '6'],
        note: "ענו על 4 מתוך 6 — 25 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        points: 25,
        summary:
          'טורים חיוביים: א. $p<a_k/b_k^2<q$ ו-$\\sum b_k$ מתכנס ⟹ $\\sum a_k$ מתכנס · ב. האם ההיפך נכון · ג. האם $\\sum(e^{1-\\cos(1/k)}-1)$ מתכנס',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'series_pos',
            points: 10,
            summary: '$p<a_k/b_k^2<q$ ו-$\\sum b_k$ מתכנס ⟹ $\\sum a_k$ מתכנס',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'series_pos',
            points: 5,
            summary: 'האם ההיפך נכון',
          },
          {
            id: 'ג',
            type: 'counterexample',
            topic: 'series_pos',
            points: 10,
            summary: 'האם $\\sum(e^{1-\\cos(1/k)}-1)$ מתכנס',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $\\sum_{k=1}^{\\infty}a_k$ ו-$\\sum_{k=1}^{\\infty}b_k$ שני טורים בעלי איברים חיוביים (כלומר $a_k,b_k>0$, $k=1,2,3,\\ldots$) ונניח כי קיימים $p,q\\in\\mathbb{R}$ עם $0<p<q$ כך שלכל $k$ טבעי מתקיים: $p<\\frac{a_k}{b_k^2}<q$ (שימו לב שבמכנה יש ריבוע). הוכיחו: אם $\\sum_{k=1}^{\\infty}b_k$ מתכנס אזי גם $\\sum_{k=1}^{\\infty}a_k$ מתכנס.',
            },
            {
              id: 'ב',
              text: 'האם גם ההיפך נכון, כלומר, האם התכנסות הטור $\\sum_{k=1}^{\\infty}a_k$ גוררת את התכנסות הטור $\\sum_{k=1}^{\\infty}b_k$?',
            },
            {
              id: 'ג',
              text: 'האם הטור $\\sum_{k=1}^{\\infty}\\left(e^{1-\\cos(\\frac{1}{k})}-1\\right)$ מתכנס?',
            },
          ],
        },
      },
      {
        id: '2',
        number: 2,
        points: 25,
        summary:
          "שיטת ניוטון: א. $f\\in C^2$, $f(r)=0$, $f'(r),f''(r)>0$, $x_{n+1}=x_n-f(x_n)/f'(x_n)$: מ-$x_0$ קרוב מימין הסדרה יורדת ו-$x_n\\to r$ · ב. $x_{n+1}-r\\le M(x_n-r)^2$ · ג. $x_{n+1}=\\frac23x_n+\\frac r{3x_n^2}$ מתכנסת; מצאו גבול",
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'derivatives',
            points: 10,
            summary:
              "$f\\in C^2$, $f(r)=0$, $f'(r),f''(r)>0$, $x_{n+1}=x_n-f(x_n)/f'(x_n)$: מ-$x_0$ קרוב מימין הסדרה יורדת ו-$x_n\\to r$",
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'derivatives',
            points: 5,
            summary: '$x_{n+1}-r\\le M(x_n-r)^2$',
          },
          {
            id: 'ג',
            type: 'compute',
            topic: 'derivatives',
            points: 10,
            summary: '$x_{n+1}=\\frac23x_n+\\frac r{3x_n^2}$ מתכנסת; מצאו גבול',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: "תהי $f\\in C^2(I)$ פונקציה גזירה פעמיים ברציפות בקטע פתוח $I$. תהי $r\\in I$ כך שמתקיים בה: $f(r)=0$, $f'(r)>0$, $f''(r)>0$. לוקחים נקודה $r<x_0\\in I$ ומגדירים באופן רקורסיבי את הסדרה $(x_n)_{n=0}^{\\infty}$ על ידי: $x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}$, $n=0,1,2,\\ldots$. הוכיחו כי קיים $\\delta>0$ כך שאם $r<x_0<r+\\delta$ אזי: (i) כל איברי הסדרה $(x_n)_{n=0}^{\\infty}$ שייכים ל-$[x_0,x_0+\\delta)$ והסדרה $(x_n)_{n=0}^{\\infty}$ היא מונוטונית יורדת. (ii) $\\lim_{n\\to\\infty}x_n=r$.",
            },
            {
              id: 'ב',
              text: 'הוכיחו כי בתנאי הסעיף הקודם קיים $0<M\\in\\mathbb{R}$ כך ש-$x_{n+1}-r\\le M(x_n-r)^2\\quad\\forall n\\in\\mathbb{N}$.',
            },
            {
              id: 'ג',
              text: 'יהי $r>0$ ויהי $r<x_0$. נגדיר באופן רקורסיבי את הסדרה $x_{n+1}=\\frac{2}{3}x_n+\\frac{r}{3x_n^2}$, $n=0,1,2,\\ldots$. הוכיחו כי הסדרה $(x_n)_{n=0}^{\\infty}$ מתכנסת ומצאו את גבולה.',
            },
          ],
        },
      },
      {
        id: '3',
        number: 3,
        points: 25,
        summary:
          'א. $f$ רציפה חיובית יורדת ו-$\\int_1^\\infty f$ מתכנס ⟹ $\\int_1^\\infty f^2$ מתכנס · ב. דוגמה: $f>0$ רציפה, $\\int f$ מתכנס ו-$\\int f^2$ מתבדר · ג. $\\int_1^\\infty\\frac{\\sin x}x dx$ מתכנס',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'improper_int',
            points: 10,
            summary:
              '$f$ רציפה חיובית יורדת ו-$\\int_1^\\infty f$ מתכנס ⟹ $\\int_1^\\infty f^2$ מתכנס',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'improper_int',
            points: 5,
            summary: 'דוגמה: $f>0$ רציפה, $\\int f$ מתכנס ו-$\\int f^2$ מתבדר',
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'improper_int',
            points: 10,
            summary: '$\\int_1^\\infty\\frac{\\sin x}x dx$ מתכנס',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $f:[1,\\infty)\\to\\mathbb{R}$ פונקציה רציפה, מונוטונית יורדת וחיובית (כלומר: $f(x)>0\\ \\ \\forall x\\ge1$). הוכיחו כי אם האינטגרל הלא-אמיתי $\\int_1^{\\infty}f(x)\\,dx$ מתכנס אזי האינטגרל $\\int_1^{\\infty}(f(x))^2\\,dx$ גם מתכנס.',
            },
            {
              id: 'ב',
              text: 'בנו דוגמה לפונקציה רציפה וחיובית $f$ על $[1,\\infty)$ כך ש-$\\int_1^{\\infty}f(x)\\,dx$ מתכנס אבל $\\int_1^{\\infty}(f(x))^2\\,dx$ מתבדר.',
            },
            {
              id: 'ג',
              text: 'הוכיחו כי האינטגרל הלא-אמיתי $\\int_1^{\\infty}\\frac{\\sin x}{x}\\,dx$ מתכנס.',
            },
          ],
        },
      },
      {
        id: '4',
        number: 4,
        points: 25,
        summary:
          "אורך עקומה ושטח: א. אורך מצולע חסום מתכנס ל-$\\int_a^b\\sqrt{1+f'^2}$ כשהפרמטר שואף ל-0 · ב. משוואת המשיק לאליפסה בנקודת החיתוך עם $y=x$ · ג. שטח האליפסה $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$",
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'applications',
            points: 10,
            summary: "אורך מצולע חסום מתכנס ל-$\\int_a^b\\sqrt{1+f'^2}$ כשהפרמטר שואף ל-0",
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'applications',
            points: 5,
            summary: 'משוואת המשיק לאליפסה בנקודת החיתוך עם $y=x$',
          },
          {
            id: 'ג',
            type: 'compute',
            topic: 'applications',
            points: 10,
            summary: 'שטח האליפסה $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: "תהי $f\\in C^{\\infty}(I)$ גזירה ברציפות מכל סדר בקטע פתוח $I$ ויהי $[a,b]\\subseteq I$ קטע סגור. בהינתן חלוקה $P=\\{a=x_0<x_1<\\ldots<x_n=b\\}$ נגדיר כ-$l(P)$ את סכום אורכי הקטעים הישרים (מיתרים) המחברים את הנקודות (על הגרף) $(x_j,f(x_j))$, $(x_{j+1},f(x_{j+1}))$ (כלומר, אורך הקו הפוליגונלי שאלה קודקודיו). הוכיחו כי לכל $\\varepsilon>0$ קיים $\\delta>0$ כך שלכל חלוקה $P$ בעלת פרמטר $\\lambda(P)<\\delta$ מתקיים $\\left|\\int_a^b\\sqrt{1+(f'(x))^2}\\,dx-l(P)\\right|<\\varepsilon$. הבהרה: אם תרצו להסתמך על נוסחת האורך בצורה פרמטרית, עליכם להוכיח אותה!",
            },
            {
              id: 'ב',
              text: 'יהיו $a,b\\in\\mathbb{R}$ עם $0<b<a$. מצאו את משוואת המשיק לאליפסה $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ בנקודת החיתוך שלה עם האלכסון הראשי $y=x$ ברביע הראשון.',
            },
            {
              id: 'ג',
              text: 'תהי $f:[c,d]\\to\\mathbb{R}$ פונקציה רציפה ואי-שלילית. השטח שבין גרף הפונקציה וציר $x$ נתון על-ידי $\\int_c^df(x)\\,dx$. חשבו את השטח הכלוא באליפסה $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$.',
            },
          ],
        },
      },
      {
        id: '5',
        number: 5,
        topics: ['taylor'],
        points: 25,
        summary:
          'א. $U-L<\\varepsilon$ לכל חלוקה עם פרמטר $<\\delta$ · ב. סכומי רימן $S(f,P_k)\\to\\int f$ כשהפרמטר שואף ל-0 · ג. $0\\le\\sin x-x+x^3/6\\le x^5/120$ ב-$[0,1]$; הסיקו $0<\\int_0^1\\frac{\\sin x}xdx-\\frac{17}{18}\\le\\frac1{600}$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'riemann_int',
            points: 10,
            summary: '$U-L<\\varepsilon$ לכל חלוקה עם פרמטר $<\\delta$',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'riemann_sums',
            points: 5,
            summary: 'סכומי רימן $S(f,P_k)\\to\\int f$ כשהפרמטר שואף ל-0',
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'taylor',
            points: 10,
            summary:
              '$0\\le\\sin x-x+x^3/6\\le x^5/120$ ב-$[0,1]$; הסיקו $0<\\int_0^1\\frac{\\sin x}xdx-\\frac{17}{18}\\le\\frac1{600}$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $f$ פונקציה חסומה בקטע סגור $[a,b]$ ומקיימת בו את התנאי לאינטגרביליות: לכל $0<\\varepsilon$ קיימת חלוקה $P$ עם $U(f,P)-L(f,P)<\\varepsilon$. הוכיחו כי לכל $0<\\varepsilon$ קיים $\\delta>0$ כך שלכל חלוקה $P$ עם $\\lambda(P)<\\delta$ מתקיים $U(f,P)-L(f,P)<\\varepsilon$.',
            },
            {
              id: 'ב',
              text: 'תהי $(P_k)_{k=1}^{\\infty}$ סדרה של חלוקות כך ש-$\\lim_{k\\to\\infty}\\lambda(P_k)=0$. הוכיחו כי לכל סדרה $(S(f,P_k))_{k=1}^{\\infty}$ של סכומי רימן מתאימים מתקיים: $\\lim_{k\\to\\infty}S(f,P_k)=\\int_a^bf(x)\\,dx$',
            },
            {
              id: 'ג',
              text: 'הוכיחו כי לכל $x\\in[0,1]$ מתקיים $0\\le\\sin x-x+\\frac{x^3}{6}\\le\\frac{1}{120}x^5$ והשתמשו בכך על מנת להוכיח כי $0<\\int_0^1\\frac{\\sin x}{x}\\,dx-\\frac{17}{18}\\le\\frac{1}{600}$.',
            },
          ],
        },
      },
      {
        id: '6',
        number: 6,
        points: 25,
        summary:
          'א. $\\sum\\frac{c_n}{n+1}x^{n+1}$ אותו רדיוס כמו $\\sum c_nx^n$ · ב. רדיוס ההתכנסות של $\\sum(n+1)x^{2n+2}$ · ג. מצאו במפורש $f$ שנגזרתה הטור הקודם ו-$f(0)=0$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'power_series',
            points: 10,
            summary: '$\\sum\\frac{c_n}{n+1}x^{n+1}$ אותו רדיוס כמו $\\sum c_nx^n$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'power_series',
            points: 5,
            summary: 'רדיוס ההתכנסות של $\\sum(n+1)x^{2n+2}$',
          },
          {
            id: 'ג',
            type: 'compute',
            topic: 'power_series',
            points: 10,
            summary: 'מצאו במפורש $f$ שנגזרתה הטור הקודם ו-$f(0)=0$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'נתון טור חזקות $\\sum_{n=0}^{\\infty}c_nx^n$ בעל רדיוס התכנסות $0<R\\in\\mathbb{R}$. הוכיחו כי לטור $\\sum_{n=0}^{\\infty}\\frac{c_n}{n+1}x^{n+1}$ אותו רדיוס התכנסות $0<R$.',
            },
            {
              id: 'ב',
              text: 'חשבו את רדיוס ההתכנסות $R$ של טור החזקות $\\sum_{n=0}^{\\infty}(n+1)x^{2n+2}$.',
            },
            {
              id: 'ג',
              text: 'מצאו באופן מפורש את הפונקציה $f:(-R,R)\\to\\mathbb{R}$ שנגזרתה היא הטור מהסעיף הקודם ומקיימת $f(0)=0$.',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2011s_א_I',
    source: '80132_2011_2_1_1',
    year: 2011,
    moed: 'א',
    semester: 'spring',
    date: '23.06.11',
    lecturers: ['ד"ר דן מנגובי', 'מר איתמר צביק'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'חלק א',
        points: 50,
        choose: 2,
        from: ['א1', 'א2', 'א3'],
        note: "ענו על 2 מתוך 3 — 25 נק' לשאלה",
      },
      {
        name: 'חלק ב',
        points: 50,
        choose: 2,
        from: ['ב4', 'ב5', 'ב6'],
        note: "ענו על 2 מתוך 3 — 25 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        points: 25,
        summary:
          'א. הגדרת אינטגרביליות בעזרת סכומי דרבו · ב. מונוטונית ⟹ אינטגרבילית · ג. לכל $\\varepsilon$ קיים $\\delta$: חלוקה עם פרמטר $<\\delta$ מקיימת $U(h,P\\cup\\{c\\})-U(h,P)<\\varepsilon$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'riemann_int',
            points: 5,
            summary: 'הגדרת אינטגרביליות בעזרת סכומי דרבו',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'riemann_int',
            points: 10,
            summary: 'מונוטונית ⟹ אינטגרבילית',
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'riemann_int',
            points: 10,
            summary:
              'לכל $\\varepsilon$ קיים $\\delta$: חלוקה עם פרמטר $<\\delta$ מקיימת $U(h,P\\cup\\{c\\})-U(h,P)<\\varepsilon$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהא $f:[a,b]\\to\\mathbb{R}$ פונקצייה חסומה. הגדירו את המושג: $f$ אינטגרבילית בקטע $[a,b]$ בעזרת סכומי דרבו.',
            },
            {
              id: 'ב',
              text: 'הוכיחו, שאם $g$ פונקצייה מונוטונית בקטע $[a,b]$ אז $g$ אינטגרבילית שם.',
            },
            {
              id: 'ג',
              text: 'תהא $h$ פונקצייה חסומה בקטע $[a,b]$, ותהא $c\\in[a,b]$. הוכיחו שלכל $\\varepsilon>0$ קיים $\\delta>0$, כך שלכל חלוקה $P$ של הקטע $[a,b]$ עם פרמטר $\\mu(P)<\\delta$ מתקיים $U(h,P\\cup\\{c\\})-U(h,P)<\\varepsilon$. כאן, $U(h,Q)$ מציין סכום דרבו עליון של $h$ שמתאים לחלוקה $Q$. פרמטר החלוקה $Q$, $\\mu(Q)$, הוא אורכו המירבי של קטע חלוקה.',
            },
          ],
        },
      },
      {
        id: 'א2',
        number: 2,
        topics: ['lhopital'],
        points: 25,
        summary:
          "א. המשפט היסודי: $F$ רציפה, ו-$F'(x_0)=f(x_0)$ בנקודות רציפות · ב. $g(0)=0$, $g'(0)=1$: האם קיים $\\lim_{x\\to0}\\frac{\\sin(\\int_{x^3}^{x^2}(\\int_0^tg(s^2)ds)dt)}{x^8}$ · ג. $f(a)=0$, $f\\in C^1$: $\\int_a^b|f|\\le(b-a)\\int_a^b|f'|$",
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'ftoc',
            points: 10,
            summary: "המשפט היסודי: $F$ רציפה, ו-$F'(x_0)=f(x_0)$ בנקודות רציפות",
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'ftoc',
            points: 9,
            summary:
              "$g(0)=0$, $g'(0)=1$: האם קיים $\\lim_{x\\to0}\\frac{\\sin(\\int_{x^3}^{x^2}(\\int_0^tg(s^2)ds)dt)}{x^8}$",
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'ftoc',
            points: 6,
            summary: "$f(a)=0$, $f\\in C^1$: $\\int_a^b|f|\\le(b-a)\\int_a^b|f'|$",
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: "תהא $f$ אינטגרבילית ב-$[a,b]$. נגדיר לכל $x\\in[a,b]$: $F(x):=\\int_a^xf(t)\\,dt$. הוכיחו את המשפט היסודי של החשבון האינפיניטסימלי: $F$ רציפה ב-$[a,b]$. בנוסף, אם $x_0\\in(a,b)$ ו-$f$ רציפה ב-$x_0$ אז $F$ גזירה ב-$x_0$ ומתקיים $F'(x_0)=f(x_0)$.",
            },
            {
              id: 'ב',
              text: "תהא $g$ פונקצייה גזירה ב-$[-1,1]$ המקיימת $g(0)=0$ ו-$g'(0)=1$. האם קיים הגבול $\\lim_{x\\to0}\\frac{\\sin\\left(\\int_{x^3}^{x^2}\\left(\\int_0^tg(s^2)\\,ds\\right)dt\\right)}{x^8}$? אם כן, חשבוהו. אם לא, נמקו.",
            },
            {
              id: 'ג',
              text: "תהא $f$ גזירה ברציפות ב-$[a,b]$ ומקיימת $f(a)=0$. הוכיחו $\\int_a^b|f(t)|\\,dt\\le(b-a)\\int_a^b|f'(t)|\\,dt$.",
            },
          ],
        },
      },
      {
        id: 'א3',
        number: 3,
        topics: ['func_series'],
        points: 25,
        summary:
          'א. גבול במ"ש של רציפות על $(0,1)$ רציף · ב. $\\sin(x/n)\\to0$ במ"ש ב-$[-R,R]$; האם ב-$\\mathbb R$ · ג. מבחן M; $\\sum a_n^nx^n\\varphi(2a_nx)$ במ"ש ב-$\\mathbb R$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'func_sequences',
            points: 10,
            summary: 'גבול במ"ש של רציפות על $(0,1)$ רציף',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'func_sequences',
            points: 8,
            summary: '$\\sin(x/n)\\to0$ במ"ש ב-$[-R,R]$; האם ב-$\\mathbb R$',
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'func_series',
            points: 7,
            summary: 'מבחן M; $\\sum a_n^nx^n\\varphi(2a_nx)$ במ"ש ב-$\\mathbb R$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהא $f_n:(0,1)\\to\\mathbb{R}$ סדרה של פונקציות רציפות שמתכנסת במידה שווה בקטע $(0,1)$ לפונקצייה $f:(0,1)\\to\\mathbb{R}$. הוכיחו ש-$f$ פונקצייה רציפה.',
            },
            {
              id: 'ב',
              text: 'תהא נתונה הסדרה $f_n:\\mathbb{R}\\to\\mathbb{R}$ המוגדרת על ידי $f_n(x)=\\sin(x/n)$. הוכיחו שהסידרה $f_n$ מתכנסת במידה שווה לאפס בקטע $[-R,R]$ לכל $R>0$. האם $f_n$ מתכנסת במידה שווה לאפס ב-$\\mathbb{R}$? הוכיחו את תשובתכם.',
            },
            {
              id: 'ג',
              text: 'נסחו את מבחן ה-$M$ של וואירשטראס, והעזרו בו על מנת להוכיח שטור הפונקציות $\\sum_{n=1}^{\\infty}a_n^nx^n\\varphi(2a_nx)$ מתכנס במידה שווה ב-$\\mathbb{R}$. כאן, $a_n$ היא סדרת מספרים כלשהיא ו-$\\varphi(x)=\\begin{cases}1, & |x|\\le1/2,\\\\ 2-2|x|, & 1/2<|x|<1,\\\\ 0, & |x|>1\\end{cases}$',
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        topics: ['improper_int'],
        points: 25,
        summary:
          "א. חשבו $\\int_0^1tf''(2t)dt$ מערכים נתונים של $f,f'$ · ב. $0\\le f\\le x^2$: $\\int_0^\\infty f'e^{-t}=\\int_0^\\infty fe^{-t}$ · ג. $g(0)=g(2\\pi)$, $|g''|\\le1$: $|\\int_0^{2\\pi}g(t)\\sin(nt)dt|\\le\\frac{2\\pi}{n^2}$",
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'integration_techniques',
            points: 5,
            summary: "חשבו $\\int_0^1tf''(2t)dt$ מערכים נתונים של $f,f'$",
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'improper_int',
            points: 10,
            summary: "$0\\le f\\le x^2$: $\\int_0^\\infty f'e^{-t}=\\int_0^\\infty fe^{-t}$",
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'integration_techniques',
            points: 10,
            summary:
              "$g(0)=g(2\\pi)$, $|g''|\\le1$: $|\\int_0^{2\\pi}g(t)\\sin(nt)dt|\\le\\frac{2\\pi}{n^2}$",
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: "תהא $f$ פונקצייה גזירה פעמיים בקטע $[-3,3]$. נתון: $f(0)=1$, $f(1)=5$, $f(2)=7$, $f'(0)=3$, $f'(1)=2$, $f'(2)=4$. חשבו $\\int_0^1tf''(2t)\\,dt$.",
            },
            {
              id: 'ב',
              text: "תהא $f:\\mathbb{R}\\to\\mathbb{R}$ גזירה ברציפות. נניח ש-$\\forall x\\in\\mathbb{R}\\quad0\\le f(x)\\le x^2$. הוכיחו ש-$\\int_0^{\\infty}f(t)e^{-t}\\,dt$ מתכנס ומתקיים $\\int_0^{\\infty}f'(t)e^{-t}\\,dt=\\int_0^{\\infty}f(t)e^{-t}\\,dt$.",
            },
            {
              id: 'ג',
              text: "תהא $g$ גזירה פעמיים ברציפות בקטע $[0,2\\pi]$ ומקיימת $g(0)=g(2\\pi)$ ולכל $x\\in[0,2\\pi]$, $g''(x)\\le1$. הוכיחו $\\left|\\int_0^{2\\pi}g(t)\\sin(nt)\\,dt\\right|\\le\\frac{2\\pi}{n^2}\\quad\\forall n\\in\\mathbb{N}$.",
            },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        topics: ['series_alt', 'improper_int'],
        points: 25,
        summary:
          'א. $\\sum\\frac{(n!)^2}{2^{n^2}}$ · ב. $\\sum\\frac{(-1)^n}{n+(-1)^{n+1}}$ · ג. $\\int_{1/2}^1(\\log|\\log t|)^7dt$',
        subparts: [
          {
            id: 'א',
            type: 'counterexample',
            topic: 'series_pos',
            points: 8,
            summary: '$\\sum\\frac{(n!)^2}{2^{n^2}}$',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'series_alt',
            points: 10,
            summary: '$\\sum\\frac{(-1)^n}{n+(-1)^{n+1}}$',
          },
          {
            id: 'ג',
            type: 'counterexample',
            topic: 'improper_int',
            points: 7,
            summary: '$\\int_{1/2}^1(\\log|\\log t|)^7dt$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'האם הטור הבא מתכנס? הוכיחו את תשובתכם. $\\sum_{n=1}^{\\infty}\\frac{(n!)^2}{2^{(n^2)}}$',
            },
            {
              id: 'ב',
              text: 'האם הטור הבא מתכנס? הוכיחו את תשובתכם. $\\sum_{n=1}^{\\infty}\\frac{(-1)^n}{n+(-1)^{n+1}}$',
            },
            {
              id: 'ג',
              text: 'האם האינטגרל הלא אמיתי הבא מתכנס? הוכיחו את תשובתכם. $\\int_{1/2}^1(\\log|\\log t|)^7\\,dt$',
            },
          ],
        },
      },
      {
        id: 'ב6',
        number: 6,
        points: 25,
        summary:
          'המסילה $\\gamma(t)=(\\sin t,\\cos t+\\log\\tan(t/2))$: א. וקטור המשיק · ב. חיתוך הישר המשיק עם ציר $y$ · ג. אורך קטע המשיק עד ציר $y$ הוא 1',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'applications',
            points: 7,
            summary: 'וקטור המשיק',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'applications',
            points: 10,
            summary: 'חיתוך הישר המשיק עם ציר $y$',
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'applications',
            points: 8,
            summary: 'אורך קטע המשיק עד ציר $y$ הוא 1',
          },
        ],
        wording: {
          text: 'תהא $\\gamma:(0,\\pi/2)\\to\\mathbb{R}^2$ המסילה הנתונה על ידי $\\gamma(t)=(\\sin t,\\cos t+\\log\\tan(t/2))$.',
          parts: [
            { id: 'א', text: 'חשבו את הוקטור המשיק ל-$\\gamma$.' },
            { id: 'ב', text: 'חשבו את נקודת החיתוך של הישר המשיק ל-$\\gamma$ עם ציר $y$.' },
            {
              id: 'ג',
              text: 'הראו שאורך קטע הישר המשיק ל-$\\gamma$ בין נקודת ההשקה לנקודת החיתוך עם ציר $y$ הוא $1$ ללא תלות ב-$t$.',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2011s_ב_I',
    source: '80132_2011_2_2_1',
    year: 2011,
    moed: 'ב',
    semester: 'spring',
    date: '15.07.11',
    lecturers: ['ד"ר דן מנגובי', 'מר איתמר צביק'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'חלק א',
        points: 50,
        choose: 2,
        from: ['א1', 'א2', 'א3'],
        note: "ענו על 2 מתוך 3 — 25 נק' לשאלה",
      },
      {
        name: 'חלק ב',
        points: 50,
        choose: 2,
        from: ['ב4', 'ב5', 'ב6'],
        note: "ענו על 2 מתוך 3 — 25 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        points: 25,
        summary:
          'סכומי רימן ודרבו: א. הגדרת אינטגרביליות בעזרת סכומי רימן · ב. אינטגרבילית ⟹ חסומה · ג. $g$ חסומה: לכל $\\varepsilon$ ולכל חלוקה יש בחירה עם $U(g,P)<\\sigma(g,P,\\xi)+\\varepsilon$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'riemann_int',
            points: 5,
            summary: 'הגדרת אינטגרביליות בעזרת סכומי רימן',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'riemann_int',
            points: 10,
            summary: 'אינטגרבילית ⟹ חסומה',
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'riemann_sums',
            points: 10,
            summary:
              '$g$ חסומה: לכל $\\varepsilon$ ולכל חלוקה יש בחירה עם $U(g,P)<\\sigma(g,P,\\xi)+\\varepsilon$',
          },
        ],
        wording: {
          text: 'תהא $f:[a,b]\\to\\mathbb{R}$ פונקצייה. תהא $P$ חלוקה של $[a,b]$ עם נקודות חלוקה $a=t_0<t_1<t_2<\\ldots<t_n=b$. תהיינה $\\xi_1,\\ldots,\\xi_n\\in[a,b]$ כך ש-$\\xi_k\\in[t_{k-1},t_k]$ לכל $k$. נסמן ב-$\\sigma(f,P,\\xi_1,\\ldots,\\xi_n)=\\sum_{k=1}^{n}f(\\xi_k)(t_k-t_{k-1})$ את סכום רימן של $f$ שמתאים לחלוקה $P$ ולנקודות $\\{\\xi_k\\}_{k=1}^{n}$. יהא $\\mu(P)=\\max_{1\\le k\\le n}(t_k-t_{k-1})$ פרמטר החלוקה. נסמן ב-$U(f,P)$ את סכום דרבו העליון של $f$ שמתאים ל-$P$.',
          parts: [
            { id: 'א', text: 'הגדירו את המושג $f$ אינטגרבילית בקטע $[a,b]$ בעזרת סכומי רימן.' },
            {
              id: 'ב',
              text: 'הוכיחו שאם $f$ אינטגרבילית בקטע $[a,b]$ (לפי ההגדרה בסעיף א.) אז $f$ חסומה בקטע $[a,b]$.',
            },
            {
              id: 'ג',
              text: 'הוכיחו, שאם $g$ פונקצייה חסומה בקטע $[a,b]$ אז לכל $\\varepsilon>0$ ולכל חלוקה $P$ עם נקודות חלוקה כנ"ל קיימת בחירה של נקודות $\\xi_k\\in[t_{k-1},t_k]$ כך ש-$U(g,P)<\\sigma(g,P,\\xi_1,\\ldots,\\xi_n)+\\varepsilon$',
            },
          ],
        },
      },
      {
        id: 'א2',
        number: 2,
        topics: ['ftoc'],
        points: 25,
        summary:
          'א. $f\\ge0$ רציפה ו-$\\int f=0$ ⟹ $f\\equiv0$ · ב. משפט הערך הממוצע: $g(c)=\\frac1{b-a}\\int_a^bg$ עם $c$ בקטע הפתוח · ג. $h$ מונוטונית: $\\int_a^bh=h(a)(c-a)+h(b)(b-c)$; האם תמיד $c\\in(a,b)$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'riemann_int',
            points: 6,
            summary: '$f\\ge0$ רציפה ו-$\\int f=0$ ⟹ $f\\equiv0$',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'riemann_int',
            points: 10,
            summary: 'משפט הערך הממוצע: $g(c)=\\frac1{b-a}\\int_a^bg$ עם $c$ בקטע הפתוח',
          },
          {
            id: 'ג',
            type: 'counterexample',
            topic: 'riemann_int',
            points: 9,
            summary: '$h$ מונוטונית: $\\int_a^bh=h(a)(c-a)+h(b)(b-c)$; האם תמיד $c\\in(a,b)$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהא $f$ פונקצייה רציפה ב-$[a,b]$. נניח שלכל $x\\in[a,b]$, $f(x)\\ge0$ ובנוסף $\\int_a^bf(t)\\,dt=0$. הוכיחו ש-$f(x)=0$ לכל $x\\in[a,b]$.',
            },
            {
              id: 'ב',
              text: 'הוכיחו שאם $g$ פונקצייה רציפה ב-$[a,b]$ אז קיימת $c\\in(a,b)$ (שימו לב, שהקטע פתוח) כך ש-$g(c)=\\frac{1}{b-a}\\int_a^bg(t)\\,dt$',
            },
            {
              id: 'ג',
              text: 'תהא $h$ פונקצייה מונוטונית ב-$[a,b]$. הוכיחו שקיימת $c\\in[a,b]$ כך ש-$\\int_a^bh(t)\\,dt=h(a)(c-a)+h(b)(b-c)$. האם תמיד קיימת $c\\in(a,b)$ כזו? אם כן, הוכיחו. אם לא, תנו דוגמא נגדית.',
            },
          ],
        },
      },
      {
        id: 'א3',
        number: 3,
        points: 25,
        summary:
          'אורך מסילה: א. מסילה רציפה רציפה במ"ש · ב. $l(\\gamma,P\\cup\\{c\\})-l(\\gamma,P)<\\varepsilon$ כשהפרמטר קטן · ג. $\\gamma(t)=(e^{-t}\\cos t,e^{-t}\\sin t)$: $\\lim_{T\\to\\infty}l(T)$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'applications',
            points: 10,
            summary: 'מסילה רציפה רציפה במ"ש',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'applications',
            points: 9,
            summary: '$l(\\gamma,P\\cup\\{c\\})-l(\\gamma,P)<\\varepsilon$ כשהפרמטר קטן',
          },
          {
            id: 'ג',
            type: 'compute',
            topic: 'applications',
            points: 6,
            summary: '$\\gamma(t)=(e^{-t}\\cos t,e^{-t}\\sin t)$: $\\lim_{T\\to\\infty}l(T)$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהא $\\gamma:[a,b]\\to\\mathbb{R}^2$ מסילה רציפה. הוכיחו שלכל $\\varepsilon>0$ קיים $\\delta>0$ כך שאם $|t_1-t_2|<\\delta$ אז $\\|\\gamma(t_1)-\\gamma(t_2)\\|<\\varepsilon$. כאן $\\|(x,y)\\|=\\sqrt{x^2+y^2}$.',
            },
            {
              id: 'ב',
              text: 'תהא $\\gamma:[a,b]\\to\\mathbb{R}^2$ מסילה רציפה, ותהא $c\\in[a,b]$. הוכיחו שלכל $\\varepsilon>0$ קיים $\\delta>0$ כך שלכל חלוקה $P$ עם פרמטר $\\mu(P)<\\delta$ מתקיים $l(\\gamma,P\\cup\\{c\\})-l(\\gamma,P)<\\varepsilon$. כאן, עבור חלוקה $Q$ עם נקודות חלוקה $a=t_0<t_1<\\ldots<t_n=b$, $l(\\gamma,Q):=\\sum_{k=1}^{n}\\|\\gamma(t_k)-\\gamma(t_{k-1})\\|$.',
            },
            {
              id: 'ג',
              text: 'יהא $T>0$. נגדיר מסילה $\\gamma:[0,T]\\to\\mathbb{R}^2$ על ידי $\\gamma(t)=(e^{-t}\\cos t,e^{-t}\\sin t)$. נסמן את אורכה של $\\gamma$ ב-$l(T)$. חשבו את $\\lim_{T\\to\\infty}l(T)$.',
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        points: 25,
        summary:
          '$\\sum xne^{-nx}$: א. במ"ש ב-$[\\delta,\\infty)$ · ב. לא במ"ש ב-$[0,\\infty)$ · ג. חשבו את סכום הטור',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'func_series',
            points: 10,
            summary: 'במ"ש ב-$[\\delta,\\infty)$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'func_series',
            points: 9,
            summary: 'לא במ"ש ב-$[0,\\infty)$',
          },
          {
            id: 'ג',
            type: 'compute',
            topic: 'func_series',
            points: 6,
            summary: 'חשבו את סכום הטור',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'הוכיחו שהטור $\\sum_{n=1}^{\\infty}xne^{-nx}$ מתכנס במידה שווה ב-$[\\delta,\\infty)$ לכל $\\delta>0$.',
            },
            {
              id: 'ב',
              text: 'הוכיחו שהטור $\\sum_{n=1}^{\\infty}xne^{-nx}$ איננו מתכנס במידה שווה ב-$[0,\\infty)$.',
            },
            { id: 'ג', text: 'חשבו את סכום הטור $\\sum_{n=1}^{\\infty}xne^{-nx}$ לכל $x\\ge0$.' },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        points: 25,
        summary:
          '$\\int_0^\\infty|f|$ מתכנס: א. קיימת $x_n\\to\\infty$ עם $f(x_n)\\to0$ · ב. המסקנה נשארת אם רק $\\int f$ מתכנס ו-$f$ רציפה · ג. האם נשארת בלי רציפות',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'improper_int',
            points: 9,
            summary: 'קיימת $x_n\\to\\infty$ עם $f(x_n)\\to0$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'improper_int',
            points: 8,
            summary: 'המסקנה נשארת אם רק $\\int f$ מתכנס ו-$f$ רציפה',
          },
          {
            id: 'ג',
            type: 'counterexample',
            topic: 'improper_int',
            points: 8,
            summary: 'האם נשארת בלי רציפות',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהא $f:\\mathbb{R}\\to\\mathbb{R}$ אינטגרבילית בכל קטע סגור וחסום. נניח ש-$\\int_0^{\\infty}|f(t)|\\,dt$ מתכנס. הוכיחו שקיימת סדרה של נקודות $x_n\\in\\mathbb{R}$ כך ש-$\\lim_{n\\to\\infty}x_n=\\infty$ ו-$\\lim_{n\\to\\infty}f(x_n)=0$.',
            },
            {
              id: 'ב',
              text: 'הוכיחו שהמסקנה בסעיף א. נשארת נכונה אם נניח רק ש-$\\int_0^{\\infty}f(t)\\,dt$ מתכנס ובנוסף ש-$f$ רציפה.',
            },
            {
              id: 'ג',
              text: 'האם המסקנה בסעיף א. נשארת נכונה אם נניח רק ש-$\\int_0^{\\infty}f(t)\\,dt$ מתכנס ($f$ לא בהכרח רציפה)? אם כן, הוכיחו. אם לא, תנו דוגמא נגדית.',
            },
          ],
        },
      },
      {
        id: 'ב6',
        number: 6,
        points: 25,
        summary:
          'מבחן האינטגרל: א. $2\\sqrt{n+1}-2\\le\\sum_1^n\\frac1{\\sqrt k}\\le2\\sqrt n-1$ · ב. $a_n=2\\sqrt n-\\sum\\frac1{\\sqrt k}$ מתכנסת ל-$1<L\\le2$ · ג. $L<2$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'int_series_link',
            points: 10,
            summary: '$2\\sqrt{n+1}-2\\le\\sum_1^n\\frac1{\\sqrt k}\\le2\\sqrt n-1$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'int_series_link',
            points: 9,
            summary: '$a_n=2\\sqrt n-\\sum\\frac1{\\sqrt k}$ מתכנסת ל-$1<L\\le2$',
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'int_series_link',
            points: 6,
            summary: '$L<2$',
          },
        ],
        wording: {
          text: 'שאלה זו דנה במבחן האינטגרל ובהוכחתו.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו $2\\sqrt{n+1}-2\\le\\sum_{k=1}^{n}\\frac{1}{\\sqrt{k}}\\le2\\sqrt{n}-1$.',
            },
            {
              id: 'ב',
              text: 'נסמן $a_n=2\\sqrt{n}-\\sum_{k=1}^{n}(1/\\sqrt{k})$. הוכיחו ש-$(a_n)_{n=1}^{\\infty}$ היא סדרה מתכנסת וגבולה $L$ מקיים $1<L\\le2$.',
            },
            {
              id: 'ג',
              text: 'הוכיחו ש-$L<2$. רמז: הביטו בסדרה $b_n=2\\sqrt{n+1}-\\sum_{k=1}^{n}(1/\\sqrt{k})$.',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2012s_ב_I',
    source: '80132_2012_2_2_1',
    year: 2012,
    moed: 'ב',
    semester: 'spring',
    date: '05.08.12',
    lecturers: ["פרופ' נעם ברגר", 'ד"ר דן מנגובי'],
    duration_hours: 3,
    total_points: 104,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 20,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 60,
        choose: 3,
        from: ['ב3', 'ב4', 'ב5', 'ב6'],
        note: "ענו על 3 מתוך 4 — 20 נק' לשאלה",
      },
      {
        name: 'פרק ג',
        points: 24,
        from: ['ג7', 'ג8', 'ג9', 'ג10'],
        note: "רב-ברירה: ענו על כל השאלות — 6 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        type: 'proof_theorem',
        topic: 'ftoc',
        points: 20,
        summary: "$f$ גזירה ו-$f'$ אינטגרבילית ⟹ $\\int_a^bf'=f(b)-f(a)$",
        wording: {
          text: "תהי $f:[a,b]\\to\\mathbb{R}$ פונקציה גזירה כך שפונקצית הנגזרת $f':[a,b]\\to\\mathbb{R}$ אינטגרבילית ב-$[a,b]$. הוכיחו: $\\int_a^bf'(x)\\,dx=f(b)-f(a)$.",
        },
      },
      {
        id: 'א2',
        number: 2,
        type: 'proof_theorem',
        topic: 'series_alt',
        points: 20,
        summary: 'מבחן לייבניץ: $a_k\\ge0$ יורדת לאפס ⟹ $\\sum(-1)^{k+1}a_k$ מתכנס',
        wording: {
          text: 'תהי $(a_k)_{k=1}^{\\infty}$ סדרה של מספרים ממשיים המקיימת את התנאים הבאים:\nא. לכל $k$ טבעי מתקיים: $0\\le a_k$.\nב. $(a_k)_{k=1}^{\\infty}$ היא סדרה מונוטונית יורדת.\nג. $\\lim_{k\\to\\infty}a_k=0$.\nהוכיחו שהטור $\\sum_{k=1}^{\\infty}(-1)^{k+1}a_k$ מתכנס.',
        },
      },
      {
        id: 'ב3',
        number: 3,
        type: 'proof_short',
        topic: 'derivatives',
        points: 20,
        summary: "$f$ גזירה פעמיים, $f''\\le0$ ו-$f(a)=f(b)=0$ ⟹ $f\\ge0$ ב-$[a,b]$",
        wording: {
          text: "נתונים $a,b\\in\\mathbb{R}$ כך ש-$a<b$, ותהי $f:[a,b]\\to\\mathbb{R}$ פונקציה גזירה. נתון ש-$f$ גזירה פעמיים ב-$(a,b)$ וש-$f''(x)\\le0$ לכל $x$ ב-$[a,b]$. הוכיחו שאם $f(a)=f(b)=0$ אזי $0\\le f(x)$ לכל $x$ ב-$[a,b]$.",
        },
      },
      {
        id: 'ב4',
        number: 4,
        type: 'proof_short',
        topic: 'ftoc',
        topics: ['riemann_int'],
        points: 20,
        summary:
          '$f$ רציפה, $g>0$ אינטגרבילית: $\\lim_{\\delta\\to0^+}\\frac{\\int_{x_0-\\delta}^{x_0+\\delta}fg}{\\int_{x_0-\\delta}^{x_0+\\delta}g}=f(x_0)$',
        wording: {
          text: 'נתונים $a,b,x_0\\in\\mathbb{R}$ כך ש-$a<x_0<b$. תהי $f:[a,b]\\to\\mathbb{R}$ פונקציה רציפה ותהי $g:[a,b]\\to\\mathbb{R}$ פונקציה אינטגרבילית כך ש-$g(x)>0$ לכל $x$ ב-$[a,b]$. הוכיחו: $\\lim_{\\delta\\to0^+}\\frac{\\int_{x_0-\\delta}^{x_0+\\delta}f(t)g(t)\\,dt}{\\int_{x_0-\\delta}^{x_0+\\delta}g(t)\\,dt}=f(x_0)$',
        },
      },
      {
        id: 'ב5',
        number: 5,
        points: 20,
        summary:
          '$f_k(x)=\\frac1{k(1+kx)}$ על $(0,\\infty)$: א. $\\sum f_k$ מתכנס נקודתית · ב. במ"ש ב-$[a,\\infty)$ ולא ב-$(0,\\infty)$ · ג. האם הסכום רציף ב-$(0,\\infty)$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'func_series',
            summary: '$\\sum f_k$ מתכנס נקודתית',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'func_series',
            summary: 'במ"ש ב-$[a,\\infty)$ ולא ב-$(0,\\infty)$',
          },
          {
            id: 'ג',
            type: 'counterexample',
            topic: 'func_series',
            summary: 'האם הסכום רציף ב-$(0,\\infty)$',
          },
        ],
        wording: {
          text: 'תהי $(f_k)_{k=1}^{\\infty}$ סדרה של פונקציות מ-$(0,\\infty)$ ל-$\\mathbb{R}$ המוגדרת ע"י $f_k(x)=\\frac{1}{k(1+kx)}$',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו שהטור $\\sum_{k=1}^{\\infty}f_k(x)$ מתכנס נקודתית ב-$(0,\\infty)$.',
            },
            {
              id: 'ב',
              text: 'לכל $0<a\\in\\mathbb{R}$, הוכיחו שהטור $\\sum_{k=1}^{\\infty}f_k(x)$ מתכנס במידה שווה ב-$[a,\\infty)$, אך לא מתכנס במידה שווה ב-$(0,\\infty)$.',
            },
            {
              id: 'ג',
              text: 'האם הפונקציה $f(x)=\\sum_{k=1}^{\\infty}f_k(x)$ רציפה ב-$(0,\\infty)$?',
            },
          ],
        },
      },
      {
        id: 'ב6',
        number: 6,
        points: 20,
        summary:
          '$\\sum\\frac{x^{2n+1}}{2n+1}$: א. רדיוס ותחום ההתכנסות · ב. בטאו את הסכום בעזרת הלוגריתם, דרך הנגזרת',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'power_series',
            summary: 'רדיוס ותחום ההתכנסות',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'power_series',
            summary: 'בטאו את הסכום בעזרת הלוגריתם, דרך הנגזרת',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'מצאו את רדיוס ההתכנסות $R$ ואת תחום ההתכנסות של טור החזקות $\\sum_{n=0}^{\\infty}\\frac{x^{2n+1}}{2n+1}$',
            },
            {
              id: 'ב',
              text: "לכל $x$ ב-$(-R,R)$ נסמן $f(x)=\\sum_{n=0}^{\\infty}\\frac{x^{2n+1}}{2n+1}$. היעזרו בנגזרת $f'$ כדי להביע את $f$ באמצעות פונקצית הלוגריתם הטבעי.",
            },
          ],
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'counterexample',
        closed: 'american',
        topic: 'series_rearr',
        topics: ['series_basic'],
        points: 6,
        summary:
          '$\\sum a_n$ מתכנס בהחלט ו-$\\sum b_n$ בתנאי: מה אינו נכון בהכרח (סידור מחדש וסוגריים של $\\sum(a_n+b_n)$ ו-$\\sum a_nb_n$)',
        wording: {
          text: 'יהיו $\\sum_{n=1}^{\\infty}a_n$ טור המתכנס בהחלט, ו-$\\sum_{n=1}^{\\infty}b_n$ טור המתכנס בתנאי. איזה מההגדים הבאים איננו בהכרח נכון?',
          parts: [
            {
              id: 'א',
              text: 'קיים שינוי סדר של הטור $\\sum_{n=1}^{\\infty}(a_n+b_n)$ המתכנס ל-$0$.',
            },
            { id: 'ב', text: 'קיים שינוי סדר של הטור $\\sum_{n=1}^{\\infty}a_nb_n$ המתכנס ל-$0$.' },
            {
              id: 'ג',
              text: 'כל הכנסת סוגריים לטור $\\sum_{n=1}^{\\infty}a_nb_n$ יוצרת טור מתכנס.',
            },
            {
              id: 'ד',
              text: 'כל הכנסת סוגריים לטור $\\sum_{n=1}^{\\infty}(a_n+b_n)$ יוצרת טור מתכנס.',
            },
          ],
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'compute',
        closed: 'american',
        topic: 'taylor',
        points: 6,
        summary: '$f=x\\cot x$, $f(0)=1$: פולינום טיילור מסדר 2 סביב 0',
        wording: {
          text: 'תהי $f:(-\\pi,\\pi)\\to\\mathbb{R}$ הפונקציה המוגדרת ע"י $f(x)=\\begin{cases}x\\cot x & 0<|x|<\\pi\\\\ 1 & x=0\\end{cases}$. יהי $P_{2,f,0}(x)$ פולינום טיילור של $f$ מסדר $2$ סביב $0$. אזי מתקיים:',
          parts: [
            { id: 'א', text: '$P_{2,f,0}(x)=1+x-\\frac{x^2}{3}$.' },
            { id: 'ב', text: '$P_{2,f,0}(x)$ כלל לא מוגדר עבור הפונקציה $f$ הנתונה.' },
            { id: 'ג', text: '$P_{2,f,0}(x)=1+\\frac{x^2}{3}$.' },
            { id: 'ד', text: '$P_{2,f,0}(x)=1-\\frac{x^2}{3}$.' },
          ],
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        closed: 'american',
        topic: 'series_pos',
        points: 6,
        summary:
          '$\\sum1/a_k$ ו-$\\sum1/b_k$ מתבדרים, $c_k=a_k+b_k$: האם $\\sum1/c_k$ מתבדר (טענה, דוגמה נגדית)',
        wording: {
          text: 'יהיו $(a_k)_{k=1}^{\\infty}$ ו-$(b_k)_{k=1}^{\\infty}$ סדרות של מספרים ממשיים חיוביים כך שהטורים $\\sum_{k=1}^{\\infty}\\frac{1}{a_k}$ ו-$\\sum_{k=1}^{\\infty}\\frac{1}{b_k}$ שניהם מתבדרים. לכל $k$ טבעי נסמן $c_k=a_k+b_k$. אזי הטור $\\sum_{k=1}^{\\infty}\\frac{1}{c_k}$ גם הוא מתבדר.',
          parts: [
            {
              id: 'א',
              text: 'הטענה נכונה כי לכל $k$ טבעי מתקיים $\\frac{1}{c_k}\\ge\\frac{1}{2a_k}$ או $\\frac{1}{c_k}\\ge\\frac{1}{2b_k}$.',
            },
            {
              id: 'ב',
              text: 'הטענה איננה נכונה כי $a_k=k$ עבור $k$ אי-זוגי ו-$a_k=k^2$ עבור $k$ זוגי, ו-$b_k=k^2$ עבור $k$ אי-זוגי ו-$b_k=k$ עבור $k$ זוגי, מהווה דוגמא נגדית.',
            },
            { id: 'ג', text: 'הטענה נכונה כי $\\frac{1}{c_k}>\\frac{1}{a_k}$ לכל $k$ טבעי.' },
            {
              id: 'ד',
              text: 'הטענה איננה נכונה כי $a_k=k$ ו-$b_k=k\\ln(k+1)$ לכל $k$ טבעי מהווה דוגמא נגדית.',
            },
          ],
        },
      },
      {
        id: 'ג10',
        number: 10,
        type: 'counterexample',
        closed: 'american',
        topic: 'improper_int',
        points: 6,
        summary:
          '$f,g\\ge0$ רציפות ו-$\\int_0^\\infty fg$ מתכנס: מה נכון בהכרח על $\\int f^2g^2$, $\\int(f+g)^2$, $\\int f^2$',
        wording: {
          text: 'יהיו $f,g:[0,\\infty)\\to[0,\\infty)$ רציפות כך ש-$\\int_0^{\\infty}f(x)g(x)\\,dx$ מתכנס. אזי מתקיים בהכרח:',
          parts: [
            { id: 'א', text: '$\\int_0^{\\infty}f^2(x)g^2(x)\\,dx$ מתכנס.' },
            {
              id: 'ב',
              text: 'אם $\\int_0^{\\infty}(f-g)^2(x)\\,dx$ מתכנס אז $\\int_0^{\\infty}f^2(x)\\,dx$ ו-$\\int_0^{\\infty}g^2(x)\\,dx$ שניהם מתכנסים.',
            },
            { id: 'ג', text: '$\\int_0^{\\infty}f^2(x)\\,dx$ מתכנס.' },
            {
              id: 'ד',
              text: 'אם $\\int_0^{\\infty}f^2(x)\\,dx$ מתבדר אז $\\int_0^{\\infty}g^2(x)\\,dx$ מתכנס.',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2013s_א_I',
    source: '80132_2013_2_1_1',
    year: 2013,
    moed: 'א',
    semester: 'spring',
    date: '28.06.13',
    total_points: 104,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 25,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 52,
        choose: 2,
        from: ['ב3', 'ב4', 'ב5'],
        note: "ענו על 2 מתוך 3 — 26 נק' לשאלה",
      },
      {
        name: 'פרק ג',
        points: 27,
        from: ['ג6', 'ג7', 'ג8', 'ג9', 'ג10', 'ג11', 'ג12', 'ג13', 'ג14'],
        note: "כן/לא לכל טענה: 3 נק' על תשובה נכונה, נקודה פחות על שגויה, החלק לא יורד מ-0",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        type: 'proof_theorem',
        topic: 'lhopital',
        points: 25,
        summary: "לופיטל: $f,g\\to0$ ב-$a$, $g'\\ne0$, $f'/g'\\to L$ ⟹ $f/g\\to L$",
        wording: {
          text: "יהיו $a\\in\\mathbb{R}$ ו-$f$ ו-$g$ שתי פונקציות גזירות בסביבה מנוקבת של $a$ כך ש-$g'$ איננה מתאפסת בסביבה זו. נניח ש-$\\lim_{x\\to a}f(x)=\\lim_{x\\to a}g(x)=0$ ושקיים הגבול במובן הצר: $\\lim_{x\\to a}\\frac{f'(x)}{g'(x)}=L\\in\\mathbb{R}$. הוכיחו שאז גם קיים הגבול $\\lim_{x\\to a}\\frac{f(x)}{g(x)}$ ומתקיים השוויון: $\\lim_{x\\to a}\\frac{f(x)}{g(x)}=L$.",
        },
      },
      {
        id: 'א2',
        number: 2,
        type: 'proof_theorem',
        topic: 'ftoc',
        points: 25,
        summary: '$F(t)=\\int_a^tf$: $F$ רציפה; $f$ רציפה ב-$x_0$ ⟹ $F$ גזירה ב-$x_0$',
        wording: {
          text: 'תהי $f$ פונקציה חסומה ואינטגרבילית בקטע $[a,b]$. נגדיר $F:[a,b]\\to\\mathbb{R}$ על ידי $F(t)=\\int_a^xf(t)\\,dt$.\nא. הוכיחו ש-$F$ רציפה בקטע $[a,b]$.\nב. הוכיחו שאם $f$ רציפה בנקודה $x_0\\in(a,b)$ אז $F$ גזירה ב-$x_0$.',
        },
      },
      {
        id: 'ב3',
        number: 3,
        topics: ['improper_int'],
        points: 26,
        summary:
          'א. הוכיחו או הפריכו: $x_1<x_2$ ב-$(0,\\pi/2)$ ⟹ $\\frac{x_1}{x_2}<\\frac{\\sin x_1}{\\sin x_2}$ · ב. $\\int_1^2\\frac{dx}{x\\sqrt{x-1}}$ מתכנס; חשבו',
        subparts: [
          {
            id: 'א',
            type: 'counterexample',
            topic: 'derivatives',
            summary:
              'הוכיחו או הפריכו: $x_1<x_2$ ב-$(0,\\pi/2)$ ⟹ $\\frac{x_1}{x_2}<\\frac{\\sin x_1}{\\sin x_2}$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'improper_int',
            summary: '$\\int_1^2\\frac{dx}{x\\sqrt{x-1}}$ מתכנס; חשבו',
          },
        ],
        wording: {
          text: 'הערה: אין קשר לוגי בין שני סעיפי השאלה.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו או הפריכו: $\\forall x_1,x_2\\in\\left(0,\\frac{\\pi}{2}\\right)\\quad x_1<x_2\\Rightarrow\\frac{x_1}{x_2}<\\frac{\\sin x_1}{\\sin x_2}$.',
            },
            {
              id: 'ב',
              text: 'הוכיחו שהאינטגרל $\\int_1^2\\frac{1}{x\\sqrt{x-1}}\\,dx$ מתכנס וחשבו את ערכו.',
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        topics: ['series_alt'],
        points: 26,
        summary:
          'א. חשבו $\\int_0^{\\pi^2}\\cos\\sqrt x\\,dx$ · ב. $\\varphi$ חסומה: $\\sum(-1)^{n-1}\\frac{\\varphi(2n+(-1)^n)}n$ מתכנס',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'integration_techniques',
            summary: 'חשבו $\\int_0^{\\pi^2}\\cos\\sqrt x\\,dx$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'series_alt',
            summary: '$\\varphi$ חסומה: $\\sum(-1)^{n-1}\\frac{\\varphi(2n+(-1)^n)}n$ מתכנס',
          },
        ],
        wording: {
          text: 'הערה: אין קשר לוגי בין שני סעיפי השאלה.',
          parts: [
            { id: 'א', text: 'חשבו: $\\int_0^{\\pi^2}\\cos(\\sqrt{x})\\,dx$.' },
            {
              id: 'ב',
              text: 'תהי $\\varphi:[1,\\infty)\\to\\mathbb{R}$ פונקציה חסומה. הוכיחו שהטור $\\sum_{n=1}^{\\infty}(-1)^{n-1}\\frac{\\varphi(2n+(-1)^n)}{n}$ מתכנס.',
            },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        points: 26,
        summary:
          'א. דוגמה: $f_n\\to f$ נקודתית, $x_n\\to x$ ו-$\\lim f_n(x_n)\\ne f(\\lim x_n)$ · ב. במ"ש ⟹ $\\lim f_n(x_n)=f(\\lim x_n)$',
        subparts: [
          {
            id: 'א',
            type: 'counterexample',
            topic: 'func_sequences',
            summary: 'דוגמה: $f_n\\to f$ נקודתית, $x_n\\to x$ ו-$\\lim f_n(x_n)\\ne f(\\lim x_n)$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'func_sequences',
            summary: 'במ"ש ⟹ $\\lim f_n(x_n)=f(\\lim x_n)$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תנו דוגמא לסדרת פונקציות רציפות $(f_n)_{n=1}^{\\infty}$ המתכנסת נקודתית לפונקציה רציפה $f$ בקטע $[a,b]$, ולסדרה מתכנסת $(x_n)_{n=1}^{\\infty}$ של נקודות בקטע $[a,b]$ כך ש-$\\lim_{n\\to\\infty}f_n(x_n)\\neq f\\left(\\lim_{n\\to\\infty}x_n\\right)$.',
            },
            {
              id: 'ב',
              text: 'הוכיחו שאם סדרה של פונקציות רציפות $(f_n)_{n=1}^{\\infty}$ מתכנסת במידה שווה לפונקציה $f$ בקטע $[a,b]$, ו-$(x_n)_{n=1}^{\\infty}$ סדרה מתכנסת של נקודות בקטע $[a,b]$, אזי $\\lim_{n\\to\\infty}f_n(x_n)=f\\left(\\lim_{n\\to\\infty}x_n\\right)$.',
            },
          ],
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_rearr',
        points: 3,
        summary: '$\\sum a_n$ מתכנס ⟹ $a_2+a_1+a_4+a_3+\\cdots$ מתכנס',
        wording: {
          text: 'אם הטור $\\sum_{n=1}^{\\infty}a_n$ מתכנס, אזי מתכנס גם הטור $a_2+a_1+a_4+a_3+\\ldots+a_{2n}+a_{2n-1}+\\ldots$.',
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'counterexample',
        closed: 'multi',
        topic: 'ftoc',
        points: 3,
        summary: '$\\int_0^xf=5x$ לכל $x\\in[0,1]$ ⟹ $f=5$ פרט אולי למספר סופי של נקודות',
        wording: {
          text: 'אם $f:[0,1]\\to\\mathbb{R}$ אינטגרבילית ו-$\\int_0^xf(t)\\,dt=5x$ עבור כל $x\\in[0,1]$, אזי $f(t)=5$ עבור כל $t\\in[0,1]$, פרט אולי למספר סופי של ערכי $t$.',
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        topics: ['lhopital'],
        points: 3,
        summary: '$y=2x+3$ אסימפטוטה של $f$ באינסוף ⟹ $u_n=e^{-2n}\\int_0^ne^{f}$ מתכנסת',
        wording: {
          text: 'אם הישר $y=2x+3$ הוא אסימפטוטה משופעת באינסוף לגרף הפונקציה הרציפה $f:[0,\\infty)\\to\\mathbb{R}$, אזי הסדרה $u_n=e^{-2n}\\int_0^ne^{f(t)}\\,dt$ מתכנסת.',
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        closed: 'multi',
        topic: 'integration_techniques',
        points: 3,
        summary: '$\\int_u^{1/u}\\frac{\\ln x}xdx=0$ לכל $u>0$',
        wording: {
          text: '$\\forall u\\in(0,\\infty)\\quad\\int_u^{1/u}\\frac{\\ln(x)}{x}\\,dx=0$.',
        },
      },
      {
        id: 'ג10',
        number: 10,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_pos',
        topics: ['taylor'],
        points: 3,
        summary: "$f$ גזירה ב-0, $f(0)=f'(0)=0$ ⟹ $\\sum f(1/n)$ מתכנס",
        wording: {
          text: "אם הפונקציה $f$ גזירה ב-$0$ ומקיימת $f(0)=f'(0)=0$, אזי הטור $\\sum_{n=1}^{\\infty}f\\left(\\frac{1}{n}\\right)$ מתכנס.",
        },
      },
      {
        id: 'ג11',
        number: 11,
        type: 'counterexample',
        closed: 'multi',
        topic: 'int_series_link',
        points: 3,
        summary: '$\\frac\\pi4<\\sum\\frac1{n^2+1}<\\frac\\pi2$',
        wording: {
          text: '$\\frac{\\pi}{4}<\\sum_{n=1}^{\\infty}\\frac{1}{n^2+1}<\\frac{\\pi}{2}$.',
        },
      },
      {
        id: 'ג12',
        number: 12,
        type: 'counterexample',
        closed: 'multi',
        topic: 'taylor',
        points: 3,
        summary:
          '$f\\in C^\\infty(\\mathbb R)$, $s$ טור טיילור שלה סביב 0 ⟹ $\\{x: s(x)=f(x)\\}$ אינה חסומה',
        wording: {
          text: 'תהי $f$ פונקציה בעלת נגזרות מכל סדר על כל הישר ויהי $s(x)=\\sum_{k=0}^{\\infty}a_kx^k$ טור טיילור של $f$ סביב הנקודה $0$. אזי הקבוצה $\\{x\\in\\mathbb{R}\\mid s(x)=f(x)\\}$ איננה חסומה.',
        },
      },
      {
        id: 'ג13',
        number: 13,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_pos',
        points: 3,
        summary: '$\\sum3^{-\\ln n}$ מתבדר',
        wording: { text: '$\\sum_{n=1}^{\\infty}3^{-\\ln(n)}$ מתבדר.' },
      },
      {
        id: 'ג14',
        number: 14,
        type: 'counterexample',
        closed: 'multi',
        topic: 'func_sequences',
        topics: ['uniform_continuity'],
        points: 3,
        summary:
          '$f_n$ רציפות, $f_n\\to f$ במ"ש ב-$J=[a,b)$, $f$ רציפה במ"ש ⟹ קיים $N$ שמעבר לו $f_n$ רציפות במ"ש ב-$J$',
        wording: {
          text: 'תהי $(f_n)_{n=1}^{\\infty}$ סדרה של פונקציות רציפות המתכנסת במידה שווה לפונקציה $f$ בקטע $J=[a,b)$. אם $f$ רציפה במ"ש ב-$J$ אזי קיים $N\\in\\mathbb{N}$ כך שלכל $N<n$, $f_n$ רציפה במ"ש ב-$J$.',
        },
      },
    ],
  },
  {
    code: '2013s_א_II',
    year: 2013,
    moed: 'א',
    semester: 'spring',
    date: '25.06.13',
    duration_hours: 3,
    total_points: 104,
    verified: true,
    parts: [
      { name: 'פרק א', points: 25, choose: 1, from: ['א1', 'א2'], note: 'ענו על שאלה אחת מתוך 2' },
      {
        name: 'פרק ב',
        points: 52,
        choose: 2,
        from: ['ב3', 'ב4', 'ב5'],
        note: "ענו על 2 מתוך 3 — 26 נק' לשאלה",
      },
      {
        name: 'פרק ג',
        points: 27,
        from: ['ג6', 'ג7', 'ג8', 'ג9', 'ג10', 'ג11', 'ג12', 'ג13', 'ג14'],
        note: "כן/לא לכל טענה: 3 נק' על תשובה נכונה, נקודה פחות על שגויה, החלק לא יורד מ-0",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        points: 25,
        summary:
          "א. סכום רימן, פרמטר החלוקה ואינטגרביליות רימן · ב. $f$ אינטגרבילית ⟺ $|S-S'|<\\varepsilon$ לכל שני סכומי רימן עם פרמטר קטן מ-$\\delta$",
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'riemann_sums',
            summary: 'הגדרות: סכום רימן, פרמטר החלוקה, אינטגרביליות רימן',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'riemann_sums',
            summary: '$f$ אינטגרבילית ⟺ תנאי קושי לסכומי רימן',
          },
        ],
        wording: {
          text: '',
          parts: [
            {
              id: 'א',
              text: 'נתונה פונקציה $f:[a,b]\\to\\mathbb{R}$. הגדירו מהו סכום רימן של $f$ המתאים לחלוקה $P=\\{x_0,x_1,\\dots,x_n\\}$ של הקטע $[a,b]$, מהו הפרמטר של $P$ ומהי הכוונה ש-$f$ אינטגרבילית רימן בקטע $[a,b]$.',
            },
            {
              id: 'ב',
              text: "הוכיחו כי $f$ אינטגרבילית רימן בקטע $[a,b]$ אם ורק אם לכל $\\varepsilon>0$ קיים $\\delta>0$ כך שלכל שני סכומי רימן $S$ ו-$S'$ של $f$ עבור חלוקות בעלות פרמטר קטן מ-$\\delta$ מתקיים $|S-S'|<\\varepsilon$.",
            },
          ],
        },
      },
      {
        id: 'א2',
        number: 2,
        type: 'proof_theorem',
        topic: 'func_sequences',
        points: 25,
        summary: '$f_n$ רציפות ב-$[a,b]$, $f_n\\to f$ במידה שווה ⟹ $f$ רציפה',
        wording: {
          text: 'יהיו $f_n:[a,b]\\to\\mathbb{R}$ פונקציות רציפות בקטע $[a,b]$. בנוסף נניח שהסדרה $(f_n)_{n=1}^{\\infty}$ מתכנסת במידה שווה לפונקציה $f$ באותו קטע. הוכיחו ש-$f$ רציפה בקטע $[a,b]$.',
        },
      },
      {
        id: 'ב3',
        number: 3,
        points: 26,
        summary:
          'א. קדומות של $\\frac{5x+3}{x^3+2x^2-3x}$ ב-$(1,\\infty)$ · ב. $f\\ge0$: $\\int_0^\\infty f$ מתכנס ⟺ קיימת $b_n\\to\\infty$ עם $\\int_0^{b_n}f$ חסומה',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'integration_techniques',
            summary: 'קדומות של $\\frac{5x+3}{x^3+2x^2-3x}$ ב-$(1,\\infty)$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'improper_int',
            summary:
              '$f\\ge0$: $\\int_0^\\infty f$ מתכנס ⟺ קיימת $b_n\\to\\infty$ עם $\\int_0^{b_n}f$ חסומה',
          },
        ],
        wording: {
          text: 'הערה: אין קשר לוגי בין שני סעיפי השאלה.',
          parts: [
            {
              id: 'א',
              text: 'מצאו את כל הפונקציות הקדומות של $f(x)=\\frac{5x+3}{x^3+2x^2-3x}$ בקטע $(1,\\infty)$.',
            },
            {
              id: 'ב',
              text: 'תהי $f:[0,\\infty)\\to\\mathbb{R}$ פונקציה אי-שלילית כך ש-$f$ אינטגרבילית על הקטע $[0,b]$ עבור כל $0<b$. הוכיחו ש-$\\int_0^{\\infty}f(x)\\,dx$ מתכנס אם ורק אם קיימת סדרה $(b_n)_{n=1}^{\\infty}$ של מספרים חיוביים השואפת לאינסוף כך שהסדרה $(S_n)_{n=1}^{\\infty}$ המוגדרת על ידי $S_n=\\int_0^{b_n}f(x)\\,dx$ היא חסומה מלעיל.',
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        points: 26,
        summary:
          'א. $\\lim_{x\\to1^-}\\ln x\\cdot\\ln(1-x)$ · ב. תחום ההתכנסות של $\\sum(-8)^n\\frac{x^{3n}}{n}$',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'lhopital',
            summary: '$\\lim_{x\\to1^-}\\ln x\\cdot\\ln(1-x)$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'power_series',
            summary: 'תחום ההתכנסות של $\\sum(-8)^n\\frac{x^{3n}}{n}$',
          },
        ],
        wording: {
          text: 'הערה: אין קשר לוגי בין שני סעיפי השאלה.',
          parts: [
            {
              id: 'א',
              text: 'האם קיים הגבול $\\lim_{x\\to1^-}\\left(\\ln x\\cdot\\ln(1-x)\\right)$? אם לא, הוכיחו! אם כן, חשבו את ערכו.',
            },
            {
              id: 'ב',
              text: 'מצאו את תחום ההתכנסות $D$ של הטור $\\sum_{n=1}^{\\infty}(-8)^n\\frac{x^{3n}}{n}$.',
            },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        points: 26,
        summary:
          'תנודה חסומה: $\\sum|a_{n+1}-a_n|$ מתכנס. א. ⟹ $a_n$ מתכנסת · ב. סדרה מתכנסת שאינה בעלת תנודה חסומה',
        subparts: [
          { id: 'א', type: 'proof_short', topic: 'bv', summary: 'תנודה חסומה ⟹ $a_n$ מתכנסת' },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'bv',
            summary: 'סדרה מתכנסת שאינה בעלת תנודה חסומה',
          },
        ],
        wording: {
          text: 'נאמר שהסדרה $(a_n)_{n=1}^{\\infty}$ בעלת תנודה חסומה אם הטור $\\sum_{n=1}^{\\infty}|a_{n+1}-a_n|$ מתכנס.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו שאם הסדרה $(a_n)_{n=1}^{\\infty}$ בעלת תנודה חסומה אז הסדרה $(a_n)_{n=1}^{\\infty}$ מתכנסת.',
            },
            { id: 'ב', text: 'תנו דוגמה לסדרה מתכנסת שאיננה בעלת תנודה חסומה.' },
          ],
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        closed: 'multi',
        topic: 'riemann_int',
        points: 3,
        summary: '$\\int_a^bf>1$ ⟹ קיים $x_0$ עם $f(x_0)>\\frac1{b-a}$',
        wording: {
          text: 'אם $f:[a,b]\\to\\mathbb{R}$ אינטגרבילית ו-$\\int_a^bf(x)\\,dx>1$ אזי קיים $x_0\\in[a,b]$ כך ש-$f(x_0)>\\frac{1}{b-a}$.',
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'counterexample',
        closed: 'multi',
        topic: 'integration_techniques',
        points: 3,
        summary: '$\\int_u^1\\frac{dx}{x^2+1}=\\int_1^{1/u}\\frac{dx}{x^2+1}$ לכל $u\\in(0,1)$',
        wording: {
          text: '$\\int_u^1\\frac{1}{x^2+1}\\,dx=\\int_1^{1/u}\\frac{1}{x^2+1}\\,dx$ לכל $u\\in(0,1)$.',
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_pos',
        points: 3,
        summary: '$na_n\\to0$ ⟹ $\\sum a_n$ מתכנס',
        wording: {
          text: 'אם הסדרה $(na_n)_{n=1}^{\\infty}$ מתכנסת ל-$0$ אז הטור $\\sum_{n=1}^{\\infty}a_n$ מתכנס.',
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        closed: 'multi',
        topic: 'riemann_int',
        points: 3,
        summary: '$f=1$ על האי-רציונליים, $e^{1/q}$ על $p/q$ ⟹ אינה אינטגרבילית ב-$[0,1]$',
        wording: {
          text: 'הפונקציה $f:\\mathbb{R}\\to\\mathbb{R}$ המוגדרת על ידי $f(x)=1$ עבור $x\\in\\mathbb{R}\\setminus\\mathbb{Q}$ ו-$f(x)=e^{1/q}$ עבור $x=\\frac{p}{q}$ שבר מצומצם, $p\\in\\mathbb{Z}$, $q\\in\\mathbb{N}$, איננה אינטגרבילית בקטע $[0,1]$.',
        },
      },
      {
        id: 'ג10',
        number: 10,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 3,
        summary: '$\\int_0^\\infty\\cos(e^x)dx$ מתכנס',
        wording: {
          text: 'האינטגרל $\\int_0^{\\infty}\\cos(e^x)\\,dx$ מתכנס.',
        },
      },
      {
        id: 'ג11',
        number: 11,
        type: 'counterexample',
        closed: 'multi',
        topic: 'ftoc',
        points: 3,
        summary: "$F(x)=\\int_1^{x^2}\\sqrt{\\ln t}\\,dt$ ⟹ $F'(x)=\\sqrt{2\\ln x}$",
        wording: {
          text: "אם הפונקציה $F:(1,\\infty)\\to\\mathbb{R}$ מוגדרת על ידי $F(x)=\\int_1^{x^2}\\sqrt{\\ln(t)}\\,dt$, אזי $F$ גזירה ומתקיים $F'(x)=\\sqrt{2\\ln(x)}$ לכל $x>1$.",
        },
      },
      {
        id: 'ג12',
        number: 12,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_pos',
        topics: ['taylor'],
        points: 3,
        summary: "$f$ גזירה פעמיים ב-$(-1,1)$, $f(0)=f'(0)=0$ ⟹ $\\sum f(1/n)$ מתכנס",
        wording: {
          text: "אם הפונקציה $f:[-1,1]\\to\\mathbb{R}$ גזירה פעמיים ב-$(-1,1)$ ומקיימת $f(0)=f'(0)=0$, אזי הטור $\\sum_{n=1}^{\\infty}f\\left(\\frac{1}{n}\\right)$ מתכנס.",
        },
      },
      {
        id: 'ג13',
        number: 13,
        type: 'counterexample',
        closed: 'multi',
        topic: 'func_sequences',
        points: 3,
        summary: '$f_n=\\frac{nx}{1+n^2x^2}$ מתכנסת במידה שווה ב-$[-1,1]$',
        wording: {
          text: 'סדרת הפונקציות $f_n:\\mathbb{R}\\to\\mathbb{R}$ המוגדרת על ידי $f_n(x)=\\frac{nx}{1+n^2x^2}$ מתכנסת במידה שווה ב-$[-1,1]$.',
        },
      },
      {
        id: 'ג14',
        number: 14,
        type: 'counterexample',
        closed: 'multi',
        topic: 'taylor',
        points: 3,
        summary: '$f,g\\in C^\\infty(-1,1)$, $f^{(n)}(0)=g^{(n)}(0)$ לכל $n$ ⟹ $f=g$ בסביבה של 0',
        wording: {
          text: 'אם $f:(-1,1)\\to\\mathbb{R}$ ו-$g:(-1,1)\\to\\mathbb{R}$ פונקציות בעלות נגזרות מכל סדר ב-$(-1,1)$ המקיימות $f^{(n)}(0)=g^{(n)}(0)$ לכל $n\\in\\mathbb{N}$, אזי קיים $\\delta>0$ כך שלכל $|x|<\\delta$ מתקיים $f(x)=g(x)$.',
        },
      },
    ],
    lecturers: ["פרופ' יורם לסט", 'מר איתמר צביק'],
  },
  {
    code: '2013s_ב_I',
    source: '80132_2013_2_2_1',
    year: 2013,
    moed: 'ב',
    semester: 'spring',
    date: '06.08.13',
    total_points: 104,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 25,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 52,
        choose: 2,
        from: ['ב3', 'ב4', 'ב5'],
        note: "ענו על 2 מתוך 3 — 26 נק' לשאלה",
      },
      {
        name: 'פרק ג',
        points: 27,
        from: ['ג6', 'ג7', 'ג8', 'ג9', 'ג10', 'ג11', 'ג12', 'ג13', 'ג14'],
        note: "כן/לא לכל טענה: 3 נק' על תשובה נכונה, נקודה פחות על שגויה, החלק לא יורד מ-0",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        type: 'proof_theorem',
        topic: 'series_alt',
        points: 25,
        summary: '$x_n$ חיובית יורדת לאפס ⟹ $\\sum(-1)^{n+1}x_n$ מתכנס וסכומו $0<S<x_1$',
        wording: {
          text: 'תהי $(x_n)_{n=1}^{\\infty}$ סדרה מונוטונית יורדת ממש של מספרים ממשיים חיוביים, כך ש-$\\lim_{n\\to\\infty}x_n=0$. הוכיחו כי הטור $\\sum_{n=1}^{\\infty}(-1)^{n+1}x_n$ מתכנס וסכומו $S$ מקיים $0<S<x_1$.',
        },
      },
      {
        id: 'א2',
        number: 2,
        type: 'proof_theorem',
        topic: 'func_sequences',
        points: 25,
        summary: 'גבול במ"ש של פונקציות רציפות על $[a,b]$ רציף',
        wording: {
          text: 'יהיו $f_n:[a,b]\\to\\mathbb{R}$ פונקציות רציפות בקטע $[a,b]$. בנוסף נניח שהסדרה $(f_n)_{n=1}^{\\infty}$ מתכנסת במידה שווה לפונקציה $f$ באותו קטע. הוכיחו ש-$f$ רציפה בקטע $[a,b]$.',
        },
      },
      {
        id: 'ב3',
        number: 3,
        topics: ['improper_int'],
        points: 26,
        summary:
          'א. חשבו את $\\int\\frac{dx}{e^{2x}-e^x}$ ב-$(0,\\infty)$ (פונקציות קדומות) · ב. האם $\\int_0^{1/2}\\frac{dx}{\\sin x\\ln x}$ מתכנס',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'integration_techniques',
            summary: 'חשבו את $\\int\\frac{dx}{e^{2x}-e^x}$ ב-$(0,\\infty)$ (פונקציות קדומות)',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'improper_int',
            summary: 'האם $\\int_0^{1/2}\\frac{dx}{\\sin x\\ln x}$ מתכנס',
          },
        ],
        wording: {
          text: 'הערה: אין קשר לוגי בין שני סעיפי השאלה.',
          parts: [
            {
              id: 'א',
              text: 'חשבו את האינטגרל הלא מסוים (אוסף הפונקציות הקדומות) $\\int\\frac{1}{e^{2x}-e^x}\\,dx$ בקטע $(0,\\infty)$.',
            },
            {
              id: 'ב',
              text: 'האם האינטגרל הלא אמיתי $\\int_0^{\\frac{1}{2}}\\frac{1}{\\sin(x)\\ln(x)}\\,dx$ קיים (מתכנס)?',
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        topics: ['series_pos'],
        points: 26,
        summary:
          "א. $f=\\sum\\frac{\\cos(2^nx)}{4^n}$ גזירה ברציפות; חשבו $f'(\\pi)$ · ב. $a_n>0$: $\\sum a_n$ מתכנס ⟺ $\\sum\\frac{a_n}{1+a_n}$ מתכנס",
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'func_series',
            summary: "$f=\\sum\\frac{\\cos(2^nx)}{4^n}$ גזירה ברציפות; חשבו $f'(\\pi)$",
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'series_pos',
            summary: '$a_n>0$: $\\sum a_n$ מתכנס ⟺ $\\sum\\frac{a_n}{1+a_n}$ מתכנס',
          },
        ],
        wording: {
          text: 'הערה: אין קשר לוגי בין שני סעיפי השאלה.',
          parts: [
            {
              id: 'א',
              text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ הפונקציה המוגדרת ע"י $f(x)=\\sum_{n=0}^{\\infty}\\frac{\\cos(2^nx)}{4^n}$. הוכיחו ש-$f$ בעלת נגזרת רציפה ב-$\\mathbb{R}$ וחשבו את $f\'(\\pi)$.',
            },
            {
              id: 'ב',
              text: 'נתון: $\\forall n\\in\\mathbb{N}\\quad a_n>0$. הוכיחו: $\\sum_{n=1}^{\\infty}a_n$ מתכנס אם ורק אם $\\sum_{n=1}^{\\infty}\\frac{a_n}{1+a_n}$ מתכנס.',
            },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        topics: ['power_series'],
        points: 26,
        summary:
          'א. $\\sum f_n$ במ"ש ב-$\\mathbb R$ ⟹ $\\sup|f_n|\\to0$ · ב. טור חזקות במ"ש ב-$\\mathbb R$ ⟹ $a_n=0$ מ-$N$ מסוים',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'func_series',
            summary: '$\\sum f_n$ במ"ש ב-$\\mathbb R$ ⟹ $\\sup|f_n|\\to0$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'power_series',
            summary: 'טור חזקות במ"ש ב-$\\mathbb R$ ⟹ $a_n=0$ מ-$N$ מסוים',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $f_n:\\mathbb{R}\\to\\mathbb{R}$ סדרה של פונקציות כך שהטור $\\sum_{n=1}^{\\infty}f_n(x)$ מתכנס במידה שווה ב-$\\mathbb{R}$. הוכיחו כי $\\lim_{n\\to\\infty}\\left(\\sup_{x\\in\\mathbb{R}}|f_n(x)|\\right)=0$.',
            },
            {
              id: 'ב',
              text: 'יהי $\\sum_{n=0}^{\\infty}a_n(x-x_0)^n$ טור חזקות אשר מתכנס במידה שווה ב-$\\mathbb{R}$. הוכיחו שקיים $N\\in\\mathbb{N}$ כך ש-$a_n=0$ עבור כל $N<n$.',
            },
          ],
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        closed: 'multi',
        topic: 'lhopital',
        points: 3,
        summary: '$\\lim_{x\\to0}\\frac{\\ln\\cos3x}{\\ln\\cos5x}=\\frac35$ ?',
        wording: { text: '$\\lim_{x\\to0}\\frac{\\ln(\\cos(3x))}{\\ln(\\cos(5x))}=\\frac{3}{5}$.' },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'counterexample',
        closed: 'multi',
        topic: 'func_sequences',
        points: 3,
        summary: '$g$ רציפה מחזורית 1 עם $g(0)=0$ ו-$f_n(x)=g(x/n)$ מתכנסת במ"ש ⟹ הגבול $0$',
        wording: {
          text: 'תהי $g:\\mathbb{R}\\to\\mathbb{R}$ פונקציה רציפה ו-$1$ מחזורית (כלומר $g(x+1)=g(x)$ עבור כל $x$ ב-$\\mathbb{R}$). אם $g(0)=0$, אזי סדרת הפונקציות $f_n:\\mathbb{R}\\to\\mathbb{R}$ המוגדרת ע"י $f_n(x)=g\\left(\\frac{x}{n}\\right)$ מתכנסת במידה שווה ב-$\\mathbb{R}$ לפונקצית $f$ כך ש-$f(x)=0$ עבור כל $x$ ב-$\\mathbb{R}$.',
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 3,
        summary: '$\\int_0^\\infty\\sin(e^{-x})dx$ מתכנס',
        wording: { text: 'האינטגרל הלא אמיתי $\\int_0^{\\infty}\\sin(e^{-x})\\,dx$ קיים (מתכנס).' },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        closed: 'multi',
        topic: 'power_series',
        points: 3,
        summary: '$p\\ne0$ פולינום ⟹ רדיוס ההתכנסות של $\\sum p(n)x^n$ הוא 1',
        wording: {
          text: 'יהי $p:\\mathbb{R}\\to\\mathbb{R}$ פולינום שונה מאפס. אזי רדיוס ההתכנסות של טור החזקות $\\sum_{n=1}^{\\infty}p(n)x^n$ הוא $1$.',
        },
      },
      {
        id: 'ג10',
        number: 10,
        type: 'counterexample',
        closed: 'multi',
        topic: 'ftoc',
        points: 3,
        summary: '$f$ רציפה ו-$\\int_{-x}^xf=0$ לכל $x$ ⟹ $f$ אי-זוגית',
        wording: {
          text: 'אם $f:\\mathbb{R}\\to\\mathbb{R}$ פונקציה רציפה המקיימת $\\int_{-x}^xf(t)\\,dt=0$ לכל $x\\in\\mathbb{R}$, אזי $f$ היא פונקציה אי-זוגית (כלומר $f(x)=-f(-x)$ עבור כל $x$ ב-$\\mathbb{R}$).',
        },
      },
      {
        id: 'ג11',
        number: 11,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_pos',
        points: 3,
        summary: '$\\sum\\frac{(n+1)^n}{n^{n+2}}$ מתכנס',
        wording: { text: 'הטור $\\sum_{n=1}^{\\infty}\\frac{(n+1)^n}{n^{n+2}}$ מתכנס.' },
      },
      {
        id: 'ג12',
        number: 12,
        type: 'counterexample',
        closed: 'multi',
        topic: 'taylor',
        points: 3,
        summary:
          '$f=e^{-1/x^2}$ ל-$x>0$, 0 אחרת: קיים $\\delta$ שבו $f$ שווה לטור טיילור שלה סביב 0',
        wording: {
          text: 'אם $f:\\mathbb{R}\\to\\mathbb{R}$ מוגדרת ע"י: $f(x)=\\begin{cases}e^{-\\frac{1}{x^2}} & x>0\\\\ 0 & x\\le0\\end{cases}$, אזי קיים $0<\\delta$ כך שעבור כל $x\\in\\mathbb{R}$ עם $|x|<\\delta$ יתקיים $f(x)=\\sum_{n=0}^{\\infty}\\frac{f^{(n)}(0)}{n!}x^n$.',
        },
      },
      {
        id: 'ג13',
        number: 13,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_pos',
        points: 3,
        summary: '$\\sum a_n$ חיובי מתכנס ⟹ $\\sum2^na_{2^n}$ מתכנס',
        wording: {
          text: 'אם הטור $\\sum_{n=1}^{\\infty}a_n$ בעל איברים חיוביים ומתכנס אזי מתכנס גם הטור $\\sum_{n=1}^{\\infty}2^na_{2^n}$.',
        },
      },
      {
        id: 'ג14',
        number: 14,
        type: 'counterexample',
        closed: 'multi',
        topic: 'ftoc',
        points: 3,
        summary: '$\\int_a^bf>1$ ⟹ קיים $x_0$ עם $\\int_a^{x_0}f=1$ ($f$ אינטגרבילית)',
        wording: {
          text: 'אם $f:[a,b]\\to\\mathbb{R}$ אינטגרבילית ו-$\\int_a^bf(x)\\,dx>1$ אזי קיים $x_0\\in(a,b)$ כך ש-$\\int_a^{x_0}f(x)\\,dx=1$.',
        },
      },
    ],
  },
  {
    code: '2014s_א_I',
    source: '80132_2014_2_1_1',
    year: 2014,
    moed: 'א',
    semester: 'spring',
    date: '26.06.14',
    lecturers: ["פרופ' ע. לוי", 'ד"ר ד. מנגובי'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 30,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 50,
        choose: 2,
        from: ['ב3', 'ב4', 'ב5'],
        note: "ענו על 2 מתוך 3 — 25 נק' לשאלה",
      },
      {
        name: 'פרק ג',
        points: 20,
        from: ['ג6', 'ג7', 'ג8', 'ג9'],
        note: "נכון או לא נכון, עם נימוק — 5 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        points: 30,
        summary:
          'א. הגדירו סכום דרבו עליון והאינטגרל העליון · ב. מונוטונית ⟹ אינטגרבילית · ג. רציפה ⟹ אינטגרבילית',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'riemann_int',
            points: 6,
            summary: 'הגדירו סכום דרבו עליון והאינטגרל העליון',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'riemann_int',
            points: 12,
            summary: 'מונוטונית ⟹ אינטגרבילית',
          },
          {
            id: 'ג',
            type: 'proof_theorem',
            topic: 'riemann_int',
            points: 12,
            summary: 'רציפה ⟹ אינטגרבילית',
          },
        ],
        wording: {
          text: 'יהיו $a,b\\in\\mathbb{R}$ כך ש-$a<b$ ותהי $f:[a,b]\\to\\mathbb{R}$ פונקציה חסומה ב-$[a,b]$.',
          parts: [
            { id: 'א.i', text: 'הגדירו: $U(f,P)$ הוא סכום דרבו עליון של $f$ ביחס לחלוקה $P$.' },
            {
              id: 'א.ii',
              text: 'הגדירו: $\\overline{\\int_a^b}f(x)\\,dx$ הוא האיטגרל העליון של $f$ בקטע $[a,b]$.',
            },
            { id: 'ב', text: 'הוכיחו שאם $f$ מונוטונית ב-$[a,b]$ אזי $f$ אינטגרבילית ב-$[a,b]$.' },
            { id: 'ג', text: 'הוכיחו שאם $f$ רציפה ב-$[a,b]$ אזי $f$ אינטגרבילית ב-$[a,b]$.' },
          ],
        },
      },
      {
        id: 'א2',
        number: 2,
        points: 30,
        summary:
          '$f_n\\to f$ במ"ש ב-$[a,b]$: א. $f_n$ חסומות ⟹ $f$ חסומה · ב. $f_n$ אינטגרביליות ⟹ $f$ אינטגרבילית ו-$\\int f_n\\to\\int f$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'func_sequences',
            points: 10,
            summary: '$f_n$ חסומות ⟹ $f$ חסומה',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'func_sequences',
            points: 20,
            summary: '$f_n$ אינטגרביליות ⟹ $f$ אינטגרבילית ו-$\\int f_n\\to\\int f$',
          },
        ],
        wording: {
          text: 'יהיו $a,b\\in\\mathbb{R}$ ($a<b$) ותהי $(f_n)_{n=1}^{\\infty}$ סדרה של פונקציות המתכנסת במידה שווה לפונקציה $f$ ב-$[a,b]$.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו שאם לכל $n$ טבעי $f_n$ חסומה ב-$[a,b]$ אזי $f$ חסומה ב-$[a,b]$.',
            },
            {
              id: 'ב',
              text: 'הוכיחו שאם בנוסף כל פונקציה $f_n$ אינטגרבילית ב-$[a,b]$ אזי $f$ אינטגרבילית ב-$[a,b]$ ומתקיים $\\lim_{n\\to\\infty}\\int_a^bf_n(x)\\,dx=\\int_a^bf(x)\\,dx$.',
            },
          ],
        },
      },
      {
        id: 'ב3',
        number: 3,
        topics: ['series_pos'],
        points: 25,
        summary:
          'א. פונקציה קדומה ל-$\\frac6{x^2-5x+4}$ ב-$(4,\\infty)$ עם $\\lim F=-3$ · ב. $\\sum b_n$ מתכנס בהחלט ⟹ $\\sum(e^{b_n}-1)$ מתכנס בהחלט',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'integration_techniques',
            points: 10,
            summary: 'פונקציה קדומה ל-$\\frac6{x^2-5x+4}$ ב-$(4,\\infty)$ עם $\\lim F=-3$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'series_pos',
            points: 15,
            summary: '$\\sum b_n$ מתכנס בהחלט ⟹ $\\sum(e^{b_n}-1)$ מתכנס בהחלט',
          },
        ],
        wording: {
          text: 'אין קשר לוגי בין הסעיפים.',
          parts: [
            {
              id: 'א',
              text: 'מצאו ל-$f(x)=\\frac{6}{x^2-5x+4}$ פונקציה קדומה $F$ ב-$(4,\\infty)$ המקיימת $\\lim_{x\\to\\infty}F(x)=-3$.',
            },
            {
              id: 'ב',
              text: 'תהי $(b_n)_{n=1}^{\\infty}$ סדרה של מספרים ממשיים כך ש-$\\sum_{n=1}^{\\infty}b_n$ מתכנס בהחלט. הוכיחו שהטור $\\sum_{n=1}^{\\infty}(e^{b_n}-1)$ מתכנס אף הוא בהחלט. (פתרון מלא עם ההנחה הנוספת $0\\le b_n$ יזכה במחצית הנקודות.)',
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        topics: ['riemann_int'],
        points: 25,
        summary:
          "$f\\in C^2[0,b]$: א. באינטגרציה בחלקים: $\\int_0^bf''(bx-x^2)=b(f(b)+f(0))-2\\int_0^bf$ · ב. חשבו $\\int_0^b(bx-x^2)$ · ג. הסיקו $\\int_0^bf=b\\frac{f(b)+f(0)}2-\\frac{f''(c)}{12}b^3$",
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'integration_techniques',
            points: 10,
            summary: "באינטגרציה בחלקים: $\\int_0^bf''(bx-x^2)=b(f(b)+f(0))-2\\int_0^bf$",
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'integration_techniques',
            points: 5,
            summary: 'חשבו $\\int_0^b(bx-x^2)$',
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'integration_techniques',
            points: 10,
            summary: "הסיקו $\\int_0^bf=b\\frac{f(b)+f(0)}2-\\frac{f''(c)}{12}b^3$",
          },
        ],
        wording: {
          text: 'יהי $0<b\\in\\mathbb{R}$ ותהי $f:[0,b]\\to\\mathbb{R}$ פונקציה בעלת נגזרת שנייה רציפה ב-$[0,b]$.',
          parts: [
            {
              id: 'א',
              text: "היעזרו באינטגרציה בחלקים כדי להוכיח ש-: $\\int_0^bf''(x)(bx-x^2)\\,dx=b(f(b)+f(0))-2\\int_0^bf(x)\\,dx$",
            },
            { id: 'ב', text: 'חשבו את: $\\int_0^b(bx-x^2)\\,dx$.' },
            {
              id: 'ג',
              text: "הסיקו מהסעיפים הקודמים שקיימת $c\\in[0,b]$ כך ש-: $\\int_0^bf(x)\\,dx=b\\left(\\frac{f(b)+f(0)}{2}\\right)-\\frac{f''(c)}{12}b^3$.",
            },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        topics: ['uniform_continuity'],
        points: 25,
        summary:
          '$g_n(x)=f(x+\\frac1n)$, $f$ רציפה: א. $g_n$ מתכנסת נקודתית · ב. $f$ רציפה במ"ש ⟹ $g_n$ במ"ש · ג. דוגמה שבה $g_n$ אינה מתכנסת במ"ש',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'func_sequences',
            points: 5,
            summary: '$g_n$ מתכנסת נקודתית',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'func_sequences',
            points: 12,
            summary: '$f$ רציפה במ"ש ⟹ $g_n$ במ"ש',
          },
          {
            id: 'ג',
            type: 'counterexample',
            topic: 'func_sequences',
            points: 8,
            summary: 'דוגמה שבה $g_n$ אינה מתכנסת במ"ש',
          },
        ],
        wording: {
          text: 'נתונה פונקציה רציפה $f:\\mathbb{R}\\to\\mathbb{R}$. נגדיר סדרת פונקציות $g_n:\\mathbb{R}\\to\\mathbb{R}$ ע"י $g_n(x)=f\\left(x+\\frac{1}{n}\\right)$.',
          parts: [
            { id: 'א', text: 'הוכיחו ש-$(g_n)_{n=1}^{\\infty}$ מתכנסת נקודתית ב-$\\mathbb{R}$.' },
            {
              id: 'ב',
              text: 'הוכיחו שאם $f$ רציפה במידה שווה ב-$\\mathbb{R}$ אזי $(g_n)_{n=1}^{\\infty}$ מתכנסת במידה שווה ב-$\\mathbb{R}$.',
            },
            {
              id: 'ג',
              text: 'תנו דוגמא לפונקציה רציפה $f:\\mathbb{R}\\to\\mathbb{R}$ כך שהסדרה $(g_n)_{n=1}^{\\infty}$ איננה מתכנסת במידה שווה ב-$\\mathbb{R}$.',
            },
          ],
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        topic: 'uniform_continuity',
        points: 5,
        summary: '$f,g$ רציפות במ"ש ב-$(0,1)$ ⟹ $fg$ רציפה במ"ש ב-$(0,1)$',
        wording: {
          text: 'אם הפונקציות $f$ ו-$g$ רציפות במידה שווה ב-$(0,1)$, אזי גם מכפלתן $fg$ רציפה במידה שווה ב-$(0,1)$.',
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'counterexample',
        topic: 'series_pos',
        points: 5,
        summary: '$a_n>0$ ו-$\\sum a_n$ מתכנס ⟹ $\\sum\\max(a_n,a_{n+1})$ מתכנס',
        wording: {
          text: 'אם $(a_n)_{n=1}^{\\infty}$ סדרה של מספרים ממשיים חיוביים כך ש-$\\sum_{n=1}^{\\infty}a_n$ מתכנס, אזי הטור $\\sum_{n=1}^{\\infty}\\max(a_n,a_{n+1})$ מתכנס אף הוא.',
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'counterexample',
        topic: 'int_series_link',
        points: 5,
        summary: '$f\\ge0$ רציפה ו-$\\int_1^\\infty f$ מתכנס ⟹ $\\sum f(n)$ מתכנס',
        wording: {
          text: 'תהי $f:[1,\\infty)\\to\\mathbb{R}$ פונקציה רציפה ואי-שלילית כך ש-$\\int_1^{\\infty}f(x)\\,dx$ מתכנס. אזי הטור $\\sum_{n=1}^{\\infty}f(n)$ מתכנס אף הוא.',
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        topic: 'power_series',
        points: 5,
        summary:
          '$\\sum a_nx^n$ ברדיוס $R>0$, $a_n\\ne0$ ⟹ ל-$\\sum\\frac1{a_n}x^n$ רדיוס $\\frac1R$',
        wording: {
          text: 'יהי $\\sum_{n=0}^{\\infty}a_nx^n$ טור חזקות בעל רדיוס התכנסות $0<R\\in\\mathbb{R}$. נניח בנוסף כי $a_n\\neq0$ לכל $n$ טבעי. אזי לטור החזקות $\\sum_{n=0}^{\\infty}\\frac{1}{a_n}x^n$ יש רדיוס התכנסות $\\frac{1}{R}$.',
        },
      },
    ],
  },
  {
    code: '2014s_ב_I',
    source: '80132_2014_2_2_1',
    year: 2014,
    moed: 'ב',
    semester: 'spring',
    date: '03.08.14',
    lecturers: ["פרופ' ע. לוי", 'ד"ר ד. מנגובי'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 30,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 50,
        choose: 2,
        from: ['ב3', 'ב4', 'ב5'],
        note: "ענו על 2 מתוך 3 — 25 נק' לשאלה",
      },
      {
        name: 'פרק ג',
        points: 20,
        from: ['ג6', 'ג7', 'ג8', 'ג9'],
        note: "נכון או לא נכון, עם נימוק — 5 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        points: 30,
        summary:
          '$a_k$ חיובית יורדת לאפס: א. $\\sum(-1)^{k-1}a_k$ מתכנס · ב. $a_1-a_2\\le S\\le a_1$ · ג. $|S-S_n|\\le a_{n+1}$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'series_alt',
            points: 20,
            summary: '$\\sum(-1)^{k-1}a_k$ מתכנס',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'series_alt',
            points: 4,
            summary: '$a_1-a_2\\le S\\le a_1$',
          },
          {
            id: 'ג',
            type: 'proof_theorem',
            topic: 'series_alt',
            points: 6,
            summary: '$|S-S_n|\\le a_{n+1}$',
          },
        ],
        wording: {
          text: 'תהי $(a_k)_{k=1}^{\\infty}$ סדרה מונוטונית יורדת של מספרים ממשיים חיוביים כך ש-$\\lim_{k\\to\\infty}a_k=0$.',
          parts: [
            { id: 'א', text: 'הוכיחו כי הטור $\\sum_{k=1}^{\\infty}(-1)^{k-1}a_k$ מתכנס.' },
            {
              id: 'ב',
              text: 'נסמן: $S=\\sum_{k=1}^{\\infty}(-1)^{k-1}a_k$. הוכיחו: $a_1-a_2\\le S\\le a_1$.',
            },
            {
              id: 'ג',
              text: 'לכל $n\\in\\mathbb{N}$ נסמן: $S_n=\\sum_{k=1}^{n}(-1)^{k-1}a_k$. הוכיחו ש-$|S-S_n|\\le a_{n+1}$.',
            },
          ],
        },
      },
      {
        id: 'א2',
        number: 2,
        points: 30,
        summary:
          "א. $F(t)=\\int_a^tf$ רציפה · ב. $f$ רציפה מימין ב-$x_0$ ⟹ $F$ גזירה מימין ב-$x_0$ · ג. $G'$ רציפה ⟹ $\\int_a^bG'=G(b)-G(a)$",
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'ftoc',
            points: 8,
            summary: '$F(t)=\\int_a^tf$ רציפה',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'ftoc',
            points: 15,
            summary: '$f$ רציפה מימין ב-$x_0$ ⟹ $F$ גזירה מימין ב-$x_0$',
          },
          {
            id: 'ג',
            type: 'proof_theorem',
            topic: 'ftoc',
            points: 7,
            summary: "$G'$ רציפה ⟹ $\\int_a^bG'=G(b)-G(a)$",
          },
        ],
        wording: {
          text: 'תהי $f$ פונקציה אינטגרבילית בקטע $[a,b]$. נגדיר $F:[a,b]\\to\\mathbb{R}$ על ידי $F(t)=\\int_a^xf(t)\\,dt$.',
          parts: [
            { id: 'א', text: 'הוכיחו ש-$F$ רציפה בקטע $[a,b]$.' },
            {
              id: 'ב',
              text: 'הוכיחו שאם $f$ רציפה מימין בנקודה $x_0\\in(a,b)$ אז $F$ גזירה מימין ב-$x_0$.',
            },
            {
              id: 'ג',
              text: "תהי $G:[a,b]\\to\\mathbb{R}$ פונקציה גזירה כך ש-$G'$ רציפה בקטע $[a,b]$. הוכיחו שמתקיים: $\\int_a^bG'(x)\\,dt=G(b)-G(a)$.",
            },
          ],
        },
      },
      {
        id: 'ב3',
        number: 3,
        topics: ['series_pos'],
        points: 25,
        summary:
          'א. חשבו $\\int_{-1}^1\\sqrt{1-x^2}dx$ · ב. $a_n\\le b_n\\le c_n$ ו-$\\sum a_n$, $\\sum c_n$ מתכנסים ⟹ $\\sum b_n$ מתכנס',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'integration_techniques',
            points: 10,
            summary: 'חשבו $\\int_{-1}^1\\sqrt{1-x^2}dx$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'series_pos',
            points: 15,
            summary: '$a_n\\le b_n\\le c_n$ ו-$\\sum a_n$, $\\sum c_n$ מתכנסים ⟹ $\\sum b_n$ מתכנס',
          },
        ],
        wording: {
          text: 'אין קשר לוגי בין הסעיפים.',
          parts: [
            { id: 'א', text: 'חשבו: $\\int_{-1}^1\\sqrt{1-x^2}\\,dx$.' },
            {
              id: 'ב',
              text: 'יהיו $(a_n)_{n=1}^{\\infty}$, $(b_n)_{n=1}^{\\infty}$ ו-$(c_n)_{n=1}^{\\infty}$ שלוש סדרות של מספרים ממשיים כך ש-$a_n\\le b_n\\le c_n$ עבור כל $n$ טבעי. הוכיחו שאם $\\sum_{n=1}^{\\infty}a_n$ ו-$\\sum_{n=1}^{\\infty}c_n$ מתכנסים אזי גם $\\sum_{n=1}^{\\infty}b_n$ מתכנס.',
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        points: 25,
        summary:
          '$f\\in C^\\infty$: א. $|f^{(k)}(0)|\\le Mk!/\\rho^k$ ⟹ טור טיילור מתכנס ב-$(-\\rho,\\rho)$ · ב. $|f^{(k)}(x)|\\le Mk!/\\rho^k$ בכל הקטע ⟹ טור טיילור מתכנס ל-$f$ · ג. דוגמה: החסם ב-0 בלבד והטור אינו מתכנס ל-$f$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'taylor',
            points: 8,
            summary: '$|f^{(k)}(0)|\\le Mk!/\\rho^k$ ⟹ טור טיילור מתכנס ב-$(-\\rho,\\rho)$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'taylor',
            points: 10,
            summary: '$|f^{(k)}(x)|\\le Mk!/\\rho^k$ בכל הקטע ⟹ טור טיילור מתכנס ל-$f$',
          },
          {
            id: 'ג',
            type: 'counterexample',
            topic: 'taylor',
            points: 7,
            summary: 'דוגמה: החסם ב-0 בלבד והטור אינו מתכנס ל-$f$',
          },
        ],
        wording: {
          text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ פונקציה גזירה אינסוף פעמים ב-$\\mathbb{R}$ ויהיו נתונים.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו: אם קיימים שני מספרים ממשיים חיוביים $M$ ו-$\\rho$ כך ש-$|f^{(k)}(0)|\\le\\frac{M\\,k!}{\\rho^k}$ עבור כל $k\\in\\mathbb{N}\\cup\\{0\\}$ אזי טור טיילור של $f$ סביב $0$ מתכנס בקטע $(-\\rho,\\rho)$.',
            },
            {
              id: 'ב',
              text: 'הוכיחו: אם קיימים שני מספרים ממשיים חיוביים $M$ ו-$\\rho$ כך ש-$|f^{(k)}(x)|\\le\\frac{M\\,k!}{\\rho^k}$ עבור כל $x\\in(-\\rho,\\rho)$ וכל $k\\in\\mathbb{N}\\cup\\{0\\}$ אזי טור טיילור של $f$ סביב $0$ מתכנס ל-$f$ בקטע $(-\\rho,\\rho)$.',
            },
            {
              id: 'ג',
              text: 'תנו דוגמא לפונקציה $f$ שעבורה קיימים שני מספרים ממשיים חיוביים $M$ ו-$\\rho$ כך ש-$|f^{(k)}(0)|\\le\\frac{M\\,k!}{\\rho^k}$ עבור כל $k\\in\\mathbb{N}\\cup\\{0\\}$ אך טור טיילור של $f$ סביב $0$ איננו מתכנס ל-$f$ בקטע $(-\\rho,\\rho)$.',
            },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        points: 25,
        summary:
          '$g_n(x)=f(x/n)$: א. $f$ רציפה ב-0 ⟹ $g_n\\to f(0)$ במ"ש ב-$[a,b]$ · ב. דוגמה: $f$ לא רציפה ב-0 ו-$g_n$ לא מתכנסת נקודתית ב-$[-1,1]$ · ג. דוגמה: $f$ לא רציפה ב-0 ו-$g_n$ מתכנסת במ"ש ב-$\\mathbb R$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'func_sequences',
            points: 13,
            summary: '$f$ רציפה ב-0 ⟹ $g_n\\to f(0)$ במ"ש ב-$[a,b]$',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'func_sequences',
            points: 6,
            summary: 'דוגמה: $f$ לא רציפה ב-0 ו-$g_n$ לא מתכנסת נקודתית ב-$[-1,1]$',
          },
          {
            id: 'ג',
            type: 'counterexample',
            topic: 'func_sequences',
            points: 6,
            summary: 'דוגמה: $f$ לא רציפה ב-0 ו-$g_n$ מתכנסת במ"ש ב-$\\mathbb R$',
          },
        ],
        wording: {
          text: 'נתונה פונקציה $f:\\mathbb{R}\\to\\mathbb{R}$. נגדיר סדרת פונקציות $g_n:\\mathbb{R}\\to\\mathbb{R}$ ע"י $g_n(x)=f\\left(\\frac{x}{n}\\right)$.',
          parts: [
            {
              id: 'א',
              text: 'יהיו $a,b\\in\\mathbb{R}$ כך ש-$a<b$. הוכיחו שאם $f$ רציפה ב-$0$ אזי $(g_n)_{n=1}^{\\infty}$ מתכנסת במידה שווה ב-$[a,b]$ לפונקציה הקבועה $f(0)$.',
            },
            {
              id: 'ב',
              text: 'תנו דוגמא לפונקציה $f:\\mathbb{R}\\to\\mathbb{R}$ שאיננה רציפה ב-$0$ כך שהסדרה $(g_n)_{n=1}^{\\infty}$ איננה מתכנסת נקודתית ב-$[-1,1]$.',
            },
            {
              id: 'ג',
              text: 'תנו דוגמא לפונקציה $f:\\mathbb{R}\\to\\mathbb{R}$ שאיננה רציפה ב-$0$ כך שהסדרה $(g_n)_{n=1}^{\\infty}$ מתכנסת במידה שווה ב-$\\mathbb{R}$.',
            },
          ],
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        topic: 'uniform_continuity',
        points: 5,
        summary: '$f$ רציפה ב-$[0,\\infty)$ ו-$\\lim(f(x)-x)=0$ ⟹ $f$ רציפה במ"ש',
        wording: {
          text: 'אם $f:[0,\\infty)\\to\\mathbb{R}$ פונקציה רציפה המקיימת $\\lim_{x\\to\\infty}(f(x)-x)=0$, אזי $f$ רציפה במידה שווה ב-$[0,\\infty)$.',
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'counterexample',
        topic: 'limsup',
        topics: ['series_pos'],
        points: 5,
        summary: '$a_n>0$ ו-$\\limsup na_n=1$ ⟹ $\\sum a_n$ מתבדר',
        wording: {
          text: 'אם $(a_n)_{n=1}^{\\infty}$ סדרה של מספרים ממשיים חיוביים כך ש-$\\limsup_{n\\to\\infty}(n\\,a_n)=1$, אזי $\\sum_{n=1}^{\\infty}a_n$ מתבדר.',
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'counterexample',
        topic: 'riemann_int',
        points: 5,
        summary: '$f$ אינטגרבילית ב-$[0,1]$ ⟹ $\\lim_{h\\to0^+}\\int_0^c(f(x+h)-f(x))dx=0$',
        wording: {
          text: 'תהי $f:[0,1]\\to\\mathbb{R}$ פונקציה אינטגרבילית ב-$[0,1]$. אזי לכל $0\\le c<1$ מתקיים: $\\lim_{h\\to0^+}\\int_0^c(f(x+h)-f(x))\\,dx=0$.',
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        topic: 'improper_int',
        points: 5,
        summary:
          '$f$ רציפה, $g$ רציפה וחסומה ו-$\\int_0^\\infty f$ מתכנס ⟹ $\\int_0^\\infty fg$ מתכנס',
        wording: {
          text: 'תהי $g:\\mathbb{R}\\to\\mathbb{R}$ רציפה וחסומה ותהי $f:\\mathbb{R}\\to\\mathbb{R}$ פונקציה רציפה כך ש-$\\int_0^{\\infty}f(x)\\,dx$ מתכנס. אז $\\int_0^{\\infty}f(x)g(x)\\,dx$ מתכנס.',
        },
      },
    ],
  },
  {
    code: '2015s_א_I',
    source: '80132_2015_2_1_1',
    year: 2015,
    moed: 'א',
    semester: 'spring',
    date: '02.07.15',
    lecturers: ['ד"ר ד. מנגובי'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 30,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 50,
        choose: 2,
        from: ['ב3', 'ב4', 'ב5'],
        note: "ענו על 2 מתוך 3 — 25 נק' לשאלה",
      },
      {
        name: 'פרק ג',
        points: 20,
        from: ['ג6', 'ג7', 'ג8', 'ג9'],
        note: "הוכיחו או הפריכו — 5 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        points: 30,
        summary:
          'א. הגדירו אינטגרביליות של $g$ חסומה · ב. $m\\le f\\le M$, פרמטר $<\\delta$: $U(f,P\\cup\\{t_0\\})\\le U(f,P)\\le U(f,P\\cup\\{t_0\\})+(M-m)\\delta$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'riemann_int',
            summary: 'הגדירו אינטגרביליות של $g$ חסומה',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'riemann_int',
            summary:
              '$m\\le f\\le M$, פרמטר $<\\delta$: $U(f,P\\cup\\{t_0\\})\\le U(f,P)\\le U(f,P\\cup\\{t_0\\})+(M-m)\\delta$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהא $g:[a,b]\\to\\mathbb{R}$ פונקצייה חסומה. הגדירו את המושג: הפונקצייה $g$ אינטגרבילית בקטע $[a,b]$.',
            },
            {
              id: 'ב',
              text: 'יהיו $m,M\\in\\mathbb{R}$ ותהא $f:[a,b]\\to\\mathbb{R}$ פונקצייה כך ש-$m\\le f(x)\\le M$ עבור כל $x\\in[a,b]$. תהא $P$ חלוקה של הקטע $[a,b]$ עם פרמטר חלוקה קטן מ-$\\delta$ (כלומר, אורך כל קטע חלוקה קטן מ-$\\delta$). יהא $t_0\\in[a,b]$. הוכיחו: $U(f,P\\cup\\{t_0\\})\\le U(f,P)\\le U(f,P\\cup\\{t_0\\})+(M-m)\\delta$. עליכם להוכיח את שני אי-השיוויונים ישירות מההגדרות.',
            },
          ],
        },
      },
      {
        id: 'א2',
        number: 2,
        type: 'proof_theorem',
        topic: 'power_series',
        points: 30,
        summary: 'קיים $0\\le R\\le\\infty$: הטור מתכנס בהחלט ל-$|x_0|<R$ ומתבדר ל-$|x_0|>R$',
        wording: {
          text: 'תהי $(a_k)_{k=0}^{\\infty}$ סדרה של מספרים ממשיים ויהא $\\sum_{k=0}^{\\infty}a_kx^k$ טור חזקות.\nהוכיחו שקיים $0\\le R\\le\\infty$ כך שאם $|x_0|<R$ אז הטור מתכנס בהחלט בנקודה $x=x_0$ ואם $|x_0|>R$ אז הטור מתבדר בנקודה $x=x_0$.',
        },
      },
      {
        id: 'ב3',
        number: 3,
        points: 25,
        summary:
          '$a_n>0$, $S_n=\\sum_1^na_k$: א. $\\frac{a_{p+1}}{S_{p+1}}+\\cdots+\\frac{a_q}{S_q}\\ge1-\\frac{S_p}{S_q}$ · ב. $\\sum a_k=\\infty$ ⟹ $\\sum\\frac{a_k}{S_k}$ מתבדר',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'series_pos',
            summary: '$\\frac{a_{p+1}}{S_{p+1}}+\\cdots+\\frac{a_q}{S_q}\\ge1-\\frac{S_p}{S_q}$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'series_pos',
            summary: '$\\sum a_k=\\infty$ ⟹ $\\sum\\frac{a_k}{S_k}$ מתבדר',
          },
        ],
        wording: {
          text: 'תהא $(a_n)_{n=1}^{\\infty}$ סדרת מספרים חיוביים ממש. נגדיר $S_n:=\\sum_{k=1}^{n}a_k$.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו שלכל $q,p$ טבעיים כך ש-$q>p$ מתקיים $\\frac{a_{p+1}}{S_{p+1}}+\\frac{a_{p+2}}{S_{p+2}}+\\ldots+\\frac{a_q}{S_q}\\ge1-\\frac{S_p}{S_q}$.',
            },
            {
              id: 'ב',
              text: "נניח ש-$\\sum_{k=1}^{\\infty}a_k=\\infty$ (כלומר הטור מתבדר לאינסוף). הסיקו מסעיף א' שהטור $\\sum_{k=1}^{\\infty}\\frac{a_k}{S_k}$ מתבדר.",
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        points: 25,
        summary:
          'א. $x^n-x^{n+1}$ מתכנסת במ"ש ב-$(0,1)$ · ב. $g_n\\to g$ במ"ש ב-$[0,1]$ ו-$g$ רציפה ב-0 ⟹ $g_n(1/n)\\to g(0)$',
        subparts: [
          {
            id: 'א',
            type: 'counterexample',
            topic: 'func_sequences',
            summary: '$x^n-x^{n+1}$ מתכנסת במ"ש ב-$(0,1)$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'func_sequences',
            summary: '$g_n\\to g$ במ"ש ב-$[0,1]$ ו-$g$ רציפה ב-0 ⟹ $g_n(1/n)\\to g(0)$',
          },
        ],
        wording: {
          text: "בשאלה זו אין קשר לוגי בין סעיף א' לסעיף ב'.",
          parts: [
            {
              id: 'א',
              text: 'נגדיר $f_n(x)=x^n-x^{n+1}$ לכל $x\\in(0,1)$ ולכל $n\\in\\mathbb{N}$. הוכיחו שסדרת הפונקציות $(f_n)_{n=1}^{\\infty}$ מתכנסת במידה שווה בקטע $(0,1)$.',
            },
            {
              id: 'ב',
              text: 'נתון שסדרת הפונקציות $(g_n)_{n=1}^{\\infty}$ מתכנסת במידה שווה לפונקצייה $g$ בקטע $[0,1]$. בנוסף נתון ש-$g$ רציפה באפס. הוכיחו ש-$\\lim_{n\\to\\infty}g_n(\\frac{1}{n})=g(0)$.',
            },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        topics: ['improper_int'],
        points: 25,
        summary:
          'א. חשבו $\\lim_{x\\to0^+}\\frac{\\sqrt{1-\\cos x}}x$ · ב. (i) $\\int_a^{a+T}\\frac{|\\sin x|}{x^2}\\le\\frac1a$; (ii) $|\\int_a^{a+T}\\frac{\\sin x}{x^2}|\\le\\frac3{a^2}$ (בחלקים)',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'lhopital',
            summary: 'חשבו $\\lim_{x\\to0^+}\\frac{\\sqrt{1-\\cos x}}x$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'improper_int',
            summary:
              '(i) $\\int_a^{a+T}\\frac{|\\sin x|}{x^2}\\le\\frac1a$; (ii) $|\\int_a^{a+T}\\frac{\\sin x}{x^2}|\\le\\frac3{a^2}$ (בחלקים)',
          },
        ],
        wording: {
          text: "בשאלה זו אין קשר לוגי בין סעיף א' לסעיף ב'.",
          parts: [
            { id: 'א', text: 'חשבו $\\lim_{x\\to0^+}\\frac{\\sqrt{1-\\cos x}}{x}$' },
            {
              id: 'ב.i',
              text: 'הוכיחו שלכל $a,T>0$ מתקיים: $\\int_a^{a+T}\\frac{|\\sin x|}{x^2}\\,dx\\le\\frac{1}{a}$',
            },
            {
              id: 'ב.ii',
              text: 'הוכיחו שלכל $a,T>0$ מתקיים: $\\left|\\int_a^{a+T}\\frac{\\sin x}{x^2}\\,dx\\right|\\le\\frac{3}{a^2}$ (תוכלו להיעזר באינטגרצייה בחלקים).',
            },
          ],
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        topic: 'func_sequences',
        points: 5,
        summary: '$f_n\\to f$, $g_n\\to g$ במ"ש ב-$(0,1)$ ⟹ $f_ng_n$ מתכנסת במ"ש',
        wording: {
          text: 'תהיינה $(f_n)_{n=1}^{\\infty}$ ו-$(g_n)_{n=1}^{\\infty}$ סדרות פונקציות המתכנסות במידה שווה בקטע $(0,1)$. אזי גם סדרת המכפלה $(f_n\\cdot g_n)_{n=1}^{\\infty}$ מתכנסת במידה שווה בקטע $(0,1)$.',
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'counterexample',
        topic: 'riemann_int',
        points: 5,
        summary: '$f^3$ אינטגרבילית ⟹ $f$ אינטגרבילית',
        wording: {
          text: 'תהא $f:[a,b]\\to\\mathbb{R}$. אם $f^3$ אינטגרבילית בקטע $[a,b]$, אזי גם $f$ אינטגרבילית ב-$[a,b]$.',
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'counterexample',
        topic: 'improper_int',
        points: 5,
        summary: '$f\\ge0$ עולה ורציפה ב-$[a,b)$ ו-$\\int_a^be^{f}$ מתכנס ⟹ $\\int_a^bf^7$ מתכנס',
        wording: {
          text: 'תהא $f:[a,b]\\to\\mathbb{R}$ פונקצייה מונוטונית עולה, אי-שלילית ורציפה בקטע $(a,b]$. נניח ש-$\\int_a^be^{f(x)}\\,dx$ מתכנס. אז גם $\\int_a^b(f(x))^7\\,dx$ מתכנס.',
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        topic: 'taylor',
        points: 5,
        summary:
          "$f\\in C^3$, $f(0)=f'(0)=0$, $f''(0)=2$ ⟹ קיים $c\\in(0,1)$ עם $\\frac{f'''(c)}{3!}=f(1)-1$",
        wording: {
          text: "תהא $f:(-2,2)\\to\\mathbb{R}$ גזירה שלוש פעמים וכל נגזרותיה רציפות. נניח $f(0)=0$, $f'(0)=0$ ו-$f''(0)=2$. אזי קיימת נקודה $0<c<1$ כך ש-$\\frac{f'''(c)}{3!}=f(1)-1$.",
        },
      },
    ],
  },
  {
    code: '2015s_ב_I',
    source: '80132_2015_2_2_1',
    year: 2015,
    moed: 'ב',
    semester: 'spring',
    date: '02.08.15',
    lecturers: ['ד"ר ד. מנגובי'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 30,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 50,
        choose: 2,
        from: ['ב3', 'ב4', 'ב5'],
        note: "ענו על 2 מתוך 3 — 25 נק' לשאלה",
      },
      {
        name: 'פרק ג',
        points: 20,
        from: ['ג6', 'ג7', 'ג8', 'ג9'],
        note: "הוכיחו או הפריכו — 5 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        points: 30,
        summary:
          "א. הגדירו את פולינום טיילור $P_n$ סביב 0; מהי נוסחתו · ב. שארית לגראנז': $R_n(x_1)=\\frac{f^{(n+1)}(c)}{(n+1)!}x_1^{n+1}$",
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'taylor',
            summary: 'הגדירו את פולינום טיילור $P_n$ סביב 0; מהי נוסחתו',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'taylor',
            summary: "שארית לגראנז': $R_n(x_1)=\\frac{f^{(n+1)}(c)}{(n+1)!}x_1^{n+1}$",
          },
        ],
        wording: {
          text: 'תהא $f:(-1,1)\\to\\mathbb{R}$ פונקצייה גזירה $n$ פעמים בקטע $(-1,1)$ וכל נגזרותיה רציפות בקטע $(-1,1)$.',
          parts: [
            {
              id: 'א',
              text: 'הגדירו את פולינום טיילור $P_n$ מדרגה $n$ של $f$ סביב אפס. מהי נוסחתו?',
            },
            {
              id: 'ב',
              text: 'נגדיר $R_n:=f-P_n$, ותהא $x_1\\in(0,1)$. הוכיחו שאם $f$ גזירה $n+1$ פעמים ב-$(-1,1)$, אזי קיימת $0<c<x_1$ כך ש-$R_n(x_1)=\\frac{f^{(n+1)}(c)}{(n+1)!}x_1^{n+1}$',
            },
          ],
        },
      },
      {
        id: 'א2',
        number: 2,
        topics: ['power_series'],
        points: 30,
        summary: 'א. מבחן M של ויירשטראס · ב. טור חזקות ברדיוס $R$ מתכנס במ"ש ב-$[-r,r]$ ל-$r<R$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'func_series',
            summary: 'מבחן M של ויירשטראס',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'power_series',
            summary: 'טור חזקות ברדיוס $R$ מתכנס במ"ש ב-$[-r,r]$ ל-$r<R$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהא $(f_k)_{k=1}^{\\infty}$ סדרת פונקציות בתחום $I$ ותהא $(M_k)_{k=1}^{\\infty}$ סדרה של מספרים. נתון שהטור $\\sum_{k=1}^{\\infty}M_k$ מתכנס ושלכל $x\\in I$ מתקיים $|f_k(x)|\\le M_k$. הוכיחו שהטור $\\sum_{k=1}^{\\infty}f_k(x)$ מתכנס במידה שווה ב-$I$.',
            },
            {
              id: 'ב',
              text: 'תהי $(a_k)_{k=0}^{\\infty}$ סדרה של מספרים ממשיים. נתון שטור החזקות $\\sum_{k=0}^{\\infty}a_kx^k$ בעל רדיוס התכנסות $0<R$. יהא $0<r<R$. הוכיחו שהטור $\\sum_{k=0}^{\\infty}a_kx^k$ מתכנס במידה שווה בקטע $[-r,r]$.',
            },
          ],
        },
      },
      {
        id: 'ב3',
        number: 3,
        topics: ['riemann_sums'],
        points: 25,
        summary:
          'א. העריכו $\\arctan(0.1)$ בדיוק $10^{-5}$ · ב. $f$ ליפשיץ: $|\\int_0^1f-\\frac1n\\sum f(k/n)|\\le\\frac Ln$',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'taylor',
            summary: 'העריכו $\\arctan(0.1)$ בדיוק $10^{-5}$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'riemann_sums',
            summary: '$f$ ליפשיץ: $|\\int_0^1f-\\frac1n\\sum f(k/n)|\\le\\frac Ln$',
          },
        ],
        wording: {
          text: "בשאלה זו אין קשר לוגי בין סעיף א' לסעיף ב'.",
          parts: [
            {
              id: 'א',
              text: 'העריכו את $\\arctan(0.1)$ בדיוק של $10^{-5}$. כלומר, מצאו $k$ טבעי כך ש-$\\frac{k}{10^5}\\le\\arctan(0.1)<\\frac{k+1}{10^5}$',
            },
            {
              id: 'ב',
              text: 'תהא $f:[0,1]\\to\\mathbb{R}$ פונקציה המקיימת $|f(x)-f(y)|\\le L|x-y|$ לכל $x,y\\in[0,1]$. הוכיחו ש-$\\left|\\int_0^1f(t)\\,dt-\\frac{1}{n}\\sum_{k=1}^{n}f\\left(\\frac{k}{n}\\right)\\right|\\le\\frac{L}{n}$',
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        topics: ['func_sequences'],
        points: 25,
        summary:
          'א. חשבו $\\int_0^{\\pi/2}\\frac{d\\theta}{1+\\sin\\theta}$ · ב. $f_n=\\frac{x^2}{x^2+(nx-1)^2}$ מתכנסת במ"ש ב-$(\\delta,1)$',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'integration_techniques',
            summary: 'חשבו $\\int_0^{\\pi/2}\\frac{d\\theta}{1+\\sin\\theta}$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'func_sequences',
            summary: '$f_n=\\frac{x^2}{x^2+(nx-1)^2}$ מתכנסת במ"ש ב-$(\\delta,1)$',
          },
        ],
        wording: {
          text: "בשאלה זו אין קשר לוגי בין סעיף א' לסעיף ב'.",
          parts: [
            { id: 'א', text: 'חשבו: $\\int_0^{\\pi/2}\\frac{1}{1+\\sin\\theta}\\,d\\theta$' },
            {
              id: 'ב',
              text: 'בקטע $(0,1)$ נגדיר את סדרת הפונקציות $(f_n)_{n=1}^{\\infty}$ ע"י $f_n(x)=\\frac{x^2}{x^2+(nx-1)^2}$. יהא $0<\\delta<1$. הוכיחו שהסדרה $(f_n)_{n=1}^{\\infty}$ מתכנסת במידה שווה בקטע $(\\delta,1)$.',
            },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        points: 25,
        summary:
          '$a_k\\ge0$ ו-$\\sum a_k$ מתבדר: א. אם $\\lim ka_k$ קיים במובן הרחב אז $\\sum\\frac{a_k}{1+ka_k}$ מתבדר · ב. דוגמה שבה $\\sum\\frac{a_k}{1+ka_k}$ מתכנס',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'series_pos',
            summary: 'אם $\\lim ka_k$ קיים במובן הרחב אז $\\sum\\frac{a_k}{1+ka_k}$ מתבדר',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'series_pos',
            summary: 'דוגמה שבה $\\sum\\frac{a_k}{1+ka_k}$ מתכנס',
          },
        ],
        wording: {
          text: 'תהי $(a_k)_{k=1}^{\\infty}$ סדרה של מספרים ממשיים אי-שליליים כך שהטור $\\sum_{k=1}^{\\infty}a_k$ מתבדר.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו שאם $\\lim_{k\\to\\infty}ka_k$ קיים במובן הרחב, אזי הטור $\\sum_{k=1}^{\\infty}\\frac{a_k}{1+ka_k}$ מתבדר.',
            },
            {
              id: 'ב',
              text: 'מצאו דוגמא לסדרה של ממשיים אי-שליליים $(a_k)_{k=1}^{\\infty}$ כך ש-$\\sum_{k=1}^{\\infty}a_k$ מתבדר ואילו $\\sum_{k=1}^{\\infty}\\frac{a_k}{1+ka_k}$ מתכנס.',
            },
          ],
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        topic: 'func_sequences',
        topics: ['uniform_continuity'],
        points: 5,
        summary: '$f_n$ במ"ש ב-$[1,\\infty)$ ו-$g$ רציפה ⟹ $g\\circ f_n$ במ"ש',
        wording: {
          text: 'תהא $(f_n)_{n=1}^{\\infty}$ סדרת פונקציות שמתכנסת במידה שווה בקרן $[1,\\infty)$, ותהא $g:\\mathbb{R}\\to\\mathbb{R}$ פונקצית רציפה. אזי סדרת ההרכבות $(g\\circ f_n)_{n=1}^{\\infty}$ מתכנסת במידה שווה בקרן $[1,\\infty)$.',
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'counterexample',
        topic: 'series_alt',
        points: 5,
        summary: '$\\sum_{k\\ge2}\\frac{(-1)^k}{k+(-1)^k}$ מתכנס',
        wording: { text: 'הטור $\\sum_{k=2}^{\\infty}\\frac{(-1)^k}{k+(-1)^k}$ מתכנס.' },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'counterexample',
        topic: 'improper_int',
        points: 5,
        summary: '$\\int_1^\\infty x^2\\sin(x^4)dx$ מתכנס',
        wording: { text: 'האינטגרל $\\int_1^{\\infty}x^2\\sin(x^4)\\,dx$ מתכנס.' },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        topic: 'ftoc',
        points: 5,
        summary: "$F(x)=\\int_0^{x^2}\\sqrt{1+t^3}dt$ ⟹ $32<F'(2)<36$",
        wording: {
          text: 'תהא $F:\\mathbb{R}\\to\\mathbb{R}$ המוגדרת ע"י $F(x)=\\int_0^{x^2}\\sqrt{1+t^3}\\,dt$. אזי $32<F\'(2)<36$.',
        },
      },
    ],
  },
  {
    code: '2016s_א_I',
    source: '80132_2016_2_1_1',
    year: 2016,
    moed: 'א',
    semester: 'spring',
    date: '27.06.16',
    lecturers: ["פרופ' דן מנגובי"],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 30,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 50,
        choose: 2,
        from: ['ב3', 'ב4', 'ב5'],
        note: "ענו על 2 מתוך 3 — 25 נק' לשאלה",
      },
      {
        name: 'פרק ג',
        points: 20,
        from: ['ג6', 'ג7', 'ג8', 'ג9'],
        note: "הוכיחו או הפריכו — 5 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        points: 30,
        summary:
          'א. הגדירו התכנסות במ"ש · ב. גבול במ"ש של רציפות רציף · ג. דוגמה: $g_n$ לא רציפות, $g_n\\to g$ במ"ש ו-$g$ רציפה',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'func_sequences',
            points: 5,
            summary: 'הגדירו התכנסות במ"ש',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'func_sequences',
            points: 20,
            summary: 'גבול במ"ש של רציפות רציף',
          },
          {
            id: 'ג',
            type: 'counterexample',
            topic: 'func_sequences',
            points: 5,
            summary: 'דוגמה: $g_n$ לא רציפות, $g_n\\to g$ במ"ש ו-$g$ רציפה',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהא $(f_n:I\\to\\mathbb{R})_{n=1}^{\\infty}$ סדרת פונקציות המוגדרות בקטע $I$. תהא $f:I\\to\\mathbb{R}$ פונקצייה. הגדירו את המושג: הסדרה $(f_n)_{n=1}^{\\infty}$ מתכנסת במידה שווה בקטע $I$ לפונקצייה $f$.',
            },
            {
              id: 'ב',
              text: 'הוכיחו, שאם לכל $n$ הפונקצייה $f_n$ רציפה ב-$I$ והסדרה $(f_n)_{n=1}^{\\infty}$ מתכנסת במידה שווה ב-$I$ ל-$f$, אז $f$ רציפה ב-$I$.',
            },
            {
              id: 'ג',
              text: 'תנו דוגמא לסדרת פונקציות $(g_n)_{n=1}^{\\infty}$ המתכנסת במידה שווה בקטע $I$ לפונקצייה $g$ כך שלכל $n$ הפונקצייה $g_n$ איננה רציפה ב-$I$, ואילו הפונקצייה $g$ רציפה ב-$I$.',
            },
          ],
        },
      },
      {
        id: 'א2',
        number: 2,
        points: 30,
        summary:
          "א. $f$ רציפה מימין ב-$x_0$ ⟹ $F$ גזירה מימין ו-$F'_+(x_0)=f(x_0)$ · ב. דוגמה: $G=\\int_a^xg$ גזירה אבל $G'\\ne g$",
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'ftoc',
            points: 25,
            summary: "$f$ רציפה מימין ב-$x_0$ ⟹ $F$ גזירה מימין ו-$F'_+(x_0)=f(x_0)$",
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'ftoc',
            points: 5,
            summary: "דוגמה: $G=\\int_a^xg$ גזירה אבל $G'\\ne g$",
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: "תהא $f:[a,b]\\to\\mathbb{R}$ אינטגרבילית. נניח ש-$f$ רציפה מימין בנקודה $x_0\\in[a,b]$. נגדיר $F(x):=\\int_a^xf(t)\\,dt$. הוכיחו ש-$F$ גזירה מימין בנקודה $x_0$ ומתקיים $F'_+(x_0)=f(x_0)$ (כאן $F'_+(x_0)$ מציין את הערך של הנגזרת הימנית של $F$ בנקודה $x_0$).",
            },
            {
              id: 'ב',
              text: "תנו דוגמא לפונקצייה $g$ אינטגרבילית בקטע $[a,b]$ כך ש-$G(x)=\\int_a^xg(t)\\,dt$ היא פונקצייה גזירה, אבל לא מתקיים $G'=g$.",
            },
          ],
        },
      },
      {
        id: 'ב3',
        number: 3,
        topics: ['riemann_int'],
        points: 25,
        summary:
          'א. פונקציה קדומה ל-$\\frac{x^2}{(x+1)^2(x-1)}$ ב-$(1,\\infty)$ · ב. $f>C>0$ אינטגרבילית ⟹ $1/f$ אינטגרבילית (מההגדרה)',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'integration_techniques',
            points: 12,
            summary: 'פונקציה קדומה ל-$\\frac{x^2}{(x+1)^2(x-1)}$ ב-$(1,\\infty)$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'riemann_int',
            points: 13,
            summary: '$f>C>0$ אינטגרבילית ⟹ $1/f$ אינטגרבילית (מההגדרה)',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'מצאו פונקצייה קדומה ל-$f(x)=\\frac{x^2}{(x+1)^2(x-1)}$ ב-$(1,\\infty)$.',
            },
            {
              id: 'ב',
              text: 'תהא $f:[a,b]\\to\\mathbb{R}$ פונקצייה אינטגרבילית. נניח שקיים $C>0$ כך שלכל $x\\in[a,b]$ מתקיים $f(x)>C$. הוכיחו ישירות מהגדרת האינטגרביליות (או קריטריון רימן) ש-$1/f$ אינטגרבילית ב-$[a,b]$.',
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        topics: ['series_alt'],
        points: 25,
        summary:
          '$f_k\\ge0$ סדרה יורדת של פונקציות: א. $f_k\\to0$ נקודתית ⟹ $\\sum(-1)^kf_k$ מתכנס נקודתית · ב. $f_k\\to0$ במ"ש ⟹ $\\sum(-1)^kf_k$ במ"ש',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'func_series',
            points: 12,
            summary: '$f_k\\to0$ נקודתית ⟹ $\\sum(-1)^kf_k$ מתכנס נקודתית',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'func_series',
            points: 13,
            summary: '$f_k\\to0$ במ"ש ⟹ $\\sum(-1)^kf_k$ במ"ש',
          },
        ],
        wording: {
          text: 'תהא $(f_k:I\\to\\mathbb{R})_{k=1}^{\\infty}$ סדרה מונוטונית יורדת של פונקציות אי-שליליות בקטע $I$.',
          parts: [
            {
              id: 'א',
              text: 'נניח שהסדרה $(f_k)_{k=1}^{\\infty}$ מתכנסת נקודתית לאפס ב-$I$. הוכיחו שהטור $\\sum_{k=1}^{\\infty}(-1)^kf_k$ מתכנס נקודתית ב-$I$.',
            },
            {
              id: 'ב',
              text: 'נניח שהסדרה $(f_k)_{k=1}^{\\infty}$ מתכנסת במידה שווה לאפס ב-$I$. הוכיחו שהטור $\\sum_{k=1}^{\\infty}(-1)^kf_k$ מתכנס במידה שווה ב-$I$.',
            },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        topics: ['series_alt'],
        points: 25,
        summary:
          '$f(x)=\\sum\\frac{(-1)^kx^{2k}}{(2k)!}$ (בלי ידע על פונקציות טריגונומטריות): א. הזנב מ-$N\\ge|x|$ הוא טור לייבניץ · ב. $f(2)<0$ · ג. קיים $x_0$ עם $f(x_0)=0$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'series_alt',
            points: 10,
            summary: 'הזנב מ-$N\\ge|x|$ הוא טור לייבניץ',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'series_alt',
            points: 10,
            summary: '$f(2)<0$',
          },
          {
            id: 'ג',
            cancelled: true,
            type: 'proof_short',
            topic: 'power_series',
            points: 5,
            summary: 'קיים $x_0$ עם $f(x_0)=0$',
          },
        ],
        wording: {
          text: 'נגדיר $f(x):=\\sum_{k=0}^{\\infty}\\frac{(-1)^kx^{2k}}{(2k)!}$ (ראינו בהרצאה שטור זה מתכנס לכל $x$ ממשי).\nהערה: בשאלה זו אין להשתמש בידע על הפונקציות הטריגונומטריות המבוסס על ההגדרות הגיאומטריות שלהן.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו שזנב הטור $\\sum_{k=N}^{\\infty}\\frac{(-1)^kx^{2k}}{(2k)!}$ הוא טור לייבניץ לכל $N\\ge|x|$.',
            },
            { id: 'ב', text: "העזרו בסעיף א' כדי להוכיח ש-$f(2)<0$." },
            { id: 'ג', text: 'הסיקו שקיימת נקודה $x_0$ כך ש-$f(x_0)=0$.' },
          ],
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        topic: 'func_sequences',
        points: 5,
        summary: '$f_n$ חסומות ו-$f_n\\to f$ במ"ש ב-$(a,b)$ ⟹ חסומות במשותף',
        wording: {
          text: 'תהי $(f_n)_{n=1}^{\\infty}$ סדרה של פונקציות חסומות המתכנסת במידה שווה בקטע $(a,b)$. אז קיים $M>0$ כך שלכל $n$ טבעי ולכל $x$ ב-$(a,b)$ מתקיים $|f_n(x)|<M$.',
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'counterexample',
        topic: 'series_basic',
        points: 5,
        summary: '$\\sum a_k$ מתכנס ⟹ $\\sum2^{-k}a_k$ מתכנס',
        wording: {
          text: 'אם הטור $\\sum_{k=1}^{\\infty}a_k$ מתכנס, אז הטור $\\sum_{k=1}^{\\infty}2^{-k}a_k$ מתכנס.',
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'counterexample',
        topic: 'improper_int',
        points: 5,
        summary: '$f\\ge0$ רציפה ו-$\\int_a^\\infty e^{f}$ מתכנס ⟹ $\\int_a^\\infty f^7$ מתכנס',
        wording: {
          text: 'תהא $f:[a,\\infty)\\to\\mathbb{R}$ רציפה ואי שלילית. נניח ש-$\\int_a^{\\infty}e^{f(t)}\\,dt$ מתכנס. אז גם $\\int_a^{\\infty}(f(t))^7\\,dt$ מתכנס.',
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        topic: 'ftoc',
        points: 5,
        summary: "$f$ אינטגרבילית בעלת פונקציה קדומה ⟹ $F(x)=\\int_a^xf$ גזירה ו-$F'=f$",
        wording: {
          text: "תהא $f:[a,b]\\to\\mathbb{R}$ פונקצייה אינטגרבילית בעלת פונקצייה קדומה. נגדיר פונקצייה $F:[a,b]\\to\\mathbb{R}$ על ידי $F(x):=\\int_a^xf(t)\\,dt$. אז $F$ גזירה ב-$[a,b]$ ומתקיים $F'=f$ ב-$[a,b]$.",
        },
      },
    ],
  },
  {
    code: '2016s_ב_I',
    source: '80132_2016_2_2_1',
    year: 2016,
    moed: 'ב',
    semester: 'spring',
    date: '31.07.16',
    lecturers: ["פרופ' ד. מנגובי"],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 30,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 50,
        choose: 2,
        from: ['ב3', 'ב4', 'ב5'],
        note: "ענו על 2 מתוך 3 — 25 נק' לשאלה",
      },
      {
        name: 'פרק ג',
        points: 20,
        from: ['ג6', 'ג7', 'ג8', 'ג9'],
        note: "הוכיחו או הפריכו — 5 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        points: 30,
        summary:
          'א. $F$ קדומה ל-$f$ אינטגרבילית ⟹ $\\int_a^bf=F(b)-F(a)$ · ב. דוגמה: $g$ אינטגרבילית ו-$G=\\int_a^xg$ לא גזירה; האם ל-$g$ יש קדומה',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'ftoc',
            points: 25,
            summary: '$F$ קדומה ל-$f$ אינטגרבילית ⟹ $\\int_a^bf=F(b)-F(a)$',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'ftoc',
            points: 5,
            summary: 'דוגמה: $g$ אינטגרבילית ו-$G=\\int_a^xg$ לא גזירה; האם ל-$g$ יש קדומה',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהא $f$ פונקצייה אינטגרבילית בקטע $[a,b]$. תהא $F$ פונקצייה קדומה של $f$. הוכיחו ש-$\\int_a^bf(t)\\,dt=F(b)-F(a)$.',
            },
            {
              id: 'ב.i',
              text: 'תנו דוגמא לפונקצייה $g:[a,b]\\to\\mathbb{R}$ אינטגרבילית, כך שהפונקצייה $G$ המוגדרת על ידי $G(x):=\\int_a^xg(t)\\,dt$ איננה פונקצייה גזירה ב-$[a,b]$.',
            },
            {
              id: 'ב.ii',
              text: 'האם לפונקצייה $g$ שמצאתם בסעיף (i) יש פונקצייה קדומה ב-$[a,b]$? נמקו!',
            },
          ],
        },
      },
      {
        id: 'א2',
        number: 2,
        points: 30,
        summary:
          'א. קיים רדיוס התכנסות $R$: בהחלט ל-$|x|<R$, מתבדר ל-$|x|>R$ · ב. במ"ש ב-$[-r,r]$ ל-$r<R$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'power_series',
            points: 20,
            summary: 'קיים רדיוס התכנסות $R$: בהחלט ל-$|x|<R$, מתבדר ל-$|x|>R$',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'power_series',
            points: 10,
            summary: 'במ"ש ב-$[-r,r]$ ל-$r<R$',
          },
        ],
        wording: {
          text: 'יהא $\\sum_{k=0}^{\\infty}a_kx^k$ טור חזקות סביב אפס.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו שקיים $0\\le R\\le\\infty$ כך שאם $|x|<R$ אז הטור מתכנס בהחלט, ואם $|x|>R$ אז הטור מתבדר.',
            },
            { id: 'ב', text: 'יהא $0<r<R$. הוכיחו שטור החזקות מתכנס במידה שווה בקטע $[-r,r]$.' },
          ],
        },
      },
      {
        id: 'ב3',
        number: 3,
        topics: ['power_series'],
        points: 25,
        summary:
          "$f=\\sqrt{1+x}$: א. טור טיילור סביב 0 · ב. רדיוס ההתכנסות; $g$ סכום הטור · ג. $2(1+x)g'=g$ ב-$(-R,R)$",
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'taylor',
            points: 8,
            summary: 'טור טיילור סביב 0',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'power_series',
            points: 8,
            summary: 'רדיוס ההתכנסות; $g$ סכום הטור',
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'power_series',
            points: 9,
            summary: "$2(1+x)g'=g$ ב-$(-R,R)$",
          },
        ],
        wording: {
          parts: [
            { id: 'א', text: 'חשבו את טור טיילור סביב אפס של הפונקצייה $f(x)=\\sqrt{1+x}$.' },
            {
              id: 'ב',
              text: 'מהו רדיוס ההתכנסות $R$ של הטור מסעיף א? נסמן ב-$g$ את הפונקצייה שהטור מגדיר בקטע $(-R,R)$.',
            },
            { id: 'ג', text: "הוכיחו שלכל $x\\in(-R,R)$ מתקיים $2(1+x)g'(x)=g(x)$." },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        topics: ['series_pos'],
        points: 25,
        summary:
          'א. חשבו $\\int_3^5t^3\\sqrt{t^2-9}dt$ · ב. $a_k>0$, $a_ka_{k+2}<a_{k+1}^2$, $a_1>a_2$: הוכיחו ש-$\\sum a_k$ מתכנס',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'integration_techniques',
            points: 13,
            summary: 'חשבו $\\int_3^5t^3\\sqrt{t^2-9}dt$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'series_pos',
            points: 12,
            summary: '$a_k>0$, $a_ka_{k+2}<a_{k+1}^2$, $a_1>a_2$: הוכיחו ש-$\\sum a_k$ מתכנס',
          },
        ],
        wording: {
          parts: [
            { id: 'א', text: 'חשבו את $\\int_3^5t^3\\sqrt{t^2-9}\\,dt$.' },
            {
              id: 'ב',
              text: 'תהא $(a_k)_{k=1}^{\\infty}$ סדרת מספרים חיוביים ממש. נניח שלכל $k$ מתקיים $a_k\\cdot a_{k+2}<a_{k+1}^2$ ובנוסף $a_1>a_2$. הוכיחו שהטור $\\sum_{k=1}^{\\infty}a_k$ מתכנס.',
            },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        topics: ['series_alt'],
        points: 25,
        summary:
          'א. $f_k=\\mathbf 1_{[k,k+1)}$: האם תנאי מבחן M מתקיימים ל-$\\sum\\frac1kf_k$; האם מתכנס נקודתית; במ"ש · ב. האם $\\sum(-1)^k\\frac{\\sqrt{k^2+5776k+1437}}{\\sqrt{k^3+k+2016}}$ מתכנס',
        subparts: [
          {
            id: 'א',
            type: 'counterexample',
            topic: 'func_series',
            points: 13,
            summary:
              '$f_k=\\mathbf 1_{[k,k+1)}$: האם תנאי מבחן M מתקיימים ל-$\\sum\\frac1kf_k$; האם מתכנס נקודתית; במ"ש',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'series_alt',
            points: 12,
            summary: 'האם $\\sum(-1)^k\\frac{\\sqrt{k^2+5776k+1437}}{\\sqrt{k^3+k+2016}}$ מתכנס',
          },
        ],
        wording: {
          text: 'לכל $k$ טבעי נגדיר $f_k:\\mathbb{R}\\to\\mathbb{R}$ על ידי $f_k(x)=\\begin{cases}0, & x<k\\\\ 1, & k\\le x<k+1\\\\ 0, & x\\ge k+1\\end{cases}$',
          parts: [
            {
              id: 'א.i',
              text: 'האם תנאי מבחן ה-$M$ של וואיירשטראס מתקיימים ב-$\\mathbb{R}$ עבור הטור $\\sum_{k=1}^{\\infty}\\frac{1}{k}f_k$?',
            },
            {
              id: 'א.ii',
              text: 'האם הטור $\\sum_{k=1}^{\\infty}\\frac{1}{k}f_k$ מתכנס נקודתית ב-$\\mathbb{R}$?',
            },
            {
              id: 'א.iii',
              text: 'האם הטור $\\sum_{k=1}^{\\infty}\\frac{1}{k}f_k$ מתכנס במידה שווה ב-$\\mathbb{R}$?',
            },
            {
              id: 'ב',
              text: 'האם הטור $\\sum_{k=1}^{\\infty}(-1)^k\\frac{\\sqrt{k^2+5776k+1437}}{\\sqrt{k^3+k+2016}}$ מתכנס?',
            },
          ],
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        topic: 'series_alt',
        points: 5,
        summary: 'קיימת סדרה כך ש-$\\sum a_k$ ו-$\\sum(-1)^ka_k$ שניהם מתכנסים בתנאי',
        wording: {
          text: 'קיימת סדרת מספרים $(a_k)_{k=1}^{\\infty}$ כך שהטור $\\sum_{k=1}^{\\infty}a_k$ והטור $\\sum_{k=1}^{\\infty}(-1)^ka_k$ שניהם מתכנסים בתנאי.',
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'counterexample',
        topic: 'series_pos',
        points: 5,
        summary: '$\\sum2^ka_{2^k}$ מתכנס ⟹ $\\sum a_k$ מתכנס',
        wording: {
          text: 'אם הטור $\\sum_{k=1}^{\\infty}2^ka_{2^k}$ מתכנס, אז הטור $\\sum_{k=1}^{\\infty}a_k$ מתכנס.',
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'counterexample',
        topic: 'func_sequences',
        points: 5,
        summary: "$f_n$ גזירות, $f_n\\to f$ במידה שווה ו-$f$ גזירה ⟹ $f_n'\\to f'$ נקודתית",
        wording: {
          text: "תהא $(f_n:[0,1]\\to\\mathbb{R})_{n=1}^{\\infty}$ סדרת פונקציות גזירות המתכנסת במידה שווה ב-$[0,1]$ לפונקצייה גזירה $f:[0,1]\\to\\mathbb{R}$. אזי הסדרה $(f_n')_{n=1}^{\\infty}$ מתכנסת נקודתית ל-$f'$ ב-$[0,1]$.",
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        topic: 'improper_int',
        points: 5,
        summary: '$\\int_0^1\\frac{t|\\log t|}{(1-t)^{3/2}}dt$ מתבדר',
        wording: {
          text: 'האינטגרל הלא אמיתי $\\int_0^1\\frac{t\\,|\\log t|}{(1-t)^{3/2}}\\,dt$ מתבדר.',
        },
      },
    ],
  },
  {
    code: '2017s_א_I',
    year: 2017,
    moed: 'א',
    semester: 'spring',
    date: '04.07.17',
    lecturers: ["פרופ' יורם לסט"],
    duration_hours: 3,
    total_points: 102,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 30,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 30,
        choose: 1,
        from: ['ב3', 'ב4'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ג',
        points: 42,
        from: ['ג5', 'ג6', 'ג7', 'ג8', 'ג9', 'ג10'],
        note: "ענו על כל השאלות — 7 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        type: 'proof_theorem',
        topic: 'series_product',
        points: 30,
        summary:
          '$\\sum a_n\\to A$, $\\sum b_n\\to B$ בהחלט — מכפלות $a_j b_k$ מסודרות מתכנסות ל-$AB$',
        wording: {
          text: 'יהיו $\\sum_{n=1}^{\\infty}a_n$ ו-$\\sum_{n=1}^{\\infty}b_n$ שני טורים המתכנסים בהחלט ל-$A$ ו-$B$ בהתאמה.\nהוכיחו שכל טור המורכב מכל המכפלות $a_j b_k$ מסודרות בסדר כלשהו הוא טור מתכנס בהחלט שסכומו שווה למכפלה $A\\cdot B$.',
        },
      },
      {
        id: 'א2',
        number: 2,
        type: 'proof_theorem',
        topic: 'func_sequences',
        points: 30,
        summary: '$f_n\\to f$ במ"ש, כל $f_n$ רציפה ב-$x_0$ ⟹ $f$ רציפה ב-$x_0$',
        wording: {
          text: 'יהיו $a,b\\in\\mathbb{R}$ כך ש-$a<b$, ותהי $(f_n)_{n=1}^{\\infty}$ סדרה של פונקציות על $[a,b]$ המתכנסת במידה שווה על $[a,b]$ לפונקציה גבולית $f$. נניח שעבור נקודה כלשהי $x_0\\in[a,b]$ מתקיים שלכל $n$ טבעי $f_n$ רציפה ב-$x_0$.\nהוכיחו שגם $f$ רציפה ב-$x_0$.',
        },
      },
      {
        id: 'ב3',
        number: 3,
        type: 'proof_short',
        topic: 'series_basic',
        points: 30,
        summary: '$x_{n+1}=x_n+f(x_n)/n$ — מונוטוניות, $x_n=\\sum f(x_k)/k$, $\\lim=\\infty$',
        wording: {
          text: 'נתונה פונקציה רציפה $f:[0,\\infty)\\to(0,\\infty)$ (כלומר $f(x)>0$ עבור כל $x\\ge0$).\nנגדיר סדרה ע"י $x_1=0$ ו-$x_{n+1}=x_n+\\frac{1}{n}f(x_n)$.\nא. (8 נקודות) הוכיחו ש-$(x_n)_{n=1}^{\\infty}$ מונוטונית עולה ממש.\nב. (8 נקודות) הוכיחו שלכל $2\\le n\\in\\mathbb{N}$ מתקיים: $x_n=\\sum_{k=1}^{n-1}\\frac{1}{k}f(x_k)$.\nג. (10 נקודות) הניחו בשלילה ש-$(x_n)_{n=1}^{\\infty}$ חסומה והראו שהנחה זו וסעיף ב\' מובילים לסתירה.\nד. (4 נקודות) הוכיחו ש-$\\lim_{n\\to\\infty}x_n=\\infty$.',
        },
      },
      {
        id: 'ב4',
        number: 4,
        type: 'proof_short',
        topic: 'riemann_sums',
        topics: ['int_series_link'],
        points: 30,
        summary: '$f$ מונוטונית — $\\frac{1}{n}\\sum f(k/n) \\leq \\int f$, $\\lim=\\int f$',
        wording: {
          text: 'נתונה $f:[0,1)\\to\\mathbb{R}$ פונקציה מונוטונית עולה ואי-שלילית כך ש-$\\int_0^1 f(x)\\,dx$ מתכנס.\nא. (12 נקודות) הוכיחו שלכל $2\\le n\\in\\mathbb{N}$ מתקיים: $\\frac{1}{n}\\sum_{k=0}^{n-2}f\\left(\\frac{k}{n}\\right)\\le\\int_0^1 f(x)\\,dx$.\nב. (12 נקודות) יהי $0<\\delta<1$. הוכיחו ש-$\\liminf_{n\\to\\infty}\\left(\\frac{1}{n}\\sum_{k=0}^{n-2}f\\left(\\frac{k}{n}\\right)\\right)\\ge\\int_0^{1-\\delta}f(x)\\,dx$.\nג. (6 נקודות) הסיקו ש-$\\lim_{n\\to\\infty}\\left(\\frac{1}{n}\\sum_{k=0}^{n-2}f\\left(\\frac{k}{n}\\right)\\right)=\\int_0^1 f(x)\\,dx$.',
        },
      },
      {
        id: 'ג5',
        number: 5,
        type: 'counterexample',
        closed: 'multi',
        topic: 'uniform_continuity',
        points: 7,
        summary: 'פונקציה שאינה רציפה במ"ש בקטע פתוח',
        wording: {
          text: 'תהי $f:(a,b)\\to\\mathbb{R}$ פונקציה המקיימת: $\\forall K\\in\\mathbb{R}\\ \\exists x_1,x_2\\in(a,b)\\ \\ |f(x_1)-f(x_2)|>K|x_1-x_2|$.\nאזי $f$ איננה רציפה במידה שווה ב-$(a,b)$.',
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        closed: 'multi',
        topic: 'derivatives',
        points: 7,
        summary: "$f$ גזירה ברציפות, $\\lim x\\cdot f'(x)=1 \\Rightarrow \\lim f(x)=\\infty$",
        wording: {
          text: "תהי $f:(0,\\infty)\\to\\mathbb{R}$ פונקציה גזירה ברציפות המקיימת: $\\lim_{x\\to\\infty}\\left(x f'(x)\\right)=1$. אזי $\\lim_{x\\to\\infty}f(x)=\\infty$.",
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_pos',
        points: 7,
        summary: '$p_n$ עולה חיובי — $\\sum 1/p_n^n$ מתכנס $\\Leftrightarrow$ קיים $k$: $p_k>1$',
        wording: {
          text: 'תהי $(p_n)_{n=1}^{\\infty}$ סדרה מונוטונית עולה ממש של מספרים ממשיים חיוביים.\nאזי הטור $\\sum_{n=1}^{\\infty}\\frac{1}{p_n^n}$ מתכנס אם ורק אם קיים $k\\in\\mathbb{N}$ כך ש-$1<p_k$.',
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'compute',
        closed: 'multi',
        topic: 'integration_techniques',
        points: 7,
        summary: 'הטענה $\\int_0^1 \\ln(1+x^2)\\,dx=\\ln 2+\\frac{\\pi}{4}-2$ — אמת או שקר',
        answer: 'שקר: הערך הוא $\\ln 2+\\frac{\\pi}{2}-2$',
        wording: {
          text: '$\\int_0^1\\ln\\left(1+x^2\\right)dx=\\ln(2)+\\frac{\\pi}{4}-2$.',
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 7,
        summary: '$\\lim f=L\\in\\mathbb{R}$, $\\int_1^\\infty f$ מתכנס ⟹ $L=0$',
        wording: {
          text: 'תהי $f:[1,\\infty)\\to\\mathbb{R}$ פונקציה רציפה כך ש-$\\lim_{x\\to\\infty}f(x)=L\\in\\mathbb{R}$. אם $\\int_1^\\infty f(x)\\,dx$ מתכנס, אזי $L=0$.',
        },
      },
      {
        id: 'ג10',
        number: 10,
        type: 'counterexample',
        closed: 'multi',
        topic: 'power_series',
        points: 7,
        summary: '$\\sum a_n x^n$ עם $R>0$, $a_n\\neq 0$ ⟹ ל-$\\sum x^n/a_n$ יש רדיוס $1/R$',
        wording: {
          text: 'יהי $\\sum_{n=0}^{\\infty}a_n x^n$ טור חזקות בעל רדיוס התכנסות $0<R\\in\\mathbb{R}$. נניח בנוסף כי $a_n\\neq0$ לכל $n$ טבעי.\nאזי לטור החזקות $\\sum_{n=0}^{\\infty}\\frac{1}{a_n}x^n$ יש רדיוס התכנסות $\\frac{1}{R}$.',
        },
      },
    ],
  },
  {
    code: '2017s_ב_I',
    year: 2017,
    moed: 'ב',
    semester: 'spring',
    duration_hours: 3,
    total_points: 102,
    verified: false,
    parts: [
      {
        name: 'פרק א',
        points: 30,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 30,
        choose: 1,
        from: ['ב3', 'ב4'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ג',
        points: 42,
        from: ['ג5', 'ג6', 'ג7', 'ג8', 'ג9', 'ג10'],
        note: "ענו על כל השאלות — 7 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        points: 30,
        missing: true,
      },
      {
        id: 'א2',
        number: 2,
        points: 30,
        missing: true,
      },
      {
        id: 'ב3',
        number: 3,
        points: 30,
        missing: true,
      },
      {
        id: 'ב4',
        number: 4,
        points: 30,
        missing: true,
      },
      {
        id: 'ג5',
        number: 5,
        type: 'counterexample',
        closed: 'multi',
        topic: 'func_sequences',
        points: 7,
        summary: '$f>m>0$ במ"ש ⟹ $1/f$ במ"ש',
        check: 'no library scan; unclear whether the claim is about f or about a sequence f_n',
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        closed: 'multi',
        topic: 'taylor',
        points: 7,
        summary: "$f$ גזירה פעמיים ב-$0$ — $\\lim\\frac{f'(x)-(f(x)-f(0))/x}{x} = f''(0)/2$",
      },
      {
        id: 'ג7',
        number: 7,
        type: 'counterexample',
        closed: 'multi',
        topic: 'countable_sums',
        topics: ['riemann_int'],
        points: 7,
        summary: 'פונקציית רימן — $\\sum f(x)$ ב-$[0,1]=\\infty$',
      },
      {
        id: 'ג8',
        number: 8,
        type: 'compute',
        closed: 'multi',
        topic: 'integration_techniques',
        points: 7,
        summary: '$\\int_{\\pi/6}^{\\pi/2} \\frac{\\cos^3 t}{\\sin^4 t}\\,dt = 4/3$',
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        closed: 'multi',
        topic: 'riemann_int',
        points: 7,
        summary: '$f$ אי-שלילית, $\\int f=0$ ⟹ קיימת $A$ צפופה עם $f=0$',
      },
      {
        id: 'ג10',
        number: 10,
        type: 'counterexample',
        closed: 'multi',
        topic: 'power_series',
        points: 7,
        summary: '$\\sum a_n x^n$, $R>0$ — $\\sum \\frac{a_n}{n!}x^n$ מתכנס לכל $x\\in\\mathbb{R}$',
      },
    ],
  },
  {
    code: '2018s_א_I',
    source: '80132_2018_2_1_1',
    year: 2018,
    moed: 'א',
    semester: 'spring',
    date: '05.07.18',
    lecturers: ["פרופ' י. לסט"],
    duration_hours: 3,
    total_points: 102,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 30,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 40,
        choose: 2,
        from: ['ב3', 'ב4', 'ב5'],
        note: "ענו על 2 מתוך 3 — 20 נק' לשאלה",
      },
      {
        name: 'פרק ג',
        points: 32,
        from: ['ג6', 'ג7', 'ג8', 'ג9', 'ג10', 'ג11', 'ג12', 'ג13'],
        note: "סמנו את כל הפסוקים האמיתיים; פסוק שקרי מסומן = 0 על השאלה — 4 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        type: 'proof_theorem',
        topic: 'series_product',
        points: 30,
        summary:
          'משפט מרטנס: $\\sum a_n\\to A$ בהחלט, $\\sum b_n\\to B$ ⟹ מכפלת קושי $\\sum d_n$ מתכנסת ל-$AB$',
        wording: {
          text: 'יהיו $\\sum_{n=0}^{\\infty}a_n$ ו-$\\sum_{n=0}^{\\infty}b_n$ שני טורים המתכנסים ל-$A$ ו-$B$ בהתאמה ונניח גם ש-$\\sum_{n=0}^{\\infty}a_n$ מתכנס בהחלט. לכל $n\\in\\mathbb{N}\\cup\\{0\\}$ נסמן $d_n=\\sum_{i=0}^{n}a_ib_{n-i}$ (באופן שקול: $d_n=\\sum_{i+j=n}a_ib_j$). הוכיחו שהטור $\\sum_{n=0}^{\\infty}d_n$ מתכנס וסכומו שווה למכפלה $A\\cdot B$.',
        },
      },
      {
        id: 'א2',
        number: 2,
        points: 30,
        summary:
          '$W_i$ התנודה בקטע ה-$i$: א. $f$ אינטגרבילית ⟺ $\\lim_{\\lambda(P)\\to0}\\sum W_i\\Delta x_i=0$ · ב. מונוטונית ⟹ אינטגרבילית · ג. רציפה ⟹ אינטגרבילית',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'riemann_int',
            points: 10,
            summary: '$f$ אינטגרבילית ⟺ $\\lim_{\\lambda(P)\\to0}\\sum W_i\\Delta x_i=0$',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'riemann_int',
            points: 10,
            summary: 'מונוטונית ⟹ אינטגרבילית',
          },
          {
            id: 'ג',
            type: 'proof_theorem',
            topic: 'riemann_int',
            points: 10,
            summary: 'רציפה ⟹ אינטגרבילית',
          },
        ],
        wording: {
          text: 'יהיו $a,b\\in\\mathbb{R}$ כך ש-$a<b$ ותהי $f:[a,b]\\to\\mathbb{R}$ פונקציה חסומה על $[a,b]$. לכל חלוקה $P=\\{x_0,x_1,\\ldots,x_n\\}$ של $[a,b]$ יהי $\\lambda(P)$ פרמטר החלוקה ונסמן לכל $1\\leqslant i\\leqslant n$: $W_i=\\sup_{x_{i-1}\\leqslant x\\leqslant x_i}f(x)-\\inf_{x_{i-1}\\leqslant x\\leqslant x_i}f(x)$.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו ש-$f$ אינטגרבילית על $[a,b]$ אם ורק אם $\\lim_{\\lambda(P)\\to0}\\sum_{i=1}^{n}W_i(x_i-x_{i-1})=0$.',
            },
            {
              id: 'ב',
              text: 'הוכיחו שאם $f$ מונוטונית על $[a,b]$ אזי $f$ אינטגרבילית על $[a,b]$.',
            },
            { id: 'ג', text: 'הוכיחו שאם $f$ רציפה על $[a,b]$ אזי $f$ אינטגרבילית על $[a,b]$.' },
          ],
        },
      },
      {
        id: 'ב3',
        number: 3,
        points: 20,
        summary:
          'א. $\\sum_{n\\ge2}\\frac1{n^p}$ מתכנס ל-$p\\ge2$ · ב. $a_p=\\sum_{n\\ge2}\\frac1{n^p}$: $\\sum_pa_p$ מתכנס',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'series_pos',
            points: 8,
            summary: '$\\sum_{n\\ge2}\\frac1{n^p}$ מתכנס ל-$p\\ge2$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'series_pos',
            points: 12,
            summary: '$a_p=\\sum_{n\\ge2}\\frac1{n^p}$: $\\sum_pa_p$ מתכנס',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $2\\leqslant p\\in\\mathbb{N}$. הוכיחו כי $\\sum_{n=2}^{\\infty}\\frac{1}{n^p}$ מתכנס.',
            },
            {
              id: 'ב',
              text: 'לכל $2\\leqslant p\\in\\mathbb{N}$ נסמן $a_p=\\sum_{n=2}^{\\infty}\\frac{1}{n^p}$. הוכיחו שהטור $\\sum_{p=2}^{\\infty}a_p$ מתכנס.',
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        topics: ['riemann_sums'],
        points: 20,
        summary:
          'א. חשבו $\\int\\frac{dx}{\\sqrt{3+2x-x^2}}$ · ב. $\\lim\\sum_{k=1}^n\\frac1{\\sqrt{3n^2+2kn-k^2}}$',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'integration_techniques',
            points: 10,
            summary: 'חשבו $\\int\\frac{dx}{\\sqrt{3+2x-x^2}}$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'riemann_sums',
            points: 10,
            summary: '$\\lim\\sum_{k=1}^n\\frac1{\\sqrt{3n^2+2kn-k^2}}$',
          },
        ],
        wording: {
          parts: [
            { id: 'א', text: 'חשבו: $\\int\\frac{1}{\\sqrt{3+2x-x^2}}\\,dx$.' },
            {
              id: 'ב',
              text: "יהי $n\\in\\mathbb{N}$. היעזרו בסעיף א' כדי לחשב את הגבול: $\\lim_{n\\to\\infty}\\sum_{k=1}^{n}\\frac{1}{\\sqrt{3n^2+2kn-k^2}}$.",
            },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        topics: ['uniform_continuity'],
        points: 20,
        summary:
          '$g_n(x)=f(x+\\frac1n)$: א. מתכנסת נקודתית · ב. $f$ רציפה במ"ש ⟹ $g_n$ במ"ש · ג. דוגמה: $f$ רציפה ו-$g_n$ לא במ"ש',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'func_sequences',
            points: 4,
            summary: 'מתכנסת נקודתית',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'func_sequences',
            points: 10,
            summary: '$f$ רציפה במ"ש ⟹ $g_n$ במ"ש',
          },
          {
            id: 'ג',
            type: 'counterexample',
            topic: 'func_sequences',
            points: 6,
            summary: 'דוגמה: $f$ רציפה ו-$g_n$ לא במ"ש',
          },
        ],
        wording: {
          text: 'נתונה פונקציה רציפה $f:\\mathbb{R}\\to\\mathbb{R}$. נגדיר סדרת פונקציות $g_n:\\mathbb{R}\\to\\mathbb{R}$ ע"י $g_n(x)=f\\left(x+\\frac{1}{n}\\right)$.',
          parts: [
            { id: 'א', text: 'הוכיחו ש-$(g_n)_{n=1}^{\\infty}$ מתכנסת נקודתית ב-$\\mathbb{R}$.' },
            {
              id: 'ב',
              text: 'הוכיחו שאם $f$ רציפה במידה שווה ב-$\\mathbb{R}$ אזי $(g_n)_{n=1}^{\\infty}$ מתכנסת במידה שווה ב-$\\mathbb{R}$.',
            },
            {
              id: 'ג',
              text: 'תנו דוגמא לפונקציה רציפה $f:\\mathbb{R}\\to\\mathbb{R}$ כך שהסדרה $(g_n)_{n=1}^{\\infty}$ איננה מתכנסת במידה שווה ב-$\\mathbb{R}$.',
            },
          ],
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 4,
        summary: '$f=(x^3+\\frac1{\\sqrt x})e^{-x}$: התכנסות $\\int_1^\\infty f$ ו-$\\int_0^1f$',
        wording: {
          text: 'תהי $f:(0,\\infty)\\to\\mathbb{R}$ המוגדרת על ידי $f(x)=\\left(x^3+\\frac{1}{\\sqrt{x}}\\right)e^{-x}$. אזי מתקיים:',
          parts: [
            { id: 'א', text: '$\\int_1^{\\infty}f(x)\\,dx$ מתבדר.' },
            { id: 'ב', text: '$\\int_1^{\\infty}f(x)\\,dx$ מתכנס.' },
            { id: 'ג', text: '$\\int_0^1f(x)\\,dx$ מתבדר.' },
            { id: 'ד', text: '$\\int_0^1f(x)\\,dx$ מתכנס.' },
          ],
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'compute',
        closed: 'multi',
        topic: 'series_alt',
        points: 4,
        summary: 'הספרה העשרונית הראשונה של $\\sum\\frac{(-1)^{n-1}}{n^7}$',
        wording: {
          text: 'הסיפרה העשרונית הראשונה אחרי הנקודה של $\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}{n^7}$ היא:',
          parts: [
            { id: 'א', text: '$0$' },
            { id: 'ב', text: '$1$' },
            { id: 'ג', text: '$4$' },
            { id: 'ד', text: '$9$' },
          ],
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'counterexample',
        closed: 'multi',
        topic: 'limsup',
        points: 4,
        summary: '$a_n$ חסומה: אילו גרירות בין כמתים ו-$\\limsup a_n$ לעומת $M$ נכונות',
        wording: {
          text: 'תהי $(a_n)_{n=1}^{\\infty}$ סדרה חסומה ויהי $M\\in\\mathbb{R}$. אזי מתקיים:',
          parts: [
            {
              id: 'א',
              text: '$(\\forall N\\in\\mathbb{N}\\ \\ \\exists n>N\\ \\ a_n>M)\\Rightarrow\\limsup_{n\\to\\infty}a_n\\geqslant M$.',
            },
            {
              id: 'ב',
              text: '$(\\exists N\\in\\mathbb{N}\\ \\ \\forall n>N\\ \\ a_n<M)\\Rightarrow\\limsup_{n\\to\\infty}a_n<M$.',
            },
            {
              id: 'ג',
              text: '$\\limsup_{n\\to\\infty}a_n<M\\Rightarrow(\\exists N\\in\\mathbb{N}\\ \\ \\forall n>N\\ \\ a_n<M)$.',
            },
            {
              id: 'ד',
              text: '$\\limsup_{n\\to\\infty}a_n>M\\Rightarrow(\\forall N\\in\\mathbb{N}\\ \\ \\exists n>N\\ \\ a_n>M)$.',
            },
          ],
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        closed: 'multi',
        topic: 'riemann_int',
        points: 4,
        summary:
          'פונקציית רימן $f$ ודיריכלה $D$: אילו מ-$D$, $f$, $Df$, $\\sqrt f$ אינטגרביליות ב-$[0,1]$',
        wording: {
          text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ פונקצית רימן: $f(x)=\\frac{1}{q}$ אם $x=\\frac{p}{q}\\in\\mathbb{Q}$, כאשר $\\frac{p}{q}$ שבר מצומצם (reduced), ו-$f(x)=0$ אם $x\\notin\\mathbb{Q}$.\nותהי $D:\\mathbb{R}\\to\\mathbb{R}$ פונקצית דיריכלה: $D(x)=1$ אם $x\\in\\mathbb{Q}$, ו-$D(x)=0$ אם $x\\notin\\mathbb{Q}$.\nאלו מבין הפונקציות הבאות הן אינטגרביליות על $[0,1]$?',
          parts: [
            { id: 'א', text: '$D(x)$' },
            { id: 'ב', text: '$f(x)$' },
            { id: 'ג', text: '$D(x)f(x)$' },
            { id: 'ד', text: '$\\sqrt{f(x)}$' },
          ],
        },
      },
      {
        id: 'ג10',
        number: 10,
        type: 'compute',
        closed: 'multi',
        topic: 'taylor',
        points: 4,
        summary: '$P$ פולינום טיילור מסדר 2 של $e^x$ סביב 1: $P(0)$',
        wording: {
          text: 'יהי $P(x)=P_{2,e^x,1}(x)$ פולינום טיילור מסדר $2$ סביב $1$ של הפונקציה $f(x)=e^x$. ערכו של $P(0)$ הוא:',
          parts: [
            { id: 'א', text: '$1$' },
            { id: 'ב', text: '$\\frac{e}{2}$' },
            { id: 'ג', text: '$\\frac{3e}{2}$' },
            { id: 'ד', text: '$\\frac{5e}{2}$' },
          ],
        },
      },
      {
        id: 'ג11',
        number: 11,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 4,
        summary: '$f$ רציפה ב-$[1,\\infty)$: אילו תנאים מבטיחים התכנסות $\\int_1^\\infty f(x^2)dx$',
        wording: {
          text: 'תהי $f:[1,\\infty)\\to\\mathbb{R}$ רציפה. אלו מהתנאים הבאים מבטיחים את התכנסותו של $\\int_1^{\\infty}f(x^2)\\,dx$?',
          parts: [
            { id: 'א', text: '$\\lim_{x\\to\\infty}(x\\,f(x))=1$.' },
            { id: 'ב', text: '$f$ מונוטונית ו-$\\int_1^{\\infty}f(x)\\,dx$ מתכנס.' },
            { id: 'ג', text: '$f$ מונוטונית ו-$\\int_1^{\\infty}(f(x))^3\\,dx$ מתכנס.' },
            {
              id: 'ד',
              text: 'קיים $0<T\\in\\mathbb{R}$ כך ש-$f(x+T)=f(x)$ עבור כל $1\\leqslant x$ ו-$\\int_1^{1+T}f(x)\\,dx=0$.',
            },
          ],
        },
      },
      {
        id: 'ג12',
        number: 12,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_basic',
        topics: ['limsup'],
        points: 4,
        summary:
          '$\\sum\\frac{a_n}n$ מתכנס: מה נכון בהכרח (תת-סדרה חסומה, $\\sum a_n/n^2$, $\\liminf a_n\\le0$, $\\limsup<\\infty$)',
        wording: {
          text: 'נתונה סדרה $(a_n)_{n=1}^{\\infty}$ כך שהטור $\\sum_{n=1}^{\\infty}\\frac{a_n}{n}$ מתכנס. אזי בהכרח:',
          parts: [
            { id: 'א', text: 'לסדרה $(a_n)_{n=1}^{\\infty}$ יש תת-סדרה חסומה.' },
            { id: 'ב', text: '$\\sum_{n=1}^{\\infty}\\frac{a_n}{n^2}$ מתכנס.' },
            { id: 'ג', text: '$\\liminf_{n\\to\\infty}a_n\\leqslant0$.' },
            { id: 'ד', text: '$\\limsup_{n\\to\\infty}a_n<\\infty$.' },
          ],
        },
      },
      {
        id: 'ג13',
        number: 13,
        type: 'counterexample',
        closed: 'multi',
        topic: 'power_series',
        points: 4,
        summary: '$\\sum a_nx^n$ עם רדיוס $R\\in\\mathbb R$: גרירות בין $\\lim a_n$ ל-$R$',
        wording: {
          text: 'תהי $(a_n)_{n=0}^{\\infty}$ סדרה ויהי $R\\in\\mathbb{R}$ רדיוס ההתכנסות של הטור $\\sum_{n=0}^{\\infty}a_nx^n$. אזי:',
          parts: [
            { id: 'א', text: '$\\lim_{n\\to\\infty}a_n=\\infty$ גורר $R=0$.' },
            { id: 'ב', text: '$R<1$ גורר $\\lim_{n\\to\\infty}|a_n|=\\infty$.' },
            { id: 'ג', text: '$\\lim_{n\\to\\infty}a_n=2$ גורר $R=1$.' },
            { id: 'ד', text: '$1<R$ גורר $\\lim_{n\\to\\infty}a_n=0$.' },
          ],
        },
      },
    ],
  },
  {
    code: '2018s_ב_I',
    source: '80132_2018_2_2_1',
    year: 2018,
    moed: 'ב',
    semester: 'spring',
    date: '08.08.18',
    lecturers: ["פרופ' י. לסט"],
    duration_hours: 3,
    total_points: 102,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 30,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 40,
        choose: 2,
        from: ['ב3', 'ב4', 'ב5'],
        note: "ענו על 2 מתוך 3 — 20 נק' לשאלה",
      },
      {
        name: 'פרק ג',
        points: 32,
        from: ['ג6', 'ג7', 'ג8', 'ג9', 'ג10', 'ג11', 'ג12', 'ג13'],
        note: "סמנו את כל הפסוקים האמיתיים; פסוק שקרי מסומן = 0 על השאלה — 4 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        points: 30,
        summary:
          '$a_n$ חיובית יורדת לאפס: א. $\\sum(-1)^{n+1}a_n$ מתכנס ו-$0\\le S\\le a_1$ · ב. הזנב $r_m$: $0\\le(-1)^mr_m$ ו-$|r_m|\\le a_{m+1}$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'series_alt',
            points: 20,
            summary: '$\\sum(-1)^{n+1}a_n$ מתכנס ו-$0\\le S\\le a_1$',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'series_alt',
            points: 10,
            summary: 'הזנב $r_m$: $0\\le(-1)^mr_m$ ו-$|r_m|\\le a_{m+1}$',
          },
        ],
        wording: {
          text: 'תהי $(a_n)_{n=1}^{\\infty}$ סדרה של מספרים ממשיים חיוביים השואפת מונוטונית לאפס.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו שהטור $\\sum_{n=1}^{\\infty}(-1)^{n+1}a_n$ מתכנס ושמתקיים $0\\leqslant\\sum_{n=1}^{\\infty}(-1)^{n+1}a_n\\leqslant a_1$.',
            },
            {
              id: 'ב',
              text: 'לכל $m\\in\\mathbb{N}\\cup\\{0\\}$ נסמן $r_m=\\sum_{n=m+1}^{\\infty}(-1)^{n+1}a_n$. הוכיחו ש-$|r_m|\\leqslant a_{m+1}$ וכן ש-$0\\leqslant(-1)^mr_m$.',
            },
          ],
        },
      },
      {
        id: 'א2',
        number: 2,
        points: 30,
        summary:
          '$f_n$ אינטגרביליות, $f_n\\to f$ במ"ש ב-$[a,b]$: א. $f$ חסומה · ב. $f$ אינטגרבילית ו-$\\int f_n\\to\\int f$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'func_sequences',
            points: 10,
            summary: '$f$ חסומה',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'func_sequences',
            points: 20,
            summary: '$f$ אינטגרבילית ו-$\\int f_n\\to\\int f$',
          },
        ],
        wording: {
          text: 'יהיו $a,b\\in\\mathbb{R}$ ($a<b$) ותהי $(f_n)_{n=1}^{\\infty}$ סדרה של פונקציות אינטגרביליות על $[a,b]$ המתכנסת במידה שווה על $[a,b]$ לפונקציה $f$.',
          parts: [
            { id: 'א', text: 'הוכיחו ש-$f$ חסומה על $[a,b]$.' },
            {
              id: 'ב',
              text: 'הוכיחו ש-$f$ אינטגרבילית על $[a,b]$ ומתקיים $\\lim_{n\\to\\infty}\\int_a^bf_n(x)\\,dx=\\int_a^bf(x)\\,dx$.',
            },
          ],
        },
      },
      {
        id: 'ב3',
        number: 3,
        points: 20,
        summary:
          '$a_n$ חיובית יורדת: א. $n_{k+1}-n_k\\le M(n_k-n_{k-1})$ ⟹ $\\sum a_n$ מתכנס ⟺ $\\sum(n_{k+1}-n_k)a_{n_k}$ מתכנס (עיבוי מוכלל) · ב. הוכיחו או הפריכו: $\\sum a_n$ מתכנס ⟺ $\\sum k^2a_{k^2}$ מתכנס',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'series_pos',
            points: 16,
            summary:
              '$n_{k+1}-n_k\\le M(n_k-n_{k-1})$ ⟹ $\\sum a_n$ מתכנס ⟺ $\\sum(n_{k+1}-n_k)a_{n_k}$ מתכנס (עיבוי מוכלל)',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'series_pos',
            points: 4,
            summary: 'הוכיחו או הפריכו: $\\sum a_n$ מתכנס ⟺ $\\sum k^2a_{k^2}$ מתכנס',
          },
        ],
        wording: {
          text: 'תהי $(a_n)_{n=1}^{\\infty}$ סדרה מונוטונית יורדת של ממשיים חיוביים.',
          parts: [
            {
              id: 'א',
              text: 'תהי $(n_k)_{k=1}^{\\infty}$ סדרה עולה ממש של מספרים טבעיים שעבורה קיים $M\\in\\mathbb{R}$ כך ש-$n_{k+1}-n_k\\leqslant M(n_k-n_{k-1})$ עבור כל $k$ טבעי. הוכיחו כי הטור $\\sum_{n=1}^{\\infty}a_n$ מתכנס אם ורק אם הטור $\\sum_{k=1}^{\\infty}(n_{k+1}-n_k)a_{n_k}$ מתכנס.',
            },
            {
              id: 'ב',
              text: 'הוכיחו או הפריכו: הטור $\\sum_{n=1}^{\\infty}a_n$ מתכנס אם ורק אם הטור $\\sum_{k=1}^{\\infty}k^2a_{k^2}$ מתכנס.',
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        points: 20,
        summary:
          '$I_n=\\int_{-1}^1(1-x^2)^ndx$: א. נוסחת נסיגה בחלקים וביטוי מפורש · ב. $\\int_a^b(t-a)^n(t-b)^ndt$ בהצבה ליניארית',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'integration_techniques',
            points: 10,
            summary: 'נוסחת נסיגה בחלקים וביטוי מפורש',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'integration_techniques',
            points: 10,
            summary: '$\\int_a^b(t-a)^n(t-b)^ndt$ בהצבה ליניארית',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'לכל $n\\in\\mathbb{N}\\cup\\{0\\}$ נסמן: $I_n=\\int_{-1}^1(1-x^2)^n\\,dx$. היעזרו באינטגרציה בחלקים כדי למצוא כלל נסיגה בין $I_{n+1}$ ל-$I_n$. קבלו ביטוי מפורש של $I_n$ (בלי סימן האינטגרל).',
            },
            {
              id: 'ב',
              text: "יהיו $a,b\\in\\mathbb{R}$ כך ש-$a<b$ ויהי $n\\in\\mathbb{N}\\cup\\{0\\}$. היעזרו בסעיף א' ובהצבה לינארית כדי לחשב ביטוי מפורש ל-$\\int_a^b(t-a)^n(t-b)^n\\,dx$.",
            },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        topics: ['riemann_sums', 'uniform_continuity'],
        points: 20,
        summary:
          '$g_n(x)=\\sum_{i=0}^{n-1}\\frac1nf(x+\\frac in)$, $f$ רציפה: א. מתכנסת נקודתית · ב. מתכנסת במ"ש ב-$[a,b]$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'func_sequences',
            points: 10,
            summary: 'מתכנסת נקודתית',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'func_sequences',
            points: 10,
            summary: 'מתכנסת במ"ש ב-$[a,b]$',
          },
        ],
        wording: {
          text: 'נתונה פונקציה רציפה $f:\\mathbb{R}\\to\\mathbb{R}$. נגדיר סדרת פונקציות $g_n:\\mathbb{R}\\to\\mathbb{R}$ על ידי $\\forall x\\in\\mathbb{R}\\quad g_n(x)=\\sum_{i=0}^{n-1}\\frac{1}{n}f\\left(x+\\frac{i}{n}\\right)$.',
          parts: [
            { id: 'א', text: 'הוכיחו ש-$(g_n)_{n=1}^{\\infty}$ מתכנסת נקודתית ב-$\\mathbb{R}$.' },
            {
              id: 'ב',
              text: 'יהיו $a,b\\in\\mathbb{R}$ כך ש-$a<b$. הוכיחו ש-$(g_n)_{n=1}^{\\infty}$ מתכנסת במידה שווה ב-$[a,b]$.',
            },
          ],
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        closed: 'multi',
        topic: 'limsup',
        points: 4,
        summary:
          '$a_n>0$, $b_n=\\int_0^{1+a_n}x^{n-1}dx$: גרירות בין $\\liminf/\\limsup$ של $na_n$, $nb_n$, $a_n$ והתכנסות $b_n$',
        wording: {
          text: 'תהי $(a_n)_{n=1}^{\\infty}$ סדרה של ממשיים חיוביים. הסדרה $(b_n)_{n=1}^{\\infty}$ מוגדרת על ידי $b_n=\\int_0^{1+a_n}x^{n-1}\\,dx$. אזי:',
          parts: [
            { id: 'א', text: '$1\\leqslant\\liminf_{n\\to\\infty}(nb_n)$.' },
            {
              id: 'ב',
              text: '$0<\\liminf_{n\\to\\infty}(a_n)$ גורר $\\lim_{n\\to\\infty}b_n=\\infty$.',
            },
            {
              id: 'ג',
              text: '$(b_n)_{n=1}^{\\infty}$ מתכנסת גורר $\\limsup_{n\\to\\infty}(na_n)\\leqslant1$.',
            },
            {
              id: 'ד',
              text: '$\\limsup_{n\\to\\infty}(nb_n)<\\infty$ גורר $\\lim_{n\\to\\infty}a_n=0$.',
            },
          ],
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 4,
        summary:
          '$f$ רציפה ב-$[1,\\infty)$: $\\int f(e^t)e^tdt$, $\\int fe^{-x}$ ל-$f$ חסומה, $\\int f\\sin x$, ו-$\\lim f=L$ ⟹ $L=0$',
        wording: {
          text: 'תהי $f:[1,\\infty)\\to\\mathbb{R}$ רציפה.',
          parts: [
            {
              id: 'א',
              text: '$\\int_1^{\\infty}f(x)\\,dx$ מתכנס אם ורק אם $\\int_0^{\\infty}f(e^t)e^t\\,dt$ מתכנס.',
            },
            { id: 'ב', text: 'אם $f$ חסומה, אזי $\\int_1^{\\infty}f(x)e^{-x}\\,dx$ מתכנס.' },
            {
              id: 'ג',
              text: 'אם $\\int_1^{\\infty}f(x)\\,dx$ מתכנס, אזי $\\int_1^{\\infty}f(x)\\sin(x)\\,dx$ מתכנס.',
            },
            {
              id: 'ד',
              text: 'אם $\\int_1^{\\infty}f(x)\\,dx$ מתכנס ו-$\\lim_{x\\to\\infty}f(x)=L\\in\\mathbb{R}$, אזי $L=0$.',
            },
          ],
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'compute',
        closed: 'multi',
        topic: 'lhopital',
        points: 4,
        summary: '$\\lim_{x\\to0}\\frac1x\\ln\\frac{e^x-1}x$',
        wording: {
          text: 'ערכו של הגבול $\\lim_{x\\to0}\\left(\\frac{1}{x}\\ln\\left(\\frac{e^x-1}{x}\\right)\\right)$ הוא:',
          parts: [
            { id: 'א', text: '$\\frac{1}{2}$' },
            { id: 'ב', text: '$\\frac{e}{2}$' },
            { id: 'ג', text: '$2$' },
            { id: 'ד', text: '$\\frac{2}{e}$' },
          ],
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        closed: 'multi',
        topic: 'func_sequences',
        points: 4,
        summary: 'אילו ניסוחים שקולים לכך ש-$f_n$ אינה מתכנסת במ"ש ל-$f$ (כמתים)',
        wording: {
          text: 'תהי $(f_n)_{n=1}^{\\infty}$ סדרה של פונקציות המוגדרות על $[0,1]$. אלו מהפסוקים הבאים שקולים לכך ש-$(f_n)_{n=1}^{\\infty}$ איננה מתכנסת במידה שווה ל-$f:[0,1]\\to\\mathbb{R}$ על $[0,1]$?',
          parts: [
            {
              id: 'א',
              text: '$\\exists\\varepsilon>0\\quad\\forall n\\in\\mathbb{N}\\quad\\sup_{x\\in[0,1]}|f_n(x)-f(x)|\\geqslant\\varepsilon$.',
            },
            {
              id: 'ב',
              text: '$\\forall\\varepsilon>0\\quad\\exists n\\in\\mathbb{N}\\quad\\sup_{x\\in[0,1]}|f_n(x)-f(x)|\\geqslant\\varepsilon$.',
            },
            {
              id: 'ג',
              text: '$\\forall\\varepsilon>0\\quad\\exists N\\in\\mathbb{N}\\quad\\forall n>N\\quad\\exists x\\in[0,1]\\quad|f_n(x)-f(x)|\\geqslant\\varepsilon$.',
            },
            {
              id: 'ד',
              text: '$\\exists\\varepsilon>0\\quad\\forall N\\in\\mathbb{N}\\quad\\exists n>N\\quad\\exists x\\in[0,1]\\quad|f_n(x)-f(x)|\\geqslant\\varepsilon$.',
            },
          ],
        },
      },
      {
        id: 'ג10',
        number: 10,
        type: 'compute',
        closed: 'multi',
        topic: 'integration_techniques',
        points: 4,
        summary: '$\\int_{2\\pi t}^{2\\pi(t+1)}\\cos^3x\\,dx$',
        wording: {
          text: 'יהי $t\\in\\mathbb{R}$. ערכו של האינטגרל $\\int_{2\\pi t}^{2\\pi(t+1)}\\cos^3(x)\\,dx$ הוא:',
          parts: [
            { id: 'א', text: '$2\\pi+t$' },
            { id: 'ב', text: '$2\\pi t$' },
            { id: 'ג', text: '$0$' },
            { id: 'ד', text: '$1$' },
          ],
        },
      },
      {
        id: 'ג11',
        number: 11,
        type: 'counterexample',
        closed: 'multi',
        topic: 'ftoc',
        topics: ['riemann_int'],
        points: 4,
        summary: '$h(x)=\\int_a^{f(x)}g$: רציפות, גזירות ואינטגרביליות של $h$, $f$, $g$',
        wording: {
          text: 'תהי $f:[0,1]\\to\\mathbb{R}$ פונקציה אינטגרבילית ויהיו $a,b\\in\\mathbb{R}$ כך ש-$a\\leqslant f(x)\\leqslant b$ עבור כל $x$ ב-$[0,1]$. תהי $g:[a,b]\\to\\mathbb{R}$ פונקציה אינטגרבילית ותהי $h:[0,1]\\to\\mathbb{R}$ המוגדרת על ידי $h(x)=\\int_a^{f(x)}g(t)\\,dt$.',
          parts: [
            { id: 'א', text: 'אם $f$ רציפה על $[0,1]$ אזי $h$ בהכרח רציפה על $[0,1]$.' },
            { id: 'ב', text: 'אם $h$ גזירה על $[0,1]$ אז $g$ בהכרח רציפה על $[a,b]$.' },
            { id: 'ג', text: 'אם $h$ רציפה על $[0,1]$ אז $f$ בהכרח רציפה על $[0,1]$.' },
            { id: 'ד', text: '$h$ בהכרח אינטגרבילית על $[0,1]$.' },
          ],
        },
      },
      {
        id: 'ג12',
        number: 12,
        type: 'counterexample',
        closed: 'multi',
        topic: 'power_series',
        points: 4,
        summary:
          'רדיוס $R$: משפט אבל ($R=1$, $\\lim_{x\\uparrow1}$), מקדמים מחזוריים, $a_n=a^{\\sqrt n}$',
        wording: {
          text: 'תהי $(a_n)_{n=0}^{\\infty}$ סדרה של ממשיים שאיננה זהותית אפס ויהי $R\\in\\mathbb{R}$ רדיוס ההתכנסות של הטור $\\sum_{n=0}^{\\infty}a_nx^n$. אזי:',
          parts: [
            {
              id: 'א',
              text: 'אם $R=1$ והגבול $\\lim_{x\\uparrow1}\\left(\\sum_{n=0}^{\\infty}a_nx^n\\right)$ קיים ב-$\\mathbb{R}$, אזי $\\sum_{n=0}^{\\infty}a_n$ מתכנס.',
            },
            {
              id: 'ב',
              text: 'אם $R=1$ ו-$\\sum_{n=0}^{\\infty}a_n$ מתכנס, אזי הגבול $\\lim_{x\\uparrow1}\\left(\\sum_{n=0}^{\\infty}a_nx^n\\right)$ קיים ב-$\\mathbb{R}$.',
            },
            {
              id: 'ג',
              text: 'אם קיים $k\\in\\mathbb{N}$ כך ש-$a_{n+k}=a_n$ עבור כל $n\\in\\mathbb{N}\\cup\\{0\\}$ אזי $R=1$.',
            },
            {
              id: 'ד',
              text: 'אם קיים $0<a\\in\\mathbb{R}$ כך ש-$a_n=a^{\\sqrt{n}}$ עבור כל $n\\in\\mathbb{N}\\cup\\{0\\}$ אזי $R=1$.',
            },
          ],
        },
      },
      {
        id: 'ג13',
        number: 13,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_basic',
        points: 4,
        summary:
          'אילו תנאים מבטיחים התכנסות $\\sum a_nb_n$ ($b_n=(-1)^n$, $b_n\\to0$, התכנסות בהחלט)',
        wording: {
          text: 'יהיו $(a_n)_{n=1}^{\\infty}$ ו-$(b_n)_{n=1}^{\\infty}$ סדרות נתונות. אלו מהתנאים הבאים מבטיחים את התכנסותו של הטור $\\sum_{n=1}^{\\infty}a_nb_n$?',
          parts: [
            { id: 'א', text: '$\\sum_{n=0}^{\\infty}a_n$ טור חסום וגם $b_n=(-1)^n$.' },
            { id: 'ב', text: '$\\sum_{n=0}^{\\infty}a_n$ טור חיובי מתכנס וגם $b_n=(-1)^n$.' },
            { id: 'ג', text: '$\\sum_{n=0}^{\\infty}a_n$ מתכנס וגם $\\lim_{n\\to\\infty}b_n=0$.' },
            {
              id: 'ד',
              text: '$\\sum_{n=0}^{\\infty}a_n$ מתכנס בהחלט וגם $\\lim_{n\\to\\infty}b_n=0$.',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2019w_א_I',
    source: '80132_2019_1_1_1',
    year: 2019,
    moed: 'א',
    semester: 'winter',
    date: '31.01.19',
    lecturers: ['מר איתמר צביק'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל השאלות',
        points: 100,
        choose: 4,
        from: ['1', '2', '3', '4', '5'],
        note: "ענו על 4 מתוך 5 — 25 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        topics: ['improper_int'],
        points: 25,
        summary:
          'א. מונוטונית עולה ⟹ אינטגרבילית · ב. $\\int_1^\\infty\\frac{e^{\\sin x}\\cos x}xdx$ מתכנס',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'riemann_int',
            summary: 'מונוטונית עולה ⟹ אינטגרבילית',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'improper_int',
            summary: '$\\int_1^\\infty\\frac{e^{\\sin x}\\cos x}xdx$ מתכנס',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $f:[a,b]\\to\\mathbb{R}$ מונוטונית עולה. הוכיחו כי $f$ אינטגרבילית בקטע $[a,b]$.',
            },
            {
              id: 'ב',
              text: 'הוכיחו כי האינטגרל הלא-אמיתי $\\int_1^{\\infty}\\frac{e^{\\sin x}\\cos x}{x}\\,dx$ מתכנס.',
            },
          ],
        },
      },
      {
        id: '2',
        number: 2,
        topics: ['taylor'],
        points: 25,
        summary:
          'א. הגדירו קדומה; $F$ קדומה ל-$f$ אינטגרבילית ⟹ $\\int_a^bf=F(b)-F(a)$ · ב. ביטוי לקירוב $\\arctan(1)$ עם שגיאה $\\le\\frac18$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'ftoc',
            summary: 'הגדירו קדומה; $F$ קדומה ל-$f$ אינטגרבילית ⟹ $\\int_a^bf=F(b)-F(a)$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'taylor',
            summary: 'ביטוי לקירוב $\\arctan(1)$ עם שגיאה $\\le\\frac18$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $f:[a,b]\\to\\mathbb{R}$ חסומה ואינטגרבילית. הגדירו: $F:[a,b]\\to\\mathbb{R}$ קדומה של $f$ בקטע $[a,b]$. הוכיחו כי אם $F$ קדומה של $f$ בקטע $[a,b]$ אזי $\\int_a^bf(t)\\,dt=F(b)-F(a)$.',
            },
            {
              id: 'ב',
              text: 'כיתבו ביטוי לקירוב של $\\arctan(1)$ (אין צורך לחשב) עם שגיאה שאינה עולה על $\\frac{1}{8}$.',
            },
          ],
        },
      },
      {
        id: '3',
        number: 3,
        topics: ['uniform_continuity', 'series_alt'],
        points: 25,
        summary:
          'א. $f_n$ רציפות במ"ש ב-$I$, $f_n\\to f$ במ"ש ⟹ $f$ רציפה במ"ש · ב. האם $\\sum\\sin\\frac{(-1)^n}{n^{1/5}}$ מתכנס',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'func_sequences',
            summary: '$f_n$ רציפות במ"ש ב-$I$, $f_n\\to f$ במ"ש ⟹ $f$ רציפה במ"ש',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'series_alt',
            summary: 'האם $\\sum\\sin\\frac{(-1)^n}{n^{1/5}}$ מתכנס',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $(f_n)_{n=1}^{\\infty}$ סדרה של פונקציות רציפות במידה שווה בקטע $I\\subseteq\\mathbb{R}$ אשר מתכנסת במידה שווה ב-$I$ לפונקציה $f$. הוכיחו כי $f$ רציפה במידה שווה ב-$I$.',
            },
            {
              id: 'ב',
              text: 'הכריעו האם הטור $\\sum_{n=1}^{\\infty}\\sin\\left(\\frac{(-1)^n}{n^{\\frac{1}{2}}}\\right)$ מתכנס.',
            },
          ],
        },
      },
      {
        id: '4',
        number: 4,
        topics: ['power_series'],
        points: 25,
        summary:
          "א. $f''$ קיימת: $\\lim_{x\\to a}\\frac{f(x)-[f(a)+f'(a)(x-a)+\\frac{f''(a)}2(x-a)^2]}{(x-a)^2}=0$ · ב. רדיוס וקטע ההתכנסות של $\\sum(-1)^n\\frac{x^{2n+1}}n$",
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'taylor',
            summary:
              "$f''$ קיימת: $\\lim_{x\\to a}\\frac{f(x)-[f(a)+f'(a)(x-a)+\\frac{f''(a)}2(x-a)^2]}{(x-a)^2}=0$",
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'power_series',
            summary: 'רדיוס וקטע ההתכנסות של $\\sum(-1)^n\\frac{x^{2n+1}}n$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: "תהי $f$ בעלת נגזרת מסדר שני בקטע $I\\subseteq\\mathbb{R}$. הראו כי לכל נקודה פנימית $a\\in I$ מתקיים $\\lim_{x\\to a}\\frac{f(x)-\\left[f(a)+f'(a)(x-a)+\\frac{f''(a)}{2}(x-a)^2\\right]}{(x-a)^2}=0$.",
            },
            {
              id: 'ב',
              text: 'מצאו את רדיוס ההתכנסות של הטור $\\sum_{n=1}^{\\infty}(-1)^n\\frac{x^{2n+1}}{n}$. מצאו את קטע ההתכנסות של אותו טור.',
            },
          ],
        },
      },
      {
        id: '5',
        number: 5,
        topics: ['integration_techniques'],
        points: 25,
        summary:
          'א. $\\sum a_n$ מתכנס ⟹ הזנב $r_m=\\sum_{n>m}a_n$ מתכנס ו-$r_m\\to0$ · ב. חשבו $\\int_1^e\\ln x\\,dx$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'series_basic',
            summary: '$\\sum a_n$ מתכנס ⟹ הזנב $r_m=\\sum_{n>m}a_n$ מתכנס ו-$r_m\\to0$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'integration_techniques',
            summary: 'חשבו $\\int_1^e\\ln x\\,dx$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $\\sum_{n=1}^{\\infty}a_n$ טור. הוכיחו כי לכל $m\\in\\mathbb{N}$ הטור $\\sum_{n=m+1}^{\\infty}a_n$ מתכנס. אם $r_m:=\\sum_{n=m+1}^{\\infty}a_n$ הוכיחו כי $\\lim_{m\\to\\infty}r_m=0$.',
            },
            { id: 'ב', text: 'חשבו את ערך האינטגרל $\\int_1^e\\ln(x)\\,dx$.' },
          ],
        },
      },
    ],
  },
  {
    code: '2019w_ב_I',
    source: '80132_2019_1_2_1',
    year: 2019,
    moed: 'ב',
    semester: 'winter',
    date: '25.02.19',
    lecturers: ['מר איתמר צביק'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל השאלות',
        points: 100,
        choose: 4,
        from: ['1', '2', '3', '4', '5'],
        note: "ענו על 4 מתוך 5 — 25 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        topics: ['improper_int'],
        points: 25,
        summary:
          'א. רציפה ⟹ אינטגרבילית · ב. $\\int_0^\\infty\\frac{e^x}{(1+e^x)^2}dx$ מתכנס; חשבו',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'riemann_int',
            summary: 'רציפה ⟹ אינטגרבילית',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'improper_int',
            summary: '$\\int_0^\\infty\\frac{e^x}{(1+e^x)^2}dx$ מתכנס; חשבו',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $f:[a,b]\\to\\mathbb{R}$ רציפה. הוכיחו כי $f$ אינטגרבילית בקטע $[a,b]$.',
            },
            {
              id: 'ב',
              text: 'הוכיחו כי האינטגרל הלא-אמיתי $\\int_0^{\\infty}\\frac{e^x}{(1+e^x)^2}\\,dx$ מתכנס וחשבו את ערכו.',
            },
          ],
        },
      },
      {
        id: '2',
        number: 2,
        topics: ['taylor'],
        points: 25,
        summary:
          'א. $f$ רציפה, $F=\\int_a^xf$: $\\lim_{h\\to0^+}\\frac{F(c+h)-F(c)}h=f(c)$ · ב. ביטוי לקירוב $\\ln2$ עם שגיאה $\\le\\frac15$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'ftoc',
            summary: '$f$ רציפה, $F=\\int_a^xf$: $\\lim_{h\\to0^+}\\frac{F(c+h)-F(c)}h=f(c)$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'taylor',
            summary: 'ביטוי לקירוב $\\ln2$ עם שגיאה $\\le\\frac15$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $f:[a,b]\\to\\mathbb{R}$ רציפה. נניח כי $F:[a,b]\\to\\mathbb{R}$ מוגדרת על ידי $F(x):=\\int_a^xf(t)\\,dt$. הוכיחו כי לכל נקודה פנימית $a<c<b$ מתקיים $\\lim_{h\\to0^+}\\frac{F(c+h)-F(c)}{h}=f(c)$.',
            },
            {
              id: 'ב',
              text: 'כיתבו ביטוי לקירוב של $\\ln(2)$ (אין צורך לחשב) עם שגיאה שאינה עולה על $\\frac{1}{5}$.',
            },
          ],
        },
      },
      {
        id: '3',
        number: 3,
        topics: ['taylor'],
        points: 25,
        summary:
          'א. $f_n$ חסומות ו-$f_n\\to f$ במ"ש ⟹ $f$ חסומה וחסם משותף · ב. המקדם של $x^6$ בטור טיילור של $\\ln\\cos x$ סביב 0',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'func_sequences',
            summary: '$f_n$ חסומות ו-$f_n\\to f$ במ"ש ⟹ $f$ חסומה וחסם משותף',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'taylor',
            summary: 'המקדם של $x^6$ בטור טיילור של $\\ln\\cos x$ סביב 0',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $(f_n)_{n=1}^{\\infty}$ סדרה של פונקציות מוגדרות וחסומות ב-$X\\subseteq\\mathbb{R}$ אשר מתכנסת במידה שווה ב-$X$ לפונקציה $f$. הוכיחו כי $f$ חסומה ב-$X$. הוכיחו כי קיים $M\\in\\mathbb{R}$ אשר מקיים $|f_n(x)|\\le M$ לכל $x\\in X$ ולכל $n\\in\\mathbb{N}$.',
            },
            { id: 'ב', text: 'מצאו את המקדם של $x^6$ בטור טיילור של $\\ln(\\cos(x))$ ב-$x_0=0$.' },
          ],
        },
      },
      {
        id: '4',
        number: 4,
        topics: ['series_basic'],
        points: 25,
        summary:
          "א. שארית לגראנז' מסדר 2: $f(x)=f(a)+f'(a)(x-a)+\\frac{f''(c)}2(x-a)^2$ · ב. הטור ההרמוני שבו כל איבר שלישי כפול ב-$(-2)$: $1+\\frac12-2\\cdot\\frac13+\\cdots$ — האם מתכנס",
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'taylor',
            summary: "שארית לגראנז' מסדר 2: $f(x)=f(a)+f'(a)(x-a)+\\frac{f''(c)}2(x-a)^2$",
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'series_basic',
            summary:
              'הטור ההרמוני שבו כל איבר שלישי כפול ב-$(-2)$: $1+\\frac12-2\\cdot\\frac13+\\cdots$ — האם מתכנס',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: "תהי $f$ בעלת נגזרת מסדר שני בקטע $I\\subseteq\\mathbb{R}$. הראו כי לכל קטע $[a,x]$ המוכל ב-$I$ קיים $c\\in(a,x)$ אשר מקיים $f(x)=f(a)+f'(a)(x-a)+\\frac{f''(c)}{2}(x-a)^2$.",
            },
            {
              id: 'ב',
              text: 'נביט בטור $\\sum_{n=1}^{\\infty}a_n$ המתקבל מהטור ההרמוני על-ידי הכפלת כל מחובר שלישי ב-$(-2)$. כלומר, $\\sum_{n=1}^{\\infty}a_n$ הוא הטור $1+\\frac{1}{2}-2\\cdot\\frac{1}{3}+\\frac{1}{4}+\\frac{1}{5}-2\\cdot\\frac{1}{6}+\\frac{1}{7}+\\frac{1}{8}-2\\cdot\\frac{1}{9}+\\cdots$. הכריעו האם הטור מתכנס.',
            },
          ],
        },
      },
      {
        id: '5',
        number: 5,
        topics: ['integration_techniques'],
        points: 25,
        summary:
          'א. $\\sum c_n\\xi^n$ מתכנס ⟹ $\\sum c_nx^n$ מתכנס בהחלט ל-$|x|<|\\xi|$ · ב. חשבו $\\int_1^e\\frac{\\ln x}xdx$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'power_series',
            summary: '$\\sum c_n\\xi^n$ מתכנס ⟹ $\\sum c_nx^n$ מתכנס בהחלט ל-$|x|<|\\xi|$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'integration_techniques',
            summary: 'חשבו $\\int_1^e\\frac{\\ln x}xdx$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $(c_n)_{n=0}^{\\infty}$ סדרה של מספרים ממשיים ו-$\\xi\\in\\mathbb{R}$ כך שהטור $\\sum_{n=0}^{\\infty}c_n\\xi^n$ מתכנס. הוכיחו כי לכל $x\\in\\mathbb{R}$ אשר מקיים $|x|<|\\xi|$ הטור $\\sum_{n=0}^{\\infty}c_nx^n$ מתכנס בהחלט.',
            },
            { id: 'ב', text: 'חשבו את ערך האינטגרל $\\int_1^e\\frac{\\ln(x)}{x}\\,dx$.' },
          ],
        },
      },
    ],
  },
  {
    code: '2019s_א_I',
    source: '80132_2019_2_1_1',
    year: 2019,
    moed: 'א',
    semester: 'spring',
    date: '04.07.19',
    lecturers: ["פרופ' י. לסט"],
    duration_hours: 3,
    total_points: 102,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 30,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 40,
        choose: 2,
        from: ['ב3', 'ב4', 'ב5'],
        note: "ענו על 2 מתוך 3 — 20 נק' לשאלה",
      },
      {
        name: 'פרק ג',
        points: 32,
        from: ['ג6', 'ג7', 'ג8', 'ג9', 'ג10', 'ג11', 'ג12', 'ג13'],
        note: "סמנו את כל הפסוקים האמיתיים; פסוק שקרי מסומן = 0 על השאלה — 4 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        type: 'proof_theorem',
        topic: 'func_sequences',
        points: 30,
        summary: '$f_n\\to f$ במ"ש ב-$[a,b]$ וכל $f_n$ רציפה ב-$x_0$ ⟹ $f$ רציפה ב-$x_0$',
        wording: {
          text: 'יהיו $a,b\\in\\mathbb{R}$ כך ש-$a<b$ ותהי $(f_n)_{n=1}^{\\infty}$ סדרת פונקציות על $[a,b]$ המתכנסת במידה שווה על $[a,b]$ לפונקציה גבולית $f$. נניח שעבור נקודה כלשהי $x_0\\in[a,b]$ מתקיים שלכל $n$ טבעי, $f_n$ רציפה ב-$x_0$. הוכיחו שגם $f$ רציפה ב-$x_0$.',
        },
      },
      {
        id: 'א2',
        number: 2,
        type: 'proof_theorem',
        topic: 'func_series',
        points: 30,
        summary:
          "$u_n$ גזירות ברציפות, $\\sum u_n$ מתכנס נקודתית ו-$\\sum u_n'$ במידה שווה ⟹ $(\\sum u_n)'=\\sum u_n'$",
        wording: {
          text: "יהי $\\sum_{n=1}^{\\infty}u_n(x)$ טור פונקציות בעלות נגזרות רציפות על קטע $[a,b]$. נניח שהטור $\\sum_{n=1}^{\\infty}u_n(x)$ מתכנס נקודתית על $[a,b]$ ושטור הנגזרות $\\sum_{n=1}^{\\infty}u_n'(x)$ מתכנס במידה שווה על $[a,b]$. הוכיחו ש-$\\sum_{n=1}^{\\infty}u_n(x)$ היא פונקציה גזירה על $[a,b]$ ושמתקיים $\\left(\\sum_{n=1}^{\\infty}u_n(x)\\right)'=\\sum_{n=1}^{\\infty}u_n'(x)$ לכל $x\\in[a,b]$.",
        },
      },
      {
        id: 'ב3',
        number: 3,
        points: 20,
        summary: 'א. $\\int_0^9e^{\\sqrt x}dx$ · ב. $\\int_0^1\\frac{dx}{\\sqrt{3-2x-x^2}}$',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'integration_techniques',
            points: 10,
            summary: '$\\int_0^9e^{\\sqrt x}dx$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'integration_techniques',
            points: 10,
            summary: '$\\int_0^1\\frac{dx}{\\sqrt{3-2x-x^2}}$',
          },
        ],
        wording: {
          parts: [
            { id: 'א', text: 'חשבו את $\\int_0^9e^{\\sqrt{x}}\\,dx$.' },
            { id: 'ב', text: 'חשבו את $\\int_0^1\\frac{dx}{\\sqrt{3-2x-x^2}}$.' },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        points: 20,
        summary:
          'א. $f:[0,1]\\to[0,1]$ ו-$\\{f>\\varepsilon\\}$ סופית לכל $\\varepsilon$ ⟹ אינטגרבילית; חשבו $\\int_0^1f$ · ב. $f=1$ ב-$x=1/n$ ו-0 אחרת: אינטגרבילית; חשבו',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'riemann_int',
            points: 10,
            summary:
              '$f:[0,1]\\to[0,1]$ ו-$\\{f>\\varepsilon\\}$ סופית לכל $\\varepsilon$ ⟹ אינטגרבילית; חשבו $\\int_0^1f$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'riemann_int',
            points: 10,
            summary: '$f=1$ ב-$x=1/n$ ו-0 אחרת: אינטגרבילית; חשבו',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $f:[0,1]\\to[0,1]$ פונקציה בעלת התכונה שלכל $\\varepsilon>0$ הקבוצה $\\{x:f(x)>\\varepsilon\\}$ סופית. הוכיחו ש-$f$ אינטגרבילית רימן על $[0,1]$ וחשבו את $\\int_0^1f\\,dx$.',
            },
            {
              id: 'ב',
              text: 'תהי $f:[0,1]\\to[0,1]$ מוגדרת ע"י $f(x)=1$ אם $x=\\frac{1}{n}$, $n\\in\\mathbb{N}$, ו-$f(x)=0$ אחרת. הוכיחו ש-$f$ אינטגרבילית רימן על $[0,1]$ וחשבו את $\\int_0^1f\\,dx$.',
            },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        topics: ['series_alt'],
        points: 20,
        summary:
          '$0\\le f_{n+1}\\le f_n$ על $[0,\\infty)$: א. $f_n\\to0$ נקודתית ⟹ $\\sum(-1)^nf_n$ מתכנס נקודתית · ב. $0\\le f_n\\le M_n\\to0$ ⟹ במ"ש',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'func_series',
            points: 10,
            summary: '$f_n\\to0$ נקודתית ⟹ $\\sum(-1)^nf_n$ מתכנס נקודתית',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'func_series',
            points: 10,
            summary: '$0\\le f_n\\le M_n\\to0$ ⟹ במ"ש',
          },
        ],
        wording: {
          text: 'נתונה סדרת פונקציות $f_n:[0,\\infty)\\to\\mathbb{R}$ המקיימת $\\forall x\\in[0,\\infty)\\quad\\forall n\\in\\mathbb{N}\\quad0\\le f_{n+1}(x)\\le f_n(x)$.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו שאם $\\lim_{n\\to\\infty}f_n(x)=0$ לכל $x\\in[0,\\infty)$, אזי $\\sum_{n=1}^{\\infty}(-1)^nf_n(x)$ מתכנס נקודתית על $[0,\\infty)$.',
            },
            {
              id: 'ב',
              text: 'הוכיחו שאם קיימת סדרה $(M_n)_{n=1}^{\\infty}$ של ממשיים כך ש-$0\\le f_n(x)\\le M_n$ לכל $x\\in[0,\\infty)$ ו-$\\lim_{n\\to\\infty}M_n=0$, אזי $\\sum_{n=1}^{\\infty}(-1)^nf_n(x)$ מתכנס במידה שווה על $[0,\\infty)$.',
            },
          ],
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 4,
        summary:
          '$\\int_1^\\infty x^\\alpha\\sin(x^\\beta)dx$: עבור אילו $\\alpha,\\beta$ מתכנס/מתבדר',
        wording: {
          text: 'האינטגרל $\\int_1^{\\infty}x^{\\alpha}\\sin(x^{\\beta})\\,dx$',
          parts: [
            { id: 'א', text: 'מתכנס אם $\\alpha<0$ ו-$\\beta>0$.' },
            { id: 'ב', text: 'מתכנס אם $\\alpha<2$ ו-$\\beta>4$.' },
            { id: 'ג', text: 'מתכנס אם $\\alpha>3$ ו-$\\beta>2$.' },
            { id: 'ד', text: 'מתבדר אם $\\alpha>0$ ו-$0<\\beta<1$.' },
          ],
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 4,
        summary:
          '$f\\ge0$ ו-$\\int_1^\\infty f$ מתכנס: מה נכון בהכרח ($\\lim f=0$, חסומה, $\\int f(x^2)$, $\\int f^2$)',
        wording: {
          text: 'נתונה פונקציה $f:[1,\\infty)\\to[0,\\infty)$ כך שהאינטגרל $\\int_1^{\\infty}f(x)\\,dx$ מתכנס. אז בהכרח:',
          parts: [
            { id: 'א', text: '$\\lim_{x\\to\\infty}f(x)=0$.' },
            { id: 'ב', text: '$f$ חסומה.' },
            { id: 'ג', text: '$\\int_1^{\\infty}f(x^2)\\,dx$ מתכנס.' },
            { id: 'ד', text: '$\\int_1^{\\infty}f^2(x)\\,dx$ מתכנס.' },
          ],
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'compute',
        closed: 'multi',
        topic: 'ftoc',
        topics: ['lhopital'],
        points: 4,
        summary: '$\\lim_{x\\to\\infty}\\int_x^{2x}\\frac{e^{t^{-1}}}tdt$',
        wording: {
          text: 'ערכו של הגבול $\\lim_{x\\to\\infty}\\int_x^{2x}\\frac{e^{t^{-1}}}{t}\\,dt$ הוא',
          parts: [
            { id: 'א', text: '$0$' },
            { id: 'ב', text: '$1$' },
            { id: 'ג', text: '$\\ln2$' },
            { id: 'ד', text: '$\\infty$' },
          ],
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        closed: 'multi',
        topic: 'riemann_int',
        topics: ['improper_int'],
        points: 4,
        summary: '$f=n$ ב-$x=1/n$ ו-0 אחרת: אינטגרבילית רימן? האינטגרל הלא אמיתי?',
        wording: {
          text: 'עבור הפונקציה $f:[0,1]\\to[0,\\infty)$ המוגדרת ע"י $f(x)=n$ אם $x=\\frac{1}{n}$, $n\\in\\mathbb{N}$, ו-$f(x)=0$ אחרת, מתקיים:',
          parts: [
            { id: 'א', text: '$f$ אינטגרבלית רימן על $[0,1]$ ו-$\\int_0^1f\\,dx=0$.' },
            {
              id: 'ב',
              text: '$f$ איננה אינטגרבלית רימן על $[0,1]$, אבל האינטגרל $\\int_0^1f\\,dx$ מתכנס.',
            },
            { id: 'ג', text: '$f$ אינטגרבלית רימן על $[0,1]$ ו-$\\int_0^1f\\,dx=\\infty$.' },
            {
              id: 'ד',
              text: '$f$ איננה אינטגרבלית רימן על $[0,1]$ והאינטגרל $\\int_0^1f\\,dx$ מתבדר.',
            },
          ],
        },
      },
      {
        id: 'ג10',
        number: 10,
        type: 'counterexample',
        closed: 'multi',
        topic: 'taylor',
        points: 4,
        summary: '$f=e^{-x^{-2}}$ ל-$x>0$, 0 אחרת: טור טיילור סביב 0 — מוגדר? מתכנס ל-$f$?',
        wording: {
          text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ הפונקציה המוגדרת ע"י $f(x)=\\begin{cases}e^{-x^{-2}} & x>0\\\\ 0 & x\\le0\\end{cases}$. אזי מתקיים:',
          parts: [
            {
              id: 'א',
              text: 'טור טיילור של $f$ סביב $0$ איננו מוגדר כי $f$ איננה גזירה בנקודה $0$.',
            },
            {
              id: 'ב',
              text: 'טור טיילור של $f$ סביב $0$ איננו מוגדר כי לא קיימת סביבה של $0$ בה הוא מתכנס ל-$f$.',
            },
            { id: 'ג', text: 'טור טיילור של $f$ סביב $0$ מוגדר ומתכנס ל-$f$ בסביבת הנקודה $0$.' },
            {
              id: 'ד',
              text: 'טור טיילור של $f$ סביב $0$ מוגדר אך לא קיימת סביבה של $0$ בה הוא מתכנס ל-$f$.',
            },
          ],
        },
      },
      {
        id: 'ג11',
        number: 11,
        type: 'compute',
        closed: 'multi',
        topic: 'power_series',
        points: 4,
        summary: 'רדיוס ההתכנסות של $\\sum\\frac{n!}{(2n)!}x^n$',
        wording: {
          text: 'מהו רדיוס ההתכנסות של הטור $\\sum_{n=0}^{\\infty}\\frac{n!}{(2n)!}x^n$?',
          parts: [
            { id: 'א', text: '$0$' },
            { id: 'ב', text: '$1$' },
            { id: 'ג', text: '$4$' },
            { id: 'ד', text: '$\\infty$' },
          ],
        },
      },
      {
        id: 'ג12',
        number: 12,
        type: 'counterexample',
        closed: 'multi',
        topic: 'limsup',
        points: 4,
        summary: '$a_n$ חסומה: גרירות בין כמתים ל-$\\limsup a_n$ מול $M$',
        wording: {
          text: 'תהי $(a_n)_{n=1}^{\\infty}$ סדרה חסומה ויהי $M\\in\\mathbb{R}$, אזי מתקיים:',
          parts: [
            {
              id: 'א',
              text: '$\\limsup_{n\\to\\infty}a_n<M\\Rightarrow(\\exists N\\in\\mathbb{N}\\ \\ \\forall n>N\\ \\ a_n<M)$',
            },
            {
              id: 'ב',
              text: '$(\\exists N\\in\\mathbb{N}\\ \\ \\forall n>N\\ \\ a_n<M)\\Rightarrow\\limsup_{n\\to\\infty}a_n<M$',
            },
            {
              id: 'ג',
              text: '$\\limsup_{n\\to\\infty}a_n>M\\Rightarrow(\\forall N\\in\\mathbb{N}\\ \\ \\exists n>N\\ \\ a_n>M)$',
            },
            {
              id: 'ד',
              text: '$(\\forall N\\in\\mathbb{N}\\ \\ \\exists n>N\\ \\ a_n>M)\\Rightarrow\\limsup_{n\\to\\infty}a_n\\ge M$',
            },
          ],
        },
      },
      {
        id: 'ג13',
        number: 13,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_alt',
        points: 4,
        summary: '$\\sum a_n$, $\\sum b_n$ מתכנסים: התכנסות בהחלט/בתנאי של $\\sum(a_n+b_n)$',
        wording: {
          text: 'יהיו $\\sum_{n=1}^{\\infty}a_n$ ו-$\\sum_{n=1}^{\\infty}b_n$ שני טורים מתכנסים. אזי מתקיים בהכרח:',
          parts: [
            {
              id: 'א',
              text: 'אם $\\sum_{n=1}^{\\infty}a_n$ ו-$\\sum_{n=1}^{\\infty}b_n$ מתכנסים בהחלט אז $\\sum_{n=1}^{\\infty}(a_n+b_n)$ מתכנס בהחלט.',
            },
            {
              id: 'ב',
              text: 'אם לפחות אחד מהטורים $\\sum_{n=1}^{\\infty}a_n$ ו-$\\sum_{n=1}^{\\infty}b_n$ מתכנס בתנאי אז $\\sum_{n=1}^{\\infty}(a_n+b_n)$ איננו מתכנס בהחלט.',
            },
            {
              id: 'ג',
              text: 'אם $\\sum_{n=1}^{\\infty}a_n$ מתכנס בהחלט ו-$\\sum_{n=1}^{\\infty}b_n$ מתכנס בתנאי אז $\\sum_{n=1}^{\\infty}(a_n+b_n)$ איננו מתכנס בהחלט.',
            },
            {
              id: 'ד',
              text: 'אם $\\sum_{n=1}^{\\infty}a_n$ ו-$\\sum_{n=1}^{\\infty}b_n$ מתכנסים בתנאי אז $\\sum_{n=1}^{\\infty}(a_n+b_n)$ מתכנס בתנאי.',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2019s_ב_I',
    source: '80132_2019_2_2_1',
    year: 2019,
    moed: 'ב',
    semester: 'spring',
    date: '06.08.19',
    lecturers: ["פרופ' י. לסט"],
    duration_hours: 3,
    total_points: 102,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 30,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 40,
        choose: 2,
        from: ['ב3', 'ב4', 'ב5'],
        note: "ענו על 2 מתוך 3 — 20 נק' לשאלה",
      },
      {
        name: 'פרק ג',
        points: 32,
        from: ['ג6', 'ג7', 'ג8', 'ג9', 'ג10', 'ג11', 'ג12', 'ג13'],
        note: "סמנו את כל הפסוקים האמיתיים; פסוק שקרי מסומן = 0 על השאלה — 4 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        points: 30,
        summary:
          '$a_n$ חיובית יורדת לאפס: א. $\\sum(-1)^{n+1}a_n$ מתכנס ו-$0\\le S\\le a_1$ · ב. הזנב: $0\\le(-1)^mr_m$, $|r_m|\\le a_{m+1}$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'series_alt',
            points: 20,
            summary: '$\\sum(-1)^{n+1}a_n$ מתכנס ו-$0\\le S\\le a_1$',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'series_alt',
            points: 10,
            summary: 'הזנב: $0\\le(-1)^mr_m$, $|r_m|\\le a_{m+1}$',
          },
        ],
        wording: {
          text: 'תהי $(a_n)_{n=1}^{\\infty}$ סדרה של מספרים ממשיים חיוביים השואפת מונוטונית לאפס.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו שהטור $\\sum_{n=1}^{\\infty}(-1)^{n+1}a_n$ מתכנס ושמתקיים $0\\leqslant\\sum_{n=1}^{\\infty}(-1)^{n+1}a_n\\leqslant a_1$.',
            },
            {
              id: 'ב',
              text: 'לכל $m\\in\\mathbb{N}\\cup\\{0\\}$ נסמן $r_m=\\sum_{n=m+1}^{\\infty}(-1)^{n+1}a_n$. הוכיחו ש-$|r_m|\\leqslant a_{m+1}$ וכן ש-$0\\leqslant(-1)^mr_m$.',
            },
          ],
        },
      },
      {
        id: 'א2',
        number: 2,
        type: 'proof_theorem',
        topic: 'func_series',
        points: 30,
        summary:
          "$u_n$ גזירות ברציפות, $\\sum u_n$ נקודתית ו-$\\sum u_n'$ במידה שווה ⟹ $(\\sum u_n)'=\\sum u_n'$",
        wording: {
          text: "יהי $\\sum_{n=1}^{\\infty}u_n(x)$ טור פונקציות בעלות נגזרות רציפות על קטע $[a,b]$. נניח שהטור $\\sum_{n=1}^{\\infty}u_n(x)$ מתכנס נקודתית על $[a,b]$ ושטור הנגזרות $\\sum_{n=1}^{\\infty}u_n'(x)$ מתכנס במידה שווה על $[a,b]$. הוכיחו ש-$\\sum_{n=1}^{\\infty}u_n(x)$ היא פונקציה גזירה על $[a,b]$ ושמתקיים $\\left(\\sum_{n=1}^{\\infty}u_n(x)\\right)'=\\sum_{n=1}^{\\infty}u_n'(x)$ לכל $x\\in[a,b]$.",
        },
      },
      {
        id: 'ב3',
        number: 3,
        type: 'compute',
        topic: 'taylor',
        topics: ['series_pos'],
        points: 20,
        summary: 'קיים $t$ יחיד שעבורו $\\sum(n^3\\sin\\frac1n-n^2+t)$ מתכנס; חשבו אותו',
        wording: {
          text: 'הוכיחו כי קיים $t\\in\\mathbb{R}$ יחיד עבורו $\\sum_{n=1}^{\\infty}\\left(n^3\\sin\\left(\\frac{1}{n}\\right)-n^2+t\\right)$ מתכנס וחשבו את ערכו של אותו $t$.',
        },
      },
      {
        id: 'ב4',
        number: 4,
        points: 20,
        summary:
          'סימטריה: א. $h$ אי-זוגית ⟹ $\\int_{-1}^1h=0$ · ב. $g$ זוגית ⟹ $\\int_{-1}^1(u+1)g=\\int_{-1}^1g$ · ג. $f(2-x)=f(x)$ ⟹ $\\int_0^2xf=\\int_0^2f$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'integration_techniques',
            points: 8,
            summary: '$h$ אי-זוגית ⟹ $\\int_{-1}^1h=0$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'integration_techniques',
            points: 6,
            summary: '$g$ זוגית ⟹ $\\int_{-1}^1(u+1)g=\\int_{-1}^1g$',
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'integration_techniques',
            points: 6,
            summary: '$f(2-x)=f(x)$ ⟹ $\\int_0^2xf=\\int_0^2f$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $h:[-1,1]\\to\\mathbb{R}$ פונקציה רציפה ואי-זוגית, כלומר $\\forall x\\in[-1,1]\\ \\ h(-x)=-h(x)$. הוכיחו ש-$\\int_{-1}^1h(x)\\,dx=0$.',
            },
            {
              id: 'ב',
              text: 'תהי $g:[-1,1]\\to\\mathbb{R}$ פונקציה רציפה וזוגית, כלומר $\\forall u\\in[-1,1]\\ \\ g(-u)=g(u)$. הוכיחו ש-$\\int_{-1}^1(u+1)g(u)\\,du=\\int_{-1}^1g(u)\\,du$.',
            },
            {
              id: 'ג',
              text: 'תהי $f:[0,2]\\to\\mathbb{R}$ פונקציה רציפה המקיימת $\\forall x\\in[0,2]\\ \\ f(2-x)=f(x)$. הוכיחו ש-$g(u)=f(1+u)$ פונקציה זוגית על $[-1,1]$ והסיקו ש-$\\int_0^2xf(x)\\,dx=\\int_0^2f(x)\\,dx$.',
            },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        topics: ['uniform_continuity', 'ftoc'],
        points: 20,
        summary:
          '$|f|\\le1$, $g$ אינטגרבילית, $h_n(x)=\\int_{-1}^{f(x+1/n)}g$: א. $h_n$ מתכנסת נקודתית · ב. $f$ רציפה במ"ש ⟹ $h_n$ במ"ש',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'func_sequences',
            points: 10,
            summary: '$h_n$ מתכנסת נקודתית',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'func_sequences',
            points: 10,
            summary: '$f$ רציפה במ"ש ⟹ $h_n$ במ"ש',
          },
        ],
        wording: {
          text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ פונקציה רציפה המקיימת $|f(x)|\\leqslant1$ לכל $x\\in\\mathbb{R}$ ותהי $g:\\mathbb{R}\\to\\mathbb{R}$ פונקציה אינטגרבילית רימן על $[-1,1]$. נגדיר פונקציות $h_n:\\mathbb{R}\\to\\mathbb{R}$ על ידי: $h_n(x)=\\int_{-1}^{f\\left(x+\\frac{1}{n}\\right)}g(t)\\,dt$.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו כי סדרת הפונקציות $(h_n)_{n=1}^{\\infty}$ מתכנסת נקודתית על $\\mathbb{R}$.',
            },
            {
              id: 'ב',
              text: 'הוכיחו שאם $f$ רציפה במידה שווה על $\\mathbb{R}$, אזי סדרת הפונקציות $(h_n)_{n=1}^{\\infty}$ מתכנסת במידה שווה על $\\mathbb{R}$.',
            },
          ],
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'compute',
        closed: 'multi',
        topic: 'power_series',
        points: 4,
        summary: 'רדיוס ההתכנסות של $\\sum\\sin(\\frac{\\pi n}{64})x^n$',
        wording: {
          text: 'מהו רדיוס ההתכנסות של הטור $\\sum_{n=0}^{\\infty}\\sin\\left(\\frac{\\pi n}{64}\\right)x^n$?',
          parts: [
            { id: 'א', text: '$0$' },
            { id: 'ב', text: '$1$' },
            { id: 'ג', text: '$16$' },
            { id: 'ד', text: '$\\infty$' },
          ],
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 4,
        summary: '$f$ רציפה: התכנסות $\\int_1^\\infty f\\sin x$ לפי $\\lim f$ ו-$|f|$ לעומת $1/x$',
        wording: {
          text: 'תהי $f:[1,\\infty)\\to\\mathbb{R}$ פונקציה רציפה, אזי מתקיים:',
          parts: [
            {
              id: 'א',
              text: 'אם $\\lim_{x\\to\\infty}f(x)=0$ אז $\\int_1^{\\infty}f(x)\\sin(x)\\,dx$ מתכנס.',
            },
            {
              id: 'ב',
              text: 'אם $|f(x)|\\leqslant\\frac{1}{x}$ עבור כל $x\\geqslant1$ אז $\\int_1^{\\infty}f(x)\\sin(x)\\,dx$ מתכנס.',
            },
            {
              id: 'ג',
              text: 'אם $\\lim_{x\\to\\infty}f(x)=L\\in\\mathbb{R}$ ו-$L\\neq0$, אז $\\int_1^{\\infty}f(x)\\sin(x)\\,dx$ מתבדר.',
            },
            {
              id: 'ד',
              text: 'אם $|f(x)|\\geqslant\\frac{1}{x}$ עבור כל $x\\geqslant1$ אז $\\int_1^{\\infty}f(x)\\sin(x)\\,dx$ מתבדר.',
            },
          ],
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_basic',
        points: 4,
        summary: 'אילו תנאים מבטיחים התכנסות $\\sum a_nb_n$',
        wording: {
          text: 'יהיו $(a_n)_{n=1}^{\\infty}$ ו-$(b_n)_{n=1}^{\\infty}$ סדרות נתונות, אלו מהתנאים הבאים מבטיחים את התכנסות הטור $\\sum_{n=1}^{\\infty}a_nb_n$?',
          parts: [
            { id: 'א', text: '$\\sum_{n=1}^{\\infty}a_n$ מתכנס וגם $\\lim_{n\\to\\infty}b_n=0$.' },
            {
              id: 'ב',
              text: '$\\sum_{n=1}^{\\infty}a_n$ מתכנס בהחלט וגם $\\lim_{n\\to\\infty}b_n=0$.',
            },
            { id: 'ג', text: '$\\sum_{n=1}^{\\infty}a_n$ טור חסום וגם $b_n=(-1)^n$.' },
            { id: 'ד', text: '$0\\leqslant a_n\\leqslant\\frac{1}{n}$ וגם $b_n=(-1)^n$.' },
          ],
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 4,
        summary: '$f=\\frac1{\\sqrt x}\\sin(x+\\frac1x)$: $\\int_1^\\infty$ ו-$\\int_0^1$',
        wording: {
          text: 'תהי $f:(0,\\infty)\\to\\mathbb{R}$ המוגדרת על ידי $f(x)=\\frac{1}{\\sqrt{x}}\\sin\\left(x+\\frac{1}{x}\\right)$. אזי מתקיים:',
          parts: [
            { id: 'א', text: '$\\int_1^{\\infty}f(x)\\,dx$ מתכנס.' },
            { id: 'ב', text: '$\\int_1^{\\infty}f(x)\\,dx$ מתבדר.' },
            { id: 'ג', text: '$\\int_0^1f(x)\\,dx$ מתכנס.' },
            { id: 'ד', text: '$\\int_0^1f(x)\\,dx$ מתבדר.' },
          ],
        },
      },
      {
        id: 'ג10',
        number: 10,
        type: 'compute',
        closed: 'multi',
        topic: 'ftoc',
        points: 4,
        summary: '$\\lim_{x\\to\\infty}\\int_x^{2x}\\frac1t\\cos\\frac1{t^2}dt$',
        wording: {
          text: 'ערכו של הגבול $\\lim_{x\\to\\infty}\\int_x^{2x}\\frac{1}{t}\\cos\\left(\\frac{1}{t^2}\\right)dt$ הוא',
          parts: [
            { id: 'א', text: '$0$' },
            { id: 'ב', text: '$1$' },
            { id: 'ג', text: '$\\ln2$' },
            { id: 'ד', text: '$\\infty$' },
          ],
        },
      },
      {
        id: 'ג11',
        number: 11,
        type: 'counterexample',
        closed: 'multi',
        topic: 'power_series',
        points: 4,
        summary:
          'רדיוס $R$: לאיזה מ-$\\sum a_n^3x^n$, $\\sum a_{n+3}x^n$, $\\sum a_{3n}x^n$, $\\sum a_{n^3}x^n$ רדיוס $R^3$',
        wording: {
          text: 'יהי $\\sum_{n=0}^{\\infty}a_nx^n$ טור חזקות בעל רדיוס התכנסות $0<R<\\infty$, אזי מתקיים:',
          parts: [
            { id: 'א', text: 'ל-$\\sum_{n=0}^{\\infty}a_n^3x^n$ יש רדיוס התכנסות $R^3$.' },
            { id: 'ב', text: 'ל-$\\sum_{n=0}^{\\infty}a_{n+3}x^n$ יש רדיוס התכנסות $R^3$.' },
            { id: 'ג', text: 'ל-$\\sum_{n=0}^{\\infty}a_{3n}x^n$ יש רדיוס התכנסות $R^3$.' },
            { id: 'ד', text: 'ל-$\\sum_{n=0}^{\\infty}a_{n^3}x^n$ יש רדיוס התכנסות $R^3$.' },
          ],
        },
      },
      {
        id: 'ג12',
        number: 12,
        type: 'counterexample',
        closed: 'multi',
        topic: 'limsup',
        points: 4,
        summary: '$a_n$ חסומה: גרירות בין כמתים ל-$\\limsup a_n$ מול $M$ (עם $\\le$/$\\ge$)',
        wording: {
          text: 'תהי $(a_n)_{n=1}^{\\infty}$ סדרה חסומה ויהי $M\\in\\mathbb{R}$, אזי מתקיים:',
          parts: [
            {
              id: 'א',
              text: '$\\limsup_{n\\to\\infty}a_n\\leqslant M\\Rightarrow(\\exists N\\in\\mathbb{N}\\ \\ \\forall n>N\\ \\ a_n<M)$',
            },
            {
              id: 'ב',
              text: '$(\\exists N\\in\\mathbb{N}\\ \\ \\forall n>N\\ \\ a_n\\leqslant M)\\Rightarrow\\limsup_{n\\to\\infty}a_n\\leqslant M$',
            },
            {
              id: 'ג',
              text: '$\\limsup_{n\\to\\infty}a_n>M\\Rightarrow(\\forall N\\in\\mathbb{N}\\ \\ \\exists n>N\\ \\ a_n\\geqslant M)$',
            },
            {
              id: 'ד',
              text: '$(\\forall N\\in\\mathbb{N}\\ \\ \\exists n>N\\ \\ a_n>M)\\Rightarrow\\limsup_{n\\to\\infty}a_n>M$',
            },
          ],
        },
      },
      {
        id: 'ג13',
        number: 13,
        type: 'counterexample',
        closed: 'multi',
        topic: 'riemann_int',
        points: 4,
        summary:
          'רימן $f$ ודיריכלה $D$: אילו מ-$Df$, $D(\\sqrt2x)$, $f(\\sqrt2x)$, $D(\\sqrt2x)f(x)$ אינטגרביליות',
        wording: {
          text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ פונקצית רימן: $f(x)=\\frac{1}{q}$ אם $x=\\frac{p}{q}\\in\\mathbb{Q}$, שבר מצומצם $\\frac{p}{q}$, ו-$f(x)=0$ אם $x\\notin\\mathbb{Q}$.\nותהי $D:\\mathbb{R}\\to\\mathbb{R}$ פונקצית דיריכלה: $D(x)=1$ אם $x\\in\\mathbb{Q}$, ו-$D(x)=0$ אם $x\\notin\\mathbb{Q}$.\nאילו מבין הפונקציות הבאות אינטגרביליות בקטע $[0,1]$?',
          parts: [
            { id: 'א', text: '$D(x)f(x)$' },
            { id: 'ב', text: '$D(\\sqrt{2}x)$' },
            { id: 'ג', text: '$f(\\sqrt{2}x)$' },
            { id: 'ד', text: '$D(\\sqrt{2}x)f(x)$' },
          ],
        },
      },
    ],
  },
  {
    code: '2020w_א_I',
    source: '80132_2020_1_1_1',
    year: 2020,
    moed: 'א',
    semester: 'winter',
    date: '10.02.20',
    lecturers: ['תמר ציגלר'],
    duration_hours: 3,
    total_points: 101,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 25,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 40,
        choose: 2,
        from: ['ב3', 'ב4', 'ב5'],
        note: "ענו על 2 מתוך 3 — 20 נק' לשאלה",
      },
      {
        name: 'פרק ג',
        points: 36,
        from: ['ג6', 'ג7', 'ג8', 'ג9', 'ג10', 'ג11'],
        note: "נכון או לא נכון, עם נימוק — 6 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        topics: ['ftoc'],
        points: 25,
        summary:
          'א. $f_n\\to f$ במ"ש ו-$f_n$ אינטגרביליות ⟹ $f$ אינטגרבילית ו-$\\int_a^xf_n\\to\\int_a^xf$ במ"ש · ב. האם נכון ב-$[0,\\infty)$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'func_sequences',
            points: 20,
            summary:
              '$f_n\\to f$ במ"ש ו-$f_n$ אינטגרביליות ⟹ $f$ אינטגרבילית ו-$\\int_a^xf_n\\to\\int_a^xf$ במ"ש',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'func_sequences',
            points: 5,
            summary: 'האם נכון ב-$[0,\\infty)$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהא $(f_n)_{n=0}^{\\infty}$ סדרת פונקציות על הקטע $[a,b]$ המתכנסת במידה שווה בקטע זה לפונקציה $f$. נניח ש-$f_n$ היא אינטגרבילית לכל $n$. הוכיחו ש-$f$ אינטגרבילית וש-$\\int_a^xf_n(t)\\,dt\\to\\int_a^xf(t)\\,dt$ במידה שווה בקטע $[a,b]$.',
            },
            { id: 'ב', text: 'האם סעיף (א) נכון אם נחליף את הקטע $[a,b]$ ב-$[0,\\infty)$? נמקו.' },
          ],
        },
      },
      {
        id: 'א2',
        number: 2,
        type: 'proof_theorem',
        topic: 'power_series',
        points: 25,
        summary: 'משפט אבל: $\\sum a_n$ מתכנס ⟹ $\\sum a_nx^n$ מתכנס ב-$[-1,1]$ לפונקציה רציפה',
        wording: {
          text: 'נניח שהטור $\\sum_{n=0}^{\\infty}a_n$ מתכנס. הוכיחו שהטור $\\sum_{n=0}^{\\infty}a_nx^n$ מתכנס ב-$(-1,1]$ לפונקציה רציפה.',
        },
      },
      {
        id: 'ב3',
        number: 3,
        type: 'proof_short',
        topic: 'func_sequences',
        topics: ['riemann_int'],
        points: 20,
        summary:
          '$f$ רציפה, 0 מחוץ ל-$[-1,1]$; $g_n$ משולש בגובה $n$ ורוחב $2/n$; $h_n=\\int_{-1}^1f(t+x)g_n(t)dt\\to f$ במ"ש',
        wording: {
          text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ רציפה ו-$f(x)=0$ אם $|x|>1$. נגדיר את הפונקציות $g_n(x)$ באופן הבא (לנוחיותכם, מצורף גם גרף הפונקציה): $g_n(x)=\\begin{cases}n+n^2\\cdot x & -\\frac{1}{n}\\le x<0\\\\ n-n^2\\cdot x & 0\\le x\\le\\frac{1}{n}\\\\ 0 & |x|>\\frac{1}{n}\\end{cases}$.\n@figure\nנסמן $h_n(x)=\\int_{-1}^{1}f(t+x)\\cdot g_n(t)\\,dt$. הוכיחו ש-$h_n\\to f$ במידה שווה ב-$\\mathbb{R}$.',
          figure: {
            width: 260,
            height: 150,
            label:
              'גרף הפונקציה g_n: משולש שבסיסו על ציר x בין מינוס 1 חלקי n ל-1 חלקי n, ושיאו בגובה n מעל 0.',
            marks: [
              {
                kind: 'line',
                points: [
                  [10, 110],
                  [250, 110],
                ],
              },
              {
                kind: 'line',
                points: [
                  [130, 10],
                  [130, 135],
                ],
                dashed: true,
              },
              {
                kind: 'line',
                points: [
                  [90, 110],
                  [130, 22],
                  [170, 110],
                ],
              },
              { kind: 'text', at: [145, 16], text: '$n$' },
              { kind: 'text', at: [90, 134], text: '$-\\frac{1}{n}$' },
              { kind: 'text', at: [170, 134], text: '$\\frac{1}{n}$' },
            ],
          },
        },
      },
      {
        id: 'ב4',
        number: 4,
        points: 20,
        summary: 'א. טור טיילור של $\\ln x$ סביב 1 · ב. $a$ רציונלי עם $|\\ln2-a|<\\frac1{100}$',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'taylor',
            points: 10,
            summary: 'טור טיילור של $\\ln x$ סביב 1',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'taylor',
            points: 10,
            summary: '$a$ רציונלי עם $|\\ln2-a|<\\frac1{100}$',
          },
        ],
        wording: {
          parts: [
            { id: 'א', text: 'חשבו את טור טיילור של $\\ln(x)$ סביב הנקודה $x=1$.' },
            {
              id: 'ב',
              text: 'מצאו מספר רציונלי $a$ כך ש-$|\\ln(2)-a|<\\frac{1}{100}$. (הערה: $\\ln(2)=-\\ln(\\frac{1}{2})$).',
            },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        type: 'proof_short',
        topic: 'riemann_int',
        points: 20,
        summary: '$f$ רציפה ו-$\\int_a^bf^2=0$ ⟹ $f\\equiv0$',
        wording: {
          text: 'תהי $f:[a,b]\\to\\mathbb{R}$ רציפה וכך ש-$\\int_a^bf(x)^2\\,dx=0$. הוכיחו ש-$f\\equiv0$ היא פונקציית האפס.',
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        topic: 'func_series',
        points: 6,
        summary: '$\\sum_{n\\ge2}\\frac1{n^2+\\cos(nx)}$ מתכנס במ"ש לפונקציה רציפה',
        wording: {
          text: 'הטור $\\sum_{n=2}^{\\infty}\\frac{1}{n^2+\\cos(nx)}$ מתכנס במידה שווה לפונקציה רציפה על $\\mathbb{R}$.',
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'counterexample',
        topic: 'power_series',
        points: 6,
        summary: '$f=\\sum\\frac{x^n}{2^n\\ln n}$ רציפה מימין ב-$x=-2$',
        wording: {
          text: 'נגדיר $f(x)=\\sum_{n=2}^{\\infty}\\frac{x^n}{2^n\\ln(n)}$ בכל נקודה $x$ שבה הטור מתכנס. אזי $f(x)$ רציפה מימין ב-$x=-2$.',
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'counterexample',
        topic: 'func_sequences',
        points: 6,
        summary: '$f_n\\to0$ נקודתית ב-$[a,b]$ ⟹ $\\int_a^bf_n\\to0$',
        wording: {
          text: 'אם סדרת הפונקציות $(f_n)_{n=1}^{\\infty}$ המוגדרות על $[a,b]$ מתכנסת נקודתית לפונקציית האפס, אז $\\lim_{n\\to\\infty}\\int_a^bf_n(x)\\,dx=0$.',
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        topic: 'improper_int',
        points: 6,
        summary: '$\\int_0^\\infty\\sin\\frac{\\cos x}{e^x}dx$ מתבדר',
        wording: {
          text: 'האינטגרל $\\int_0^{\\infty}\\sin\\left(\\frac{\\cos(x)}{e^x}\\right)dx$ מתבדר.',
        },
      },
      {
        id: 'ג10',
        number: 10,
        type: 'counterexample',
        topic: 'applications',
        points: 6,
        summary: '$f,g$ רציפות ב-$[-\\pi,\\pi]$ עם טורי פורייה שווים ⟹ $f=g$',
        wording: {
          text: 'תהיינה $f,g:[-\\pi,\\pi]\\to\\mathbb{R}$ פונקציות רציפות. נניח שטור פורייה של $f$ וטור פורייה של $g$ שווים. אזי $f=g$.',
        },
      },
      {
        id: 'ג11',
        number: 11,
        type: 'counterexample',
        topic: 'riemann_int',
        points: 6,
        summary: '$f$ אינטגרבילית ו-$f=g$ מחוץ לקבוצה ממידה אפס ⟹ $g$ אינטגרבילית',
        wording: {
          text: 'תהיינה $f,g:[a,b]\\to\\mathbb{R}$. נתון ש-$f$ אינטגרבילית רימן ושקיימת קבוצה ממידה אפס $E\\subset[a,b]$ כך שאם $x\\notin E$ אזי $f(x)=g(x)$. אז $g$ אינטגרבילית רימן.',
        },
      },
    ],
  },
  {
    code: '2021s_א_I',
    source: '80132_2021_2_1_1',
    year: 2021,
    moed: 'א',
    semester: 'spring',
    date: '08.07.21',
    lecturers: ["פרופ' י. לסט"],
    duration_hours: 3,
    total_points: 102,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 30,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 40,
        choose: 2,
        from: ['ב3', 'ב4', 'ב5'],
        note: "ענו על 2 מתוך 3 — 20 נק' לשאלה",
      },
      {
        name: 'פרק ג',
        points: 32,
        from: ['ג6', 'ג7', 'ג8', 'ג9', 'ג10', 'ג11', 'ג12', 'ג13'],
        note: "סמנו את כל הפסוקים האמיתיים; פסוק שקרי מסומן = 0 על השאלה — 4 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        type: 'proof_theorem',
        topic: 'func_sequences',
        points: 30,
        summary: '$f_n\\to f$ במ"ש ב-$[a,b]$ וכל $f_n$ רציפה ב-$x_0$ ⟹ $f$ רציפה ב-$x_0$',
        wording: {
          text: 'יהיו $a,b\\in\\mathbb{R}$ כך ש-$a<b$ ותהי $(f_n)_{n=1}^{\\infty}$ סדרת פונקציות על $[a,b]$ המתכנסת במידה שווה על $[a,b]$ לפונקציה גבולית $f$. נניח שעבור נקודה כלשהי $x_0\\in[a,b]$ מתקיים שלכל $n$ טבעי, $f_n$ רציפה ב-$x_0$. הוכיחו שגם $f$ רציפה ב-$x_0$.',
        },
      },
      {
        id: 'א2',
        number: 2,
        type: 'proof_theorem',
        topic: 'derivatives',
        points: 30,
        summary: "משפט הערך הממוצע של קושי: $\\frac{f(b)-f(a)}{g(b)-g(a)}=\\frac{f'(c)}{g'(c)}$",
        wording: {
          text: "יהיו $a,b\\in\\mathbb{R}$ כך ש-$a<b$ ותהיינה $f$ ו-$g$ פונקציות רציפות על $[a,b]$ וגזירות על $(a,b)$. נניח גם שמתקיים $g'(x)\\neq0$ לכל $x\\in(a,b)$. הוכיחו שמתקיים $g(a)\\neq g(b)$ וכן שקיימת נקודה $c\\in(a,b)$ שבה מתקיים $\\frac{f(b)-f(a)}{g(b)-g(a)}=\\frac{f'(c)}{g'(c)}$.",
        },
      },
      {
        id: 'ב3',
        number: 3,
        topics: ['lhopital', 'riemann_sums'],
        points: 20,
        summary:
          'א. $\\lim_{x\\to1}\\frac{\\int_0^{(\\ln x)^2}e^{t^2}dt}{\\sin^2(x-1)}$ · ב. $\\lim\\frac1n\\sum_{k=1}^n\\frac{n^2}{n^2+k^2}$',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'ftoc',
            points: 10,
            summary: '$\\lim_{x\\to1}\\frac{\\int_0^{(\\ln x)^2}e^{t^2}dt}{\\sin^2(x-1)}$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'riemann_sums',
            points: 10,
            summary: '$\\lim\\frac1n\\sum_{k=1}^n\\frac{n^2}{n^2+k^2}$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'חשבו את הגבול $\\lim_{x\\to1}\\frac{\\int_0^{(\\ln(x))^2}e^{t^2}\\,dt}{\\sin^2(x-1)}$.',
            },
            {
              id: 'ב',
              text: 'חשבו את הגבול $\\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{k=1}^{n}\\frac{n^2}{n^2+k^2}$.',
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        points: 20,
        summary:
          'א. $\\{f>\\varepsilon\\}$ סופית לכל $\\varepsilon$ ⟹ אינטגרבילית; חשבו $\\int_0^1f$ · ב. $f=1$ ב-$x=1/n$ ו-$x^2$ אחרת: אינטגרבילית; חשבו',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'riemann_int',
            points: 10,
            summary:
              '$\\{f>\\varepsilon\\}$ סופית לכל $\\varepsilon$ ⟹ אינטגרבילית; חשבו $\\int_0^1f$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'riemann_int',
            points: 10,
            summary: '$f=1$ ב-$x=1/n$ ו-$x^2$ אחרת: אינטגרבילית; חשבו',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $f:[0,1]\\to[0,1]$ פונקציה בעלת התכונה שלכל $\\varepsilon>0$ הקבוצה $\\{x:f(x)>\\varepsilon\\}$ סופית. הוכיחו ש-$f$ אינטגרבילית רימן על $[0,1]$ וחשבו את $\\int_0^1f\\,dx$.',
            },
            {
              id: 'ב',
              text: 'תהי $f:[0,1]\\to[0,1]$ מוגדרת ע"י $f(x)=1$ אם $x=\\frac{1}{n}$, $n\\in\\mathbb{N}$, ו-$f(x)=x^2$ אחרת. הוכיחו ש-$f$ אינטגרבילית רימן על $[0,1]$ וחשבו את $\\int_0^1f\\,dx$.',
            },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        topics: ['series_pos'],
        points: 20,
        summary:
          "$f$ גזירה פעמיים ב-0, $f(0)=f'(0)=0$: א. $|f(\\frac1n)-\\frac{f''(0)}2\\frac1{n^2}|<\\frac1{n^2}$ מ-$N$ מסוים · ב. $\\sum f(1/n)$ מתכנס בהחלט",
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'taylor',
            points: 10,
            summary: "$|f(\\frac1n)-\\frac{f''(0)}2\\frac1{n^2}|<\\frac1{n^2}$ מ-$N$ מסוים",
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'series_pos',
            points: 10,
            summary: '$\\sum f(1/n)$ מתכנס בהחלט',
          },
        ],
        wording: {
          text: "תהי $f:[-1,1]\\to\\mathbb{R}$ פונקציה גזירה פעמיים ב-$0$ המקיימת $f(0)=f'(0)=0$.",
          parts: [
            {
              id: 'א',
              text: "הראו כי קיים $N$ טבעי כך שלכל $n>N$ מתקיים $\\left|f(\\frac{1}{n})-\\frac{f''(0)}{2}\\frac{1}{n^2}\\right|<\\frac{1}{n^2}$.",
            },
            { id: 'ב', text: 'הסיקו כי $\\sum_{n=1}^{\\infty}f(\\frac{1}{n})$ מתכנס בהחלט.' },
          ],
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 4,
        summary:
          '$\\int_1^\\infty x^\\alpha\\sin(x^\\beta)dx$: עבור אילו $\\alpha,\\beta$ מתכנס/מתבדר',
        wording: {
          text: 'האינטגרל $\\int_1^{\\infty}x^{\\alpha}\\sin(x^{\\beta})\\,dx$',
          parts: [
            { id: 'א', text: 'מתכנס אם $\\alpha<0$ ו-$\\beta\\ge1$.' },
            { id: 'ב', text: 'מתכנס אם $\\alpha<3$ ו-$\\beta>3$.' },
            { id: 'ג', text: 'מתבדר אם $\\alpha>3$ ו-$\\beta>1$.' },
            { id: 'ד', text: 'מתבדר אם $\\alpha>0$ ו-$0<\\beta\\le1$.' },
          ],
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 4,
        summary:
          '$f\\ge0$ רציפה ו-$\\int_1^\\infty f$ מתכנס: מה נכון בהכרח ($\\lim f=0$, חסומה, $\\int f(x^{-2})$, $\\int f^2$)',
        wording: {
          text: 'תהי $f:[0,\\infty)\\to[0,\\infty)$ פונקציה רציפה על $[0,\\infty)$ כך שהאינטגרל $\\int_1^{\\infty}f(x)\\,dx$ מתכנס. אז בהכרח:',
          parts: [
            { id: 'א', text: '$\\lim_{x\\to\\infty}f(x)=0$.' },
            { id: 'ב', text: '$f$ חסומה.' },
            { id: 'ג', text: '$\\int_1^{\\infty}f(x^{-2})\\,dx$ מתכנס.' },
            { id: 'ד', text: '$\\int_1^{\\infty}f^2(x)\\,dx$ מתכנס.' },
          ],
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'compute',
        closed: 'multi',
        topic: 'integration_techniques',
        points: 4,
        summary: '$\\int_{\\pi/6}^{\\pi/4}\\frac{\\cos^3t}{\\sin^5t}dt$',
        wording: {
          text: 'ערכו של האינטגרל $\\int_{\\pi/6}^{\\pi/4}\\frac{(\\cos(t))^3}{(\\sin(t))^5}\\,dt$ הוא',
          parts: [
            { id: 'א', text: '$\\frac{1}{2}$' },
            { id: 'ב', text: '$2^{-1/2}$' },
            { id: 'ג', text: '$\\sqrt{2}$' },
            { id: 'ד', text: '$2$' },
          ],
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        closed: 'multi',
        topic: 'taylor',
        points: 4,
        summary:
          'טור טיילור של $f$ סביב 0 מתכנס אליה במ"ש על $\\mathbb R$: $f$ קבועה? אנליטית? פולינום?',
        wording: {
          text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ פונקציה גזירה אינסוף פעמים ב-$0$ ונניח שטור טיילור של $f$ סביב $0$ מתכנס אליה במידה שווה על $(-\\infty,\\infty)$. אז בהכרח:',
          parts: [
            { id: 'א', text: '$f$ קבועה.' },
            { id: 'ב', text: '$f$ אנליטית על $(-\\infty,\\infty)$.' },
            { id: 'ג', text: '$f$ היא פולינום.' },
            { id: 'ד', text: '$f$ גזירה אינסוף פעמים ב-$1$.' },
          ],
        },
      },
      {
        id: 'ג10',
        number: 10,
        type: 'counterexample',
        closed: 'multi',
        topic: 'bv',
        points: 4,
        summary:
          '$f$ בעלת השתנות חסומה ב-$[0,1]$: חסומה? רציפה? הפרש מונוטוניות? אם גזירה — נגזרת חסומה?',
        wording: {
          text: 'תהי $f:[0,1]\\to\\mathbb{R}$ פונקציה בעלת השתנות חסומה על $[0,1]$. אז בהכרח:',
          parts: [
            { id: 'א', text: '$f$ חסומה על $[0,1]$.' },
            { id: 'ב', text: '$f$ רציפה על $[0,1]$.' },
            { id: 'ג', text: '$f$ ניתנת להצגה כהפרש של שתי פונקציות מונוטוניות עולות על $[0,1]$.' },
            { id: 'ד', text: 'אם $f$ גזירה על $[0,1]$, אז הנגזרת שלה חסומה על $[0,1]$.' },
          ],
        },
      },
      {
        id: 'ג11',
        number: 11,
        type: 'counterexample',
        closed: 'multi',
        topic: 'power_series',
        points: 4,
        summary:
          'רדיוס $R$, $a_n\\ne0$: $\\sum a_nR^n$, $\\sum a_n/R^n$, רדיוס $\\sum x^n/a_n$ ו-$\\sum n^2a_nx^n$',
        wording: {
          text: 'יהי $\\sum_{n=0}^{\\infty}a_nx^n$ טור חזקות בעל רדיוס התכנסות $0<R<\\infty$ ונניח בנוסף כי $a_n\\neq0$ לכל $n$ טבעי. אז בהכרח:',
          parts: [
            { id: 'א', text: '$\\sum_{n=0}^{\\infty}a_nR^n$ מתכנס.' },
            { id: 'ב', text: '$\\sum_{n=0}^{\\infty}\\frac{a_n}{R^n}$ מתבדר.' },
            {
              id: 'ג',
              text: 'רדיוס ההתכנסות של הטור $\\sum_{n=0}^{\\infty}\\frac{x^n}{a_n}$ הוא $\\frac{1}{R}$.',
            },
            { id: 'ד', text: 'רדיוס ההתכנסות של הטור $\\sum_{n=0}^{\\infty}n^2a_nx^n$ הוא $R$.' },
          ],
        },
      },
      {
        id: 'ג12',
        number: 12,
        type: 'counterexample',
        closed: 'multi',
        topic: 'riemann_int',
        topics: ['countable_sums'],
        points: 4,
        summary: 'פונקציית רימן: $\\int_0^1f=0$? $\\sum_{x\\in[0,1]}f(x)$ ו-$\\sum f^3$ סופיים?',
        wording: {
          text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ פונקציית רימן: $f(x)=\\frac{1}{q}$ עבור $x=\\frac{p}{q}\\in\\mathbb{Q}$, כאשר $\\frac{p}{q}$ שבר מצומצם, ו-$f(x)=0$ עבור $x\\notin\\mathbb{Q}$. אזי:',
          parts: [
            { id: 'א', text: '$f$ אינטגרבילית רימן על $[0,1]$ ומתקיים $\\int_0^1f\\,dx=0$.' },
            { id: 'ב', text: '$0<\\sum_{x\\in[0,1]}f(x)<\\infty$.' },
            { id: 'ג', text: '$\\sum_{x\\in[0,1]}f(x)=\\infty$.' },
            { id: 'ד', text: '$0<\\sum_{x\\in[0,1]}(f(x))^3<\\infty$.' },
          ],
        },
      },
      {
        id: 'ג13',
        number: 13,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_alt',
        topics: ['series_basic'],
        points: 4,
        summary:
          '$\\sum a_n$, $\\sum b_n$ מתכנסים: התכנסות בהחלט/בתנאי של $\\sum a_nb_n$ ו-$\\sum(a_n\\pm b_n)$',
        wording: {
          text: 'יהיו $\\sum_{n=1}^{\\infty}a_n$ ו-$\\sum_{n=1}^{\\infty}b_n$ שני טורים מתכנסים. אז בהכרח:',
          parts: [
            {
              id: 'א',
              text: 'אם $\\sum_{n=1}^{\\infty}a_n$ ו-$\\sum_{n=1}^{\\infty}b_n$ מתכנסים בהחלט אז $\\sum_{n=1}^{\\infty}a_nb_n$ מתכנס בהחלט.',
            },
            {
              id: 'ב',
              text: 'אם לפחות אחד מהטורים $\\sum_{n=1}^{\\infty}a_n$ ו-$\\sum_{n=1}^{\\infty}b_n$ מתכנס בתנאי אז $\\sum_{n=1}^{\\infty}(a_n+b_n)$ איננו מתכנס בהחלט.',
            },
            {
              id: 'ג',
              text: 'אם $\\sum_{n=1}^{\\infty}a_n$ מתכנס בהחלט ו-$\\sum_{n=1}^{\\infty}b_n$ מתכנס בתנאי אז $\\sum_{n=1}^{\\infty}(a_n-b_n)$ איננו מתכנס בהחלט.',
            },
            {
              id: 'ד',
              text: 'אם $\\sum_{n=1}^{\\infty}a_n$ ו-$\\sum_{n=1}^{\\infty}b_n$ מתכנסים בתנאי אז $\\sum_{n=1}^{\\infty}a_nb_n$ מתכנס בתנאי.',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2021s_ב_I',
    source: '80132_2021_2_2_1',
    year: 2021,
    moed: 'ב',
    semester: 'spring',
    date: '10.08.21',
    lecturers: ["פרופ' י. לסט"],
    duration_hours: 3,
    total_points: 102,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 30,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 40,
        choose: 2,
        from: ['ב3', 'ב4', 'ב5'],
        note: "ענו על 2 מתוך 3 — 20 נק' לשאלה",
      },
      {
        name: 'פרק ג',
        points: 32,
        from: ['ג6', 'ג7', 'ג8', 'ג9', 'ג10', 'ג11', 'ג12', 'ג13'],
        note: "סמנו את כל הפסוקים האמיתיים; פסוק שקרי מסומן = 0 על השאלה — 4 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        type: 'proof_theorem',
        topic: 'series_product',
        points: 30,
        summary:
          '$\\sum a_n=A$, $\\sum b_n=B$ מתכנסים בהחלט ⟹ כל טור של המכפלות $a_jb_k$ בכל סדר מתכנס בהחלט ל-$A\\cdot B$',
        wording: {
          text: 'יהיו $\\sum_{n=1}^{\\infty}a_n$ ו-$\\sum_{n=1}^{\\infty}b_n$ שני טורים המתכנסים בהחלט ל-$A$ ו-$B$ בהתאמה. הוכיחו שכל טור המורכב מכל המכפלות $a_jb_k$ מסודרות בסדר כלשהו הוא טור מתכנס בהחלט שסכומו שווה למכפלה $A\\cdot B$.',
        },
      },
      {
        id: 'א2',
        number: 2,
        type: 'proof_theorem',
        topic: 'uniform_continuity',
        points: 30,
        summary: 'לכל כיסוי פתוח של $[a,b]$ יש תת-כיסוי סופי (היינה-בורל)',
        wording: {
          text: 'יהיו $a,b\\in\\mathbb{R}$ כך ש-$a<b$. הוכיחו שלכל כיסוי פתוח של הקטע הסגור $[a,b]$ קיים תת-כיסוי סופי שאף הוא מכסה את הקטע $[a,b]$.',
        },
      },
      {
        id: 'ב3',
        number: 3,
        topics: ['uniform_continuity'],
        points: 20,
        summary:
          '$f_n\\to f$ במ"ש על $[a,b]$ עם ערכים ב-$[c,d]$; $g_n$ רציפות, $g_n\\to g$ במ"ש על $[c,d]$: א. $g$ רציפה במ"ש על $[c,d]$ · ב. $g_n(f_n(x))\\to g(f(x))$ במ"ש על $[a,b]$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'uniform_continuity',
            points: 10,
            summary: '$g$ רציפה במ"ש על $[c,d]$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'func_sequences',
            points: 10,
            summary: '$g_n(f_n(x))\\to g(f(x))$ במ"ש על $[a,b]$',
          },
        ],
        wording: {
          text: 'יהיו $a,b,c,d\\in\\mathbb{R}$ כך ש-$a<b$ ו-$c<d$. תהי $(f_n)_{n=1}^{\\infty}$ סדרת פונקציות על $[a,b]$, המקבלות ערכים בקטע $[c,d]$, המתכנסת במידה שווה על $[a,b]$ לפונקציה גבולית $f$. תהי $(g_n)_{n=1}^{\\infty}$ סדרת פונקציות רציפות על $[c,d]$ המתכנסת במידה שווה על $[c,d]$ לפונקציה גבולית $g$.',
          parts: [
            { id: 'א', text: 'הוכיחו שהפונקציה $g$ רציפה במידה שווה על $[c,d]$.' },
            {
              id: 'ב',
              text: 'הוכיחו כי $g_n(f_n(x))\\xrightarrow[n\\to\\infty]{}g(f(x))$ במידה שווה על $[a,b]$.',
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        points: 20,
        summary:
          'א. $\\{f>\\varepsilon\\}$ סופית לכל $\\varepsilon$ ⟹ אינטגרבילית; חשבו $\\int_0^1f$ · ב. $f=1$ ב-$x=1/n$ ו-$x^3$ אחרת: אינטגרבילית; חשבו',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'riemann_int',
            points: 10,
            summary:
              '$\\{f>\\varepsilon\\}$ סופית לכל $\\varepsilon$ ⟹ אינטגרבילית; חשבו $\\int_0^1f$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'riemann_int',
            points: 10,
            summary: '$f=1$ ב-$x=1/n$ ו-$x^3$ אחרת: אינטגרבילית; חשבו',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $f:[0,1]\\to[0,1]$ פונקציה בעלת התכונה שלכל $\\varepsilon>0$ הקבוצה $\\{x:f(x)>\\varepsilon\\}$ סופית. הוכיחו ש-$f$ אינטגרבילית רימן על $[0,1]$ וחשבו את $\\int_0^1f\\,dx$.',
            },
            {
              id: 'ב',
              text: 'תהי $f:[0,1]\\to[0,1]$ מוגדרת ע"י $f(x)=1$ אם $x=\\frac{1}{n}$, $n\\in\\mathbb{N}$, ו-$f(x)=x^3$ אחרת. הוכיחו ש-$f$ אינטגרבילית רימן על $[0,1]$ וחשבו את $\\int_0^1f\\,dx$.',
            },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        topics: ['derivatives'],
        points: 20,
        summary:
          "$f$ גזירה ו-$|f'|\\le1$: א. לכל $x$ יש $y\\in(x,x+1)$ עם $f(y)=\\int_x^{x+1}f$ · ב. $f(x)-1\\le\\int_x^{x+1}f\\le f(x)+1$",
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'ftoc',
            points: 10,
            summary: 'לכל $x$ יש $y\\in(x,x+1)$ עם $f(y)=\\int_x^{x+1}f$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'ftoc',
            points: 10,
            summary: '$f(x)-1\\le\\int_x^{x+1}f\\le f(x)+1$',
          },
        ],
        wording: {
          text: "תהי $f:\\mathbb{R}\\to\\mathbb{R}$ פונקציה גזירה המקיימת $|f'(x)|\\le1$ לכל $x\\in\\mathbb{R}$.",
          parts: [
            {
              id: 'א',
              text: 'הוכיחו כי לכל $x\\in\\mathbb{R}$ קיים $y\\in\\mathbb{R}$ שעבורו מתקיים $x<y<x+1$ וגם $f(y)=\\int_x^{x+1}f(t)\\,dt$.',
            },
            {
              id: 'ב',
              text: 'הוכיחו כי לכל $x\\in\\mathbb{R}$: $-1+f(x)\\le\\int_x^{x+1}f(t)\\,dt\\le f(x)+1$.',
            },
          ],
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        closed: 'multi',
        topic: 'taylor',
        points: 4,
        summary: '$\\lim_{x\\to0}\\frac{\\ln(1+x^2)-(a+bx+cx^2)}{x^2}=0$ ⟹ ערכי $a,b,c$',
        wording: {
          text: 'אם מתקיים $\\lim_{x\\to0}\\frac{\\ln(1+x^2)-(a+bx+cx^2)}{x^2}=0$ אז בהכרח:',
          parts: [
            { id: 'א', text: '$a=0$.' },
            { id: 'ב', text: '$b=1$.' },
            { id: 'ג', text: '$c=1$.' },
            { id: 'ד', text: '$a=b=c=0$.' },
          ],
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'compute',
        closed: 'multi',
        topic: 'ftoc',
        points: 4,
        summary: '$\\lim_{x\\to\\infty}\\int_x^{2x}\\frac1t\\cos\\frac1t\\,dt$',
        wording: {
          text: 'ערכו של הגבול $\\lim_{x\\to\\infty}\\int_x^{2x}\\frac{1}{t}\\cos\\left(\\frac{1}{t}\\right)dt$ הוא',
          parts: [
            { id: 'א', text: '$0$' },
            { id: 'ב', text: '$1$' },
            { id: 'ג', text: '$\\ln2$' },
            { id: 'ד', text: '$\\infty$' },
          ],
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'compute',
        closed: 'multi',
        topic: 'integration_techniques',
        points: 4,
        summary: '$\\int_0^{\\pi/4}\\frac{\\sin^3t}{\\cos^5t}dt$',
        wording: {
          text: 'ערכו של האינטגרל $\\int_0^{\\pi/4}\\frac{(\\sin(t))^3}{(\\cos(t))^5}\\,dt$ הוא',
          parts: [
            { id: 'א', text: '$\\frac{1}{2}$' },
            { id: 'ב', text: '$4$' },
            { id: 'ג', text: '$\\frac{1}{4}$' },
            { id: 'ד', text: '$2$' },
          ],
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        closed: 'multi',
        topic: 'limsup',
        topics: ['series_pos'],
        points: 4,
        summary:
          '$a_n\\ge0$, $\\limsup na_n=2021$: $\\sum a_n$ מתבדר? $\\liminf na_n=0$? $a_n\\to0$? $\\sum a_n^2$ מתכנס?',
        wording: {
          text: 'תהי $(a_n)_{n=1}^{\\infty}$ סדרת ממשיים אי-שליליים כך ש-$\\limsup_{n\\to\\infty}(a_nn)=2021$. אז בהכרח:',
          parts: [
            { id: 'א', text: 'הטור $\\sum_{n=1}^{\\infty}a_n$ מתבדר.' },
            { id: 'ב', text: 'מתקיים ש-$\\liminf_{n\\to\\infty}(a_nn)=0$.' },
            { id: 'ג', text: 'הסדרה $(a_n)_{n=1}^{\\infty}$ שואפת לאפס.' },
            { id: 'ד', text: 'הטור $\\sum_{n=1}^{\\infty}(a_n)^2$ מתכנס.' },
          ],
        },
      },
      {
        id: 'ג10',
        number: 10,
        type: 'counterexample',
        closed: 'multi',
        topic: 'bv',
        points: 4,
        summary:
          '$f$ בעלת השתנות חסומה ב-$[0,1]$: חסומה? רציפה? הפרש מונוטוניות? אם גזירה — נגזרת חסומה?',
        wording: {
          text: 'תהי $f:[0,1]\\to\\mathbb{R}$ פונקציה בעלת השתנות חסומה על $[0,1]$. אז בהכרח:',
          parts: [
            { id: 'א', text: '$f$ חסומה על $[0,1]$.' },
            { id: 'ב', text: '$f$ רציפה על $[0,1]$.' },
            { id: 'ג', text: '$f$ ניתנת להצגה כהפרש של שתי פונקציות מונוטוניות עולות על $[0,1]$.' },
            { id: 'ד', text: 'אם $f$ גזירה על $[0,1]$, אז הנגזרת שלה חסומה על $[0,1]$.' },
          ],
        },
      },
      {
        id: 'ג11',
        number: 11,
        type: 'counterexample',
        closed: 'multi',
        topic: 'power_series',
        points: 4,
        summary:
          '$\\sin x=\\sum a_nx^n$ על $(-\\frac12,\\frac12)$: $a_{1021}$ נקבע? $\\sum a_n$ מתכנס בהחלט? $a_{2022}=0$? $a_3=-1/6$?',
        wording: {
          text: 'נתון כי לכל $x\\in(-1/2,1/2)$ מתקיים $\\sin(x)=\\sum_{n=0}^{\\infty}a_nx^n$. אזי:',
          parts: [
            { id: 'א', text: 'לא ניתן לקבוע את הערך של $a_{1021}$.' },
            { id: 'ב', text: 'הטור $\\sum_{n=0}^{\\infty}a_n$ מתכנס בהחלט.' },
            { id: 'ג', text: '$a_{2022}=0$.' },
            { id: 'ד', text: '$a_3=-1/6$.' },
          ],
        },
      },
      {
        id: 'ג12',
        number: 12,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 4,
        summary:
          '$f(x)=\\frac{1}{\\sqrt x}\\sin(x+\\frac1x)$: $\\int_1^\\infty f$ ו-$\\int_0^1 f$ מתכנסים או מתבדרים?',
        wording: {
          text: 'תהי $f:(0,\\infty)\\to\\mathbb{R}$ המוגדרת על ידי $f(x)=\\frac{1}{\\sqrt{x}}\\sin\\left(x+\\frac{1}{x}\\right)$. אזי מתקיים:',
          parts: [
            { id: 'א', text: '$\\int_1^{\\infty}f(x)\\,dx$ מתכנס.' },
            { id: 'ב', text: '$\\int_1^{\\infty}f(x)\\,dx$ מתבדר.' },
            { id: 'ג', text: '$\\int_0^{1}f(x)\\,dx$ מתכנס.' },
            { id: 'ד', text: '$\\int_0^{1}f(x)\\,dx$ מתבדר.' },
          ],
        },
      },
      {
        id: 'ג13',
        number: 13,
        type: 'counterexample',
        closed: 'multi',
        topic: 'limsup',
        points: 4,
        summary: '$(a_n)$ חסומה, $M\\in\\mathbb{R}$: אילו גרירות בין $\\limsup a_n$ ל-$M$ נכונות?',
        wording: {
          text: 'תהי $(a_n)_{n=1}^{\\infty}$ סדרה חסומה ויהי $M\\in\\mathbb{R}$, אזי מתקיים:',
          parts: [
            {
              id: 'א',
              text: '$\\limsup_{n\\to\\infty}a_n\\le M\\Rightarrow(\\exists N\\in\\mathbb{N}\\ \\forall n>N\\ \\ a_n<M)$',
            },
            {
              id: 'ב',
              text: '$(\\exists N\\in\\mathbb{N}\\ \\forall n>N\\ \\ a_n\\le M)\\Rightarrow\\limsup_{n\\to\\infty}a_n\\le M$',
            },
            {
              id: 'ג',
              text: '$\\limsup_{n\\to\\infty}a_n>M\\Rightarrow(\\forall N\\in\\mathbb{N}\\ \\exists n>N\\ \\ a_n\\ge M)$',
            },
            {
              id: 'ד',
              text: '$(\\forall N\\in\\mathbb{N}\\ \\exists n>N\\ \\ a_n>M)\\Rightarrow\\limsup_{n\\to\\infty}a_n>M$',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2022w_א_I',
    source: '80132_2022_1_1_1',
    year: 2022,
    moed: 'א',
    semester: 'winter',
    date: '27.01.22',
    lecturers: ["פרופ' י. לסט"],
    duration_hours: 3,
    total_points: 102,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 26,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 26,
        choose: 1,
        from: ['ב3', 'ב4'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ג',
        points: 50,
        from: ['ג5', 'ג6', 'ג7', 'ג8', 'ג9', 'ג10', 'ג11', 'ג12', 'ג13', 'ג14'],
        note: "סמנו את כל הפסוקים האמיתיים; פסוק שקרי מסומן = 0 על השאלה — 5 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        points: 26,
        summary:
          'א. מונוטונית על $[a,b]$ ⟹ אינטגרבילית רימן · ב. רציפה על $[a,b]$ ⟹ אינטגרבילית רימן',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'riemann_int',
            points: 13,
            summary: 'מונוטונית על $[a,b]$ ⟹ אינטגרבילית רימן',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'riemann_int',
            points: 13,
            summary: 'רציפה על $[a,b]$ ⟹ אינטגרבילית רימן',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'הוכיחו שפונקציה מונוטונית על קטע סגור $[a,b]$ היא אינטגרבילית רימן על $[a,b]$.',
            },
            {
              id: 'ב',
              text: 'הוכיחו שפונקציה רציפה על קטע סגור $[a,b]$ היא אינטגרבילית רימן על $[a,b]$.',
            },
          ],
        },
      },
      {
        id: 'א2',
        number: 2,
        points: 26,
        summary:
          'א. מונוטונית ⟹ בעלת השתנות חסומה · ב. השתנות חסומה ⟹ הפרש של שתי מונוטוניות עולות',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'bv',
            points: 13,
            summary: 'מונוטונית ⟹ בעלת השתנות חסומה',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'bv',
            points: 13,
            summary: 'השתנות חסומה ⟹ הפרש של שתי מונוטוניות עולות',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'הוכיחו שפונקציה מונוטונית על קטע סגור $[a,b]$ היא בעלת השתנות חסומה על $[a,b]$.',
            },
            {
              id: 'ב',
              text: 'הוכיחו שכל פונקציה בעלת השתנות חסומה על קטע סגור $[a,b]$ ניתנת להצגה כהפרש של שתי פונקציות מונוטוניות עולות על $[a,b]$.',
            },
          ],
        },
      },
      {
        id: 'ב3',
        number: 3,
        topics: ['riemann_sums'],
        points: 26,
        summary:
          "א. חשבו $\\ln\\frac34$ בדיוק $\\varepsilon=\\frac15$ בלי מחשבון; הוכיחו · ב. $f:[0,1]\\to(1,\\infty)$ גזירה ברציפות, $f(0)=3$, $f(1)=4$: $a_n=\\frac1n\\sum\\frac{f'(k/n)}{f(k/n)}$ מתכנסת; חשבו את הגבול בדיוק $\\frac15$",
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'taylor',
            points: 13,
            summary: 'חשבו $\\ln\\frac34$ בדיוק $\\varepsilon=\\frac15$ בלי מחשבון; הוכיחו',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'riemann_sums',
            points: 13,
            summary:
              "$f:[0,1]\\to(1,\\infty)$ גזירה ברציפות, $f(0)=3$, $f(1)=4$: $a_n=\\frac1n\\sum\\frac{f'(k/n)}{f(k/n)}$ מתכנסת; חשבו את הגבול בדיוק $\\frac15$",
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'חשבו את $\\ln\\left(\\frac{3}{4}\\right)$ ללא מחשבון בדיוק של עד $\\varepsilon=\\frac{1}{5}$. הוכיחו את טענתכם.',
            },
            {
              id: 'ב',
              text: "בהינתן פונקציה $f:[0,1]\\to(1,\\infty)$ שהיא גזירה ברציפות בתחום הגדרתה ומקיימת $f(0)=3$ ו-$f(1)=4$, הוכיחו כי הסדרה $a_n=\\frac{1}{n}\\sum_{k=1}^{n}\\frac{f'(\\frac{k}{n})}{f(\\frac{k}{n})}$ מתכנסת וחשבו את $\\lim_{n\\to\\infty}a_n$ ללא מחשבון בדיוק של עד $\\varepsilon=\\frac{1}{5}$.",
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        topics: ['series_rearr'],
        points: 26,
        summary:
          'א. $\\sum\\frac{(-1)^{n+1}}{\\sqrt n}$ מתכנס ל-$L>0$ · ב. האם יש סידור מחדש שסדרת סכומיו החלקיים שלילית ומתכנסת ל-0? הוכיחו',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'series_alt',
            points: 13,
            summary: '$\\sum\\frac{(-1)^{n+1}}{\\sqrt n}$ מתכנס ל-$L>0$',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'series_rearr',
            points: 13,
            summary: 'האם יש סידור מחדש שסדרת סכומיו החלקיים שלילית ומתכנסת ל-0? הוכיחו',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'הוכיחו כי הטור $\\sum_{n=1}^{\\infty}\\frac{(-1)^{n+1}}{\\sqrt{n}}$ מתכנס לגבול ממשי $L$ ושמתקיים $L>0$.',
            },
            {
              id: 'ב',
              text: 'האם קיים סידור מחדש של אברי הטור שעבורו סדרת הסכומים החלקיים של הטור המתקבל היא סדרת מספרים שליליים המתכנסת לאפס? הוכיחו את תשובתכם.',
            },
          ],
        },
      },
      {
        id: 'ג5',
        number: 5,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 5,
        summary: '$\\int_0^1x^\\alpha\\sin(x^\\beta)dx$: מתכנס/מתבדר לפי $\\alpha$ ו-$-|\\beta|-1$',
        wording: {
          text: 'יהיו $\\alpha,\\beta\\in\\mathbb{R}$, אזי האינטגרל $\\int_0^1x^{\\alpha}\\sin(x^{\\beta})\\,dx$',
          parts: [
            { id: 'א', text: 'מתכנס אם $\\alpha>-1$.' },
            { id: 'ב', text: 'מתבדר אם $\\alpha\\le-1$.' },
            { id: 'ג', text: 'מתכנס אם $\\alpha>-|\\beta|-1$.' },
            { id: 'ד', text: 'מתבדר אם $\\alpha\\le-|\\beta|-1$.' },
          ],
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 5,
        summary:
          '$f$ רציפה ו-$\\int_{-\\infty}^\\infty f$ מתכנס: $\\lim f=0$? יש $x_n\\to\\infty$ עם $\\sum f(x_n)$ מתכנס? $\\int_{\\ln n}^n f\\to0$? $\\int_{-n}^nf$ ו-$\\int_{-n}^{2n}f$ שווי גבול?',
        wording: {
          text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ פונקציה רציפה על $\\mathbb{R}$ כך שהאינטגרל $\\int_{-\\infty}^{\\infty}f(x)\\,dx$ מתכנס. אז בהכרח:',
          parts: [
            { id: 'א', text: '$\\lim_{x\\to\\infty}f(x)=0$.' },
            {
              id: 'ב',
              text: 'קיימת סדרה $x_n\\to\\infty$ כך ש-$\\sum_{n=1}^{\\infty}f(x_n)$ מתכנס.',
            },
            { id: 'ג', text: '$\\lim_{n\\to\\infty}\\int_{\\ln n}^{n}f(x)\\,dx=0$.' },
            {
              id: 'ד',
              text: '$\\lim_{n\\to\\infty}\\int_{-n}^{n}f(x)\\,dx=\\lim_{n\\to\\infty}\\int_{-n}^{2n}f(x)\\,dx$.',
            },
          ],
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'compute',
        closed: 'multi',
        topic: 'integration_techniques',
        points: 5,
        summary: '$\\int_0^{\\pi/4}\\frac{\\sin^3t}{\\cos^5t}dt$',
        wording: {
          text: 'ערכו של האינטגרל $\\int_0^{\\pi/4}\\frac{(\\sin(t))^3}{(\\cos(t))^5}\\,dt$ הוא',
          parts: [
            { id: 'א', text: '$\\frac{1}{4}$' },
            { id: 'ב', text: '$4$' },
            { id: 'ג', text: '$\\frac{1}{2}$' },
            { id: 'ד', text: '$2$' },
          ],
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'compute',
        closed: 'multi',
        topic: 'ftoc',
        points: 5,
        summary: '$\\lim_{x\\to\\infty}\\int_x^{2x}\\sin\\frac1t\\cos\\frac1t\\,dt$',
        wording: {
          text: 'ערכו של הגבול $\\lim_{x\\to\\infty}\\int_x^{2x}\\sin\\left(\\frac{1}{t}\\right)\\cos\\left(\\frac{1}{t}\\right)dt$ הוא',
          parts: [
            { id: 'א', text: '$\\ln2$' },
            { id: 'ב', text: '$1$' },
            { id: 'ג', text: '$0$' },
            { id: 'ד', text: '$\\infty$' },
          ],
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        closed: 'multi',
        topic: 'taylor',
        points: 5,
        summary:
          '$f,g$ גזירות אינסוף פעמים: אותו טור טיילור ⟹ שוות בסביבה? $f^{(n)}(0)$ חסומה ⟹ אנליטית? $\\sup|f^{(n)}|\\to0$ ⟹ טור טיילור מתכנס במ"ש? $f=g$ על $[-1,1]$ ⟹ על $\\mathbb R$?',
        wording: {
          text: 'יהיו $g,f:\\mathbb{R}\\to\\mathbb{R}$ שתי פונקציות גזירות אינסוף פעמים על $\\mathbb{R}$. אז בהכרח:',
          parts: [
            { id: 'א', text: 'אם ל-$f$ ו-$g$ אותו טור טיילור סביב $0$ אז $f=g$ בסביבה של $0$.' },
            { id: 'ב', text: 'אם $(f^{(n)}(0))_{n=1}^{\\infty}$ סדרה חסומה אז $f$ אנליטית ב-$0$.' },
            {
              id: 'ג',
              text: 'אם $\\sup_{x\\in\\mathbb{R}}|f^{(n)}(x)|\\to0$ כש-$n\\to\\infty$, אז טור טיילור של $f$ סביב $0$ מתכנס ל-$f$ במ"ש על $[0,1]$.',
            },
            { id: 'ד', text: 'אם $f=g$ על $[-1,1]$ אז $f=g$ על $\\mathbb{R}$.' },
          ],
        },
      },
      {
        id: 'ג10',
        number: 10,
        type: 'counterexample',
        closed: 'multi',
        topic: 'limsup',
        points: 5,
        summary:
          '$0<a_n<1$, $\\mathcal A$ אוסף הגבולות החלקיים: ייתכן $[0,1]$? $(0,1)$? תלות בגבולות החלקיים של $na_n$',
        wording: {
          text: 'תהי $(a_n)_{n=1}^{\\infty}$ סדרת מספרים ממשיים המקיימת $0<a_n<1$. נסמן ב-$\\mathcal{A}$ את אוסף הגבולות החלקיים של $(a_n)_{n=1}^{\\infty}$, אזי:',
          parts: [
            { id: 'א', text: 'ייתכן כי $\\mathcal{A}=[0,1]$.' },
            { id: 'ב', text: 'ייתכן כי $\\mathcal{A}=(0,1)$.' },
            {
              id: 'ג',
              text: 'אם לסדרה $(na_n)_{n=1}^{\\infty}$ יש גבול חלקי ב-$\\mathbb{R}$, אז $\\mathcal{A}=\\{0\\}$.',
            },
            {
              id: 'ד',
              text: 'אם לסדרה $(na_n)_{n=1}^{\\infty}$ אין גבולות חלקיים ב-$\\mathbb{R}$, אז $\\mathcal{A}\\neq\\{0\\}$.',
            },
          ],
        },
      },
      {
        id: 'ג11',
        number: 11,
        type: 'counterexample',
        closed: 'multi',
        topic: 'func_sequences',
        points: 5,
        summary: '$f_n\\to f$ נקודתית על $[0,1]$, רציפות: אילו תנאים מבטיחים שההתכנסות אינה במ"ש',
        wording: {
          text: 'נתונה סדרה של פונקציות רציפות $f_n:[0,1]\\to\\mathbb{R}$ המתכנסת נקודתית לפונקציה $f:[0,1]\\to\\mathbb{R}$ על $[0,1]$. מי מהתנאים הבאים מבטיח שההתכנסות איננה במידה שווה:',
          parts: [
            {
              id: 'א',
              text: 'לכל $n\\in\\mathbb{N}$ קיימים $\\varepsilon_n>0$ ו-$x_n\\in[0,1]$ כך ש-$|f_n(x_n)-f(x_n)|>\\varepsilon_n$.',
            },
            {
              id: 'ב',
              text: 'קיימת סדרה $(x_n)_{n=1}^{\\infty}$ של נקודות ב-$[0,1]$ ולה תת סדרה $(x_{n_k})_{k=1}^{\\infty}$ המתכנסת ל-$x_0\\in[0,1]$ ומתקיים לכל $k$, $|f_{n_k}(x_{n_k})-f(x_0)|>1$.',
            },
            {
              id: 'ג',
              text: 'לכל $x\\in[0,1]$ ולכל $n$ מתקיים כי $|f_n(x)|<2$ וכן $|f(x)|\\ge2$.',
            },
            { id: 'ד', text: 'קיימת לפונקצייה $f$ נקודת אי רציפות בקטע $[0,1]$.' },
          ],
        },
      },
      {
        id: 'ג12',
        number: 12,
        type: 'counterexample',
        closed: 'multi',
        topic: 'power_series',
        points: 5,
        summary:
          'רדיוס $R\\in(0,\\infty)$, $a_n\\ne0$: $\\sum a_n2^{-\\sqrt n}R^n$ מתכנס? $\\sum a_nn!R^n$ מתבדר? רדיוס $\\sum x^n/a_n$ הוא $1/R$? רדיוס $\\sum n^4a_nx^n$ הוא $R$?',
        wording: {
          text: 'יהי $\\sum_{n=0}^{\\infty}a_nx^n$ טור חזקות בעל רדיוס התכנסות $0<R<\\infty$ ונניח בנוסף כי $a_n\\neq0$ לכל $n$ טבעי. אז בהכרח:',
          parts: [
            { id: 'א', text: '$\\sum_{n=0}^{\\infty}a_n2^{-\\sqrt{n}}R^n$ מתכנס.' },
            { id: 'ב', text: '$\\sum_{n=0}^{\\infty}a_n\\,n!\\,R^n$ מתבדר.' },
            {
              id: 'ג',
              text: 'רדיוס ההתכנסות של הטור $\\sum_{n=0}^{\\infty}\\frac{x^n}{a_n}$ הוא $\\frac{1}{R}$.',
            },
            { id: 'ד', text: 'רדיוס ההתכנסות של הטור $\\sum_{n=0}^{\\infty}n^4a_nx^n$ הוא $R$.' },
          ],
        },
      },
      {
        id: 'ג13',
        number: 13,
        type: 'counterexample',
        closed: 'multi',
        topic: 'riemann_int',
        topics: ['countable_sums', 'func_sequences'],
        points: 5,
        summary:
          'פונקציית רימן $f(p/q)=1/q$: אינטגרבילית? $\\sum f$ סופי? גבול במ"ש של רציפות? $\\sum f^3$ סופי?',
        wording: {
          text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ פונקציית רימן: $f(x)=\\frac{1}{q}$ אם $x=\\frac{p}{q}\\in\\mathbb{Q}$ שבר מצומצם, ו-$f(x)=0$ אם $x\\notin\\mathbb{Q}$. אזי:',
          parts: [
            { id: 'א', text: '$f$ אינטגרבילית רימן על $[0,1]$.' },
            { id: 'ב', text: '$0<\\sum_{x\\in[0,1]}f(x)<\\infty$.' },
            {
              id: 'ג',
              text: 'קיימת סדרת פונקציות רציפות על $[0,1]$ המתכנסת ל-$f$ במידה שווה על $[0,1]$.',
            },
            { id: 'ד', text: '$0<\\sum_{x\\in[0,1]}(f(x))^3<\\infty$.' },
          ],
        },
      },
      {
        id: 'ג14',
        number: 14,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_product',
        topics: ['series_alt'],
        points: 5,
        summary:
          '$\\sum a_n\\to A$, $\\sum b_n\\to B$: $\\sum|a_n|=|A|$? מכפלת קושי $=AB$ (בהחלט)? $\\sum_n\\sum_k a_kb_n=AB$ (בתנאי)? $\\sum a_nb_n$ בתנאי?',
        wording: {
          text: 'יהיו $\\sum_{n=0}^{\\infty}a_n$ ו-$\\sum_{n=0}^{\\infty}b_n$ שני טורים המתכנסים ל-$A$ ו-$B$ בהתאמה. אז בהכרח:',
          parts: [
            {
              id: 'א',
              text: 'אם $\\sum_{n=0}^{\\infty}a_n$ מתכנס בהחלט אז $\\sum_{n=0}^{\\infty}|a_n|=|A|$.',
            },
            {
              id: 'ב',
              text: 'אם $\\sum_{n=0}^{\\infty}a_n$ מתכנס בהחלט אז $\\sum_{n=0}^{\\infty}\\left(\\sum_{k=0}^{n}a_kb_{n-k}\\right)=AB$.',
            },
            {
              id: 'ג',
              text: 'אם $\\sum_{n=0}^{\\infty}a_n$ מתכנס בתנאי אז $\\sum_{n=0}^{\\infty}\\left(\\sum_{k=0}^{\\infty}a_kb_n\\right)=AB$.',
            },
            {
              id: 'ד',
              text: 'אם $\\sum_{n=0}^{\\infty}a_n$ ו-$\\sum_{n=0}^{\\infty}b_n$ מתכנסים בתנאי אז $\\sum_{n=0}^{\\infty}a_nb_n$ מתכנס בתנאי.',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2022w_ב_I',
    source: '80132_2022_1_2_1',
    year: 2022,
    moed: 'ב',
    semester: 'winter',
    date: '28.02.22',
    lecturers: ["פרופ' י. לסט"],
    duration_hours: 3,
    total_points: 102,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 26,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 26,
        choose: 1,
        from: ['ב3', 'ב4'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ג',
        points: 50,
        from: ['ג5', 'ג6', 'ג7', 'ג8', 'ג9', 'ג10', 'ג11', 'ג12', 'ג13', 'ג14'],
        note: "סמנו את כל הפסוקים האמיתיים; פסוק שקרי מסומן = 0 על השאלה — 5 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        type: 'proof_theorem',
        topic: 'riemann_int',
        points: 26,
        summary:
          '$f:[a,b]\\to[c,d]$ אינטגרבילית, $g$ רציפה על $[c,d]$ ⟹ $g\\circ f$ אינטגרבילית רימן',
        wording: {
          text: 'תהי $f:[a,b]\\to[c,d]$ פונקציה אינטגרבילית רימן על הקטע הסגור $[a,b]$ ו-$g:[c,d]\\to\\mathbb{R}$ פונקציה רציפה על הקטע הסגור $[c,d]$. נגדיר לכל $x\\in[a,b]$, $h(x)=g(f(x))$. הוכיחו שהפונקציה $h:[a,b]\\to\\mathbb{R}$ היא אינטגרבילית רימן על $[a,b]$.',
        },
      },
      {
        id: 'א2',
        number: 2,
        points: 26,
        summary:
          'א. מונוטונית ⟹ בעלת השתנות חסומה · ב. השתנות חסומה ⟹ הפרש של שתי מונוטוניות עולות',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'bv',
            points: 13,
            summary: 'מונוטונית ⟹ בעלת השתנות חסומה',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'bv',
            points: 13,
            summary: 'השתנות חסומה ⟹ הפרש של שתי מונוטוניות עולות',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'הוכיחו שפונקציה מונוטונית על קטע סגור $[a,b]$ היא בעלת השתנות חסומה על $[a,b]$.',
            },
            {
              id: 'ב',
              text: 'הוכיחו שכל פונקציה בעלת השתנות חסומה על קטע סגור $[a,b]$ ניתנת להצגה כהפרש של שתי פונקציות מונוטוניות עולות על $[a,b]$.',
            },
          ],
        },
      },
      {
        id: 'ב3',
        number: 3,
        topics: ['riemann_int'],
        points: 26,
        summary:
          "א. $f:[0,\\infty)\\to[0,\\infty)$ רציפה, גזירה ברציפות על $(0,\\infty)$, $f(1)=1$, $f'(x)\\le-\\frac2{x^3}$ על $(1,\\infty)$ ⟹ $\\int_0^\\infty f$ מתכנס · ב. $f>0$ אינטגרבילית, רציפה ב-$\\frac{a+b}2$ ⟹ $\\int_a^bf>0$",
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'improper_int',
            points: 13,
            summary:
              "$f:[0,\\infty)\\to[0,\\infty)$ רציפה, גזירה ברציפות על $(0,\\infty)$, $f(1)=1$, $f'(x)\\le-\\frac2{x^3}$ על $(1,\\infty)$ ⟹ $\\int_0^\\infty f$ מתכנס",
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'riemann_int',
            points: 13,
            summary: '$f>0$ אינטגרבילית, רציפה ב-$\\frac{a+b}2$ ⟹ $\\int_a^bf>0$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: "תהי $f:[0,\\infty)\\to[0,\\infty)$ פונקציה רציפה שהיא גם גזירה ברציפות על הקטע $(0,\\infty)$ ומקיימת ש-$f(1)=1$ ו-$f'(x)\\le-\\frac{2}{x^3}$ לכל $x\\in(1,\\infty)$. הוכיחו שהאינטגרל $\\int_0^{\\infty}f(x)\\,dx$ מתכנס.",
            },
            {
              id: 'ב',
              text: 'תהי $f$ פונקציה אינטגרבילית רימן על $[a,b]$ המקיימת ש-$f(x)>0$ לכל $x\\in[a,b]$. נתון בנוסף כי $f$ רציפה בנקודה $\\frac{a+b}{2}$. הוכיחו כי $\\int_a^bf(x)\\,dx>0$.',
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        topics: ['power_series'],
        points: 26,
        summary:
          'א. טור טיילור של $\\frac1{\\sqrt{1-x}}$ סביב 0, תחום התכנסות, היכן מתכנס ל-$f$ · ב. טור טיילור של $\\arcsin x$ סביב 0 ומתכנס אליה בסביבה של 0',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'taylor',
            points: 13,
            summary: 'טור טיילור של $\\frac1{\\sqrt{1-x}}$ סביב 0, תחום התכנסות, היכן מתכנס ל-$f$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'taylor',
            points: 13,
            summary: 'טור טיילור של $\\arcsin x$ סביב 0 ומתכנס אליה בסביבה של 0',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'חשבו את טור טיילור של הפונקציה $f(x)=\\frac{1}{\\sqrt{1-x}}$ סביב $0$. מהו תחום ההתכנסות של הטור? באיזה תחום הטור מתכנס לפונקציה $f$?',
            },
            {
              id: 'ב',
              text: 'חשבו את טור טיילור של הפונקציה $g(x)=\\arcsin(x)$ סביב $0$ והוכיחו שהטור מתכנס ל-$g$ בסביבה כלשהי של $0$.',
            },
          ],
        },
      },
      {
        id: 'ג5',
        number: 5,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 5,
        summary: '$\\int_0^\\infty x^\\alpha\\sin(x^\\beta)dx$: תנאי התכנסות לפי $\\alpha,\\beta$',
        wording: {
          text: 'יהיו $\\alpha,\\beta\\in\\mathbb{R}$, אזי האינטגרל $\\int_0^{\\infty}x^{\\alpha}\\sin(x^{\\beta})\\,dx$',
          parts: [
            { id: 'א', text: 'מתכנס אם $-|\\beta|-1<\\alpha<|\\beta|-1$.' },
            { id: 'ב', text: 'מתבדר לכל $\\alpha,\\beta\\in\\mathbb{R}$.' },
            { id: 'ג', text: 'מתבדר אם $\\alpha\\ge|\\beta|-1$.' },
            { id: 'ד', text: 'מתכנס אם $\\alpha<-|\\beta|+1$.' },
          ],
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        closed: 'multi',
        topic: 'riemann_int',
        topics: ['improper_int'],
        points: 5,
        summary:
          '$f$ רציפה על $(0,1]$ ו-$\\lim_{x\\downarrow0}f=0$: רציפה על $[0,1]$? אינטגרבילית? על $[\\varepsilon,1]$? $\\lim\\int_\\varepsilon^1f$ קיים?',
        wording: {
          text: 'תהי $f:[0,1]\\to\\mathbb{R}$ פונקציה רציפה על הקטע $(0,1]$ המקיימת $\\lim_{x\\downarrow0}f(x)=0$. אז בהכרח:',
          parts: [
            { id: 'א', text: '$f$ רציפה על הקטע $[0,1]$.' },
            { id: 'ב', text: '$f$ אינטגרבילית רימן על הקטע $[0,1]$.' },
            {
              id: 'ג',
              text: 'לכל $0<\\varepsilon<1$, $f$ אינטגרבילית רימן על הקטע $[\\varepsilon,1]$.',
            },
            {
              id: 'ד',
              text: 'קיים הגבול $\\lim_{\\varepsilon\\downarrow0}\\int_{\\varepsilon}^1f(x)\\,dx$.',
            },
          ],
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'compute',
        closed: 'multi',
        topic: 'integration_techniques',
        points: 5,
        summary: '$\\int_0^{\\pi/2}\\cos^3t\\,dt$',
        wording: {
          text: 'ערכו של האינטגרל $\\int_0^{\\pi/2}(\\cos(t))^3\\,dt$ הוא',
          parts: [
            { id: 'א', text: '$\\frac{1}{3}$' },
            { id: 'ב', text: '$\\frac{1}{2}$' },
            { id: 'ג', text: '$\\frac{2}{3}$' },
            { id: 'ד', text: '$\\frac{3}{4}$' },
          ],
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'compute',
        closed: 'multi',
        topic: 'ftoc',
        points: 5,
        summary: '$\\lim_{x\\to\\infty}\\int_x^{x^2}\\sin\\frac1t\\cos\\frac1t\\,dt$',
        wording: {
          text: 'ערכו של הגבול $\\lim_{x\\to\\infty}\\int_x^{x^2}\\sin\\left(\\frac{1}{t}\\right)\\cos\\left(\\frac{1}{t}\\right)dt$ הוא',
          parts: [
            { id: 'א', text: '$\\ln2$' },
            { id: 'ב', text: '$1$' },
            { id: 'ג', text: '$0$' },
            { id: 'ד', text: '$\\infty$' },
          ],
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_alt',
        points: 5,
        summary: '$\\sum\\sin\\frac{\\pi n}4n^{-1/2}$: מתבדר? בתנאי? בהחלט? סכומים חלקיים חיוביים?',
        wording: {
          text: 'הטור $\\sum_{n=1}^{\\infty}\\sin\\left(\\frac{\\pi n}{4}\\right)n^{-1/2}$ הוא:',
          parts: [
            { id: 'א', text: 'מתבדר.' },
            { id: 'ב', text: 'מתכנס בתנאי.' },
            { id: 'ג', text: 'מתכנס בהחלט.' },
            { id: 'ד', text: 'בעל סדרת סכומים חלקיים שכל איבריה חיוביים.' },
          ],
        },
      },
      {
        id: 'ג10',
        number: 10,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_rearr',
        points: 5,
        summary:
          'טור מתכנס בתנאי לגבול חיובי, $S_n$ סכומים חלקיים של סידור: מונוטונית לאינסוף? חיובית לאפס? גבולות חלקיים $\\{0,1\\}$? $[-1,1]$?',
        wording: {
          text: 'יהי $\\sum_{n=1}^{\\infty}a_n$ טור מספרים ממשיים המתכנס בתנאי לגבול חיובי ותהי $(S_n)_{n=1}^{\\infty}$ סדרת הסכומים החלקיים של טור שהתקבל מסידור מחדש של אברי הטור $\\sum_{n=1}^{\\infty}a_n$. אזי:',
          parts: [
            { id: 'א', text: 'ייתכן ש-$(S_n)_{n=1}^{\\infty}$ היא סדרה מונוטונית השואפת לאינסוף.' },
            {
              id: 'ב',
              text: 'ייתכן ש-$(S_n)_{n=1}^{\\infty}$ היא סדרת מספרים חיוביים השואפת לאפס.',
            },
            {
              id: 'ג',
              text: 'ייתכן שקבוצת הגבולות החלקיים של הסדרה $(S_n)_{n=1}^{\\infty}$ היא בדיוק הזוג $\\{0,1\\}$.',
            },
            {
              id: 'ד',
              text: 'ייתכן שקבוצת הגבולות החלקיים של הסדרה $(S_n)_{n=1}^{\\infty}$ היא בדיוק הקטע $[-1,1]$.',
            },
          ],
        },
      },
      {
        id: 'ג11',
        number: 11,
        type: 'counterexample',
        closed: 'multi',
        topic: 'taylor',
        points: 5,
        summary: '$f=e^{-x^{-2}}$ ל-$x>0$, 0 אחרת: טור טיילור סביב 0 מוגדר? מתכנס ל-$f$ בקטע פתוח?',
        wording: {
          text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ הפונקציה המוגדרת ע"י $f(x)=\\begin{cases}e^{-x^{-2}} & x>0\\\\ 0 & x\\le0\\end{cases}$. אזי מתקיים:',
          parts: [
            {
              id: 'א',
              text: 'טור טיילור של $f$ סביב $0$ אינו מוגדר כי $f$ אינה גזירה בנקודה $0$.',
            },
            {
              id: 'ב',
              text: 'טור טיילור של $f$ סביב $0$ אינו מוגדר כי לא קיים קטע פתוח המכיל את $0$ שבו הוא מתכנס ל-$f$.',
            },
            {
              id: 'ג',
              text: 'טור טיילור של $f$ סביב $0$ מוגדר ומתכנס ל-$f$ בקטע פתוח המכיל את $0$.',
            },
            {
              id: 'ד',
              text: 'טור טיילור של $f$ סביב $0$ מוגדר אך לא קיים קטע פתוח המכיל את $0$ שבו הוא מתכנס ל-$f$.',
            },
          ],
        },
      },
      {
        id: 'ג12',
        number: 12,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 5,
        summary:
          '$f$ רציפה על $[1,\\infty)$: התכנסות $\\int_1^\\infty f(x)\\sin x\\,dx$ תחת $\\lim f=0$, $|f|\\le\\frac1x$, $\\lim f=L\\ne0$, $|f|\\ge\\frac1x$',
        wording: {
          text: 'תהי $f:[1,\\infty)\\to\\mathbb{R}$ פונקציה רציפה, אזי בהכרח:',
          parts: [
            {
              id: 'א',
              text: 'אם $\\lim_{x\\to\\infty}f(x)=0$ אז $\\int_1^{\\infty}f(x)\\sin(x)\\,dx$ מתכנס.',
            },
            {
              id: 'ב',
              text: 'אם $|f(x)|\\leqslant\\frac{1}{x}$ עבור כל $1\\leqslant x$ אז $\\int_1^{\\infty}f(x)\\sin(x)\\,dx$ מתכנס.',
            },
            {
              id: 'ג',
              text: 'אם $\\lim_{x\\to\\infty}f(x)=L\\in\\mathbb{R}$ ו-$L\\neq0$, אז $\\int_1^{\\infty}f(x)\\sin(x)\\,dx$ מתבדר.',
            },
            {
              id: 'ד',
              text: 'אם $|f(x)|\\geqslant\\frac{1}{x}$ עבור כל $1\\leqslant x$ אז $\\int_1^{\\infty}f(x)\\sin(x)\\,dx$ מתבדר.',
            },
          ],
        },
      },
      {
        id: 'ג13',
        number: 13,
        type: 'counterexample',
        closed: 'multi',
        topic: 'riemann_int',
        points: 5,
        summary:
          'פונקציית רימן $f$ ודיריכלה $D$: אילו אינטגרביליות על $[0,1]$: $D f$, $D(\\sqrt2x)$, $f(\\sqrt2x)$, $D(\\sqrt2x)f(x)$',
        wording: {
          text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ פונקציית רימן: $f(x)=\\frac{1}{q}$ עבור $x=\\frac{p}{q}\\in\\mathbb{Q}$, כאשר $\\frac{p}{q}$ שבר מצומצם, ו-$f(x)=0$ עבור $x\\notin\\mathbb{Q}$, ותהי $D:\\mathbb{R}\\to\\mathbb{R}$ פונקציית דיריכלה: $D(x)=\\begin{cases}1 & x\\in\\mathbb{Q}\\\\ 0 & x\\notin\\mathbb{Q}\\end{cases}$.\nאילו מבין הפונקציות הבאות הן אינטגרביליות רימן על הקטע $[0,1]$?',
          parts: [
            { id: 'א', text: '$D(x)f(x)$' },
            { id: 'ב', text: '$D(\\sqrt{2}x)$' },
            { id: 'ג', text: '$f(\\sqrt{2}x)$' },
            { id: 'ד', text: '$D(\\sqrt{2}x)f(x)$' },
          ],
        },
      },
      {
        id: 'ג14',
        number: 14,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_product',
        points: 5,
        summary: '$\\sum a_n=A$, $\\sum b_n=B$: מכפלת קושי ו-$\\sum|a_n|$ — אילו טענות נכונות',
        wording: {
          text: 'יהיו $\\sum_{n=0}^{\\infty}a_n$ ו-$\\sum_{n=0}^{\\infty}b_n$ שני טורים המתכנסים ל-$A$ ול-$B$ בהתאמה. אז בהכרח:',
          parts: [
            {
              id: 'א',
              text: 'אם $\\sum_{n=0}^{\\infty}a_n$ מתכנס בהחלט אז $\\sum_{n=0}^{\\infty}|a_n|=|A|$.',
            },
            {
              id: 'ב',
              text: 'אם $\\sum_{n=0}^{\\infty}|a_n|$ מתכנס אז $\\sum_{n=0}^{\\infty}\\left(\\sum_{k=0}^{n}a_kb_{n-k}\\right)=AB$.',
            },
            {
              id: 'ג',
              text: 'אם $\\sum_{n=0}^{\\infty}|a_n|$ מתבדר אז $\\sum_{n=0}^{\\infty}\\left(\\sum_{k=0}^{\\infty}a_kb_n\\right)=AB$.',
            },
            {
              id: 'ד',
              text: 'אם $\\sum_{n=0}^{\\infty}|a_n|$ מתכנס אז $\\sum_{n=0}^{\\infty}\\left(\\sum_{k=0}^{n}|a_k|b_{n-k}\\right)=|A|B$.',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2022s_א_I',
    source: '80132_2022_2_1_1',
    year: 2022,
    moed: 'א',
    semester: 'spring',
    date: '12.07.22',
    lecturers: ["פרופ' אורי גוראל-גורביץ'", 'ד"ר איב גודין'],
    duration_hours: 3,
    total_points: 102,
    verified: true,
    parts: [
      {
        name: 'כל השאלות',
        points: 102,
        from: ['1', '2', '3', '4', '5', '6'],
        note: "ענו על כל 6 השאלות — 17 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'proof_short',
        topic: 'derivatives',
        points: 17,
        summary:
          "$f$ גזירה על $(0,\\infty)$, $\\lim f(n)=L$ ו-$\\lim_{x\\to\\infty}f'(x)=0$ ⟹ $\\lim_{x\\to\\infty}f(x)=L$",
        wording: {
          text: "יהי $L\\in\\mathbb{R}$ ותהי $f:(0,\\infty)\\to\\mathbb{R}$ פונקציה גזירה המקיימת:\nא. $\\lim_{n\\to\\infty}f(n)=L$ (גבול של סדרה: $n\\in\\mathbb{N}$)\nב. $\\lim_{x\\to\\infty}f'(x)=0$ (גבול של פונקציה: $x\\in(0,\\infty)$)\nהוכיחו כי $\\lim_{x\\to\\infty}f(x)=L$.",
        },
      },
      {
        id: '2',
        number: 2,
        type: 'proof_short',
        topic: 'func_sequences',
        topics: ['ftoc'],
        points: 17,
        summary:
          '$f$ רציפה, $f_n(x)=\\frac n2\\int_{x-1/n}^{x+1/n}f$: מתכנסת נקודתית ל-$f$ ובמ"ש בכל קטע חסום',
        wording: {
          text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ פונקציה רציפה. נגדיר סדרת פונקציות $f_n:\\mathbb{R}\\to\\mathbb{R}$ על ידי $f_n(x)=\\frac{n}{2}\\int_{x-\\frac{1}{n}}^{x+\\frac{1}{n}}f(t)\\,dt$.\nהוכיחו שסדרת הפונקציות $(f_n)_{n=1}^{\\infty}$ מתכנסת נקודתית לפונקציה $f$ בכל $\\mathbb{R}$ ושההתכנסות הינה במידה שווה בכל קטע פתוח וחסום $(a,b)$ (כלומר $a,b\\in\\mathbb{R}$ עם $a<b$).',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'proof_theorem',
        topic: 'ftoc',
        points: 17,
        summary: '$f$ אינטגרבילית ו-$F$ קדומה שלה ב-$[a,b]$ ⟹ $\\int_a^bf=F(b)-F(a)$',
        wording: {
          text: 'יהיו $a,b\\in\\mathbb{R}$ עם $a<b$. הוכיחו את המשפט הבא:\nאם $f:[a,b]\\to\\mathbb{R}$ פונקציה אינטגרבילית ואם $F$ פונקציה קדומה של $f$ בקטע $[a,b]$ אז מתקיים $\\int_a^bf(x)\\,dx=F(b)-F(a)$.',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'riemann_int',
        points: 17,
        summary: '$f=\\frac{\\ln(1+x^2)}{1-\\cos x}$ על $(0,1]$, $f(0)=0$: אינטגרבילית על $[0,1]$?',
        wording: {
          text: 'תהי $f:[0,1]\\to\\mathbb{R}$ הפונקציה המוגדרת על ידי $f(x)=\\begin{cases}\\frac{\\ln(1+x^2)}{1-\\cos(x)} & 0<x\\leqslant1\\\\ 0 & x=0\\end{cases}$.\nהאם $f$ אינטגרבילית בקטע $[0,1]$? הוכיחו את תשובתכם!',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'riemann_sums',
        points: 17,
        summary: 'בעזרת סכומי רימן: $\\lim\\frac1n\\ln\\frac{(2n)!}{n!\\,n^n}$',
        wording: {
          text: 'חשבו בעזרת סכומי רימן את הגבול $\\lim_{n\\to\\infty}\\frac{1}{n}\\ln\\left(\\frac{(2n)!}{n!\\,n^n}\\right)$. הוכיחו את תשובתכם!',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'taylor',
        points: 17,
        summary: '$A=\\int_0^1\\sin(x^2)dx$: טור רציונלי המתכנס ל-$A$ ו-$N$ עם שגיאה $\\le0.001$',
        wording: {
          text: 'נגדיר: $A=\\int_0^1\\sin(x^2)\\,dx$.\nהעזרו בטורי טיילור על מנת למצוא טור של מספרים רציונלים $\\sum_{n=0}^{\\infty}a_n$ המתכנס ל-$A$ ומצאו $N\\in\\mathbb{N}$ כך שמתקיים $\\left|A-\\sum_{n=0}^{N}a_n\\right|\\leqslant0.001$.\nהוכיחו את תשובתכם!',
        },
      },
    ],
  },
  {
    code: '2022s_ב_I',
    source: '80132_2022_2_2_1',
    year: 2022,
    moed: 'ב',
    semester: 'spring',
    date: '05.08.22',
    lecturers: ["פרופ' אורי גוראל-גורביץ'", 'ד"ר איב גודין'],
    duration_hours: 3,
    total_points: 102,
    verified: true,
    parts: [
      {
        name: 'כל השאלות',
        points: 102,
        from: ['1', '2', '3', '4', '5', '6'],
        note: "ענו על כל 6 השאלות — 17 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'proof_short',
        topic: 'derivatives',
        points: 17,
        summary:
          "$f$ גזירה על $[a,b]$, $f(a)\\ne f(b)$, $f'_+(a)<0$, $f'_-(b)>0$ ⟹ יש $c\\in(a,b)$ עם $f(c)=f(a)$ או $f(c)=f(b)$",
        wording: {
          text: "תהי $f:[a,b]\\to\\mathbb{R}$ פונקציה גזירה המקיימת:\nא. $f(a)\\neq f(b)$.\nב. $f$ גזירה מימין ב-$a$ ומתקיים $f'_+(a)<0$.\nג. $f$ גזירה משמאל ב-$b$ ומתקיים $f'_-(b)>0$.\nהוכיחו שיש נקודה $c\\in(a,b)$ כך שמתקיים $f(c)=f(a)$ או $f(c)=f(b)$.",
        },
      },
      {
        id: '2',
        number: 2,
        type: 'proof_short',
        topic: 'improper_int',
        points: 17,
        summary:
          '$f\\ge0$ על $[0,\\infty)$, אינטגרבילית בכל $[0,b]$, $\\int_0^\\infty f$ מתכנס ⟹ יש $x_n\\to\\infty$ עם $\\sum f(x_n)$ מתכנס',
        wording: {
          text: 'תהי $f:[0,\\infty)\\to\\mathbb{R}$ פונקציה המקיימת:\nא. $f(x)\\geqslant0$ לכל $x\\in[0,\\infty)$.\nב. לכל $b>0$, $f$ אינטגרבילית בקטע $[0,b]$.\nג. האינטגרל הלא אמיתי $\\int_0^{\\infty}f(x)\\,dx$ מתכנס.\nהוכיחו כי קיימת סדרה $(x_n)_{n=1}^{\\infty}$ כך ש-$\\lim_{n\\to\\infty}x_n=\\infty$ והטור $\\sum_{n=1}^{\\infty}f(x_n)$ מתכנס.',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'proof_theorem',
        topic: 'riemann_int',
        points: 17,
        summary: 'רציפה על $[a,b]$ ⟹ אינטגרבילית',
        wording: {
          text: 'יהיו $a,b\\in\\mathbb{R}$ עם $a<b$. הוכיחו את המשפט הבא:\nאם $f:[a,b]\\to\\mathbb{R}$ רציפה בקטע $[a,b]$ אז היא אינטגרבילית בקטע $[a,b]$.',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'proof_short',
        topic: 'func_sequences',
        points: 17,
        summary:
          '$f_n(x)=(\\alpha x(1-x))^n$ על $[0,1]$: לאילו $\\alpha$ מתכנסת נקודתית ולאילו במ"ש',
        wording: {
          text: 'בהינתן $\\alpha\\in\\mathbb{R}$ ו-$n\\in\\mathbb{N}$ נגדיר פונקציה $f_n:[0,1]\\to\\mathbb{R}$ על ידי $f_n(x)=(\\alpha x(1-x))^n$.\nמצאו את כל ערכי $\\alpha$ עבורם הסדרה $(f_n)_{n=1}^{\\infty}$ מתכנסת נקודתית בקטע $[0,1]$ ואת כל ערכי $\\alpha$ עבורם הסדרה $(f_n)_{n=1}^{\\infty}$ מתכנסת במידה שווה בקטע $[0,1]$. הוכיחו את תשובתכם.',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'proof_short',
        topic: 'improper_int',
        topics: ['derivatives'],
        points: 17,
        summary:
          '$f$ רציפה על $[0,1]$, $f(0)=0$, $f>0$ על $(0,1]$, גזירה מימין ב-0 ⟹ $\\int_0^1\\frac1f$ מתבדר',
        wording: {
          text: 'תהי $f:[0,1]\\to\\mathbb{R}$ פונקציה רציפה המקיימת:\nא. $f(0)=0$.\nב. $f(x)>0$ לכל $x\\in(0,1]$.\nג. $f$ גזירה מימין ב-$0$.\nהוכיחו שהאינטגרל הלא אמיתי $\\int_0^1\\frac{1}{f(x)}\\,dx$ אינו מתכנס.',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'power_series',
        points: 17,
        summary: 'רדיוס ותחום התכנסות של $\\sum\\frac{(-1+2\\sin(n\\pi/2))^n}nx^n$',
        wording: {
          text: 'מצאו את רדיוס ההתכנסות ואת תחום ההתכנסות של הטור $\\sum_{n=0}^{\\infty}\\frac{\\left(-1+2\\sin\\left(n\\frac{\\pi}{2}\\right)\\right)^n}{n}x^n$. הוכיחו את תשובתכם.',
        },
      },
    ],
  },
  {
    code: '2023w_א_I',
    source: '80132_2023_1_1_1',
    year: 2023,
    moed: 'א',
    semester: 'winter',
    date: '05.02.23',
    lecturers: ["פרופ' י. לסט"],
    duration_hours: 3,
    total_points: 102,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 26,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 26,
        choose: 1,
        from: ['ב3', 'ב4'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ג',
        points: 50,
        from: ['ג5', 'ג6', 'ג7', 'ג8', 'ג9', 'ג10', 'ג11', 'ג12', 'ג13', 'ג14'],
        note: "סמנו את כל הפסוקים האמיתיים; פסוק שקרי מסומן = 0 על השאלה — 5 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        type: 'proof_theorem',
        topic: 'series_product',
        points: 26,
        summary:
          '$\\sum a_n=A$ מתכנס בהחלט, $\\sum b_n=B$: מכפלת קושי $\\sum d_n$ מתכנסת ל-$AB$ (מרטנס)',
        wording: {
          text: 'יהיו $\\sum_{n=0}^{\\infty}a_n$ ו-$\\sum_{n=0}^{\\infty}b_n$ שני טורים המתכנסים ל-$A$ ו-$B$ בהתאמה ונניח גם ש-$\\sum_{n=0}^{\\infty}a_n$ מתכנס בהחלט. לכל $n\\in\\mathbb{N}\\cup\\{0\\}$ נסמן $d_n=\\sum_{j=0}^{n}a_jb_{n-j}$. הוכיחו שהטור $\\sum_{n=0}^{\\infty}d_n$ מתכנס ושסכומו שווה למכפלה $A\\cdot B$.',
        },
      },
      {
        id: 'א2',
        number: 2,
        type: 'proof_theorem',
        topic: 'func_sequences',
        points: 26,
        summary:
          '$f_n$ רציפות מתכנסות נקודתית לרציפה $f$ על $[a,b]$, ולכל $x$ הסדרה $f_n(x)$ מונוטונית ⟹ ההתכנסות במ"ש (דיני)',
        wording: {
          text: 'יהיו $a,b\\in\\mathbb{R}$ כך ש-$a<b$ ותהי $(f_n)_{n=1}^{\\infty}$ סדרת פונקציות רציפות על $[a,b]$ המתכנסת נקודתית על $[a,b]$ לפונקציה רציפה $f$. נניח שלכל נקודה $x\\in[a,b]$ סדרת המספרים $(f_n(x))_{n=1}^{\\infty}$ היא מונוטונית. הוכיחו שההתכנסות של סדרת הפונקציות $(f_n)_{n=1}^{\\infty}$ לפונקציה $f$ היא במידה שווה.',
        },
      },
      {
        id: 'ב3',
        number: 3,
        points: 26,
        summary:
          '$f,g$ רציפות, $g>0$: א. יש $c$ עם $\\frac{\\int_a^bfg}{\\int_a^bg}=f(c)$ · ב. $\\lim_{\\delta\\to0}\\frac{\\int_{x_0-\\delta}^{x_0+\\delta}fg}{\\int_{x_0-\\delta}^{x_0+\\delta}g}=f(x_0)$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'riemann_int',
            points: 13,
            summary: 'יש $c$ עם $\\frac{\\int_a^bfg}{\\int_a^bg}=f(c)$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'riemann_int',
            points: 13,
            summary:
              '$\\lim_{\\delta\\to0}\\frac{\\int_{x_0-\\delta}^{x_0+\\delta}fg}{\\int_{x_0-\\delta}^{x_0+\\delta}g}=f(x_0)$',
          },
        ],
        wording: {
          text: 'יהיו $f,g:[a,b]\\to\\mathbb{R}$ פונקציות רציפות כך ש-$g(x)>0$ על הקטע $[a,b]$.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו כי קיים $c\\in[a,b]$ שעבורו $\\frac{\\int_a^bf(x)g(x)\\,dx}{\\int_a^bg(x)\\,dx}=f(c)$.',
            },
            {
              id: 'ב',
              text: 'הוכיחו שלכל $x_0\\in(a,b)$: $\\lim_{\\delta\\to0}\\frac{\\int_{x_0-\\delta}^{x_0+\\delta}f(x)g(x)\\,dx}{\\int_{x_0-\\delta}^{x_0+\\delta}g(x)\\,dx}=f(x_0)$.',
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        points: 26,
        summary:
          "א. $f(x)=\\sum\\frac{\\sin(3^nx)+\\cos(2^nx)}{5^n}$ מתכנס על $\\mathbb R$ לפונקציה גזירה ברציפות · ב. חשבו $f'(0)$",
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'func_series',
            points: 13,
            summary:
              '$f(x)=\\sum\\frac{\\sin(3^nx)+\\cos(2^nx)}{5^n}$ מתכנס על $\\mathbb R$ לפונקציה גזירה ברציפות',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'func_series',
            points: 13,
            summary: "חשבו $f'(0)$",
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'הוכיחו כי הטור $f(x)=\\sum_{n=0}^{\\infty}\\frac{\\sin(3^nx)+\\cos(2^nx)}{5^n}$ מתכנס על כל $\\mathbb{R}$ לפונקציה גזירה ברציפות.',
            },
            {
              id: 'ב',
              text: "חשבו את $f'(0)$ (כלומר, את ערך הנגזרת של הטור מסעיף א' בנקודה $x=0$).",
            },
          ],
        },
      },
      {
        id: 'ג5',
        number: 5,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 5,
        summary: '$\\int_0^1x^\\alpha\\cos(x^\\beta)dx$: תנאי התכנסות',
        wording: {
          text: 'יהיו $\\alpha,\\beta\\in\\mathbb{R}$, אזי האינטגרל $\\int_0^1x^{\\alpha}\\cos(x^{\\beta})\\,dx$',
          parts: [
            { id: 'א', text: 'מתכנס אם $\\alpha>-1$.' },
            { id: 'ב', text: 'מתבדר אם $\\alpha\\le-1$.' },
            { id: 'ג', text: 'מתכנס אם $\\alpha>-|\\beta|-1$.' },
            { id: 'ד', text: 'מתבדר אם $\\alpha\\le-|\\beta|-1$.' },
          ],
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 5,
        summary:
          '$f$ רציפה, $\\int_{-\\infty}^\\infty f$ מתכנס: $\\int_0^\\infty f(x^2)$? $\\sum f(n^2)$? $\\int_n^{n^2}f\\to0$? $\\int f^2$?',
        wording: {
          text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ פונקציה רציפה על $\\mathbb{R}$ כך שהאינטגרל $\\int_{-\\infty}^{\\infty}f(x)\\,dx$ מתכנס. אז בהכרח:',
          parts: [
            { id: 'א', text: 'האינטגרל $\\int_0^{\\infty}f(x^2)\\,dx$ מתכנס.' },
            { id: 'ב', text: 'הטור $\\sum_{n=1}^{\\infty}f(n^2)$ מתכנס.' },
            { id: 'ג', text: '$\\lim_{n\\to\\infty}\\int_n^{n^2}f(x)\\,dx=0$.' },
            { id: 'ד', text: 'האינטגרל $\\int_0^{\\infty}f^2(x)\\,dx$ מתכנס.' },
          ],
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'compute',
        closed: 'multi',
        topic: 'integration_techniques',
        points: 5,
        summary: '$\\int_0^1\\frac{2t^2+3t^4}{1+t^2}dt$',
        wording: {
          text: 'ערכו של האינטגרל $\\int_0^1\\frac{2t^2+3t^4}{1+t^2}\\,dt$ הוא',
          parts: [
            { id: 'א', text: '$\\frac{\\pi}{2}$' },
            { id: 'ב', text: '$1$' },
            { id: 'ג', text: '$\\frac{\\pi}{4}$' },
            { id: 'ד', text: '$\\frac{1}{2}$' },
          ],
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'compute',
        closed: 'multi',
        topic: 'ftoc',
        topics: ['lhopital'],
        points: 5,
        summary: '$\\lim_{x\\downarrow0}x^{-3/2}\\int_0^{\\sqrt x}\\sin(t^2)\\cos t\\,dt$',
        wording: {
          text: 'ערכו של הגבול $\\lim_{x\\downarrow0}x^{-3/2}\\int_0^{\\sqrt{x}}\\sin(t^2)\\cos(t)\\,dt$ הוא',
          parts: [
            { id: 'א', text: '$\\frac{1}{3}$' },
            { id: 'ב', text: '$\\frac{1}{2}$' },
            { id: 'ג', text: '$1$' },
            { id: 'ד', text: '$\\infty$' },
          ],
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_rearr',
        points: 5,
        summary:
          'טור מתכנס בתנאי לגבול שלילי, $S_n$ של סידור: לאינסוף? חיובית לאפס? גבולות חלקיים $\\mathbb R$? $(-1,0)$?',
        wording: {
          text: 'יהי $\\sum_{n=1}^{\\infty}a_n$ טור מספרים ממשיים המתכנס בתנאי לגבול שלילי ותהי $(S_n)_{n=1}^{\\infty}$ סדרת הסכומים החלקיים של טור שהתקבל מסידור מחדש של אברי הטור $\\sum_{n=1}^{\\infty}a_n$. אזי:',
          parts: [
            { id: 'א', text: 'ייתכן ש-$(S_n)_{n=1}^{\\infty}$ היא סדרה השואפת לאינסוף.' },
            {
              id: 'ב',
              text: 'ייתכן ש-$(S_n)_{n=1}^{\\infty}$ היא סדרת מספרים חיוביים השואפת לאפס.',
            },
            {
              id: 'ג',
              text: 'ייתכן שקבוצת הגבולות החלקיים של הסדרה $(S_n)_{n=1}^{\\infty}$ היא כל $\\mathbb{R}$.',
            },
            {
              id: 'ד',
              text: 'ייתכן שקבוצת הגבולות החלקיים של הסדרה $(S_n)_{n=1}^{\\infty}$ היא בדיוק הקטע $(-1,0)$.',
            },
          ],
        },
      },
      {
        id: 'ג10',
        number: 10,
        type: 'counterexample',
        closed: 'multi',
        topic: 'taylor',
        topics: ['series_pos'],
        points: 5,
        summary:
          "$f$ גזירה פעמיים ב-0, $f(0)=f'(0)=0$: $\\sum f(1/n)$ בהחלט? בתנאי? $\\sum f'(1/n)$?",
        wording: {
          text: "תהי $f$ פונקציה גזירה פעמיים בנקודה $x=0$ המקיימת $f(0)=f'(0)=0$. אזי:",
          parts: [
            { id: 'א', text: '$\\sum_{n=1}^{\\infty}f(1/n)$ מתכנס בהחלט.' },
            { id: 'ב', text: 'ייתכן כי $\\sum_{n=1}^{\\infty}f(1/n)$ מתכנס בתנאי.' },
            { id: 'ג', text: "$\\sum_{n=1}^{\\infty}f'(1/n)$ מתכנס בהחלט." },
            { id: 'ד', text: "ייתכן כי $\\sum_{n=1}^{\\infty}f'(1/n)$ מתכנס בתנאי." },
          ],
        },
      },
      {
        id: 'ג11',
        number: 11,
        type: 'counterexample',
        closed: 'multi',
        topic: 'func_sequences',
        points: 5,
        summary:
          "$f_n$ גזירות פעמיים ברציפות, $f_n\\to f$ במידה שווה על $[0,1]$: $f$ אינטגרבילית? $\\int f_n\\to\\int f$? $f$ גזירה? $f_n'\\to f'$?",
        wording: {
          text: 'תהי $(f_n)_{n=1}^{\\infty}$ סדרת פונקציות גזירות פעמיים ברציפות, $f_n:[0,1]\\to\\mathbb{R}$, המתכנסת במידה שווה על $[0,1]$ לפונקציה $f:[0,1]\\to\\mathbb{R}$. אז בהכרח:',
          parts: [
            { id: 'א', text: 'הפונקציה $f$ היא אינטגרבילית רימן על $[0,1]$.' },
            {
              id: 'ב',
              text: 'קיימים הגבול והשוויון $\\lim_{n\\to\\infty}\\int_0^1f_n(x)\\,dx=\\int_0^1f(x)\\,dx$.',
            },
            { id: 'ג', text: 'הפונקציה $f$ היא גזירה על $[0,1]$.' },
            {
              id: 'ד',
              text: "לכל $x\\in(0,1)$ קיימים הגבול והשוויון $\\lim_{n\\to\\infty}f_n'(x)=f'(x)$.",
            },
          ],
        },
      },
      {
        id: 'ג12',
        number: 12,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_alt',
        points: 5,
        summary: '$\\sum\\frac{(-1)^n\\arctan n}{\\ln(1+n)}$: מתבדר/בתנאי/בהחלט/סכומים חסומים',
        wording: {
          text: 'הטור $\\sum_{n=1}^{\\infty}\\frac{(-1)^n\\arctan(n)}{\\ln(1+n)}$ הוא:',
          parts: [
            { id: 'א', text: 'מתבדר.' },
            { id: 'ב', text: 'מתכנס בתנאי.' },
            { id: 'ג', text: 'מתכנס בהחלט.' },
            { id: 'ד', text: 'בעל סדרת סכומים חלקיים חסומה.' },
          ],
        },
      },
      {
        id: 'ג13',
        number: 13,
        type: 'counterexample',
        closed: 'multi',
        topic: 'power_series',
        points: 5,
        summary:
          'רדיוס $R$, $a_n\\ne0$: $\\sum\\frac{a_n}{n!}R^n$, $\\sum a_n2^{\\sqrt n}R^n$, רדיוס $\\sum x^n/a_n$, $\\sum\\sqrt{|a_n|}x^n$',
        wording: {
          text: 'יהי $\\sum_{n=0}^{\\infty}a_nx^n$ טור חזקות בעל רדיוס התכנסות $0<R<\\infty$ ונניח בנוסף כי $a_n\\neq0$ לכל $n$ טבעי. אז בהכרח:',
          parts: [
            { id: 'א', text: '$\\sum_{n=0}^{\\infty}\\frac{a_n}{n!}R^n$ מתכנס.' },
            { id: 'ב', text: '$\\sum_{n=0}^{\\infty}a_n2^{\\sqrt{n}}R^n$ מתבדר.' },
            {
              id: 'ג',
              text: 'רדיוס ההתכנסות של הטור $\\sum_{n=0}^{\\infty}\\frac{x^n}{a_n}$ הוא $\\frac{1}{R}$.',
            },
            {
              id: 'ד',
              text: 'רדיוס ההתכנסות של הטור $\\sum_{n=0}^{\\infty}\\sqrt{|a_n|}x^n$ הוא $R^2$.',
            },
          ],
        },
      },
      {
        id: 'ג14',
        number: 14,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_alt',
        topics: ['series_basic'],
        points: 5,
        summary:
          '$\\sum a_n$, $\\sum b_n$ מתכנסים: $\\sum a_nb_n$, $\\sum(a_n\\pm b_n)$ בהחלט/בתנאי',
        wording: {
          text: 'יהיו $\\sum_{n=1}^{\\infty}a_n$ ו-$\\sum_{n=1}^{\\infty}b_n$ שני טורים מתכנסים. אז בהכרח:',
          parts: [
            {
              id: 'א',
              text: 'אם $\\sum_{n=1}^{\\infty}a_n$ ו-$\\sum_{n=1}^{\\infty}b_n$ מתכנסים בהחלט אז $\\sum_{n=1}^{\\infty}a_nb_n$ מתכנס בהחלט.',
            },
            {
              id: 'ב',
              text: 'אם לפחות אחד מהטורים $\\sum_{n=1}^{\\infty}a_n$ ו-$\\sum_{n=1}^{\\infty}b_n$ מתכנס בתנאי אז $\\sum_{n=1}^{\\infty}(a_n+b_n)$ איננו מתכנס בהחלט.',
            },
            {
              id: 'ג',
              text: 'אם $\\sum_{n=1}^{\\infty}a_n$ מתכנס בהחלט ו-$\\sum_{n=1}^{\\infty}b_n$ מתכנס בתנאי אז $\\sum_{n=1}^{\\infty}(a_n-b_n)$ איננו מתכנס בהחלט.',
            },
            {
              id: 'ד',
              text: 'אם $\\sum_{n=1}^{\\infty}a_n$ ו-$\\sum_{n=1}^{\\infty}b_n$ מתכנסים בתנאי אז $\\sum_{n=1}^{\\infty}a_nb_n$ מתכנס בתנאי.',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2023w_ב_I',
    source: '80132_2023_1_2_1',
    year: 2023,
    moed: 'ב',
    semester: 'winter',
    date: '05.03.23',
    lecturers: ["פרופ' י. לסט"],
    duration_hours: 3,
    total_points: 102,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 26,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 26,
        choose: 1,
        from: ['ב3', 'ב4'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ג',
        points: 50,
        from: ['ג5', 'ג6', 'ג7', 'ג8', 'ג9', 'ג10', 'ג11', 'ג12', 'ג13', 'ג14'],
        note: "סמנו את כל הפסוקים האמיתיים; פסוק שקרי מסומן = 0 על השאלה — 5 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        type: 'proof_theorem',
        topic: 'func_sequences',
        points: 26,
        summary: '$f_n\\to f$ במ"ש על $[a,b]$ וכל $f_n$ רציפה ב-$x_0$ ⟹ $f$ רציפה ב-$x_0$',
        wording: {
          text: 'יהיו $a,b\\in\\mathbb{R}$ כך ש-$a<b$ ותהי $(f_n)_{n=1}^{\\infty}$ סדרת פונקציות על $[a,b]$ המתכנסת במידה שווה על $[a,b]$ לפונקציה גבולית $f$. נניח שעבור נקודה כלשהי $x_0\\in[a,b]$ מתקיים שלכל $n$ טבעי, $f_n$ רציפה ב-$x_0$. הוכיחו שגם $f$ רציפה ב-$x_0$.',
        },
      },
      {
        id: 'א2',
        number: 2,
        type: 'proof_theorem',
        topic: 'series_basic',
        points: 26,
        summary: '$a_n$ מונוטונית לאפס, $\\sum b_n$ חסום ⟹ $\\sum a_nb_n$ מתכנס (דיריכלה)',
        wording: {
          text: 'תהי $(a_n)_{n=1}^{\\infty}$ סדרת מספרים השואפת מונוטונית לאפס ויהי $\\sum_{n=1}^{\\infty}b_n$ טור חסום. הוכיחו שהטור $\\sum_{n=1}^{\\infty}a_nb_n$ מתכנס.',
        },
      },
      {
        id: 'ב3',
        number: 3,
        topics: ['taylor'],
        points: 26,
        summary:
          'א. כל $t$ עבורם $\\int_1^\\infty(e^{1/x}-t(\\sin\\frac1x+\\cos\\frac1x))dx$ מתכנס · ב. $\\int_1^\\infty(e^{1/2x}-(\\sin\\frac1x+\\cos\\frac1x))dx$ מתבדר',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'improper_int',
            points: 13,
            summary:
              'כל $t$ עבורם $\\int_1^\\infty(e^{1/x}-t(\\sin\\frac1x+\\cos\\frac1x))dx$ מתכנס',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'improper_int',
            points: 13,
            summary: '$\\int_1^\\infty(e^{1/2x}-(\\sin\\frac1x+\\cos\\frac1x))dx$ מתבדר',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'מצאו את כל ערכי $t$ שעבורם $\\int_1^{\\infty}\\left(e^{(1/x)}-t(\\sin(1/x)+\\cos(1/x))\\right)dx$ מתכנס.',
            },
            {
              id: 'ב',
              text: 'הוכיחו כי $\\int_1^{\\infty}\\left(e^{(1/2x)}-(\\sin(1/x)+\\cos(1/x))\\right)dx$ מתבדר.',
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        topics: ['power_series'],
        points: 26,
        summary:
          'א. $\\sum2^{-nx}$ במ"ש על כל $[a,b]\\subset(0,\\infty)$; ביטוי מפורש לגבול · ב. $\\sum n2^{-2n}$',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'func_series',
            points: 13,
            summary: '$\\sum2^{-nx}$ במ"ש על כל $[a,b]\\subset(0,\\infty)$; ביטוי מפורש לגבול',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'power_series',
            points: 13,
            summary: '$\\sum n2^{-2n}$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'הוכיחו כי הטור $\\sum_{n=0}^{\\infty}2^{-nx}$ מתכנס במידה שווה על כל קטע סגור $[a,b]$ המוכל בקטע $(0,\\infty)$ וכתבו ביטוי מפורש לפונקציה הגבולית.',
            },
            { id: 'ב', text: 'חשבו את סכום הטור $\\sum_{n=1}^{\\infty}n\\,2^{-2n}$.' },
          ],
        },
      },
      {
        id: 'ג5',
        number: 5,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 5,
        summary: '$\\int_1^\\infty x^\\alpha\\cos(x^\\beta)dx$: תנאי התכנסות',
        wording: {
          text: 'יהיו $\\alpha,\\beta\\in\\mathbb{R}$, אזי האינטגרל $\\int_1^{\\infty}x^{\\alpha}\\cos(x^{\\beta})\\,dx$',
          parts: [
            { id: 'א', text: 'מתבדר אם $\\alpha>-|\\beta|-1$.' },
            { id: 'ב', text: 'מתכנס אם $\\alpha<|\\beta|-1$.' },
            { id: 'ג', text: 'מתבדר אם $\\alpha>|\\beta|$.' },
            { id: 'ד', text: 'מתכנס אם $\\alpha<-|\\beta|$.' },
          ],
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 5,
        summary:
          '$f$ מונוטונית, $\\int_0^\\infty f$ מתכנס: $\\int f(x^2)$? $\\sum f(n^2)$? $\\int_n^{n^2}f\\to0$? $\\int f^2$?',
        wording: {
          text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ פונקציה מונוטונית על $\\mathbb{R}$ כך שהאינטגרל $\\int_0^{\\infty}f(x)\\,dx$ מתכנס. אז בהכרח:',
          parts: [
            { id: 'א', text: 'האינטגרל $\\int_0^{\\infty}f(x^2)\\,dx$ מתכנס.' },
            { id: 'ב', text: 'הטור $\\sum_{n=1}^{\\infty}f(n^2)$ מתכנס.' },
            { id: 'ג', text: '$\\lim_{n\\to\\infty}\\int_n^{n^2}f(x)\\,dx=0$.' },
            { id: 'ד', text: 'האינטגרל $\\int_0^{\\infty}f^2(x)\\,dx$ מתכנס.' },
          ],
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'compute',
        closed: 'multi',
        topic: 'integration_techniques',
        points: 5,
        summary: '$\\int_0^{\\pi/2}\\cos^5t\\,dt$',
        wording: {
          text: 'ערכו של האינטגרל $\\int_0^{\\pi/2}(\\cos(t))^5\\,dt$ הוא',
          parts: [
            { id: 'א', text: '$\\frac{5}{9}$' },
            { id: 'ב', text: '$\\frac{4}{9}$' },
            { id: 'ג', text: '$\\frac{6}{15}$' },
            { id: 'ד', text: '$\\frac{7}{18}$' },
          ],
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'compute',
        closed: 'multi',
        topic: 'ftoc',
        topics: ['lhopital'],
        points: 5,
        summary:
          '$\\lim_{x\\downarrow0}(1-\\cos(x^3))^{-1}\\int_{x^3}^{x^2}\\sin(t^2)\\cos(t^3)dt$',
        wording: {
          text: 'ערכו של הגבול $\\lim_{x\\downarrow0}(1-\\cos(x^3))^{-1}\\int_{x^3}^{x^2}\\sin(t^2)\\cos(t^3)\\,dt$ הוא',
          parts: [
            { id: 'א', text: '$0$' },
            { id: 'ב', text: '$\\frac{1}{3}$' },
            { id: 'ג', text: '$\\frac{2}{3}$' },
            { id: 'ד', text: '$\\infty$' },
          ],
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_rearr',
        points: 5,
        summary:
          'טור מתכנס בתנאי לגבול שלילי, $S_n$ של סידור: לאינסוף? מונוטונית לאפס? גבולות חלקיים $[0,1]$? $(-1,0)$?',
        wording: {
          text: 'יהי $\\sum_{n=1}^{\\infty}a_n$ טור מספרים ממשיים המתכנס בתנאי לגבול שלילי ותהי $(S_n)_{n=1}^{\\infty}$ סדרת הסכומים החלקיים של טור שהתקבל מסידור מחדש של אברי הטור $\\sum_{n=1}^{\\infty}a_n$. אזי:',
          parts: [
            { id: 'א', text: 'ייתכן ש-$(S_n)_{n=1}^{\\infty}$ היא סדרה השואפת לאינסוף.' },
            { id: 'ב', text: 'ייתכן ש-$(S_n)_{n=1}^{\\infty}$ היא סדרה מונוטונית השואפת לאפס.' },
            {
              id: 'ג',
              text: 'ייתכן שקבוצת הגבולות החלקיים של הסדרה $(S_n)_{n=1}^{\\infty}$ היא בדיוק הקטע $[0,1]$.',
            },
            {
              id: 'ד',
              text: 'ייתכן שקבוצת הגבולות החלקיים של הסדרה $(S_n)_{n=1}^{\\infty}$ היא בדיוק הקטע $(-1,0)$.',
            },
          ],
        },
      },
      {
        id: 'ג10',
        number: 10,
        type: 'counterexample',
        closed: 'multi',
        topic: 'taylor',
        topics: ['series_pos'],
        points: 5,
        summary: "$f$ גזירה 3 פעמים ב-0, $f(0)=f'(0)=0$: $\\sum f(1/n)$, $\\sum f'(1/n)$",
        wording: {
          text: "תהי $f$ פונקציה גזירה שלוש פעמים בנקודה $x=0$ המקיימת $f(0)=f'(0)=0$. אזי:",
          parts: [
            { id: 'א', text: '$\\sum_{n=1}^{\\infty}f(1/n)$ מתכנס בהחלט.' },
            { id: 'ב', text: 'ייתכן כי $\\sum_{n=1}^{\\infty}f(1/n)$ מתכנס בתנאי.' },
            { id: 'ג', text: "$\\sum_{n=1}^{\\infty}f'(1/n)$ מתכנס בהחלט." },
            { id: 'ד', text: "ייתכן כי $\\sum_{n=1}^{\\infty}f'(1/n)$ מתכנס בתנאי." },
          ],
        },
      },
      {
        id: 'ג11',
        number: 11,
        type: 'counterexample',
        closed: 'multi',
        topic: 'func_sequences',
        points: 5,
        summary:
          "$f_n$ גזירות פעמיים ברציפות, $f_n\\to f$ במידה שווה: $f$ אינטגרבילית? $\\int f_n\\to\\int f$? $f$ גזירה? $f_n'\\to f'$?",
        wording: {
          text: 'תהי $(f_n)_{n=1}^{\\infty}$ סדרת פונקציות גזירות פעמיים ברציפות, $f_n:[0,1]\\to\\mathbb{R}$, המתכנסת במידה שווה על $[0,1]$ לפונקציה $f:[0,1]\\to\\mathbb{R}$. אז בהכרח:',
          parts: [
            { id: 'א', text: 'הפונקציה $f$ היא אינטגרבילית רימן על $[0,1]$.' },
            {
              id: 'ב',
              text: 'קיימים הגבול והשוויון $\\lim_{n\\to\\infty}\\int_0^1f_n(x)\\,dx=\\int_0^1f(x)\\,dx$.',
            },
            { id: 'ג', text: 'הפונקציה $f$ היא גזירה על $[0,1]$.' },
            {
              id: 'ד',
              text: "לכל $x\\in(0,1)$ קיימים הגבול והשוויון $\\lim_{n\\to\\infty}f_n'(x)=f'(x)$.",
            },
          ],
        },
      },
      {
        id: 'ג12',
        number: 12,
        type: 'counterexample',
        closed: 'multi',
        topic: 'riemann_int',
        topics: ['ftoc'],
        points: 5,
        summary:
          '$f$ מונוטונית: אינטגרבילית? $\\int_a^xf$ קדומה? אם יש קדומה אז רציפה? $\\int_a^x|f|\\le(b-a)|f(b)|$?',
        wording: {
          text: 'תהי $f:[a,b]\\to\\mathbb{R}$ פונקציה מונוטונית. אז בהכרח:',
          parts: [
            { id: 'א', text: '$f$ אינטגרבילית רימן על הקטע $[a,b]$.' },
            {
              id: 'ב',
              text: 'הפונקציה $F$ המוגדרת ע"י $F(x)=\\int_a^xf(t)\\,dt$ היא פונקציה קדומה של $f$.',
            },
            {
              id: 'ג',
              text: 'אם קיימת ל-$f$ פונקציה קדומה בקטע $[a,b]$, אז $f$ רציפה על $[a,b]$.',
            },
            { id: 'ד', text: '$\\int_a^x|f(t)|\\,dt\\le(b-a)|f(b)|$.' },
          ],
        },
      },
      {
        id: 'ג13',
        number: 13,
        type: 'counterexample',
        closed: 'multi',
        topic: 'func_sequences',
        points: 5,
        summary:
          '$f_n\\to f$, $g_n\\to g$ במ"ש על $\\mathbb R$: $f_n\\circ g_n\\to f\\circ g$ במ"ש? נקודתית?',
        wording: {
          text: 'תהיינה $f_n:\\mathbb{R}\\to\\mathbb{R}$ ו-$g_n:\\mathbb{R}\\to\\mathbb{R}$ סדרות פונקציות המתכנסות במידה שווה על $\\mathbb{R}$ לפונקציות גבוליות $f$ ו-$g$ בהתאמה. אזי:',
          parts: [
            {
              id: 'א',
              text: '$f_n\\circ g_n\\xrightarrow[n\\to\\infty]{}f\\circ g$ במידה שווה על $\\mathbb{R}$.',
            },
            {
              id: 'ב',
              text: '$f_n\\circ g_n\\xrightarrow[n\\to\\infty]{}f\\circ g$ נקודתית על $\\mathbb{R}$.',
            },
            { id: 'ג', text: 'יתכן כי $f_n\\circ g_n$ לא מתכנסת נקודתית.' },
            {
              id: 'ד',
              text: 'אם $g_n$ רציפה לכל $n$ אז $f_n\\circ g_n\\xrightarrow[n\\to\\infty]{}f\\circ g$ במידה שווה על $\\mathbb{R}$.',
            },
          ],
        },
      },
      {
        id: 'ג14',
        number: 14,
        type: 'counterexample',
        closed: 'multi',
        topic: 'taylor',
        points: 5,
        summary:
          '$f$ גזירה אינסוף ב-$x_0$, רדיוס טור טיילור חיובי: אנליטית? שווה לטור בסביבה? נגזרות חסומות במשותף ⟹ אנליטית? פולינום?',
        wording: {
          text: 'אם $f$ גזירה אינסוף פעמים בנקודה $x_0$ ורדיוס ההתכנסות של טור טיילור של $f$ סביב $x_0$ גדול מאפס, אז בהכרח:',
          parts: [
            { id: 'א', text: '$f$ אנליטית.' },
            { id: 'ב', text: 'קיימת סביבה של $x_0$ שבה $f$ שווה לטור טיילור שלה.' },
            {
              id: 'ג',
              text: 'אם קיים $M>0$ וסביבה של $x_0$ כך שלכל $k\\in\\mathbb{N}$ ולכל $x$ מהסביבה $|f^{(k)}(x)|<M$, אזי $f$ אנליטית ב-$x_0$.',
            },
            { id: 'ד', text: '$f$ פולינום.' },
          ],
        },
      },
    ],
  },
  {
    code: '2023s_א_I',
    source: '80132_2023_2_1_1',
    year: 2023,
    moed: 'א',
    semester: 'spring',
    date: '16.07.23',
    lecturers: ["פרופ' צליל סלע", 'ד"ר איב גודין'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל השאלות',
        points: 100,
        from: ['1', '2', '3', '4', '5'],
        note: "ענו על כל 5 השאלות — 20 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        topics: ['limsup'],
        points: 20,
        summary:
          'א. $\\limsup\\sqrt[k]{|a_k|}=L\\in(0,\\infty)$ ⟹ רדיוס ההתכנסות $R=1/L$ · ב. דוגמה עם $\\limsup\\frac{|a_{k+1}|}{|a_k|}=L$ שבה $R\\ne1/L$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'power_series',
            summary: '$\\limsup\\sqrt[k]{|a_k|}=L\\in(0,\\infty)$ ⟹ רדיוס ההתכנסות $R=1/L$',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'power_series',
            summary: 'דוגמה עם $\\limsup\\frac{|a_{k+1}|}{|a_k|}=L$ שבה $R\\ne1/L$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $(a_k)_{k=0}^{\\infty}$ סדרה של מספרים ממשיים המקיימת $\\limsup_{k\\to\\infty}\\sqrt[k]{|a_k|}=L\\in(0,\\infty)$. הוכיחו שרדיוס ההתכנסות $R$ של טור החזקות $\\sum_{k=0}^{\\infty}a_k(x-x_0)^k$ הינו $R=\\frac{1}{L}$.',
            },
            {
              id: 'ב',
              text: 'תנו דוגמה לסדרה $(a_k)_{k=0}^{\\infty}$ של מספרים ממשיים שונים מ-$0$ המקיימת $\\limsup_{k\\to\\infty}\\frac{|a_{k+1}|}{|a_k|}=L\\in(0,\\infty)$, עבורה רדיוס ההתכנסות $R$ של טור החזקות $\\sum_{k=0}^{\\infty}a_k(x-x_0)^k$ לא שווה ל-$\\frac{1}{L}$.',
            },
          ],
        },
      },
      {
        id: '2',
        number: 2,
        topics: ['improper_int'],
        points: 20,
        summary:
          "$f=x^2\\sin(1/x^2)$, $f(0)=0$: א. $f$ גזירה ב-$\\mathbb R$; ביטוי ל-$f'$ · ב. הוכיחו/הפריכו: $f'$ אינטגרבילית ב-$[\\delta,1]$ ו-$\\int_0^1f'$ הלא אמיתי מתכנס",
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'derivatives',
            summary: "$f$ גזירה ב-$\\mathbb R$; ביטוי ל-$f'$",
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'improper_int',
            summary:
              "הוכיחו/הפריכו: $f'$ אינטגרבילית ב-$[\\delta,1]$ ו-$\\int_0^1f'$ הלא אמיתי מתכנס",
          },
        ],
        wording: {
          text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ הפונקציה המוגדרת על ידי $f(x)=\\begin{cases}x^2\\sin\\left(\\frac{1}{x^2}\\right) & x\\neq0\\\\ 0 & x=0\\end{cases}$.',
          parts: [
            { id: 'א', text: "הוכיחו ש-$f$ גזירה ב-$\\mathbb{R}$ ומצאו ביטוי מפורש ל-$f'$." },
            {
              id: 'ב',
              text: "הוכיחו או הפריכו: $f'$ אינטגרבילית ב-$[\\delta,1]$ לכל $0<\\delta<1$ והאינטגרל הלא אמיתי $\\int_0^1f'(x)\\,dx$ מתכנס.",
            },
          ],
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'riemann_sums',
        points: 20,
        summary: 'בעזרת סכומי רימן: $\\lim\\sum_{k=1}^n\\frac{n^2}{(k+n)(k^2+n^2)}$',
        wording: {
          text: 'חשבו בעזרת סכומי רימן את ערכו של הגבול $\\lim_{n\\to\\infty}\\sum_{k=1}^{n}\\frac{n^2}{(k+n)(k^2+n^2)}$. הוכיחו את תשובתכם!',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'counterexample',
        topic: 'series_basic',
        points: 20,
        summary:
          '$|a_n|\\le\\frac1n$, $b_k=\\sum_{n=k^2}^{(k+1)^2-1}a_n$: הוכיחו/הפריכו — $\\sum b_k$ מתכנס ⟹ $\\sum a_n$ מתכנס ושווה',
        wording: {
          text: 'תהי $(a_n)_{n=1}^{\\infty}$ סדרה של מספרים ממשיים המקיימת $|a_n|\\leqslant\\frac{1}{n}$ לכל $n\\in\\mathbb{N}$. לכל $k\\in\\mathbb{N}$ נסמן $b_k=\\sum_{n=k^2}^{(k+1)^2-1}a_n$.\nהוכיחו או הפריכו: אם הטור $\\sum_{k=1}^{\\infty}b_k$ מתכנס, אזי $\\sum_{n=1}^{\\infty}a_n$ מתכנס גם הוא ומתקיים $\\sum_{n=1}^{\\infty}a_n=\\sum_{k=1}^{\\infty}b_k$.',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'proof_short',
        topic: 'func_sequences',
        topics: ['uniform_continuity'],
        points: 20,
        summary: '$g$ רציפה על $[0,1]$, $f_n(x)=g((1-\\frac1n)x)$ מתכנסת במ"ש',
        wording: {
          text: 'תהי $g:[0,1]\\to\\mathbb{R}$ פונקציה רציפה. נגדיר סדרת פונקציות $f_n:[0,1]\\to\\mathbb{R}$ על ידי $f_n(x)=g\\left(\\left(1-\\frac{1}{n}\\right)x\\right)$.\nהוכיחו שסדרת הפונקציות $(f_n)_{n=1}^{\\infty}$ מתכנסת במידה שווה ב-$[0,1]$.',
        },
      },
    ],
  },
  {
    code: '2023s_ב_I',
    source: '80132_2023_2_2_1',
    year: 2023,
    moed: 'ב',
    semester: 'spring',
    date: '13.08.23',
    lecturers: ["פרופ' צליל סלע", 'ד"ר איב גודין'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל השאלות',
        points: 100,
        from: ['1', '2', '3', '4', '5'],
        note: "ענו על כל 5 השאלות — 20 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'proof_short',
        topic: 'riemann_int',
        points: 20,
        summary:
          '$f$ חסומה על $[a,b]$, אינטגרבילית בכל $[a,c]$ ⟹ אינטגרבילית ב-$[a,b]$ ו-$\\int_a^b=\\lim_{c\\to b^-}\\int_a^c$',
        wording: {
          text: 'יהיו $a,b\\in\\mathbb{R}$ כך ש-$a<b$, ותהי $f:[a,b]\\to\\mathbb{R}$ פונקציה חסומה.\nהוכיחו שאם $f$ אינטגרבילית בקטע $[a,c]$ עבור כל $a<c<b$, אז $f$ אינטגרבילית ב-$[a,b]$ ומתקיים $\\int_a^bf(x)\\,dx=\\lim_{c\\to b^-}\\int_a^cf(x)\\,dx$.',
        },
      },
      {
        id: '2',
        number: 2,
        points: 20,
        summary:
          "$f=\\frac{x^3}{x^2+1}$: א. $f$ הפיכה · ב. תחום הגזירות של $f^{-1}$ · ג. $(f^{-1})'(f(1))$",
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'derivatives',
            summary: '$f$ הפיכה',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'derivatives',
            summary: 'תחום הגזירות של $f^{-1}$',
          },
          {
            id: 'ג',
            type: 'compute',
            topic: 'derivatives',
            summary: "$(f^{-1})'(f(1))$",
          },
        ],
        wording: {
          text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ הפונקציה המוגדרת על ידי $f(x)=\\frac{x^3}{x^2+1}$.',
          parts: [
            { id: 'א', text: 'הוכיחו ש-$f$ הפיכה.' },
            { id: 'ב', text: 'מהו תחום הגזירות של $f^{-1}$?' },
            { id: 'ג', text: "חשבו את $(f^{-1})'(f(1))$." },
          ],
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'improper_int',
        points: 20,
        summary: '$\\int_0^1\\frac{\\ln x}{\\sqrt x}dx$ מתכנס? חשבו או הוכיחו התבדרות',
        wording: {
          text: 'האם האינטגרל הלא-אמיתי $\\int_0^1\\frac{\\ln(x)}{\\sqrt{x}}\\,dx$ מתכנס? אם כן, חשבו את ערכו. אחרת הוכיחו את התבדרותו.',
        },
      },
      {
        id: '4',
        number: 4,
        points: 20,
        summary:
          'רדיוס $R>0$ של $\\sum a_nx^n$: א. רדיוס $\\sum a_ne^{\\sqrt n}x^n$ · ב. רדיוס $\\sum a_nx^{n^2}$',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'power_series',
            summary: 'רדיוס $\\sum a_ne^{\\sqrt n}x^n$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'power_series',
            summary: 'רדיוס $\\sum a_nx^{n^2}$',
          },
        ],
        wording: {
          text: 'תהי $(a_n)_{n=0}^{\\infty}$ סדרה של מספרים ממשיים. נתון שטור החזקות $\\sum_{n=1}^{\\infty}a_nx^n$ בעל רדיוס התכנסות $0<R\\in\\mathbb{R}$.',
          parts: [
            {
              id: 'א',
              text: 'מהו רדיוס התכנסות של טור החזקות $\\sum_{n=1}^{\\infty}a_ne^{\\sqrt{n}}x^n$? הוכיחו את תשובתכם!',
            },
            {
              id: 'ב',
              text: 'מהו רדיוס התכנסות של טור החזקות $\\sum_{n=1}^{\\infty}a_nx^{n^2}$? הוכיחו את תשובתכם!',
            },
          ],
        },
      },
      {
        id: '5',
        number: 5,
        points: 20,
        summary:
          'א. $\\sum(\\frac1n-\\frac1{n+x})$ מתכנס על $(-1,\\infty)$ ו-$f$ גזירה · ב. $f(m)=\\sum_{n=1}^m\\frac1n$ לכל $m$ טבעי והסיקו $f\\to\\infty$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'func_series',
            summary: '$\\sum(\\frac1n-\\frac1{n+x})$ מתכנס על $(-1,\\infty)$ ו-$f$ גזירה',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'func_series',
            summary: '$f(m)=\\sum_{n=1}^m\\frac1n$ לכל $m$ טבעי והסיקו $f\\to\\infty$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'הוכיחו שטור הפונקציות $\\sum_{n=1}^{\\infty}\\left(\\frac{1}{n}-\\frac{1}{n+x}\\right)$ מתכנס עבור כל $-1<x$ ושהפונקציה $f:(-1,\\infty)\\to\\mathbb{R}$ המוגדרת על ידי $f(x)=\\sum_{n=1}^{\\infty}\\left(\\frac{1}{n}-\\frac{1}{n+x}\\right)$ גזירה ב-$(-1,\\infty)$.',
            },
            {
              id: 'ב',
              text: 'הוכיחו שלכל מספר טבעי $m$ מתקיים $f(m)=\\sum_{n=1}^{m}\\frac{1}{n}$ והסיקו ש-$\\lim_{x\\to\\infty}f(x)=\\infty$ ($x\\in\\mathbb{R}$).',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2024w_א_I',
    source: '80132_2024_1_1_1',
    year: 2024,
    moed: 'א',
    semester: 'winter',
    date: '27.03.24',
    lecturers: ["פרופ' דן מנגובי"],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 80,
        from: ['א1', 'א2', 'א3', 'א4'],
        note: "ענו על כל ארבע השאלות — 20 נק' לשאלה",
      },
      {
        name: 'פרק ב',
        points: 20,
        choose: 1,
        from: ['ב5', 'ב6'],
        note: "ענו על אחת משתי השאלות — 20 נק'",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        topics: ['ftoc', 'riemann_sums'],
        points: 20,
        summary:
          "א. הגדירו אינטגרביליות רימן · ב. $f$ רציפה ב-$x_0$ ⟹ $F=\\int_a^xf$ גזירה ב-$x_0$ ו-$F'(x_0)=f(x_0)$ · ג. $\\lim\\frac1{n^{s+1}}\\sum k^s$",
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'riemann_int',
            points: 5,
            summary: 'הגדירו אינטגרביליות רימן',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'ftoc',
            points: 10,
            summary: "$f$ רציפה ב-$x_0$ ⟹ $F=\\int_a^xf$ גזירה ב-$x_0$ ו-$F'(x_0)=f(x_0)$",
          },
          {
            id: 'ג',
            type: 'compute',
            topic: 'riemann_sums',
            points: 5,
            summary: '$\\lim\\frac1{n^{s+1}}\\sum k^s$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'הגדירו: הפונקציה $f$ אינטגרבילית רימן בקטע $[a,b]$. עליכם להגדיר את כל המושגים הרלוונטיים.',
            },
            {
              id: 'ב',
              text: "תהי $f:[a,b]\\to\\mathbb{R}$ פונקציה אינטגרבילית בקטע $[a,b]$. תהא $x_0\\in(a,b)$. לכל $x\\in[a,b]$ נגדיר $F(x):=\\int_a^x f(t)\\,dt$. הוכיחו שאם $f$ רציפה בנקודה $x_0$ אז $F$ גזירה ב-$x_0$ ומתקיים $F'(x_0)=f(x_0)$.",
            },
            {
              id: 'ג',
              text: 'יהי $s>0$. חשבו את $\\lim_{n\\to\\infty}\\frac{1}{n^{s+1}}\\sum_{k=1}^{n}k^s$.',
            },
          ],
        },
      },
      {
        id: 'א2',
        number: 2,
        points: 20,
        summary:
          'א. הגדירו רציפות במ"ש · ב. $\\frac{\\sin x}x$ רציפה במ"ש ב-$(0,1)$? · ג. הוכיחו/הפריכו: $f$ רציפה במ"ש ב-$[0,\\infty)$, $g$ רציפה, $g-f\\to0$ ⟹ $g$ רציפה במ"ש',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'uniform_continuity',
            points: 5,
            summary: 'הגדירו רציפות במ"ש',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'uniform_continuity',
            points: 5,
            summary: '$\\frac{\\sin x}x$ רציפה במ"ש ב-$(0,1)$?',
          },
          {
            id: 'ג',
            type: 'counterexample',
            topic: 'uniform_continuity',
            points: 10,
            summary:
              'הוכיחו/הפריכו: $f$ רציפה במ"ש ב-$[0,\\infty)$, $g$ רציפה, $g-f\\to0$ ⟹ $g$ רציפה במ"ש',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהא $D\\subseteq\\mathbb{R}$ קטע או קרן או ישר. הגדירו: הפונקציה $f:D\\to\\mathbb{R}$ רציפה במידה שווה ב-$D$.',
            },
            {
              id: 'ב',
              text: 'האם הפונקציה $f(x)=\\frac{\\sin x}{x}$ רציפה במידה שווה בקטע $(0,1)$? נמקו את תשובתכם.',
            },
            {
              id: 'ג',
              text: 'הוכיחו או הפריכו: תהי $f$ פונקציה רציפה במידה שווה בקרן $[0,\\infty)$. תהי $g$ רציפה בקרן $[0,\\infty)$. אם מתקיים $\\lim_{x\\to\\infty}g(x)-f(x)=0$ אז $g$ רציפה במידה שווה בקרן $[0,\\infty)$.',
            },
          ],
        },
      },
      {
        id: 'א3',
        number: 3,
        topics: ['series_alt'],
        points: 20,
        summary:
          '$f(x)=\\int_0^x\\frac{\\sin t}{t+1}dt$: א. $a_k=f(k\\pi)-f((k-1)\\pi)$: $\\sum a_k$ טור לייבניץ · ב. הסיקו $f$ אי-שלילית',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'series_alt',
            points: 10,
            summary: '$a_k=f(k\\pi)-f((k-1)\\pi)$: $\\sum a_k$ טור לייבניץ',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'improper_int',
            points: 10,
            summary: 'הסיקו $f$ אי-שלילית',
          },
        ],
        wording: {
          text: 'לכל $x>0$ נגדיר $f(x):=\\int_0^x\\frac{\\sin t}{t+1}\\,dt$.',
          parts: [
            {
              id: 'א',
              text: 'נסמן $a_k=f(k\\pi)-f((k-1)\\pi)$. הוכיחו שהטור $\\sum_{k=1}^{\\infty}a_k$ הוא טור לייבניץ, כלומר $a_{2k+1}\\ge0$, $a_{2k}\\le0$, והסדרה $(|a_k|)_{k=1}^{\\infty}$ מונוטונית יורדת ושואפת לאפס.',
            },
            { id: 'ב', text: 'הסיקו ש-$f$ היא פונקציה אי שלילית.' },
          ],
        },
      },
      {
        id: 'א4',
        number: 4,
        topics: ['series_alt'],
        points: 20,
        summary:
          '$|a_k|<1$ (תוספת בכתב יד): א. $\\sum\\log(1+|a_k|)$ מתכנס ⟺ $\\sum|a_k|$ מתכנס · ב. $\\sum\\log(1+|a_k|)$ מתכנס ⟹ $\\sum\\log(1+a_k)$ מתכנס · ג. דוגמה: $\\sum\\log(1+a_k)$ מתכנס ו-$\\sum\\log(1+|a_k|)$ מתבדר',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'series_pos',
            points: 7,
            summary: '$\\sum\\log(1+|a_k|)$ מתכנס ⟺ $\\sum|a_k|$ מתכנס',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'series_pos',
            points: 7,
            summary: '$\\sum\\log(1+|a_k|)$ מתכנס ⟹ $\\sum\\log(1+a_k)$ מתכנס',
          },
          {
            id: 'ג',
            type: 'counterexample',
            topic: 'series_alt',
            points: 6,
            summary: 'דוגמה: $\\sum\\log(1+a_k)$ מתכנס ו-$\\sum\\log(1+|a_k|)$ מתבדר',
          },
        ],
        wording: {
          text: 'הניחו שלכל $k$, $|a_k|<1$. (תוספת בכתב יד על הטופס)',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו שהטור $\\sum_{k=1}^{\\infty}|a_k|$ מתכנס אם ורק אם הטור $\\sum_{k=1}^{\\infty}\\log(1+|a_k|)$ מתכנס.',
            },
            {
              id: 'ב',
              text: 'הוכיחו שאם הטור $\\sum_{k=1}^{\\infty}\\log(1+|a_k|)$ מתכנס אז הטור $\\sum_{k=1}^{\\infty}\\log(1+a_k)$ מתכנס.',
            },
            {
              id: 'ג',
              text: 'מצאו דוגמה לסדרה $(a_k)_{k=1}^{\\infty}$ כך שהטור $\\sum_{k=1}^{\\infty}\\log(1+a_k)$ מתכנס ואילו הטור $\\sum_{k=1}^{\\infty}\\log(1+|a_k|)$ מתבדר.',
            },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        points: 20,
        summary:
          'א. $I_n=\\int_0^{\\pi/2}\\sin^nt\\,dt$: $I_n=\\frac{n-1}nI_{n-2}$ · ב. מצאו $R$ רציונלית ו-$a,b$ עם $\\int_0^{\\pi/4}\\sqrt{\\tan x}=\\int_a^bR$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'integration_techniques',
            points: 10,
            summary: '$I_n=\\int_0^{\\pi/2}\\sin^nt\\,dt$: $I_n=\\frac{n-1}nI_{n-2}$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'integration_techniques',
            points: 10,
            summary: 'מצאו $R$ רציונלית ו-$a,b$ עם $\\int_0^{\\pi/4}\\sqrt{\\tan x}=\\int_a^bR$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'נגדיר $I_n=\\int_0^{\\pi/2}\\sin^n(t)\\,dt$. הוכיחו שלכל $n\\ge2$ מתקיים $I_n=\\frac{n-1}{n}\\cdot I_{n-2}$.',
            },
            {
              id: 'ב',
              text: "מצאו פונקציה רציונלית $R(x)$ ו-$a,b\\in\\mathbb{R}$ כך ש-$\\int_0^{\\frac{\\pi}{4}}\\sqrt{\\tan x}\\,dx=\\int_a^bR(x)\\,dx$. אין צורך לחשב את האינטגרל של הפונקציה הרציונלית שקיבלתם (זכרו ש-$\\tan'(x)=\\frac{1}{\\cos^2x}$ ו-$1+\\tan^2x=\\frac{1}{\\cos^2x}$).",
            },
          ],
        },
      },
      {
        id: 'ב6',
        number: 6,
        points: 20,
        summary:
          '$\\varphi$ קמורה: א. נסחו את אי-שוויון ינסן · ב. בעזרת סכומי רימן: $\\varphi(\\int_0^1f)\\le\\int_0^1\\varphi(f)$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'derivatives',
            points: 10,
            summary: 'נסחו את אי-שוויון ינסן',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'riemann_sums',
            points: 10,
            summary: 'בעזרת סכומי רימן: $\\varphi(\\int_0^1f)\\le\\int_0^1\\varphi(f)$',
          },
        ],
        wording: {
          text: 'תהי $\\varphi:\\mathbb{R}\\to\\mathbb{R}$ פונקציה קמורה.',
          parts: [
            { id: 'א', text: 'נסחו את אי שוויון ינסן עבור $\\varphi$.' },
            {
              id: 'ב',
              text: 'תהי $f:[0,1]\\to\\mathbb{R}$ אינטגרבילית. באמצעות גבול של סכומי רימן מתאימים ושימוש באי שוויון ינסן הוכיחו את אי השוויון $\\varphi\\left(\\int_0^1f(x)\\,dx\\right)\\le\\int_0^1\\varphi(f(x))\\,dx$.',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2024w_ב_I',
    source: '80132_2024_1_2_1',
    year: 2024,
    moed: 'ב',
    semester: 'winter',
    date: '03.05.24',
    lecturers: ["פרופ' דן מנגובי"],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 80,
        from: ['א1', 'א2', 'א3', 'א4'],
        note: "ענו על כל ארבע השאלות — 20 נק' לשאלה",
      },
      {
        name: 'פרק ב',
        points: 20,
        choose: 1,
        from: ['ב5', 'ב6'],
        note: "ענו על אחת משתי השאלות — 20 נק'",
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        topics: ['ftoc'],
        points: 20,
        summary:
          'א. הגדירו אינטגרביליות רימן · ב. $f$ אינטגרבילית, $F$ קדומה ⟹ $\\int_a^bf=F(b)-F(a)$ · ג. $g$ אינטגרבילית בעלת קדומה ⟹ $G=\\int_a^xg$ קדומה של $g$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'riemann_int',
            points: 5,
            summary: 'הגדירו אינטגרביליות רימן',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'ftoc',
            points: 10,
            summary: '$f$ אינטגרבילית, $F$ קדומה ⟹ $\\int_a^bf=F(b)-F(a)$',
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'ftoc',
            points: 5,
            summary: '$g$ אינטגרבילית בעלת קדומה ⟹ $G=\\int_a^xg$ קדומה של $g$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'הגדירו: הפונקציה $f$ אינטגרבילית רימן בקטע $[a,b]$. עליכם להגדיר את כל המושגים הרלוונטיים.',
            },
            {
              id: 'ב',
              text: 'תהי $f:[a,b]\\to\\mathbb{R}$ פונקציה אינטגרבילית בקטע $[a,b]$. תהי $F$ פונקציה קדומה של $f$. הוכיחו ש-$\\int_a^bf(x)\\,dx=F(b)-F(a)$.',
            },
            {
              id: 'ג',
              text: 'תהא $g:[a,b]\\to\\mathbb{R}$ פונקציה אינטגרבילית בעלת פונקציה קדומה. נגדיר לכל $x\\in[a,b]$: $G(x):=\\int_a^xg(t)\\,dt$. הוכיחו ש-$G$ היא פונקציה קדומה של $g$.',
            },
          ],
        },
      },
      {
        id: 'א2',
        number: 2,
        topics: ['improper_int'],
        points: 20,
        summary:
          'א. הגדירו רציפות במ"ש · ב. רציפה ומחזורית ⟹ רציפה במ"ש? · ג. $f$ רציפה במ"ש ב-$[0,\\infty)$ ו-$\\int_0^\\infty f$ מתכנס ⟹ $f\\to0$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'uniform_continuity',
            points: 5,
            summary: 'הגדירו רציפות במ"ש',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'uniform_continuity',
            points: 5,
            summary: 'רציפה ומחזורית ⟹ רציפה במ"ש?',
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'improper_int',
            points: 10,
            summary: '$f$ רציפה במ"ש ב-$[0,\\infty)$ ו-$\\int_0^\\infty f$ מתכנס ⟹ $f\\to0$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהא $D\\subseteq\\mathbb{R}$ קטע או קרן או ישר. הגדירו: הפונקציה $f:D\\to\\mathbb{R}$ רציפה במידה שווה ב-$D$.',
            },
            {
              id: 'ב',
              text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ פונקציה רציפה ומחזורית. האם היא בהכרח רציפה במידה שווה ב-$\\mathbb{R}$?',
            },
            {
              id: 'ג',
              text: 'נניח ש-$f:[0,\\infty)\\to\\mathbb{R}$ רציפה במידה שווה בקרן $[0,\\infty)$ והאינטגרל $\\int_0^{\\infty}f(x)\\,dx$ מתכנס. הוכיחו ש-$\\lim_{x\\to\\infty}f(x)=0$ (הצעה: הוכיחו על דרך השלילה). הערה. בסעיף (ג), על מנת להקל, תוכלו להניח ש-$f$ היא פונקציה אי-שלילית.',
            },
          ],
        },
      },
      {
        id: 'א3',
        number: 3,
        topics: ['improper_int'],
        points: 20,
        summary:
          '$f$ חיובית יורדת, $a_n=\\sum_1^nf(k)-\\int_1^nf$, $b_n=\\sum_1^nf(k)-\\int_1^{n+1}f$: א. $a_n$ מונוטונית — עולה או יורדת? · ב. $b_n$ מונוטונית — עולה או יורדת? · ג. $a_n$ מתכנסת',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'series_pos',
            points: 5,
            summary: '$a_n$ מונוטונית — עולה או יורדת?',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'series_pos',
            points: 5,
            summary: '$b_n$ מונוטונית — עולה או יורדת?',
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'series_pos',
            points: 10,
            summary: '$a_n$ מתכנסת',
          },
        ],
        wording: {
          text: 'תהי $f:[1,\\infty)\\to\\mathbb{R}$ פונקציה חיובית מונוטונית יורדת. נגדיר סדרות $a_n:=\\sum_{k=1}^{n}f(k)-\\int_1^nf(x)\\,dx$, $b_n:=\\sum_{k=1}^{n}f(k)-\\int_1^{n+1}f(x)\\,dx$.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו שהסדרה $(a_n)_{n=1}^{\\infty}$ היא מונוטונית. האם היא סדרה עולה או יורדת?',
            },
            {
              id: 'ב',
              text: 'הוכיחו שהסדרה $(b_n)_{n=1}^{\\infty}$ היא מונוטונית. האם היא סדרה עולה או יורדת?',
            },
            { id: 'ג', text: 'הוכיחו שהסדרה $(a_n)_{n=1}^{\\infty}$ מתכנסת.' },
          ],
        },
      },
      {
        id: 'א4',
        number: 4,
        topics: ['taylor'],
        points: 20,
        summary:
          '$a_k>-1$: א. $\\sum a_k^2$ ו-$\\sum a_k$ מתכנסים ⟹ $\\sum\\log(1+a_k)$ מתכנס · ב. $\\sum a_k^2$ ו-$\\sum\\log(1+a_k)$ מתכנסים ⟹ $\\sum a_k$ מתכנס · ג. דוגמה: $\\sum b_k$ מתכנס ו-$\\sum b_k^2$ מתבדר',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'series_pos',
            points: 7,
            summary: '$\\sum a_k^2$ ו-$\\sum a_k$ מתכנסים ⟹ $\\sum\\log(1+a_k)$ מתכנס',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'series_pos',
            points: 7,
            summary: '$\\sum a_k^2$ ו-$\\sum\\log(1+a_k)$ מתכנסים ⟹ $\\sum a_k$ מתכנס',
          },
          {
            id: 'ג',
            type: 'counterexample',
            topic: 'series_pos',
            points: 6,
            summary: 'דוגמה: $\\sum b_k$ מתכנס ו-$\\sum b_k^2$ מתבדר',
          },
        ],
        wording: {
          text: 'תהא $(a_k)_{k=1}^{\\infty}$ סדרה כך שלכל $k$ מתקיים $a_k>-1$.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו שאם הטור $\\sum_{k=1}^{\\infty}a_k^2$ מתכנס והטור $\\sum_{k=1}^{\\infty}a_k$ מתכנס, אז הטור $\\sum_{k=1}^{\\infty}\\log(1+a_k)$ מתכנס.',
            },
            {
              id: 'ב',
              text: 'הוכיחו שאם הטור $\\sum_{k=1}^{\\infty}a_k^2$ מתכנס והטור $\\sum_{k=1}^{\\infty}\\log(1+a_k)$ מתכנס, אז הטור $\\sum_{k=1}^{\\infty}a_k$ מתכנס.',
            },
            {
              id: 'ג',
              text: 'תנו דוגמה לסדרה $(b_k)_{k=1}^{\\infty}$ כך שהטור $\\sum_{k=1}^{\\infty}b_k$ מתכנס ואילו הטור $\\sum_{k=1}^{\\infty}b_k^2$ מתבדר.',
            },
          ],
        },
      },
      {
        id: 'ב5',
        number: 5,
        points: 20,
        summary:
          'א. $I_n=\\int_0^x\\frac{dt}{(1+t^2)^n}$: $I_{n+1}=\\frac{2n-1}{2n}I_n+\\frac1{2n}\\frac x{(1+x^2)^n}$ · ב. מצאו $R$ רציונלית ו-$a,b$ עם $\\int_1^2\\frac{4^x+1}{2^x+1}=\\int_a^bR$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'integration_techniques',
            points: 10,
            summary:
              '$I_n=\\int_0^x\\frac{dt}{(1+t^2)^n}$: $I_{n+1}=\\frac{2n-1}{2n}I_n+\\frac1{2n}\\frac x{(1+x^2)^n}$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'integration_techniques',
            points: 10,
            summary: 'מצאו $R$ רציונלית ו-$a,b$ עם $\\int_1^2\\frac{4^x+1}{2^x+1}=\\int_a^bR$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $x\\in\\mathbb{R}$. נגדיר $I_n=\\int_0^x\\frac{1}{(1+t^2)^n}\\,dt$. הוכיחו ש-$I_{n+1}=\\frac{2n-1}{2n}I_n+\\frac{1}{2n}\\frac{x}{(1+x^2)^n}$. הצעה: העזרו בזהות $\\frac{1}{(1+t^2)^n}=\\frac{1+t^2-t^2}{(1+t^2)^n}$.',
            },
            {
              id: 'ב',
              text: 'מצאו פונקציה רציונלית $R(x)$ ו-$a,b\\in\\mathbb{R}$ כך ש-$\\int_1^2\\frac{4^x+1}{2^x+1}\\,dx=\\int_a^bR(x)\\,dx$. אין צורך לחשב את האינטגרל של הפונקציה הרציונלית שמצאתם.',
            },
          ],
        },
      },
      {
        id: 'ב6',
        number: 6,
        points: 20,
        summary:
          'א. הגדירו פונקציה קמורה · ב. נסחו את טענת שיפועי המיתרים · ג. $f$ קמורה ו-$\\lim_{x\\to\\infty}f$ קיים ⟹ $f$ יורדת',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'derivatives',
            points: 5,
            summary: 'הגדירו פונקציה קמורה',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'derivatives',
            points: 5,
            summary: 'נסחו את טענת שיפועי המיתרים',
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'derivatives',
            points: 10,
            summary: '$f$ קמורה ו-$\\lim_{x\\to\\infty}f$ קיים ⟹ $f$ יורדת',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהא $D\\subseteq\\mathbb{R}$ קטע או קרן או ישר. הגדירו: הפונקציה $f:D\\to\\mathbb{R}$ קמורה ב-$D$.',
            },
            { id: 'ב', text: 'נסחו טענה המשווה בין שיפועי מיתרים בגרף של פונקציה קמורה.' },
            {
              id: 'ג',
              text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ פונקציה קמורה. נניח שהגבול $\\lim_{x\\to\\infty}f(x)$ קיים. הוכיחו ש-$f$ פונקציה מונוטונית יורדת (תוכלו להיעזר ב-(ב)).',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2024s_ב_I',
    source: '80132_2024_2_2_1',
    year: 2024,
    moed: 'ב',
    semester: 'spring',
    date: '12.09.24',
    lecturers: ['ד"ר איב גודין'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל השאלות',
        points: 100,
        from: ['1', '2', '3', '4', '5'],
        note: "ענו על כל 5 השאלות — 20 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'proof_theorem',
        topic: 'series_basic',
        points: 20,
        summary: '$\\sum a_n$ מתכנס בהחלט ⟹ מתכנס',
        wording: {
          text: 'תהי $(a_n)_{n=1}^{\\infty}$ סדרה של מספרים ממשיים. הוכיחו שאם הטור $\\sum_n a_n$ מתכנס בהחלט, אזי $\\sum_n a_n$ מתכנס.',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'counterexample',
        topic: 'derivatives',
        points: 20,
        summary:
          "$f$ גזירה ב-$(a,b)$, $x_0\\in(a,b)$: הוכיחו/הפריכו — יש $x_n\\to x_0$, $x_n\\ne x_0$, עם $f'(x_n)\\to f'(x_0)$",
        wording: {
          text: "יהיו $a,b,x_0\\in\\mathbb{R}$ כך ש-$a<x_0<b$, ותהי $f$ פונקציה גזירה ב-$(a,b)$.\nהוכיחו או הפריכו: קיימת סדרה $(x_n)_{n=1}^{\\infty}$ המקיימת את שלושת התנאים הבאים $(i)$, $(ii)$, $(iii)$:\n$(i)$ $a<x_n<b$ לכל $n\\in\\mathbb{N}$; $(ii)$ $x_n\\neq x_0$ לכל $n\\in\\mathbb{N}$; $(iii)$ $\\lim_{n\\to\\infty}x_n=x_0$,\nכך ש-$\\lim_{n\\to\\infty}f'(x_n)=f'(x_0)$.",
        },
      },
      {
        id: '3',
        number: 3,
        points: 20,
        summary:
          'א. $\\frac1{\\ln t}-\\frac1{t-1}$ ניתנת להמשכה רציפה מימין ב-1 · ב. $\\lim_{x\\to1^+}\\int_x^{x^2}\\frac{dt}{\\ln t}$ קיים; חשבו',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'ftoc',
            summary: '$\\frac1{\\ln t}-\\frac1{t-1}$ ניתנת להמשכה רציפה מימין ב-1',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'ftoc',
            summary: '$\\lim_{x\\to1^+}\\int_x^{x^2}\\frac{dt}{\\ln t}$ קיים; חשבו',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'הוכיחו ש-$f:(1,\\infty)\\to\\mathbb{R}$ המוגדרת על ידי $f(t)=\\frac{1}{\\ln(t)}-\\frac{1}{t-1}$ בעלת המשכה רציפה מימין ב-$t_0=1$.',
            },
            {
              id: 'ב',
              text: "הסיקו מסעיף א' שהגבול $\\lim_{x\\to1^+}\\left(\\int_x^{x^2}\\frac{1}{\\ln(t)}\\,dt\\right)$ קיים במובן הצר וחשבו את ערכו. (מאוד מומלץ לא לנסות לחשב ביטוי מפורש ללא סימן האינטגרל ל-$\\int\\frac{1}{\\ln(t)}\\,dt$)",
            },
          ],
        },
      },
      {
        id: '4',
        number: 4,
        type: 'counterexample',
        topic: 'limsup',
        topics: ['series_pos'],
        points: 20,
        summary: '$a_n\\ge0$: הוכיחו/הפריכו — $\\limsup na_n=\\infty$ ⟹ $\\sum a_n$ מתבדר',
        wording: {
          text: 'תהי $(a_n)_{n=1}^{\\infty}$ סדרה של מספרים ממשיים אי-שליליים.\nהוכיחו או הפריכו: אם $\\limsup_{n\\to\\infty}(n\\,a_n)=\\infty$, אז הטור $\\sum_n a_n$ מתבדר.',
        },
      },
      {
        id: '5',
        number: 5,
        topics: ['improper_int'],
        points: 20,
        summary:
          'א. $\\int\\frac1{x^2}\\ln(x^2+x)dx$ · ב. $\\int_1^\\infty\\frac1{x^2}\\ln(x^2+x)dx$ מתכנס; חשבו',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'integration_techniques',
            summary: '$\\int\\frac1{x^2}\\ln(x^2+x)dx$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'improper_int',
            summary: '$\\int_1^\\infty\\frac1{x^2}\\ln(x^2+x)dx$ מתכנס; חשבו',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'חשבו ביטוי מפורש ללא סימן האינטגרל ל-$\\int\\frac{1}{x^2}\\ln(x^2+x)\\,dx$.',
            },
            {
              id: 'ב',
              text: "הסיקו מסעיף א' שהאינטגרל הלא אמיתי $\\int_1^{\\infty}\\frac{1}{x^2}\\ln(x^2+x)\\,dx$ מתכנס וחשבו את ערכו.",
            },
          ],
        },
      },
    ],
  },
  {
    code: '2025w_א_I',
    source: '80132_2025_1_1_1',
    year: 2025,
    moed: 'א',
    semester: 'winter',
    date: '11.02.25',
    lecturers: ['יונתן ברויאר'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל השאלות',
        points: 100,
        choose: 4,
        from: ['1', '2', '3', '4', '5'],
        note: "ענו על 4 מתוך 5 — 25 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        topics: ['riemann_int'],
        points: 25,
        summary:
          'א. $f$ רציפה על $[0,\\infty)$ ו-$\\lim f$ קיים ⟹ רציפה במ"ש · ב. $g$ אינטגרבילית, $|f(x)-f(y)|\\le C|g(x)-g(y)|$ ⟹ $f$ חסומה, $\\sup-\\inf$ של $f$ $\\le C(\\sup-\\inf)$ של $g$ בכל קטע, ולכן $f$ אינטגרבילית',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'uniform_continuity',
            summary: '$f$ רציפה על $[0,\\infty)$ ו-$\\lim f$ קיים ⟹ רציפה במ"ש',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'riemann_int',
            summary:
              '$g$ אינטגרבילית, $|f(x)-f(y)|\\le C|g(x)-g(y)|$ ⟹ $f$ חסומה, $\\sup-\\inf$ של $f$ $\\le C(\\sup-\\inf)$ של $g$ בכל קטע, ולכן $f$ אינטגרבילית',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $f:[0,\\infty)\\to\\mathbb{R}$ פונקציה רציפה. נניח שהגבול $\\lim_{x\\to\\infty}f(x)$ קיים (במובן הצר). הוכיחו ש-$f$ רציפה במידה שווה.',
            },
            {
              id: 'ב',
              text: 'תהי $g:[a,b]\\to\\mathbb{R}$ פונקציה אינטגרבילית (בפרט חסומה) ותהי $f:[a,b]\\to\\mathbb{R}$ פונקציה כך שקיים $C>0$ כך שלכל $x,y\\in[a,b]$: $|f(x)-f(y)|\\le C|g(x)-g(y)|$. הראו ש-$f$ חסומה. הראו בנוסף שלכל קטע $[\\alpha,\\beta]\\subseteq[a,b]$: $\\sup_{x\\in[\\alpha,\\beta]}f(x)-\\inf_{x\\in[\\alpha,\\beta]}f(x)\\le C\\left(\\sup_{x\\in[\\alpha,\\beta]}g(x)-\\inf_{x\\in[\\alpha,\\beta]}g(x)\\right)$ והסיקו ש-$f$ אינטגרבילית בקטע $[a,b]$.',
            },
          ],
        },
      },
      {
        id: '2',
        number: 2,
        topics: ['series_pos'],
        points: 25,
        summary:
          "א. $f$ גזירה, $f(a)\\ne f(b)$, $f'_+(a)<0<f'_-(b)$ ⟹ יש $c$ עם $(f(a)-f(c))(f(b)-f(c))=0$ · ב. $\\sum\\frac1{n\\ln^\\alpha n}$ מתכנס אם $\\alpha>1$",
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'derivatives',
            summary:
              "$f$ גזירה, $f(a)\\ne f(b)$, $f'_+(a)<0<f'_-(b)$ ⟹ יש $c$ עם $(f(a)-f(c))(f(b)-f(c))=0$",
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'series_pos',
            summary: '$\\sum\\frac1{n\\ln^\\alpha n}$ מתכנס אם $\\alpha>1$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: "תהי $f:[a,b]\\to\\mathbb{R}$ פונקציה גזירה (כלומר גזירה בקטע הפתוח וגזירה מימין ומשמאל בנקודות הקצה בהתאמה). נניח ש-$f(a)\\neq f(b)$ וש-$f'_+(a)<0<f'_-(b)$. הראו שיש נקודה $c\\in(a,b)$ כך שמתקיים $(f(a)-f(c))(f(b)-f(c))=0$.",
            },
            {
              id: 'ב',
              text: 'הראו כי הטור $\\sum_{n=2}^{\\infty}\\frac{1}{n\\ln^{\\alpha}n}$ מתכנס אם $\\alpha>1$.',
            },
          ],
        },
      },
      {
        id: '3',
        number: 3,
        topics: ['func_sequences'],
        points: 25,
        summary:
          'א. $f\'\\to0$ ⟹ יש $M$ עם $|f(x+1)-f(x)|<\\frac12$ ל-$x>M$ · ב. $f_n\\to f$ במ"ש ו-$\\lim_{x\\to x_0}f_n=L$ לכל $n$ ⟹ $\\lim_{x\\to x_0}f=L$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'derivatives',
            summary: "$f'\\to0$ ⟹ יש $M$ עם $|f(x+1)-f(x)|<\\frac12$ ל-$x>M$",
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'func_sequences',
            summary: '$f_n\\to f$ במ"ש ו-$\\lim_{x\\to x_0}f_n=L$ לכל $n$ ⟹ $\\lim_{x\\to x_0}f=L$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: "תהי $f:\\mathbb{R}\\to\\mathbb{R}$ פונקציה גזירה ונניח ש-$\\lim_{x\\to\\infty}f'(x)=0$. הראו שקיים $M\\in\\mathbb{R}$ כך שלכל $x>M$ מתקיים $|f(x+1)-f(x)|<1/2$.",
            },
            {
              id: 'ב',
              text: 'יהי $I\\subseteq\\mathbb{R}$ ותהי $x_0\\in I$ נקודה פנימית (כלומר יש $\\delta>0$ כך ש-$(x_0-\\delta,x_0+\\delta)\\subseteq I$). תהי $(f_n)_{n=1}^{\\infty}$ סדרת פונקציות המוגדרות ב-$I$. נניח שקיים $L\\in\\mathbb{R}$ כך שלכל $n\\in\\mathbb{N}$, $\\lim_{x\\to x_0}f_n(x)=L$. הראו שאם הסדרה $(f_n)_n$ מתכנסת במידה שווה לפונקציה $f:I\\to\\mathbb{R}$ אז $\\lim_{x\\to x_0}f(x)=L$.',
            },
          ],
        },
      },
      {
        id: '4',
        number: 4,
        topics: ['power_series'],
        points: 25,
        summary:
          'א. $\\lim\\sum_{k=1}^n\\frac n{k^2+n^2}$ · ב. $(2^na_n)$ חסומה ⟹ $\\sum a_nx^n$ מתכנס בהחלט ובמ"ש ב-$[-r,r]$ לכל $r<2$',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'riemann_sums',
            summary: '$\\lim\\sum_{k=1}^n\\frac n{k^2+n^2}$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'power_series',
            summary: '$(2^na_n)$ חסומה ⟹ $\\sum a_nx^n$ מתכנס בהחלט ובמ"ש ב-$[-r,r]$ לכל $r<2$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'חשבו את $\\lim_{n\\to\\infty}\\sum_{k=1}^{n}\\frac{n}{k^2+n^2}$ (הוכיחו את תשובתכם).',
            },
            {
              id: 'ב',
              text: 'תהי $(a_n)_{n=0}^{\\infty}$ סדרת מספרים ונניח שהסדרה $(2^na_n)_{n=0}^{\\infty}$ היא סדרה חסומה. הראו שלכל $r\\in[0,2)$ הטור $\\sum_{n=0}^{\\infty}a_nx^n$ מתכנס בהחלט ובמידה שווה ב-$[-r,r]$.',
            },
          ],
        },
      },
      {
        id: '5',
        number: 5,
        topics: ['taylor'],
        points: 25,
        summary:
          'א. $f\\ge0$ יורדת, $\\int_1^\\infty f$ מתכנס ⟹ לכל $\\varepsilon$ יש $N$ עם $\\sum_{j=n}^{n+k}f(j+x)\\le\\varepsilon$ · ב. $P,Q$ פולינומים ממעלה $n$, $\\frac{P-Q}{(x-a)^n}\\to0$ ⟹ $P=Q$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'improper_int',
            summary:
              '$f\\ge0$ יורדת, $\\int_1^\\infty f$ מתכנס ⟹ לכל $\\varepsilon$ יש $N$ עם $\\sum_{j=n}^{n+k}f(j+x)\\le\\varepsilon$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'taylor',
            summary: '$P,Q$ פולינומים ממעלה $n$, $\\frac{P-Q}{(x-a)^n}\\to0$ ⟹ $P=Q$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $f:[1,\\infty)$ פונקציה אי שלילית ומונוטונית יורדת כך שהאינטגרל הלא אמיתי $\\int_1^{\\infty}f(x)\\,dx$ מתכנס. הוכיחו כי לכל $x\\ge1$ ולכל $\\varepsilon>0$ קיים $N$ כך שלכל $n>N$, $k\\in\\mathbb{N}$ מתקיים $\\sum_{j=n}^{n+k}f(j+x)\\le\\varepsilon$.',
            },
            {
              id: 'ב',
              text: 'יהיו $P$ ו-$Q$ פולינומים ממעלה $n$. נניח כי קיים $a\\in\\mathbb{R}$ כך ש-$\\lim_{x\\to a}\\frac{P(x)-Q(x)}{(x-a)^n}=0$. הוכיחו כי $P=Q$.',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2025w_ב_I',
    source: '80132_2025_1_2_1',
    year: 2025,
    moed: 'ב',
    semester: 'winter',
    date: '06.03.25',
    lecturers: ['יונתן ברויאר'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל השאלות',
        points: 100,
        choose: 4,
        from: ['1', '2', '3', '4', '5'],
        note: "ענו על 4 מתוך 5 — 25 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        topics: ['func_sequences'],
        points: 25,
        summary:
          "א. $f'$ מונוטונית ⟹ $f'$ רציפה · ב. $f_n=n+x$ על $(0,1/n]$, 0 אחרת: גבול נקודתי? במידה שווה? $\\lim\\int_0^1f_n$",
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'derivatives',
            summary: "$f'$ מונוטונית ⟹ $f'$ רציפה",
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'func_sequences',
            summary: '$f_n=n+x$ על $(0,1/n]$, 0 אחרת: גבול נקודתי? במ"ש? $\\lim\\int_0^1f_n$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: "תהי $f:I\\to\\mathbb{R}$ פונקציה גזירה מהקטע $I\\subseteq\\mathbb{R}$ ל-$\\mathbb{R}$. הראו שאם $f'$ מונוטונית אז $f'$ רציפה.",
            },
            {
              id: 'ב',
              text: 'נגדיר את סדרת הפונקציות $f_n:[0,1]\\to\\mathbb{R}$ על ידי $f_n(x)=\\begin{cases}0 & x=0\\\\ n+x & 0<x\\le1/n\\\\ 0 & 1/n<x\\le1\\end{cases}$.',
            },
            {
              id: 'ב.i',
              text: 'האם ל-$(f_n)_n$ יש גבול נקודתי ב-$[0,1]$? האם ההתכנסות היא במידה שווה? הוכיחו את תשובותיכם.',
            },
            {
              id: 'ב.ii',
              text: 'חשבו $\\lim_{n\\to\\infty}\\int_0^1f_n(x)\\,dx$. הוכיחו את תשובתכם.',
            },
          ],
        },
      },
      {
        id: '2',
        number: 2,
        topics: ['riemann_int'],
        points: 25,
        summary:
          'א. $\\lim_{x\\to0}\\frac{2-2\\cos(x^2)}{x^2\\sin^2x}$ · ב. $\\{f>\\varepsilon\\}$ סופית ⟹ יש חלוקה עם $U(f,P)<\\varepsilon$; אינטגרבילית; חשבו $\\int_0^1f$',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'taylor',
            summary: '$\\lim_{x\\to0}\\frac{2-2\\cos(x^2)}{x^2\\sin^2x}$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'riemann_int',
            summary:
              '$\\{f>\\varepsilon\\}$ סופית ⟹ יש חלוקה עם $U(f,P)<\\varepsilon$; אינטגרבילית; חשבו $\\int_0^1f$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'חשבו את הגבול $\\lim_{x\\to0}\\frac{2-2\\cos(x^2)}{x^2(\\sin x)^2}$. הוכיחו את תשובתכם.',
            },
            {
              id: 'ב',
              text: 'תהי $f:[0,1]\\to[0,1]$ פונקציה בעלת התכונה שלכל $\\varepsilon>0$ הקבוצה $\\{x\\mid f(x)>\\varepsilon\\}$ היא סופית. הוכיחו שלכל $\\varepsilon>0$ יש חלוקה $P$ של $[0,1]$ כך ש-$U(f,P)<\\varepsilon$ והסיקו ש-$f$ אינטגרבילית. חשבו את $\\int_0^1f(x)\\,dx$.',
            },
          ],
        },
      },
      {
        id: '3',
        number: 3,
        topics: ['func_sequences'],
        points: 25,
        summary: 'א. אינטגרבילית רימן ⟹ חסומה · ב. $f_n$ חסומות, $f_n\\to f$ במ"ש ⟹ חסומות במשותף',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'riemann_int',
            summary: 'אינטגרבילית רימן ⟹ חסומה',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'func_sequences',
            summary: '$f_n$ חסומות, $f_n\\to f$ במ"ש ⟹ חסומות במשותף',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'הראו שאם $f:[a,b]\\to\\mathbb{R}$ אינטגרבילית רימן בקטע, אז $f$ חסומה שם.',
            },
            {
              id: 'ב',
              text: 'תהי $(f_n)_{n=1}^{\\infty}$ סדרת פונקציות המוגדרות על קטע $[a,b]$. נניח שלכל $n\\in\\mathbb{N}$ קיים $K_n>0$ כך שלכל $x\\in[a,b]$, $|f_n(x)|\\le K_n$. נניח בנוסף שהסדרה $(f_n)_{n=1}^{\\infty}$ מתכנסת במידה שווה לפונקציה $f:[a,b]\\to\\mathbb{R}$ בקטע $[a,b]$. הראו שקיים $M>0$ כך שלכל $n\\in\\mathbb{N}$ ולכל $x\\in[a,b]$ מתקיים $|f_n(x)|\\le M$.',
            },
          ],
        },
      },
      {
        id: '4',
        number: 4,
        topics: ['derivatives'],
        points: 25,
        summary:
          "א. טור לייבניץ: $\\sum_1^{2k}<L<\\sum_1^{2k-1}$ · ב. $f$ גזירה ב-$(a,b)$, רציפה ב-$(a,b]$, $\\lim_{x\\to b^-}f'=L$ ⟹ $f'_-(b)=L$ ו-$f'$ רציפה משמאל",
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'series_alt',
            summary: 'טור לייבניץ: $\\sum_1^{2k}<L<\\sum_1^{2k-1}$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'derivatives',
            summary:
              "$f$ גזירה ב-$(a,b)$, רציפה ב-$(a,b]$, $\\lim_{x\\to b^-}f'=L$ ⟹ $f'_-(b)=L$ ו-$f'$ רציפה משמאל",
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $(a_n)_{n=1}^{\\infty}$ סדרה כך שלכל $n$, $a_n>0$. נניח בנוסף שהסדרה $(a_n)_{n=1}^{\\infty}$ מונוטונית יורדת ומתכנסת לאפס ונתבונן בטור $\\sum_{n=1}^{\\infty}(-1)^{n+1}a_n$. הראו כי הטור מתכנס לגבול $L\\in\\mathbb{R}$ וכי לכל $k\\in\\mathbb{N}$ מתקיים $\\sum_{n=1}^{2k}(-1)^{n+1}a_n<L<\\sum_{n=1}^{2k-1}(-1)^{n+1}a_n$.',
            },
            {
              id: 'ב',
              text: "תהי $f:(a,b]\\to\\mathbb{R}$ פונקציה גזירה ב-$(a,b)$ ורציפה ב-$(a,b]$. נניח שהגבול $\\lim_{x\\to b^-}f'(x)=L$ קיים. הראו ש-$f$ גזירה משמאל בנקודה $b$ ופונקציית הנגזרת $f'$ רציפה משמאל ב-$b$.",
            },
          ],
        },
      },
      {
        id: '5',
        number: 5,
        topics: ['improper_int'],
        points: 25,
        summary:
          'א. הגדרת רציפות במ"ש; $f$ רציפה במ"ש ⟹ $f(x+1/n)\\to f$ במ"ש · ב. התכנסות: $\\int_1^\\infty\\frac{e^{1/x}}{x^2}$, $\\int_0^1\\frac{1-\\cos x}x$, $\\int_0^1\\frac{1-\\sin x}x$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'uniform_continuity',
            summary: 'הגדרת רציפות במ"ש; $f$ רציפה במ"ש ⟹ $f(x+1/n)\\to f$ במ"ש',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'improper_int',
            summary:
              'התכנסות: $\\int_1^\\infty\\frac{e^{1/x}}{x^2}$, $\\int_0^1\\frac{1-\\cos x}x$, $\\int_0^1\\frac{1-\\sin x}x$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א.i',
              text: 'הגדירו את המושג: הפונקציה $f:I\\to\\mathbb{R}$ רציפה במידה שווה ב-$I\\subseteq\\mathbb{R}$.',
            },
            {
              id: 'א.ii',
              text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ פונקציה רציפה במידה שווה ונגדיר את $g_n:\\mathbb{R}\\to\\mathbb{R}$ על ידי $g_n(x)=f(x+1/n)$. הראו שהסדרה $(g_n)_n$ מתכנסת ל-$f$ במידה שווה ב-$\\mathbb{R}$.',
            },
            {
              id: 'ב',
              text: 'קבעו האם האינטגרלים הלא אמיתיים הבאים מתכנסים או מתבדרים. הוכיחו את תשובותיכם:',
            },
            { id: 'ב.i', text: '$\\int_1^{\\infty}\\frac{e^{1/x}}{x^2}\\,dx$.' },
            { id: 'ב.ii', text: '$\\int_0^1\\frac{1-\\cos x}{x}$.' },
            { id: 'ב.iii', text: '$\\int_0^1\\frac{1-\\sin x}{x}$.' },
          ],
        },
      },
    ],
  },
  {
    code: '2025s_ב_I',
    source: '80132_2025_2_2_1',
    year: 2025,
    moed: 'ב',
    semester: 'spring',
    date: '14.08.25',
    lecturers: ["פרופ' אורי גוראל-גורביץ'", 'ד"ר איב גודין'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל השאלות',
        points: 100,
        from: ['1', '2', '3', '4', '5'],
        note: "ענו על כל 5 השאלות — 20 נק' לשאלה",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        points: 20,
        summary:
          '$a_n\\ge0$ יורדת לאפס: א. $\\sum(-1)^{n+1}a_n$ מתכנס · ב. הזנב $|r_N|\\le a_{N+1}$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'series_alt',
            summary: '$\\sum(-1)^{n+1}a_n$ מתכנס',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'series_alt',
            summary: 'הזנב $|r_N|\\le a_{N+1}$',
          },
        ],
        wording: {
          text: 'תהי $(a_n)_{n=1}^{\\infty}$ סדרה יורדת ואפסה של מספרים ממשיים אי-שליליים.',
          parts: [
            { id: 'א', text: 'הוכיחו שהטור $\\sum_n(-1)^{n+1}a_n$ מתכנס.' },
            {
              id: 'ב',
              text: 'יהי $N\\in\\mathbb{N}$ ו-$r_N=\\sum_{n=N+1}^{\\infty}(-1)^{n+1}a_n$ הסכום של טור ה-$N$-זנב של $\\sum_n(-1)^{n+1}a_n$. הוכיחו ש-$|r_N|\\leqslant a_{N+1}$.',
            },
          ],
        },
      },
      {
        id: '2',
        number: 2,
        points: 20,
        summary:
          '$f$ רציפה על $[a,b]$: א. $\\int f=\\int|f|$ ⟹ $f\\ge0$ · ב. $|\\int f|=\\int|f|$ ⟹ $f$ לא מחליפה סימן',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'riemann_int',
            summary: '$\\int f=\\int|f|$ ⟹ $f\\ge0$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'riemann_int',
            summary: '$|\\int f|=\\int|f|$ ⟹ $f$ לא מחליפה סימן',
          },
        ],
        wording: {
          text: 'יהיו $a,b\\in\\mathbb{R}$ כך ש-$a<b$ ותהי $f:[a,b]\\to\\mathbb{R}$ פונקציה רציפה ב-$[a,b]$.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו שאם $\\int_a^b f(x)\\,dx=\\int_a^b|f(x)|\\,dx$, אז $f(x)\\geqslant0$ $\\forall x\\in[a,b]$.',
            },
            {
              id: 'ב',
              text: 'הוכיחו שאם $\\left|\\int_a^b f(x)\\,dx\\right|=\\int_a^b|f(x)|\\,dx$, אז $f$ לא מחליפה סימן ב-$[a,b]$ (כלומר $f(x)\\geqslant0$ $\\forall x\\in[a,b]$ או $f(x)\\leqslant0$ $\\forall x\\in[a,b]$).',
            },
          ],
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'taylor',
        topics: ['series_pos'],
        points: 20,
        summary:
          'בעזרת פולינומי טיילור: כל $a$ עבורם $\\sum(\\frac1{\\sqrt[n]e}-\\cos\\frac a{\\sqrt n})$ מתכנס',
        wording: {
          text: 'היעזרו בפולינומי טיילור כדי למצוא את כל הערכים של $a\\in\\mathbb{R}$ עבורם הטור $\\sum_n\\left(\\frac{1}{\\sqrt[n]{e}}-\\cos\\left(\\frac{a}{\\sqrt{n}}\\right)\\right)$ מתכנס.',
        },
      },
      {
        id: '4',
        number: 4,
        points: 20,
        summary:
          'א. $f$ רציפה על $[0,\\infty)$ עם $\\lim f=L$ ⟹ רציפה במ"ש · ב. דוגמה: רציפה במ"ש בלי גבול במובן הרחב',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'uniform_continuity',
            summary: '$f$ רציפה על $[0,\\infty)$ עם $\\lim f=L$ ⟹ רציפה במ"ש',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'uniform_continuity',
            summary: 'דוגמה: רציפה במ"ש בלי גבול במובן הרחב',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $L\\in\\mathbb{R}$ ותהי $f:[0,\\infty)\\to\\mathbb{R}$ פונקציה רציפה המקיימת $\\lim_{x\\to\\infty}f(x)=L$. הוכיחו ש-$f$ רציפה במידה שווה ב-$[0,\\infty)$.',
            },
            {
              id: 'ב',
              text: 'תנו דוגמה לפונקציה רציפה $f:[0,\\infty)\\to\\mathbb{R}$ אשר רציפה במידה שווה ב-$[0,\\infty)$ אך $\\lim_{x\\to\\infty}f(x)$ לא קיים במובן הרחב.',
            },
          ],
        },
      },
      {
        id: '5',
        number: 5,
        points: 20,
        summary:
          '$g(1)=0$, $f_n=x^ng(x)$ על $[0,1]$: א. מתכנסת נקודתית; חשבו $f$ · ב. $g$ רציפה ⟹ במ"ש · ג. דוגמה עם $g$ לא רציפה שבה אין התכנסות במ"ש',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'func_sequences',
            summary: 'מתכנסת נקודתית; חשבו $f$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'func_sequences',
            summary: '$g$ רציפה ⟹ במ"ש',
          },
          {
            id: 'ג',
            type: 'counterexample',
            topic: 'func_sequences',
            summary: 'דוגמה עם $g$ לא רציפה שבה אין התכנסות במ"ש',
          },
        ],
        wording: {
          text: 'תהי $g:[0,1]\\to\\mathbb{R}$ פונקציה המקיימת $g(1)=0$.\nלכל $n\\in\\mathbb{N}$ נגדיר את הפונקציה $f_n:[0,1]\\to\\mathbb{R}$ על ידי $f_n(x)=x^n\\cdot g(x)$.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו ש-$(f_n)_{n=1}^{\\infty}$ מתכנסת נקודתית לפונקציה $f:[0,1]\\to\\mathbb{R}$. חשבו את $f$ בצורה מפורשת.',
            },
            {
              id: 'ב',
              text: 'הוכיחו שאם $g$ רציפה בקטע $[0,1]$, אז $(f_n)_{n=1}^{\\infty}$ מתכנסת במידה שווה ל-$f$ ב-$[0,1]$.',
            },
            {
              id: 'ג',
              text: 'תנו דוגמה לפונקציה $g$ המקיימת $g(1)=0$ ולא רציפה ב-$[0,1]$ כך ש-$(f_n)_{n=1}^{\\infty}$ לא מתכנסת במידה שווה ל-$f$ ב-$[0,1]$.',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2026w_א_I',
    year: 2026,
    moed: 'א',
    semester: 'winter',
    date: '02.02.26',
    duration_hours: 3,
    total_points: 102,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 26,
        choose: 1,
        from: ['א1', 'א2'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ב',
        points: 26,
        choose: 1,
        from: ['ב3', 'ב4'],
        note: 'ענו על שאלה אחת מתוך 2',
      },
      {
        name: 'פרק ג',
        points: 50,
        from: ['ג5', 'ג6', 'ג7', 'ג8', 'ג9', 'ג10', 'ג11', 'ג12', 'ג13', 'ג14'],
        note: 'סמנו את כל הפסוקים האמיתיים; פסוק שקרי מסומן = 0 על השאלה',
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        type: 'proof_theorem',
        topic: 'riemann_int',
        topics: ['riemann_sums'],
        points: 26,
        summary:
          '$f$ אינטגרבילית רימן $\\Leftrightarrow$ לכל $\\varepsilon>0$ קיים $\\delta>0$ כך ששני סכומי רימן עם חלוקות $<\\delta$ מקיימים $|S_1-S_2|<\\varepsilon$',
        wording: {
          text: 'תהי $f:[a,b]\\to\\mathbb{R}$. הוכיחו שהפונקציה $f$ היא אינטגרבילית רימן על $[a,b]$ אם ורק אם לכל $\\varepsilon>0$ קיים $\\delta>0$ כך שלכל $S_1,S_2$ שני סכומי רימן של $f$ עבור חלוקות של הקטע $[a,b]$ בעלות פרמטר קטן מ-$\\delta$ מתקיים ש-$|S_1-S_2|<\\varepsilon$.',
        },
      },
      {
        id: 'א2',
        number: 2,
        type: 'proof_theorem',
        topic: 'func_sequences',
        points: 26,
        summary: '$f_n\\to f$ במ"ש, כל $f_n$ רציפה ב-$x_0$ ⟹ $f$ רציפה ב-$x_0$',
        wording: {
          text: 'יהיו $a,b\\in\\mathbb{R}$ כך ש-$a<b$ ותהי $(f_n)_{n=1}^{\\infty}$ סדרת פונקציות על $[a,b]$ המתכנסת במידה שווה על $[a,b]$ לפונקציה גבולית $f$. נניח שעבור נקודה כלשהי $x_0\\in[a,b]$ מתקיים שלכל $n$ טבעי, $f_n$ רציפה ב-$x_0$. הוכיחו שגם $f$ רציפה ב-$x_0$.',
        },
      },
      {
        id: 'ב3',
        number: 3,
        type: 'proof_short',
        topic: 'series_pos',
        points: 26,
        summary:
          'א. $a_n\\searrow 0$, $\\sum a_n$ מתכנס ⟹ $\\sum a_n^p$ מתכנס לכל $p\\in\\mathbb{N}$ · ב. $\\sum\\sqrt[3]{a_n a_{n+1} a_{n+2}}$ מתכנס',
        wording: {
          text: 'תהי $(a_n)_{n=1}^{\\infty}$ סדרה מונוטונית יורדת של מספרים אי-שליליים.',
          parts: [
            {
              id: 'א',
              text: '(13 נקודות) הוכיחו שאם הטור $\\sum_{n=1}^{\\infty}a_n$ מתכנס, אז לכל $p\\in\\mathbb{N}$ גם הטור $\\sum_{n=1}^{\\infty}a_n^p$ מתכנס.',
            },
            {
              id: 'ב',
              text: '(13 נקודות) הוכיחו שאם הטור $\\sum_{n=1}^{\\infty}\\sqrt[3]{a_na_{n+1}a_{n+2}}$ מתכנס, אז גם הטור $\\sum_{n=1}^{\\infty}a_n$ מתכנס.',
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        type: 'proof_short',
        topic: 'improper_int',
        topics: ['riemann_int'],
        points: 26,
        summary:
          'א. $f(x)=1/x-1/\\sin(x)$ אינטגרבילית רימן ב-$[0,1]$ · ב. $\\int_1^\\infty(1/x-\\sin(1/x))dx$ מתכנס',
        wording: {
          text: '',
          parts: [
            {
              id: 'א',
              text: '(13 נקודות) הוכיחו שהפונקציה $f:[0,1]\\to\\mathbb{R}$ המוגדרת על ידי $f(x)=\\frac{1}{x}-\\frac{1}{\\sin(x)}$ עבור $0<x\\le1$ ו-$f(0)=0$ היא אינטגרבילית רימן בקטע $[0,1]$.',
            },
            {
              id: 'ב',
              text: '(13 נקודות) הוכיחו שהאינטגרל $\\int_1^{\\infty}\\left(\\frac{1}{x}-\\sin\\left(\\frac{1}{x}\\right)\\right)dx$ מתכנס.',
            },
          ],
        },
      },
      {
        id: 'ג5',
        number: 5,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 5,
        summary:
          '$\\int_0^\\infty x^\\alpha\\cos(x^\\beta)dx$ — מתכנס $\\alpha>-1$? מתבדר $\\alpha\\leq -1$? מתכנס $\\alpha>-|\\beta|-1$? מתבדר $\\alpha\\leq -|\\beta|-1$?',
        wording: {
          text: 'יהיו $\\alpha,\\beta\\in\\mathbb{R}$, אזי האינטגרל $\\int_0^{\\infty}x^{\\alpha}\\cos\\left(x^{\\beta}\\right)dx$',
          parts: [
            { id: 'א', text: 'מתכנס אם $\\alpha>-1$.' },
            { id: 'ב', text: 'מתבדר אם $\\alpha\\le-1$.' },
            { id: 'ג', text: 'מתכנס אם $\\alpha>-|\\beta|-1$.' },
            { id: 'ד', text: 'מתבדר אם $\\alpha\\le-|\\beta|-1$.' },
          ],
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 5,
        summary:
          '$f\\in R[a,b]$ לכל $[a,b]$, $\\int_1^\\infty f$ מתכנס — $\\int f\\cdot\\sin$? $\\sum f(n^p)$? $\\int f^p$? $\\int f(x^2)$?',
        wording: {
          text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ פונקציה המקיימת $f\\in R[a,b]$ לכל $[a,b]\\subset\\mathbb{R}$ וכן שהאינטגרל $\\int_1^{\\infty}f(x)\\,dx$ מתכנס. אז בהכרח:',
          parts: [
            { id: 'א', text: 'האינטגרל $\\int_1^{\\infty}f(x)\\sin(x)\\,dx$ מתכנס.' },
            {
              id: 'ב',
              text: 'קיים $p\\in\\mathbb{N}$ כך שהטור $\\sum_{n=1}^{\\infty}f(n^p)$ מתכנס.',
            },
            {
              id: 'ג',
              text: 'אם $f$ חיובית וחסומה אז לכל $p>1$ האינטגרל $\\int_1^{\\infty}(f(x))^p\\,dx$ מתכנס.',
            },
            { id: 'ד', text: 'אם $f$ רציפה אז האינטגרל $\\int_1^{\\infty}f(x^2)\\,dx$ מתכנס.' },
          ],
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'compute',
        closed: 'multi',
        topic: 'integration_techniques',
        points: 5,
        summary: 'ערכו של $\\int_0^\\pi\\sin^5(t)\\,dt$',
        wording: {
          text: 'ערכו של האינטגרל $\\int_0^{\\pi}(\\sin(t))^5\\,dt$ הוא',
          parts: [
            { id: 'א', text: '$\\frac{10}{9}$' },
            { id: 'ב', text: '$\\frac{8}{9}$' },
            { id: 'ג', text: '$\\frac{16}{15}$' },
            { id: 'ד', text: '$\\frac{14}{18}$' },
          ],
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'compute',
        closed: 'multi',
        topic: 'ftoc',
        topics: ['lhopital'],
        points: 5,
        summary: '$\\lim_{x\\downarrow 0} x^{-3/2}\\int_0^{\\sqrt{x}}\\sin(t)\\cos(t^2)\\,dt$',
        wording: {
          text: 'ערכו של הגבול $\\lim_{x\\downarrow0}x^{-3/2}\\int_0^{\\sqrt{x}}\\sin(t)\\cos(t^2)\\,dt$ הוא',
          parts: [
            { id: 'א', text: '$\\frac{1}{3}$' },
            { id: 'ב', text: '$\\frac{1}{2}$' },
            { id: 'ג', text: '$1$' },
            { id: 'ד', text: '$\\infty$' },
          ],
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        closed: 'multi',
        topic: 'riemann_int',
        topics: ['countable_sums'],
        points: 5,
        summary:
          'פונקציית רימן $f(p/q)=1/q$: אינטגרבילית $\\int=0$? $\\sum f$ סופי? אינסופי? $\\sum f^3$ סופי?',
        wording: {
          text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ פונקציית רימן: $f(x)=\\frac{1}{q}$ אם $x=\\frac{p}{q}\\in\\mathbb{Q}$ שבר מצומצם, ו-$f(x)=0$ אם $x\\notin\\mathbb{Q}$. אזי:',
          parts: [
            { id: 'א', text: '$f$ אינטגרבילית רימן על $[0,1]$ ומתקיים $\\int_0^1f\\,dx=0$.' },
            { id: 'ב', text: '$0<\\sum_{x\\in[0,1]}f(x)<\\infty$.' },
            { id: 'ג', text: '$\\sum_{x\\in[0,1]}f(x)=\\infty$.' },
            { id: 'ד', text: '$0<\\sum_{x\\in[0,1]}(f(x))^3<\\infty$.' },
          ],
        },
      },
      {
        id: 'ג10',
        number: 10,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_alt',
        points: 5,
        summary:
          '$\\sum a_n$ — בהחלט/בתנאי ⟹ $\\sum a_n/n$ מתכנס? $\\liminf\\geq 0$? $\\limsup<\\infty$?',
        wording: {
          text: 'יהי $\\sum_{n=1}^{\\infty}a_n$ טור מספרים. אז בהכרח:',
          parts: [
            {
              id: 'א',
              text: 'אם $\\sum_{n=1}^{\\infty}a_n$ מתכנס בהחלט אז $\\sum_{n=1}^{\\infty}\\frac{a_n}{n}$ מתכנס.',
            },
            {
              id: 'ב',
              text: 'אם $\\sum_{n=1}^{\\infty}a_n$ מתכנס אז $\\sum_{n=1}^{\\infty}\\frac{a_n}{n}$ מתכנס.',
            },
            {
              id: 'ג',
              text: 'אם $\\sum_{n=1}^{\\infty}\\frac{a_n}{n}$ מתכנס אז $\\liminf_{n\\to\\infty}a_n\\le0$.',
            },
            {
              id: 'ד',
              text: 'אם $\\sum_{n=1}^{\\infty}\\frac{a_n}{n}$ מתכנס אז $\\limsup_{n\\to\\infty}a_n<\\infty$.',
            },
          ],
        },
      },
      {
        id: 'ג11',
        number: 11,
        type: 'counterexample',
        closed: 'multi',
        topic: 'limsup',
        points: 5,
        summary:
          '$\\limsup\\leq M \\Rightarrow \\exists N\\forall n>N\\; a_n\\leq M$? $\\exists N\\forall n>N\\; a_n<M \\Rightarrow \\limsup<M$? $\\limsup>M \\Rightarrow \\forall N\\exists n>N\\; a_n>M$?',
        wording: {
          text: 'תהי $(a_n)_{n=1}^{\\infty}$ סדרה חסומה ויהי $M\\in\\mathbb{R}$, אזי מתקיים:',
          parts: [
            {
              id: 'א',
              text: '$\\limsup_{n\\to\\infty}a_n\\le M\\Rightarrow(\\exists N\\in\\mathbb{N}\\ \\forall n>N\\ \\ a_n\\le M)$',
            },
            {
              id: 'ב',
              text: '$(\\exists N\\in\\mathbb{N}\\ \\forall n>N\\ \\ a_n<M)\\Rightarrow\\limsup_{n\\to\\infty}a_n<M$',
            },
            {
              id: 'ג',
              text: '$\\limsup_{n\\to\\infty}a_n>M\\Rightarrow(\\forall N\\in\\mathbb{N}\\ \\exists n>N\\ \\ a_n>M)$',
            },
            {
              id: 'ד',
              text: '$(\\forall N\\in\\mathbb{N}\\ \\exists n>N\\ \\ a_n>M)\\Rightarrow\\limsup_{n\\to\\infty}a_n\\ge M$',
            },
          ],
        },
      },
      {
        id: 'ג12',
        number: 12,
        type: 'counterexample',
        closed: 'multi',
        topic: 'power_series',
        points: 5,
        summary:
          '$\\sum a_n x^n$, $R>0$ — ב-$[-R,R]$ ⟹ $\\sum(n+1)a_{n+1}x^n$? ⟹ $\\sum|a_n|R^n$? ⟹ $\\sum a_n x^{n+1}/(n+1)$? $\\sum a_n R^n$ ⟹ בהחלט ב-$(-R,R)$?',
        wording: {
          text: 'יהי $\\sum_{n=0}^{\\infty}a_nx^n$ טור חזקות ויהי $R>0$. אז בהכרח:',
          parts: [
            {
              id: 'א',
              text: 'אם $\\sum_{n=0}^{\\infty}a_nx^n$ מתכנס ב-$[-R,R]$ אז טור החזקות $\\sum_{n=0}^{\\infty}(n+1)a_{n+1}x^n$ מתכנס ב-$[-R,R]$.',
            },
            {
              id: 'ב',
              text: 'אם $\\sum_{n=0}^{\\infty}a_nx^n$ מתכנס ב-$[-R,R]$ אז הטור $\\sum_{n=0}^{\\infty}a_nR^n$ מתכנס בהחלט.',
            },
            {
              id: 'ג',
              text: 'אם $\\sum_{n=0}^{\\infty}a_nx^n$ מתכנס ב-$[-R,R]$ אז טור החזקות $\\sum_{n=0}^{\\infty}a_n\\frac{x^{n+1}}{n+1}$ מתכנס ב-$[-R,R]$.',
            },
            {
              id: 'ד',
              text: 'אם $\\sum_{n=0}^{\\infty}a_nR^n$ מתכנס אז טור החזקות $\\sum_{n=0}^{\\infty}a_nx^n$ מתכנס בהחלט ב-$(-R,R)$.',
            },
          ],
        },
      },
      {
        id: 'ג13',
        number: 13,
        type: 'counterexample',
        closed: 'multi',
        topic: 'func_series',
        points: 5,
        summary:
          '$\\sum u_n(x)$ נגזרות רציפות על $[a,b]$: $\\sum u_n(a)$ מתכנס $+\\sum u\'_n$ מ"ש ⟹ $\\sum u_n$ מ"ש?',
        wording: {
          text: 'יהי $\\sum_{n=1}^{\\infty}u_n(x)$ טור פונקציות בעלות נגזרות רציפות על קטע סגור $[a,b]$. אז בהכרח:',
          parts: [
            {
              id: 'א',
              text: "אם טור המספרים $\\sum_{n=1}^{\\infty}u_n(a)$ מתכנס וטור הנגזרות $\\sum_{n=1}^{\\infty}u_n'(x)$ מתכנס במידה שווה על $[a,b]$, אז $\\sum_{n=1}^{\\infty}u_n(x)$ מתכנס במידה שווה על $[a,b]$.",
            },
            {
              id: 'ב',
              text: "אם טור המספרים $\\sum_{n=1}^{\\infty}u_n(a)$ מתבדר, אז $\\sum_{n=1}^{\\infty}u_n'(x)$ לא מתכנס במידה שווה על $[a,b]$.",
            },
            {
              id: 'ג',
              text: "אם הטור $\\sum_{n=1}^{\\infty}u_n(x)$ מתכנס במידה שווה על $[a,b]$, אז $\\sum_{n=1}^{\\infty}u_n'(x)$ מתכנס נקודתית על $[a,b]$.",
            },
            {
              id: 'ד',
              text: "אם הטור $\\sum_{n=1}^{\\infty}u_n'(x)$ מתכנס במידה שווה על $[a,b]$, אז $\\sum_{n=1}^{\\infty}u_n(x)$ מתכנס נקודתית על $[a,b]$.",
            },
          ],
        },
      },
      {
        id: 'ג14',
        number: 14,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 5,
        summary:
          '$f(x)=\\sqrt{1/x}\\cdot\\sin(x+1/x)$: $\\int_1^\\infty$ מתכנס? $\\int_0^1$ מתכנס? מתבדרים?',
        wording: {
          text: 'תהי $f:(0,\\infty)\\to\\mathbb{R}$ המוגדרת על ידי $f(x)=\\frac{1}{\\sqrt{x}}\\sin\\left(x+\\frac{1}{x}\\right)$. אזי מתקיים:',
          parts: [
            { id: 'א', text: '$\\int_1^{\\infty}f(x)\\,dx$ מתכנס.' },
            { id: 'ב', text: '$\\int_1^{\\infty}f(x)\\,dx$ מתבדר.' },
            { id: 'ג', text: '$\\int_0^{1}f(x)\\,dx$ מתכנס.' },
            { id: 'ד', text: '$\\int_0^{1}f(x)\\,dx$ מתבדר.' },
          ],
        },
      },
    ],
    lecturers: ["פרופ' י. לסט"],
  },
  {
    code: '2026w_ב_I',
    year: 2026,
    moed: 'ב',
    semester: 'winter',
    date: '01.03.26',
    duration_hours: 3,
    total_points: 102,
    verified: true,
    parts: [
      { name: 'פרק א', points: 26, choose: 1, from: ['א1', 'א2'], note: 'ענו על שאלה אחת מתוך 2' },
      { name: 'פרק ב', points: 26, choose: 1, from: ['ב3', 'ב4'], note: 'ענו על שאלה אחת מתוך 2' },
      {
        name: 'פרק ג',
        points: 50,
        from: ['ג5', 'ג6', 'ג7', 'ג8', 'ג9', 'ג10', 'ג11', 'ג12', 'ג13', 'ג14'],
        note: 'סמנו את כל הפסוקים האמיתיים; פסוק שקרי מסומן = 0 על השאלה',
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        type: 'proof_theorem',
        topic: 'series_product',
        points: 26,
        summary:
          '$\\sum a_n\\to A$, $\\sum b_n\\to B$ בהחלט ⟹ כל סידור של $a_jb_k$ מתכנס בהחלט ל-$A\\cdot B$',
        wording: {
          text: 'יהיו $\\sum_{n=1}^{\\infty}a_n$ ו-$\\sum_{n=1}^{\\infty}b_n$ שני טורים המתכנסים בהחלט ל-$A$ ו-$B$ בהתאמה. הוכיחו שכל טור המורכב מכל המכפלות $a_jb_k$ מסודרות בסדר כלשהו הוא טור מתכנס בהחלט שסכומו שווה למכפלה $A\\cdot B$.',
        },
      },
      {
        id: 'א2',
        number: 2,
        points: 26,
        summary:
          'א. מונוטונית על $[a,b]$ ⟹ אינטגרבילית רימן · ב. רציפה על $[a,b]$ ⟹ אינטגרבילית רימן',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'riemann_int',
            points: 13,
            summary: 'מונוטונית על $[a,b]$ ⟹ אינטגרבילית רימן',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'riemann_int',
            points: 13,
            summary: 'רציפה על $[a,b]$ ⟹ אינטגרבילית רימן',
          },
        ],
        wording: {
          text: '',
          parts: [
            {
              id: 'א',
              text: '(13 נקודות) הוכיחו שפונקציה מונוטונית על קטע סגור $[a,b]$ היא אינטגרבילית רימן על $[a,b]$.',
            },
            {
              id: 'ב',
              text: '(13 נקודות) הוכיחו שפונקציה רציפה על קטע סגור $[a,b]$ היא אינטגרבילית רימן על $[a,b]$.',
            },
          ],
        },
      },
      {
        id: 'ב3',
        number: 3,
        points: 26,
        summary:
          '$a_n>0$. א. $\\sum a_n$ מתכנס ⟹ $\\sum\\cos(a_n)$ מתבדר · ב. $a_2\\le a_1$, $a_na_{n+2}<a_{n+1}^2$ ⟹ $\\sum a_n$ מתכנס',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'series_basic',
            points: 13,
            summary: '$\\sum a_n$ מתכנס ⟹ $\\sum\\cos(a_n)$ מתבדר',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'series_pos',
            points: 13,
            summary: '$a_2\\le a_1$, $a_na_{n+2}<a_{n+1}^2$ ⟹ $\\sum a_n$ מתכנס',
          },
        ],
        wording: {
          text: 'תהי $(a_n)_{n=1}^{\\infty}$ סדרת מספרים חיוביים.',
          parts: [
            {
              id: 'א',
              text: '(13 נקודות) הוכיחו שאם הטור $\\sum_{n=1}^{\\infty}a_n$ מתכנס, אז הטור $\\sum_{n=1}^{\\infty}\\cos(a_n)$ מתבדר.',
            },
            {
              id: 'ב',
              text: '(13 נקודות) הוכיחו שאם $a_2\\le a_1$ וגם לכל $n\\in\\mathbb{N}$ מתקיים $a_na_{n+2}<a_{n+1}^2$, אז הטור $\\sum_{n=1}^{\\infty}a_n$ מתכנס.',
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 4,
        points: 26,
        summary:
          'א. $\\sum u_n$ מתכנס במידה שווה על $\\mathbb{R}$ ⟹ $\\sup|u_n-u_{n+1}|\\to0$ · ב. טור חזקות המתכנס במידה שווה על $\\mathbb{R}$ הוא פולינום',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'func_series',
            points: 13,
            summary: '$\\sum u_n$ מתכנס במידה שווה על $\\mathbb{R}$ ⟹ $\\sup|u_n-u_{n+1}|\\to0$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'power_series',
            points: 13,
            summary: 'טור חזקות המתכנס במידה שווה על $\\mathbb{R}$ הוא פולינום',
          },
        ],
        wording: {
          text: '',
          parts: [
            {
              id: 'א',
              text: '(13 נקודות) תהי $(u_n)_{n=1}^{\\infty}$ סדרת פונקציות ממשיות, $u_n:\\mathbb{R}\\to\\mathbb{R}$ לכל $n\\in\\mathbb{N}$, ונניח שהטור $\\sum_{n=1}^{\\infty}u_n(x)$ מתכנס במידה שווה על כל $\\mathbb{R}$. הוכיחו שמתקיים $\\lim_{n\\to\\infty}\\sup_{x\\in\\mathbb{R}}|u_n(x)-u_{n+1}(x)|=0$.',
            },
            {
              id: 'ב',
              text: '(13 נקודות) הוכיחו שאם טור החזקות $\\sum_{n=0}^{\\infty}a_nx^n$ מתכנס במידה שווה על כל $\\mathbb{R}$ אז הוא פולינום.',
            },
          ],
        },
      },
      {
        id: 'ג5',
        number: 5,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        points: 5,
        summary:
          '$\\int_0^\\infty x^\\alpha\\sin(x^\\beta)dx$: מתבדר אם $\\beta=0$? אם $\\alpha\\ge|\\beta|-1$? מתכנס אם $\\alpha<-|\\beta|+1$? אם $-|\\beta|-1<\\alpha<|\\beta|-1$?',
        wording: {
          text: 'יהיו $\\alpha,\\beta\\in\\mathbb{R}$, אזי האינטגרל $\\int_0^{\\infty}x^{\\alpha}\\sin\\left(x^{\\beta}\\right)dx$',
          parts: [
            { id: 'א', text: 'מתבדר אם $\\beta=0$.' },
            { id: 'ב', text: 'מתבדר אם $\\alpha\\ge|\\beta|-1$.' },
            { id: 'ג', text: 'מתכנס אם $\\alpha<-|\\beta|+1$.' },
            { id: 'ד', text: 'מתכנס אם $-|\\beta|-1<\\alpha<|\\beta|-1$.' },
          ],
        },
      },
      {
        id: 'ג6',
        number: 6,
        type: 'counterexample',
        closed: 'multi',
        topic: 'improper_int',
        topics: ['series_pos'],
        points: 5,
        summary:
          '$\\int_1^\\infty f$ מתכנס: $\\sum f(n)^3$? $\\sum f(n^3)$? ($f$ רציפה) $\\int f^3$? $\\int f(x^3)$?',
        wording: {
          text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ פונקציה המקיימת $f\\in R[a,b]$ לכל $[a,b]\\subset\\mathbb{R}$ וכן שהאינטגרל $\\int_1^{\\infty}f(x)\\,dx$ מתכנס. אז בהכרח:',
          parts: [
            { id: 'א', text: 'הטור $\\sum_{n=1}^{\\infty}(f(n))^3$ מתכנס.' },
            { id: 'ב', text: 'הטור $\\sum_{n=1}^{\\infty}f(n^3)$ מתכנס.' },
            { id: 'ג', text: 'אם $f$ רציפה אז האינטגרל $\\int_1^{\\infty}(f(x))^3\\,dx$ מתכנס.' },
            { id: 'ד', text: 'אם $f$ רציפה אז האינטגרל $\\int_1^{\\infty}f(x^3)\\,dx$ מתכנס.' },
          ],
        },
      },
      {
        id: 'ג7',
        number: 7,
        type: 'compute',
        closed: 'multi',
        topic: 'integration_techniques',
        points: 5,
        summary: 'ערכו של $\\int_0^1\\frac{2t^2+3t^4}{1+t^2}dt$',
        wording: {
          text: 'ערכו של האינטגרל $\\int_0^1\\frac{2t^2+3t^4}{1+t^2}\\,dt$ הוא',
          parts: [
            { id: 'א', text: '$\\frac{\\pi}{4}$' },
            { id: 'ב', text: '$1$' },
            { id: 'ג', text: '$\\frac{\\pi}{2}$' },
            { id: 'ד', text: '$\\frac{3}{2}$' },
          ],
        },
      },
      {
        id: 'ג8',
        number: 8,
        type: 'compute',
        closed: 'multi',
        topic: 'ftoc',
        points: 5,
        summary: '$\\lim_{x\\downarrow0}\\int_x^{\\sqrt x}\\cot(t)\\,dt$',
        wording: {
          text: 'ערכו של הגבול $\\lim_{x\\downarrow0}\\int_x^{\\sqrt{x}}\\cot(t)\\,dt$ הוא',
          parts: [
            { id: 'א', text: '$\\ln2$' },
            { id: 'ב', text: '$\\ln(1/2)$' },
            { id: 'ג', text: '$0$' },
            { id: 'ד', text: '$\\infty$' },
          ],
        },
      },
      {
        id: 'ג9',
        number: 9,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_alt',
        points: 5,
        summary:
          '$\\sum\\cos(\\frac{\\pi n}{4})n^{-1/4}$: מתבדר? בתנאי? בהחלט? סכומים חלקיים חיוביים?',
        wording: {
          text: 'הטור $\\sum_{n=1}^{\\infty}\\cos\\left(\\frac{\\pi n}{4}\\right)n^{-1/4}$ הוא:',
          parts: [
            { id: 'א', text: 'מתבדר.' },
            { id: 'ב', text: 'מתכנס בתנאי.' },
            { id: 'ג', text: 'מתכנס בהחלט.' },
            { id: 'ד', text: 'בעל סדרת סכומים חלקיים שכל איבריה חיוביים.' },
          ],
        },
      },
      {
        id: 'ג10',
        number: 10,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_rearr',
        points: 5,
        summary:
          'סידור מחדש של טור מתכנס בתנאי לגבול חיובי: $S_n$ מונוטונית ל-$\\infty$? שלילית ל-0? גבולות חלקיים $\\{-1,1\\}$? $[-1,1]$?',
        wording: {
          text: 'יהי $\\sum_{n=1}^{\\infty}a_n$ טור מספרים ממשיים המתכנס בתנאי לגבול חיובי ותהי $(S_n)_{n=1}^{\\infty}$ סדרת הסכומים החלקיים של טור שהתקבל מסידור מחדש של אברי הטור $\\sum_{n=1}^{\\infty}a_n$. אזי:',
          parts: [
            { id: 'א', text: 'ייתכן ש-$(S_n)_{n=1}^{\\infty}$ היא סדרה מונוטונית השואפת לאינסוף.' },
            {
              id: 'ב',
              text: 'ייתכן ש-$(S_n)_{n=1}^{\\infty}$ היא סדרת מספרים שליליים השואפת לאפס.',
            },
            {
              id: 'ג',
              text: 'ייתכן שקבוצת הגבולות החלקיים של הסדרה $(S_n)_{n=1}^{\\infty}$ היא בדיוק הזוג $\\{-1,1\\}$.',
            },
            {
              id: 'ד',
              text: 'ייתכן שקבוצת הגבולות החלקיים של הסדרה $(S_n)_{n=1}^{\\infty}$ היא בדיוק הקטע $[-1,1]$.',
            },
          ],
        },
      },
      {
        id: 'ג11',
        number: 11,
        type: 'counterexample',
        closed: 'multi',
        topic: 'taylor',
        points: 5,
        summary: '$f=e^{-x^{-2}}$ ל-$x>0$, $0$ אחרת: טור טיילור סביב 0 מוגדר? מתכנס ל-$f$?',
        wording: {
          text: 'תהי $f:\\mathbb{R}\\to\\mathbb{R}$ הפונקציה המוגדרת על ידי $f(x)=e^{-x^{-2}}$ עבור $x>0$ ו-$f(x)=0$ עבור $x\\le0$. אזי מתקיים:',
          parts: [
            {
              id: 'א',
              text: 'טור טיילור של $f$ סביב $0$ איננו מוגדר כי $f$ איננה גזירה בנקודה $0$.',
            },
            {
              id: 'ב',
              text: 'טור טיילור של $f$ סביב $0$ איננו מוגדר כי $f$ גזירה בנקודה $0$ רק מספר סופי של פעמים.',
            },
            { id: 'ג', text: 'טור טיילור של $f$ סביב $0$ מוגדר ומתכנס ל-$f$ בסביבת הנקודה $0$.' },
            {
              id: 'ד',
              text: 'טור טיילור של $f$ סביב $0$ מוגדר אך לא קיימת סביבה של $0$ בה הוא מתכנס ל-$f$.',
            },
          ],
        },
      },
      {
        id: 'ג12',
        number: 12,
        type: 'counterexample',
        closed: 'multi',
        topic: 'power_series',
        points: 5,
        summary:
          '$\\sum a_nx^n$, $R>0$: $\\sum a_nR^n$ ⟹ $\\sum(n+1)a_{n+1}x^n$ בהחלט ב-$(-R,R)$? מתכנס ב-$[-R,R]$ ⟹ $\\sum a_nR^n$ בהחלט? ⟹ $\\sum a_nx^{n+1}/(n+1)$? $\\sum a_nR^n$ בהחלט ⟹ בהחלט ב-$[-R,R]$?',
        wording: {
          text: 'יהי $\\sum_{n=0}^{\\infty}a_nx^n$ טור חזקות ויהי $R>0$. אז בהכרח:',
          parts: [
            {
              id: 'א',
              text: 'אם $\\sum_{n=0}^{\\infty}a_nR^n$ מתכנס אז טור החזקות $\\sum_{n=0}^{\\infty}(n+1)a_{n+1}x^n$ מתכנס בהחלט ב-$(-R,R)$.',
            },
            {
              id: 'ב',
              text: 'אם $\\sum_{n=0}^{\\infty}a_nx^n$ מתכנס ב-$[-R,R]$ אז הטור $\\sum_{n=0}^{\\infty}a_nR^n$ מתכנס בהחלט.',
            },
            {
              id: 'ג',
              text: 'אם $\\sum_{n=0}^{\\infty}a_nx^n$ מתכנס ב-$[-R,R]$ אז טור החזקות $\\sum_{n=0}^{\\infty}a_n\\frac{x^{n+1}}{n+1}$ מתכנס ב-$[-R,R]$.',
            },
            {
              id: 'ד',
              text: 'אם $\\sum_{n=0}^{\\infty}a_nR^n$ מתכנס בהחלט אז טור החזקות $\\sum_{n=0}^{\\infty}a_nx^n$ מתכנס בהחלט ב-$[-R,R]$.',
            },
          ],
        },
      },
      {
        id: 'ג13',
        number: 13,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_product',
        points: 5,
        summary:
          '$\\sum a_n\\to A$, $\\sum b_n\\to B$: $\\sum|a_n|=|A|$? מכפלת קושי $=AB$ (בהחלט)? $\\sum_n\\sum_k a_kb_n=AB$ (בתנאי)? $\\sum a_nb_n$ בהחלט?',
        wording: {
          text: 'יהיו $\\sum_{n=0}^{\\infty}a_n$ ו-$\\sum_{n=0}^{\\infty}b_n$ שני טורים המתכנסים ל-$A$ ו-$B$ בהתאמה. אז בהכרח:',
          parts: [
            {
              id: 'א',
              text: 'אם $\\sum_{n=0}^{\\infty}a_n$ מתכנס בהחלט אז $\\sum_{n=0}^{\\infty}|a_n|=|A|$.',
            },
            {
              id: 'ב',
              text: 'אם $\\sum_{n=0}^{\\infty}a_n$ מתכנס בהחלט אז $\\sum_{n=0}^{\\infty}\\left(\\sum_{k=0}^{n}a_kb_{n-k}\\right)=AB$.',
            },
            {
              id: 'ג',
              text: 'אם $\\sum_{n=0}^{\\infty}a_n$ מתכנס בתנאי אז $\\sum_{n=0}^{\\infty}\\left(\\sum_{k=0}^{\\infty}a_kb_n\\right)=AB$.',
            },
            {
              id: 'ד',
              text: 'אם $\\sum_{n=0}^{\\infty}a_n$ ו-$\\sum_{n=0}^{\\infty}b_n$ מתכנסים בהחלט אז $\\sum_{n=0}^{\\infty}a_nb_n$ מתכנס בהחלט.',
            },
          ],
        },
      },
      {
        id: 'ג14',
        number: 14,
        type: 'counterexample',
        closed: 'multi',
        topic: 'series_pos',
        topics: ['taylor'],
        points: 5,
        summary:
          "$f$ גזירה פעמיים ב-0, $f(0)=f'(0)=0$: $\\sum f(1/n)$ בתנאי? בהחלט? $\\sum f'(1/n)$ בהחלט? בתנאי?",
        wording: {
          text: "תהי $f$ פונקציה גזירה פעמיים בנקודה $x=0$ המקיימת $f(0)=f'(0)=0$. אזי:",
          parts: [
            { id: 'א', text: 'ייתכן כי $\\sum_{n=1}^{\\infty}f(1/n)$ מתכנס בתנאי.' },
            { id: 'ב', text: '$\\sum_{n=1}^{\\infty}f(1/n)$ מתכנס בהחלט.' },
            { id: 'ג', text: "$\\sum_{n=1}^{\\infty}f'(1/n)$ מתכנס בהחלט." },
            { id: 'ד', text: "ייתכן כי $\\sum_{n=1}^{\\infty}f'(1/n)$ מתכנס בתנאי." },
          ],
        },
      },
    ],
    lecturers: ["פרופ' י. לסט"],
  },
];
