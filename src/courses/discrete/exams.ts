import type { ExamEntry } from '../types';

// The exams, oldest first; the shape is Exam in ../types.ts.

export const EXAMS: ExamEntry[] = [
  // ════════════════════════════════════════════════════════════════
  //  2006 (תשס"ו) — מועד א'.  //  3 parts: א (ענו על 1 מתוך 2, 20 נק'), ב (8 קצרות ×5), ג (8 רב-ברירה ×5).
  // ════════════════════════════════════════════════════════════════
  {
    code: '2006w_א_I',
    source: '80181_2006_1_1_1',
    year: 2006,
    moed: 'א',
    semester: 'winter',
    date: '',
    lecturers: ["פרופ' רות לורנס-נאימרק", "פרופ' מיכה א. פרלס"],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 20,
        choose: 1,
        from: ['I', 'II'],
        note: "ענו על אחת משתי השאלות — 20 נק'",
      },
      {
        name: 'פרק ב',
        points: 40,
        choose: 8,
        from: ['III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'],
        note: "ענו על כל השאלות הקצרות — 5 נק' כל אחת",
      },
      {
        name: 'פרק ג',
        points: 40,
        choose: 8,
        from: ['XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII'],
        note: "סמנו את התשובה הנכונה (א-ד בחמש הראשונות, נכון/לא נכון בשלוש האחרונות): 5 נק' על תשובה נכונה, 0 על אי-מתן תשובה, 2- על תשובה שגויה",
      },
    ],
    questions: [
      {
        id: 'I',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'sets',
            summary: 'מתי נאמר ששתי קבוצות $A,B$ שוות ($A=B$)',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'sets',
            summary:
              'הוכיחו את הזהות $(A\\setminus B)\\cup(B\\setminus A)=(A\\cup B)\\setminus(A\\cap B)$',
          },
        ],
        number: 1,
        points: 20,
        summary:
          'הגדרת שוויון קבוצות $A=B$; הוכחת הזהות $(A\\setminus B)\\cup(B\\setminus A)=(A\\cup B)\\setminus(A\\cap B)$',
        wording: {
          parts: [
            { id: 'א', text: 'מתי נאמר ששתי קבוצות $A,B$ שוות $(A=B)$?' },
            {
              id: 'ב',
              text: 'הוכח את הזהות $(A\\setminus B)\\cup(B\\setminus A)=(A\\cup B)\\setminus(A\\cap B)$.',
            },
          ],
        },
      },
      {
        id: 'II',
        number: 2,
        type: 'proof_short',
        topic: 'binomial',
        points: 20,
        summary:
          'רשמו שתי הוכחות (קומבינטורית ואלגברית) לזהות פסקל $\\binom{n}{k-1}+\\binom{n}{k}=\\binom{n+1}{k}$ עבור $1\\le k\\le n$',
        wording: {
          text: 'רשום שתי הוכחות לזהות $\\binom{n}{k-1}+\\binom{n}{k}=\\binom{n+1}{k}$ עבור $1\\le k\\le n$.',
        },
      },

      {
        id: 'III',
        number: 3,
        type: 'compute',
        topic: 'functions',
        topics: ['injection_surjection'],
        points: 5,
        summary:
          'פשטו את $A\\cap f^{-1}(f(A))$ ואת $B\\cap f(f^{-1}(Y\\setminus B))$ עבור $f:X\\to Y$',
        wording: {
          text: 'תהא $f:X\\to Y$ פונקציה, ותהא $A$ תת-קבוצה של $X$, $B$ תת-קבוצה של $Y$.\nפשט את שני הביטויים הבאים\n$A\\cap f^{-1}(f(A))=$ ___.\n$B\\cap f(f^{-1}(Y\\setminus B))=$ ___.',
        },
      },
      {
        id: 'IV',
        number: 4,
        type: 'compute',
        topic: 'relations',
        points: 5,
        summary: 'מספר היחסים הבינאריים הסימטריים $R$ על $\\{1,\\ldots,10\\}$ המקיימים $1R3$',
        wording: {
          text: 'נניח $A=\\{1,2,3,4,5,6,7,8,9,10\\}$. יהא $\\mathbb{S}$ אוסף כל היחסים הדו-מקומיים (=בינאריים) $R$ על $A$ שהם סימטריים ומקיימים $1R3$. אזי\n$|\\mathbb{S}|=$ ___.',
        },
      },
      {
        id: 'V',
        number: 5,
        type: 'compute',
        topic: 'binomial',
        points: 5,
        summary: 'חשבו $\\sum_{k=0}^{n} k(k-1)\\binom{n}{k}$ עבור $n\\ge 2$',
        wording: {
          text: 'חשב את הביטוי הבא (עבור $n\\ge2$):\n$\\sum_{k=0}^{n}k(k-1)\\binom{n}{k}=$ ___.',
        },
      },
      {
        id: 'VI',
        number: 6,
        type: 'compute',
        topic: 'inclusion_exclusion',
        topics: ['fourth_problem'],
        points: 5,
        summary: 'מספר השלשות השלמות $(x_1,x_2,x_3)$ עם $x_1+x_2+x_3=14$ ו-$0\\le x_i\\le 6$',
        wording: {
          text: 'מספר השלשות $(x_1,x_2,x_3)$ של מספרים שלמים המקיימות:\n$x_1+x_2+x_3=14$, וכן $0\\le x_i\\le6$ עבור $i=1,2,3$,\nהוא ___.',
        },
      },
      {
        id: 'VII',
        number: 7,
        type: 'compute',
        topic: 'euler_phi',
        topics: ['divisibility'],
        points: 5,
        summary: 'כמה מן המספרים $1,\\ldots,200$ זרים ל-$200$',
        wording: {
          text: 'כמה מן המספרים $1,2,3,...,199,200$ זרים למספר 200? (שני מספרים שלמים חיוביים הם זרים אם אין להם מחלק משותף גדול מ-1.)',
        },
      },
      {
        id: 'VIII',
        number: 8,
        type: 'compute',
        topic: 'euler_path',
        topics: ['hamilton_path'],
        points: 5,
        summary: 'ציירו גרף בן 7 קדקודים שיש בו מעגל אוילר אך אין מסילת המילטון',
        wording: {
          text: 'צייר גרף בעל שבעה קדקודים, שיש בו מעגל של EULER, אך אין בו מסילת HAMILTON.',
        },
      },
      {
        id: 'IX',
        number: 9,
        type: 'compute',
        topic: 'trees',
        topics: ['degree_sequence'],
        points: 5,
        summary:
          'עץ $T$ בן $n$ קדקודים ($4\\le n<\\infty$) עם בדיוק 3 עלים — מהן דרגות יתר הקדקודים',
        wording: {
          text: 'יהא $T$ עץ בעל $n$ קדקודים, $4\\le n<\\infty$.\nנניח שב- $T$ יש בדיוק שלושה קדקודי קצה (=קדקודים חד-ערכיים=עלים). מה הן הערכיות (=דרגות) של יתר קדקודי $T$?',
        },
      },
      {
        id: 'X',
        number: 10,
        type: 'compute',
        topic: 'recurrence',
        points: 5,
        summary: 'הסדרה $a_{n+2}=a_{n+1}+20a_n$, $a_0=2,a_1=1$ — ביטוי מפורש ל-$a_n$',
        wording: {
          text: 'הסדרה $(a_n)_{n=0}^{\\infty}$ מוגדרת באמצעות נוסחת הנסיגה $a_{n+2}=a_{n+1}+20a_n$, עם תנאי ההתחלה $a_0=2,\\ a_1=1$. רשום ביטוי מפורש ל- $a_n$.\n$a_n=$ ___.',
        },
      },

      {
        id: 'XI',
        number: 11,
        type: 'counterexample',
        closed: 'american',
        topic: 'injection_surjection',
        topics: ['functions'],
        points: 5,
        summary: 'איזו מן הטענות על $f,g:X\\to Y$ (על / חח"ע / קבוצת חזקה) נכונה',
        wording: {
          text: 'איזו מן הטענות הבאות נכונה?\nא. אם $f,g:X\\to Y$ הן פונקציות חד-חד-ערכיות, ואם $f$ מעתיקה את $X$ על $Y$, אזי גם $g$ מעתיקה את $X$ על $Y$.\nב. קיימת קבוצה $X$ שעבורה יש העתקה $f$ של $X$ על $P(X)$. ($P(X)$ הוא אוסף כל התת-קבוצות של $X$.)\nג. תהיינה $P,Q,X,Y$ קבוצות. אם יש העתקה חד-חד-ערכית של $P$ על $Q$, וגם העתקה חד-חד-ערכית של $X$ על $Y$, אזי קיימת העתקה חד-חד-ערכית של $P\\cap X$ על $Q\\cap Y$.\nד. תהא $f:X\\to Y$ העתקה חד-חד-ערכית של $X$ על $Y$. אזי קיימת פונקציה $g:Y\\to X$, כך שההרכבה $g\\circ f$ היא העתקת הזהות של $X$, וההרכבה $f\\circ g$ היא העתקת הזהות של $Y$.',
        },
      },
      {
        id: 'XII',
        number: 12,
        type: 'compute',
        closed: 'american',
        topic: 'binomial',
        points: 5,
        summary: 'המעריך הגבוה ביותר של 2 המחלק את $\\binom{80}{40}$ (1/2/4/8)',
        wording: {
          text: 'מהו המעריך של החזקה הגבוהה ביותר של 2 המחלקת את המקדם הבינומי $\\binom{80}{40}$?\n(כלומר, $\\max\\left\\{k:2^k\\mid\\binom{80}{40}\\right\\}$.)\nא. 1  ב. 2  ג. 4  ד. 8',
        },
      },
      {
        id: 'XIII',
        number: 13,
        type: 'counterexample',
        closed: 'american',
        topic: 'catalan',
        points: 5,
        summary: 'שלוש טענות על מספרי קטלן $C_n=\\frac{1}{n+1}\\binom{2n}{n}$ — כמה נכונות',
        wording: {
          text: 'לפניך שלוש טענות לגבי מספרי CATALAN $C_n$ $\\left(C_n=\\frac{1}{n+1}\\binom{2n}{n}\\right)$:\n1. מספר השילושים של מצולע קמור מסדר $n$ $(n\\ge3)$ ע"י אלכסונים שאינם נחתכים בפנים המצולע הוא $C_{n-2}$.\n2. $\\lim_{n\\to\\infty}\\frac{C_n}{n!/e}=1$.\n3. $C_{n+1}=\\sum_{k=0}^{n}C_kC_{n-k}$.\nכמה מן הטענות הנ"ל נכונות?\nא. אף לא אחת.  ב. אחת בדיוק.  ג. שתיים בדיוק.  ד. כולן.',
        },
      },
      {
        id: 'XIV',
        topics: ['trees'],
        number: 14,
        type: 'compute',
        closed: 'american',
        topic: 'prufer_sequence',
        points: 5,
        summary: 'קבוצה $V$ בת $n$ קדקודים, $v_0$ מסוים — מספר העצים על $V$ שבהם $v_0$ עלה',
        wording: {
          text: 'תהא $V$ קבוצה בת $n$ קדקודים, ויהא $v_0$ איבר מסויים של $V$. מספר העצים על $V$ שבהם $v_0$ הוא קדקוד קצה (=קדקוד חד-ערכי=עלה) הוא:\nא. $(n-2)^{n-1}$  ב. $(n-1)^{n-3}$  ג. $(n-1)^{n-2}$  ד. $n^{n-3}$',
        },
      },
      {
        id: 'XV',
        number: 15,
        type: 'counterexample',
        closed: 'american',
        topic: 'erdos_szekeres',
        topics: ['pigeonhole'],
        points: 5,
        summary: 'שלוש טענות על קיום תת-סדרות מונוטוניות — כמה מהן נכונות',
        wording: {
          text: 'לפניך שלוש טענות:\n1. כל סדרה של 100 מספרים ממשיים שונים מכילה תת-סדרה מונוטונית באורך 10.\n2. כל סדרה של 400 מספרים ממשיים מכילה תת-סדרה לא יורדת באורך 20.\n3. כל סדרה של 100 מספרים ממשיים שונים מכילה תת-סדרה עולה באורך 10 או תת-סדרה יורדת באורך 12.\nכמה מן הטענות הנ"ל נכונות?\nא. אף לא אחת.  ב. אחת בדיוק.  ג. שתיים בדיוק.  ד. כולן.',
        },
      },
      {
        id: 'XVI',
        number: 16,
        type: 'counterexample',
        closed: 'multi',
        topic: 'matching',
        topics: ['power_set'],
        points: 5,
        summary:
          '$N$ בת 11 איברים — האם קיימת התאמה חח"ע ועל $f:P_5(N)\\to P_6(N)$ כך ש-$S\\subset f(S)$ לכל $S$',
        wording: {
          text: 'תהא $N$ קבוצה בת 11 איברים (בית"ר י-ם).\nעבור $0\\le k\\le11$ נסמן ב- $P_k(N)$ את אוסף כל התת-קבוצות בנות $k$ איברים של $N$. $(P_k(N)=\\{K\\subset N:|K|=k\\})$.\nהאם הטענה הבאה נכונה?\n"יש העתקה חד-חד-ערכית $f$ של $P_5(N)$ על $P_6(N)$, כך ש- $S\\subset f(S)$ לכל $S\\in P_5(N)$."\nנכון / לא נכון\n(מחק את המיותר)',
        },
      },
      {
        id: 'XVII',
        number: 17,
        type: 'counterexample',
        closed: 'multi',
        topic: 'ramsey',
        points: 5,
        summary:
          'צביעת צלעות $K$ על מיליון קדקודים ב-2 צבעים — קיימים 10 קדקודים שכל הצלעות ביניהם באותו צבע (אמת/שקר)',
        wording: {
          text: '"בכל צביעה של צלעות גרף שלם על מיליון קדקודים בשני צבעים יימצאו עשרה קדקודים, שכל הצלעות שביניהם צבועות באותו צבע".\nנכון / לא נכון\n(מחק את המיותר)',
        },
      },
      {
        id: 'XVIII',
        number: 18,
        type: 'counterexample',
        closed: 'multi',
        topic: 'ramsey',
        points: 5,
        summary: 'אותה טענה כמו XVII עם 40 קדקודים מונוכרומטיים',
        wording: {
          text: '"בכל צביעה של צלעות גרף שלם על מיליון קדקודים בשני צבעים יימצאו ארבעים קדקודים, שכל הצלעות שביניהם צבועות באותו צבע".\nנכון / לא נכון\n(מחק את המיותר)',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2006 (תשס"ו) — מועד ב'.  (תאריך 12.05.06).
  // ════════════════════════════════════════════════════════════════
  {
    code: '2006w_ב_I',
    source: '80181_2006_1_2_1',
    year: 2006,
    moed: 'ב',
    semester: 'winter',
    date: '12.05.06',
    lecturers: ["פרופ' רות לורנס-נאימרק", "פרופ' מיכה א. פרלס"],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 20,
        choose: 1,
        from: ['I', 'II'],
        note: "ענו על אחת משתי השאלות — 20 נק'",
      },
      {
        name: 'פרק ב',
        points: 40,
        choose: 8,
        from: ['III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'],
        note: "ענו על כל השאלות הקצרות — 5 נק' כל אחת",
      },
      {
        name: 'פרק ג',
        points: 40,
        choose: 8,
        from: ['XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII'],
        note: "סמנו את התשובה הנכונה (נכון/לא נכון בשאלה XII, א-ד בשאר): 5 נק' על תשובה נכונה, 0 על אי-מתן תשובה, 2- על תשובה שגויה",
      },
    ],
    questions: [
      {
        id: 'I',
        subparts: [
          {
            id: 'א',
            type: 'counterexample',
            topic: 'functions',
            summary: '$f(A\\cap B)=f(A)\\cap f(B)$ לכל $A,B\\subseteq X$',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'functions',
            summary: '$f^{-1}(C\\cup D)=f^{-1}(C)\\cup f^{-1}(D)$ לכל $C,D\\subseteq Y$',
          },
        ],
        number: 1,
        topics: ['injection_surjection'],
        points: 20,
        summary:
          'הוכיחו או הפריכו עבור $f:X\\to Y$: (א) $f(A\\cap B)=f(A)\\cap f(B)$; (ב) $f^{-1}(C\\cup D)=f^{-1}(C)\\cup f^{-1}(D)$',
        wording: {
          text: 'תהי $f:X\\to Y$ פונקציה. הוכח או הפרך:',
          parts: [
            { id: 'א', text: 'לכל $A,B\\subset X$, $f(A\\cap B)=f(A)\\cap f(B)$.' },
            { id: 'ב', text: 'לכל $C,D\\subset Y$, $f^{-1}(C\\cup D)=f^{-1}(C)\\cup f^{-1}(D)$.' },
          ],
        },
      },
      {
        id: 'II',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'trees',
            summary: 'ציירו עץ על $x_1,\\ldots,x_6$ שבו $x_3,x_5$ בדרגה 3 ויתר הקדקודים בדרגה 1',
          },
          {
            id: 'ב',
            topic: 'trees',
            type: 'compute',
            summary: 'האם יש עץ יחיד המקיים את הדרישות? הסבירו',
          },
        ],
        number: 2,
        topics: ['degree_sequence'],
        points: 20,
        summary:
          '(א) ציירו עץ על 6 קדקודים $x_1,\\ldots,x_6$ שבו $x_3,x_5$ בדרגה 3 ויתר הקדקודים בדרגה 1; (ב) האם העץ יחיד',
        wording: {
          parts: [
            {
              id: 'א',
              text: 'צייר עץ על 6 קדקודים $x_1,x_2,x_3,x_4,x_5,x_6$ שבו לקדקודים $x_3,x_5$ ערכיות 3 וליתר הקדקודים ערכיות 1.',
            },
            { id: 'ב', text: 'האם יש עץ יחיד המקיים את הדרישות לעיל? הסבר.' },
          ],
        },
      },

      {
        id: 'III',
        number: 3,
        type: 'compute',
        topic: 'sets',
        points: 5,
        summary:
          'חשבו $\\{1,3,4,5,9\\}\\,\\Delta\\,\\{2,3,6,7,8\\}\\,\\Delta\\,\\{3,4,6,7,9\\}$ (הפרש סימטרי)',
        wording: {
          text: 'הפעולה $\\Delta$ על קבוצות מוגדרת ע"י\n$A\\Delta B=(A\\cup B)\\setminus(A\\cap B)=(A\\setminus B)\\cup(B\\setminus A)$.\nחשב במפורש את הקבוצה\n$\\{1,3,4,5,9\\}\\Delta\\{2,3,6,7,8\\}\\Delta\\{3,4,6,7,9\\}=$ ___',
        },
      },
      {
        id: 'IV',
        number: 4,
        type: 'compute',
        topic: 'equivalence_relation',
        points: 5,
        summary:
          'מספר יחסי השקילות $R$ על $\\{1,\\ldots,9\\}$ שאחת ממחלקות השקילות בהם היא $\\{1,3,5,7,9\\}$',
        wording: {
          text: 'נסמן: $A=\\{1,2,3,4,5,6,7,8,9\\}$. יהא $\\mathbb{S}$ אוסף כל יחסי השקילות $R$ על $A$ שבהם אחת ממחלקות השקילות היא $\\{1,3,5,7,9\\}$. אזי\n$|\\mathbb{S}|=$ ___.',
        },
      },
      {
        id: 'V',
        number: 5,
        type: 'compute',
        topic: 'binomial',
        points: 5,
        summary: 'חשבו $\\sum_{i=k}^{n}\\binom{n}{i}\\binom{i}{k}$ עבור $0\\le k\\le n$',
        wording: {
          text: 'חשב את הביטוי הבא (עבור $0\\le k\\le n$):\n$\\sum_{i=k}^{n}\\binom{n}{i}\\binom{i}{k}=$ ___.',
        },
      },
      {
        id: 'VI',
        number: 6,
        type: 'compute',
        topic: 'hamilton_path',
        topics: ['euler_path'],
        points: 5,
        summary: 'ציירו גרף בן 6 קדקודים שיש בו מעגל המילטון אך אין בו מסילת אוילר',
        wording: { text: 'צייר גרף בעל שישה קדקודים שיש בו מעגל HAMILTON ואין בו מסילת EULER.' },
      },
      {
        id: 'VII',
        topics: ['trees'],
        number: 7,
        type: 'compute',
        topic: 'prufer_sequence',
        points: 5,
        summary: '$V=\\{x_1,\\ldots,x_{10}\\}$ — מספר העצים על $V$ שיש להם בדיוק 3 עלים',
        wording: {
          text: 'תהא $V=\\{x_1,...,x_{10}\\}$ קבוצה בת 10 קדקודים.\nיהא $\\mathbb{S}$ אוסף כל העצים על $V$ שיש להם בדיוק שלושה קדקודי קצה (עלים).\nאזי $|\\mathbb{S}|=$ ___.',
        },
      },
      {
        id: 'VIII',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'counting_basic',
            summary: 'מספר האפשרויות לשים 7 מכתבים שונים ב-7 מעטפות שונות',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'derangement',
            summary: 'מספר האפשרויות שבהן לפחות מכתב אחד מגיע ליעדו',
          },
        ],
        number: 8,
        topics: ['inclusion_exclusion'],
        points: 5,
        summary:
          '7 מכתבים ל-7 מעטפות מתאימות באקראי: (א) מספר האפשרויות; (ב) מספר האפשרויות שבהן לפחות מכתב אחד מגיע ליעדו',
        wording: {
          text: 'מזכירה מדפיסה שבעה מכתבים (למכותבים שונים), ושבע מעטפות מתאימות. בסוף היום היא עייפה ושמה את המכתבים במעטפות באקראי (מכתבים שונים במעטפות שונות).',
          parts: [
            { id: 'א', text: 'מהו מספר האפשרויות לעשות זאת?' },
            { id: 'ב', text: 'מהו מספר האפשרויות שבהן יגיע לפחות מכתב אחד לתעודתו?' },
          ],
        },
      },
      {
        id: 'IX',
        number: 9,
        type: 'compute',
        topic: 'recurrence',
        points: 5,
        summary: 'הסדרה $a_{n+2}=8a_n-2a_{n+1}$, $a_0=3,a_1=0$ — ביטוי מפורש ל-$a_n$',
        wording: {
          text: 'הסדרה $(a_n)_{n=0}^{\\infty}$ מוגדרת באמצעות נוסחת הנסיגה $a_{n+2}=8a_n-2a_{n+1}$ עם תנאי ההתחלה $a_0=3,\\ a_1=0$. רשום ביטוי מפורש ל- $a_n$.\n$a_n=$ ___',
        },
      },
      {
        id: 'X',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'permutations_with_repetition',
            summary: 'מספר הסידורים האפשריים של פתקי ההצבעה (60 למנצח, 40 למפסיד)',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'lattice_paths',
            summary: 'מספר הסידורים שבהם המנצח מוביל ממש לאורך כל הספירה',
          },
        ],
        number: 10,
        points: 5,
        summary:
          'בחירות עם 100 בוחרים, מנצח 60 ומפסיד 40: (א) מספר הסידורים של פתקי ההצבעה; (ב) מספר הסידורים שבהם המנצח מוביל ממש לכל אורך הספירה',
        wording: {
          text: 'בבחירות לראשות הועד השתתפו 100 בוחרים. המועמד המנצח קיבל 60 קולות, והמפסיד 40.',
          parts: [
            { id: 'א', text: 'מהו מספר הסידורים האפשריים של פתקי ההצבעה?' },
            {
              id: 'ב',
              text: 'מהו מספר הסידורים שבהם המועמד המנצח מוביל ממש במשך כל מניית הקולות?',
            },
          ],
        },
      },

      {
        id: 'XI',
        number: 11,
        type: 'counterexample',
        closed: 'american',
        topic: 'injection_surjection',
        topics: ['functions'],
        points: 5,
        summary: '$f:A\\to B$ — איזו מן הטענות (על $|f^{-}(Y)|$, $|f(X)|$, חח"ע/על) אינה נכונה',
        wording: {
          text: 'תהא $f:A\\to B$ פונקציה.\nאיזו מן הטענות הבאות אינה נכונה?\nא. אם $f$ חד-חד-ערכית, ואם $Y\\subset B$, אזי $|f^{-1}(Y)|\\le|Y|$.\nב. אם $f$ חד-חד-ערכית, ואם $X\\subset A$, אזי $|f(X)|=|X|$.\nג. אם $f$ מעתיקה את $A$ על $B$, ואם $Y\\subset B$, אזי $|f^{-1}(Y)|\\ge|Y|$.\nד. אם $f$ מעתיקה את $A$ על $B$, ואם $X\\subset A$, אזי $|f(X)|=|X|$.',
        },
      },
      {
        id: 'XII',
        number: 12,
        type: 'compute',
        closed: 'multi',
        topic: 'binomial',
        points: 5,
        summary: 'האם $\\binom{80}{20}<4^{10}\\cdot 7^{10}$',
        wording: {
          text: 'האם האי-שוויון הבא נכון?\n$\\binom{80}{20}<4^{10}\\cdot7^{10}$\nנכון / לא נכון\n(מחק את המיותר)',
        },
      },
      {
        id: 'XIII',
        number: 13,
        type: 'compute',
        closed: 'american',
        topic: 'inclusion_exclusion',
        topics: ['fourth_problem'],
        points: 5,
        summary: 'מספר הסדרות השלמות $(X,Y,Z,W)$ עם $X+Y+Z+W=30$, $Y\\ge3,Z\\le2,W\\le3$',
        wording: {
          text: 'מהו מספר הסדרות $(X,Y,Z,W)$ של מספרים שלמים אי-שליליים המקיימות:\n$X+Y+Z+W=30$, וכן $Y\\ge3,\\ Z\\le2,\\ W\\le3$.\nא. $\\binom{25}{3}$  ב. $\\binom{31}{4}-\\binom{28}{4}+\\binom{27}{4}-\\binom{24}{4}$  ג. $\\binom{24}{3}$  ד. $\\binom{30}{3}-\\binom{27}{3}-\\binom{26}{3}+\\binom{23}{3}$',
        },
      },
      {
        id: 'XIV',
        number: 14,
        type: 'counterexample',
        closed: 'american',
        topic: 'ramsey',
        points: 5,
        summary:
          'שלוש טענות על צביעת צלעות $K_{17}$ בשלושה צבעים (קיום משולש חד-צבעי) — כמה מהן נכונות',
        wording: {
          text: 'לפניך שלוש טענות.\nאם נצבע את צלעות הגרף השלם $K_{17}$ בשלושה צבעים (אדום, כחול וצהוב) – כל צלע בצבע אחד, אזי:\n1. מובטח שיופיע משולש חד-צבעי כלשהו.\n2. ייתכן שיימצאו שבעה קדקודים שכל הצלעות המחברות אותם אדומות, ושבעה קדקודים שכל הצלעות המחברות אותם כחולות, ושבעה קדקודים שכל הצלעות המחברות אותם צהובות.\n3. מובטח שיופיע משולש תלת-צבעי (צלע אחת אדומה, אחת כחולה ואחת צהובה).\nכמה מן הטענות האלה נכונות?\nא. 0  ב. 1  ג. 2  ד. 3',
        },
      },
      {
        id: 'XV',
        number: 15,
        type: 'compute',
        closed: 'american',
        topic: 'recurrence',
        topics: ['counting_basic'],
        points: 5,
        summary: 'מספר הסדרות הבינאריות באורך 10 ללא שני 1 צמודים',
        wording: {
          text: 'כמה סדרות באורך 10 ניתן להרכיב מן הספרות 0 ו-1 מבלי שיכילו שני מופעים רצופים של הספרה 1? (0010001010 מותר, 0110101000 אסור.)\nא. 144  ב. 256  ג. $\\sum_{i=0}^{10}(-1)^i2^{10-i}$  ד. $\\sum_{k=0}^{10}(-1)^k\\frac{10!}{k!}$',
        },
      },
      {
        id: 'XVI',
        number: 16,
        type: 'compute',
        closed: 'american',
        topic: 'catalan',
        points: 5,
        summary: 'איזו נוסחת נסיגה נכונה למספרי קטלן $C_n$',
        wording: {
          text: 'מספרי CATALAN $\\left(C_n=\\frac{1}{n+1}\\binom{2n}{n}\\right)$ מקיימים אחת מנוסחות הנסיגה הרשומות להלן. סמן את נוסחת הנסיגה הנכונה.\nא. $C_{n+2}=C_{n+1}+C_n$\nב. $C_n=C_0C_{n-1}+C_1C_{n-2}+...+C_{n-1}C_0$\nג. $C_n={C_{n-1}}^2+{C_{n-2}}^2$\nד. $C_n=\\sum_{k=0}^{n-1}\\binom{n-1}{k}C_k$',
        },
      },
      {
        id: 'XVII',
        number: 17,
        type: 'compute',
        closed: 'american',
        topic: 'divisors_count',
        topics: ['divisibility'],
        points: 5,
        summary:
          '$15120=2^4\\cdot3^3\\cdot5\\cdot7$ — פי כמה גדול סכום המחלקים (החיוביים) ממספר המחלקים?',
        wording: {
          text: 'עיין במספר $15120=2^4\\times3^3\\times5\\times7$\nסכום המחלקים (השלמים החיוביים) של המספר הזה (כולל המספר עצמו והמספר 1) גדול ממספר המחלקים שלו פי:\nא. 119  ב. 436  ג. 744  ד. 1012',
        },
      },
      {
        id: 'XVIII',
        number: 18,
        type: 'compute',
        closed: 'american',
        topic: 'hamilton_path',
        topics: ['graph_basic'],
        points: 5,
        summary: 'גרף הקובייה התלת-ממדית — מספר מעגלי המילטון בו',
        wording: {
          text: 'עיין בגרף של הקוביה התלת-ממדית (ראה ציור).\n@figure\nמהו מספר מעגלי HAMILTON בגרף הזה?\n(שים לב: מעגל נשאר אותו מעגל אם מתחילים לצייר אותו מקדקוד אחר, או שהולכים לאורכו אחורנית).\nא. 0  ב. 3  ג. 6  ד. 12',
          figure: {
            width: 220,
            height: 220,
            label:
              'גרף הקובייה: ריבוע חיצוני וריבוע פנימי, וכל קדקוד של הריבוע החיצוני מחובר בצלע לקדקוד הסמוך לו בריבוע הפנימי.',
            marks: [
              {
                kind: 'line',
                points: [
                  [20, 20],
                  [200, 20],
                  [200, 200],
                  [20, 200],
                  [20, 20],
                ],
              },
              {
                kind: 'line',
                points: [
                  [75, 75],
                  [145, 75],
                  [145, 145],
                  [75, 145],
                  [75, 75],
                ],
              },
              {
                kind: 'line',
                points: [
                  [20, 20],
                  [75, 75],
                ],
              },
              {
                kind: 'line',
                points: [
                  [200, 20],
                  [145, 75],
                ],
              },
              {
                kind: 'line',
                points: [
                  [200, 200],
                  [145, 145],
                ],
              },
              {
                kind: 'line',
                points: [
                  [20, 200],
                  [75, 145],
                ],
              },
            ],
          },
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2007 (תשס"ז) — מועד א'.  (20.02.07).
  //  Flat format: 14 שאלות חובה, 8 נק' כל אחת (מקס' 100).
  // ════════════════════════════════════════════════════════════════
  {
    code: '2007w_א_I',
    source: '80181_2007_1_1_1',
    year: 2007,
    moed: 'א',
    semester: 'winter',
    date: '20.02.07',
    lecturers: ["פרופ' אהוד פרידגוט", 'ד"ר חגית לסט'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל השאלות',
        points: 100,
        choose: 14,
        from: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14'],
        note: "ענו על כל 14 השאלות — 8 נק' כל אחת, ציון מקסימלי 100; בשאלות 1 ו-2 תשובה שגויה מורידה נקודות",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'counterexample',
        closed: 'multi',
        topic: 'function_composition',
        topics: ['injection_surjection'],
        points: 8,
        summary:
          'טבלת אמת/שקר עבור $f:A\\to B$, $g:B\\to C$: גרירות בין חח"ע/על של $g\\circ f$ לבין חח"ע/על של $f,g$',
        wording: {
          text: 'סמנו מול כל טענה "נכון" או "לא נכון". $A,B,C$ הן קבוצות ו- $f:A\\to B,\\ g:B\\to C$ פונקציות. אזי:\n$g\\circ f$ חח"ע אזי $g$ וגם $f$ חח"ע  נכון / לא נכון\n$f,g$ שתיהן על אז $g\\circ f$ על  נכון / לא נכון\n$g\\circ f$ על אז $g$ וגם $f$ על  נכון / לא נכון\n$g\\circ f$ על אז $g$ על  נכון / לא נכון',
        },
      },
      {
        id: '2',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'lattice_paths',
            summary: 'בכמה דרכים יגיע פלוטו לעצם אם יתעלם מהחתולים',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'inclusion_exclusion',
            summary: 'בכמה דרכים יגיע לעצם מבלי להיתקל בחתולים',
          },
        ],
        number: 2,
        closed: 'multi',
        points: 8,
        summary:
          'הכלב פלוטו נע בסריג צעד ימינה או למעלה (רב-ברירה, 4 נק׳ לסעיף): (א) מספר המסלולים אל העצם; (ב) מספר המסלולים מבלי להיתקל בחתולים',
        wording: {
          text: "הקיפו בסעיפים א' ו ב' הבאים את התשובה הנכונה. הכלב פלוטו המתואר בציור הבא הולך בכל צעד משבצת אחת מטה או שמאלה.\n@figure",
          figure: {
            width: 300,
            height: 300,
            label:
              'לוח של 6×6 משבצות. פלוטו במשבצת הימנית העליונה והעצם במשבצת השמאלית התחתונה. חתולים בשלוש משבצות: בשורה השנייה מלמעלה, בעמודה השנייה משמאל; בשורה השלישית, בעמודה הימנית; בשורה הרביעית, בעמודה השנייה משמאל.',
            marks: [
              {
                kind: 'line',
                points: [
                  [6, 6],
                  [6, 294],
                ],
              },
              {
                kind: 'line',
                points: [
                  [6, 6],
                  [294, 6],
                ],
              },
              {
                kind: 'line',
                points: [
                  [54, 6],
                  [54, 294],
                ],
              },
              {
                kind: 'line',
                points: [
                  [6, 54],
                  [294, 54],
                ],
              },
              {
                kind: 'line',
                points: [
                  [102, 6],
                  [102, 294],
                ],
              },
              {
                kind: 'line',
                points: [
                  [6, 102],
                  [294, 102],
                ],
              },
              {
                kind: 'line',
                points: [
                  [150, 6],
                  [150, 294],
                ],
              },
              {
                kind: 'line',
                points: [
                  [6, 150],
                  [294, 150],
                ],
              },
              {
                kind: 'line',
                points: [
                  [198, 6],
                  [198, 294],
                ],
              },
              {
                kind: 'line',
                points: [
                  [6, 198],
                  [294, 198],
                ],
              },
              {
                kind: 'line',
                points: [
                  [246, 6],
                  [246, 294],
                ],
              },
              {
                kind: 'line',
                points: [
                  [6, 246],
                  [294, 246],
                ],
              },
              {
                kind: 'line',
                points: [
                  [294, 6],
                  [294, 294],
                ],
              },
              {
                kind: 'line',
                points: [
                  [6, 294],
                  [294, 294],
                ],
              },
              { kind: 'text', at: [270, 30], text: 'פלוטו' },
              { kind: 'text', at: [30, 270], text: 'עצם' },
              { kind: 'text', at: [78, 78], text: 'חתול' },
              { kind: 'text', at: [270, 126], text: 'חתול' },
              { kind: 'text', at: [78, 174], text: 'חתול' },
            ],
          },
          parts: [
            {
              id: 'א',
              text: 'בכמה דרכים יוכל פלוטו להגיע לעצם אם יתעלם מהחתולים? (i) $\\frac{1}{7}\\binom{12}{6}$  (ii) $2^{10}$  (iii) $\\binom{10}{5}$  (iv) $2^{12}$',
            },
            {
              id: 'ב',
              text: 'בכמה דרכים יוכל להגיע לעצם מבלי להיתקל בחתולים האימתניים? (i) 96  (ii) 196  (iii) 69  (iv) 169',
            },
          ],
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'binomial',
        points: 8,
        summary: 'חשבו $\\sum_{k,l}\\binom{10}{k}\\binom{10}{l}\\binom{10}{20-k-l}$',
        wording: { text: '$\\sum_{k,l}\\binom{10}{k}\\binom{10}{l}\\binom{10}{20-k-l}=$' },
      },
      {
        id: '4',
        subparts: [
          { id: 'א', type: 'counterexample', topic: 'sets', summary: '$A\\times B=B\\times A$' },
          { id: 'ב', type: 'counterexample', topic: 'sets', summary: '$|A\\times B|=24$' },
        ],
        number: 4,
        points: 8,
        summary:
          'מצאו קבוצות $A,B$ עם (א) $A\\times B=B\\times A$ ו-(ב) $|A\\times B|=24$, או הוכיחו שאין',
        wording: {
          text: 'מצאו 2 קבוצות $A,B$ המקיימות את שתי התכונות הבאות, או הוכיחו בפחות מ- 30 מילים שאין קבוצות כאלו.',
          parts: [
            { id: 'א', text: '$A\\times B=B\\times A$' },
            { id: 'ב', text: '$|A\\times B|=24$' },
          ],
        },
      },
      {
        id: '5',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'permutations_combinations',
            summary: 'חלוקת 33 ילדות לשלוש קבוצות בנות 11 (ללא שמות לקבוצות)',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'permutations_combinations',
            summary: 'חלוקת 33 ילדות לשלוש קבוצות בגדלים 12, 11, 10',
          },
        ],
        number: 5,
        points: 8,
        summary: 'חלוקת 33 ילדות לשלוש קבוצות: (א) שלוש קבוצות שוות בנות 11; (ב) בגדלים 12, 11, 10',
        wording: {
          parts: [
            {
              id: 'א',
              text: 'בכמה דרכים ניתן לחלק 33 ילדות לשלוש קבוצות כדורגל (11 בכל קבוצה)? אין חשיבות לשמות הקבוצות או לסדר שלהן, משנה רק מי נמצאת עם מי בקבוצה.',
            },
            {
              id: 'ב',
              text: 'בכמה דרכים ניתן לחלק 33 ילדות לשלוש קבוצות כדורגל, אחת בגודל 12, אחת בגודל 11 ואחת בגודל 10?',
            },
          ],
        },
      },
      {
        id: '6',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'permutations_combinations',
            summary: 'מספר הדרכים להושיב 10 גברים ו-10 נשים סביב שולחן עגול',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'permutations_combinations',
            summary: 'בכמה מהן אין גבר היושב לצד גבר אחר',
          },
        ],
        number: 6,
        points: 8,
        summary:
          'הושבת 10 גברים ו-10 נשים סביב שולחן עגול: (א) מספר הסידורים; (ב) מספר הסידורים שבהם אין שני גברים סמוכים',
        wording: {
          parts: [
            { id: 'א', text: 'בכמה דרכים ניתן להושיב 10 גברים ו- 10 נשים סביב שולחן עגול?' },
            { id: 'ב', text: 'בכמה מהדרכים הנ"ל לא יושב שום גבר לצידו של גבר אחר?' },
          ],
        },
      },
      {
        id: '7',
        number: 7,
        type: 'proof_short',
        topic: 'combinatorial_proof',
        topics: ['permutations'],
        points: 8,
        summary:
          'השלימו הוכחה קומבינטורית ל-$n\\cdot n!+(n-1)(n-1)!+\\ldots+1\\cdot1!=(n+1)!-1$: אגף ימין סופר את התמורות של $\\{1,\\ldots,n+1\\}$ שאינן הזהות; מה מייצג המחובר $k\\cdot k!$',
        wording: {
          text: 'השלימו את החסר בהוכחה הקומבינטורית הבאה:\n$n\\cdot n!+(n-1)\\cdot(n-1)!+...+1\\cdot1!=(n+1)!-1$\nבאגף ימין רשום מספר הפרמוטציות של $\\{1,2,...,n+1\\}$ שאינן פרמוטצית הזהות.\nבאגף שמאל מייצג המחובר $k\\cdot k!$ את הפרמוטציות בהן ...\n(הוסיפו במלבן שלהלן לא יותר מ- 20 מילים):',
        },
      },
      {
        id: '8',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'functions',
            summary: 'מספר הפונקציות מקבוצה בגודל 10 לקבוצה בגודל 5',
          },
          { id: 'ב', type: 'compute', topic: 'inclusion_exclusion', summary: 'כמה מהן על' },
          { id: 'ג', type: 'compute', topic: 'injection_surjection', summary: 'כמה מהן חח"ע' },
        ],
        number: 8,
        topics: ['inclusion_exclusion'],
        points: 8,
        summary:
          'מקבוצה בגודל 10 לקבוצה בגודל 5: (א) מספר הפונקציות; (ב) כמה מהן על; (ג) כמה מהן חח"ע',
        wording: {
          parts: [
            { id: 'א', text: 'מספר הפונקציות מקבוצה בגודל 10 לקבוצה בגודל 5 הוא' },
            { id: 'ב', text: 'מספר הפונקציות הנ"ל שהן על הוא' },
            { id: 'ג', text: 'מספר הפונקציות בסעיף א\' שהן חח"ע הוא' },
          ],
        },
      },
      {
        id: '9',
        topics: ['permutations'],
        number: 9,
        type: 'compute',
        topic: 'permutations_combinations',
        points: 8,
        summary:
          '$S_{17}$ — $D(\\sigma)$ סופר זוגות $(i,j)$ עם $i<j$, $\\sigma(i)=j,\\sigma(j)=i$; חשבו $\\sum_{\\sigma\\in S_{17}}D(\\sigma)$',
        wording: {
          text: 'תהי $S_{17}$ קבוצת כל הפרמוטציות של $\\{1,...,17\\}$. עבור $\\sigma\\in S_{17}$ נסמן\n$D(\\sigma)=|\\{(i,j):i<j\\le17,\\ \\sigma(i)=j,\\sigma(j)=i\\}|$\n$\\sum_{\\sigma\\in S_{17}}D(\\sigma)=$',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'counterexample',
        topic: 'degree_sequence',
        points: 8,
        summary: 'ציירו גרף על 10 קדקודים שבו לכל קדקוד דרגה שונה, או הסבירו מדוע אין כזה',
        wording: {
          text: 'ציירו גרף על 10 קדקודים בו לכל קדקוד דרגה אחרת או הסבירו בפחות מ- 30 מילים מדוע אין גרף כזה.',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'compute',
        topic: 'catalan',
        points: 8,
        summary:
          '$D_n$ מספר המשולושים (טריאנגולציות) של מצולע קמור בן $n+2$ קדקודים, $D_0=D_1=1$ — בטאו $D_n$ ב-$D_0,\\ldots,D_{n-1}$',
        wording: {
          text: 'יהי $D_n$ מספר הדרכים לחלק מצולע קמור בעל $n+2$ קדקודים למשולשים באמצעות אלכסונים שאינם נחתכים. נגדיר $D_0=D_1=1$.\nעבור $n\\ge2$ בטאו את $D_n$ באמצעות $D_0,D_1,D_2,...,D_{n-1}$\n$D_n=$',
        },
      },
      {
        id: '12',
        topics: ['trees'],
        number: 12,
        type: 'compute',
        topic: 'prufer_sequence',
        points: 8,
        summary:
          'מספר העצים על $\\{1,\\ldots,17\\}$ עם 8 עלים, 8 קדקודים בדרגה 2 וקדקוד אחד בדרגה גבוהה מ-2',
        wording: {
          text: 'כמה עצים יש על קבוצת הקדקודים $\\{1,2,...,17\\}$ בהם יש 8 עלים, 8 קדקודים בדרגה 2, וקדקוד אחד בדרגה גבוהה מ- 2?',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'compute',
        topic: 'bipartite',
        topics: ['trees', 'connectivity'],
        points: 8,
        summary:
          'יער $G$ עם 20 קדקודים ו-15 צלעות (כלומר 5 רכיבי קשירות) — בכמה דרכים לצבוע את קדקודיו בשחור/לבן כך ששכנים מקבלים צבעים שונים',
        wording: {
          text: 'יהי $G$ גרף חסר מעגלים בו יש 20 קדקודים ו- 15 צלעות. בכמה דרכים ניתן לצבוע את קדקודי הגרף כך שכל קדקוד נצבע שחור או לבן וקדקודים שכנים מקבלים צבעים שונים?',
        },
      },
      {
        id: '14',
        number: 14,
        type: 'compute',
        topic: 'euler_path',
        topics: ['bipartite'],
        points: 8,
        summary:
          'הגרף הדו-צדדי השלם $K_{n,m}$ — עבור אילו $(m,n)$ יש בו מסילת אוילר אך לא מעגל אוילר',
        wording: {
          text: '$K_{n,m}=(V_1,V_2,E)$ הוא הגרף הדו-צדדי השלם בין קבוצות הקדקודים $V_1$ ו- $V_2$ כש $|V_1|=n$ , $|V|_2=m$ ו $E$ היא קבוצת כל ה $m\\cdot n$ צלעות בינהן. עבור איזה ערכים של הזוג $(m,n)$ יש בגרף זה מסילת אוילר? (שימו לב, מסילה ולא מעגל!)',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2007 (תשס"ז) — מועד ב'.  (11.05.07).
  //  Flat format: 14 שאלות חובה, 8 נק' כל אחת (מקס' 100).
  // ════════════════════════════════════════════════════════════════
  {
    code: '2007w_ב_I',
    source: '80181_2007_1_2_1',
    year: 2007,
    moed: 'ב',
    semester: 'winter',
    date: '11.05.07',
    lecturers: ["פרופ' אהוד פרידגוט", 'ד"ר חגית לסט'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל השאלות',
        points: 100,
        choose: 14,
        from: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14'],
        note: "ענו על כל 14 השאלות — 8 נק' כל אחת, ציון מקסימלי 100; בשאלה 1 תשובה שגויה מורידה נקודות",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'counterexample',
        closed: 'multi',
        topic: 'function_composition',
        topics: ['injection_surjection'],
        points: 8,
        summary:
          'טבלת אמת/שקר עבור $f:A\\to B$, $g:B\\to C$: גרירות בין חח"ע/על של $g\\circ f$ לבין חח"ע/על של $f,g$',
        wording: {
          text: 'סמנו מול כל טענה "נכון" או "לא נכון". $A,B,C$ הן קבוצות ו- $f:A\\to B,\\ g:B\\to C$ פונקציות. אזי:\n$g\\circ f$ חח"ע אזי $g$ חח"ע  נכון / לא נכון\n$g\\circ f$ חח"ע אז $f$ חח"ע  נכון / לא נכון\n$g$ על אז $g\\circ f$ על  נכון / לא נכון\n$f$ חח"ע ו- $g$ על אז $g\\circ f$ על  נכון / לא נכון',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'compute',
        topic: 'sets',
        points: 8,
        summary:
          '$A_i=\\{1,\\ldots,i\\}$ — חשבו ביטוי הפרשים סימטריים מקונן $(A_{10}\\Delta A_6\\Delta A_8\\Delta A_1)\\Delta(\\ldots)$',
        wording: {
          text: 'לכל $1\\le i\\le10$ יהי $A_i=\\{1,2,...,i\\}$. נשתמש בסימון הבא להפרש הסימטרי של שתי קבוצות: $A\\Delta B=(A\\cup B)\\setminus(A\\cap B)$.\nרשמו את איברי $(A_{10}\\Delta A_6\\Delta A_8\\Delta A_1)\\Delta((A_2\\Delta A_3)\\Delta(A_7\\Delta A_4\\Delta A_5\\Delta A_9))$ במלבן:',
        },
      },
      {
        id: '3',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'permutations_combinations',
            summary: 'בכמה דרכים ניתן להושיב 10 גברים ו-10 נשים על ספסל',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'permutations_combinations',
            summary: 'בכמה מהסידורים יושבת אישה בקצה הימני של הספסל',
          },
        ],
        number: 3,
        points: 8,
        summary:
          'הושבת 10 גברים ו-10 נשים על ספסל: (א) מספר הסידורים; (ב) כמה מהם עם אישה בקצה הימני',
        wording: {
          parts: [
            {
              id: 'א',
              text: 'בכמה דרכים ניתן להושיב 10 גברים ו- 10 נשים על ספסל? (בספירה זו אנשים שונים נחשבים ל... שונים!)',
            },
            { id: 'ב', text: 'בכמה מהסידורים הנ"ל יושבת אישה בקצה הימיני של הספסל?' },
          ],
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'multinomial',
        points: 8,
        summary:
          'חשבו $\\sum_{(a_1,\\ldots,a_4):\\,\\sum a_i=10}\\binom{10}{a_1,a_2,a_3,a_4}$, עם $0\\in\\mathbb{N}$',
        wording: {
          text: 'יהי $A=\\{(a_1,a_2,a_3,a_4)\\mid\\sum_{i=1}^{4}a_i=10,a_i\\in\\mathbb{N}\\ \\forall i\\}$ (כרגיל, נסכים כי $0\\in\\mathbb{N}$)\nאזי $\\sum_{(a_1,a_2,a_3,a_4)\\in A}\\binom{10}{a_1,a_2,a_3,a_4}=$',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'counting_basic',
        topics: ['binomial'],
        points: 8,
        summary: 'מספר תת-הקבוצות של $\\{1,\\ldots,10\\}$ שגודלן זוגי',
        wording: { text: 'מספר התת-קבוצות של $\\{1,2,...,10\\}$ שגודלן הוא זוגי הוא' },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'fourth_problem',
        topics: ['counting_basic'],
        points: 8,
        summary: 'חלוקת 15 תפוחים זהים ו-10 תפוחים זהים ל-4 ילדים שונים',
        wording: { text: 'מספר הדרכים לחלק 15 תפוזים זהים ו- 10 תפוחים זהים ל- 4 ילדים שונים הוא' },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        topic: 'inclusion_exclusion',
        topics: ['fourth_problem'],
        points: 8,
        summary: 'מספר הפתרונות השלמים של $\\sum_{i=1}^{8}X_i=27$ עם $1\\le X_i\\le 5$',
        wording: {
          text: 'מספר הפתרונות של המשוואה $\\sum_{i=1}^{8}X_i=27$, כך שכל ה- $X_i$ הם שלמים, וכמו כן $1\\le X_i\\le5$ לכל $i$, הוא',
        },
      },
      {
        id: '8',
        topics: ['permutations'],
        number: 8,
        type: 'compute',
        topic: 'permutations_combinations',
        points: 8,
        summary:
          '$S_{17}$, $\\mathrm{fix}(\\sigma)=|\\{i:\\sigma(i)=i\\}|$ — חשבו $\\sum_{\\sigma\\in S_{17}}\\binom{\\mathrm{fix}(\\sigma)}{2}$',
        wording: {
          text: '$S_{17}$ היא קבוצת כל הפרמוטציות של $\\{1,2,...,17\\}$.\nעבור $\\sigma\\in S_{17}$ נגדיר $\\mathrm{fix}(\\sigma)=|\\{i:\\sigma(i)=i\\}|$\nאזי $\\sum_{\\sigma\\in S_{17}}\\binom{\\mathrm{fix}(\\sigma)}{2}=$',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'counterexample',
        topic: 'pigeonhole',
        points: 8,
        summary:
          'האם יש קבוצה $A$ של 6 שלמים בין 1 ל-11 שלכל שתי תת-קבוצות שונות $B,C$ מתקיים $\\sum_B x\\ne\\sum_C y$',
        wording: {
          text: 'האם יש קבוצה $A$ של 6 שלמים בין 1 ל- 11 כך שלכל 2 תת קבוצות שונות $B,C\\subseteq A$ מתקיים\n$\\sum_{x\\in B}x\\ne\\sum_{y\\in C}y$?\nהוכיחו את תשובתכם בפחות מארבעים מלים.',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'counterexample',
        topic: 'erdos_szekeres',
        topics: ['pigeonhole'],
        points: 8,
        summary:
          'האם קיימת סדרה של 25 מספרים ממשיים שונים שאין בה תת-סדרה מונוטונית באורך 6? (הוכיחו/הפריכו)',
        wording: {
          text: 'האם יש סדרה של 25 מספרים ממשיים שונים ללא תת סדרה מונוטונית באורך 6? אם יש - רשמו אחת כזאת, ואם אין – נמקו בפחות מארבעים מלים מדוע אין כזאת. (הנחייה שאין להסיק מתוכה על התשובה הנכונה: אם אתם רושמים סידרה כזאת, אין צורך לנמק. אם אתם מוכיחים שאין כזאת, מותר להסתמך על משפטים שנלמדו בכיתה. )',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'compute',
        topic: 'catalan',
        points: 8,
        summary: 'הסדרה $X_n=\\sum_{i=0}^{n-1}X_i X_{n-1-i}$, $X_0=X_1=1$ — מצאו $X_{17}$',
        wording: {
          text: 'נתונה סדרה בה $X_0=X_1=1$ ו $X_n=\\sum_{i=0}^{n-1}X_iX_{n-1-i}$ עבור $2\\le n$.\nמצאו את $X_{17}$.',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'counterexample',
        topic: 'trees',
        topics: ['degree_sequence'],
        points: 8,
        summary: 'יער עם 10 עצים ו-51 צלעות — הוכיחו/הפריכו שיש בו עץ עם יותר מ-6 קדקודים',
        wording: {
          text: 'נתון יער ובו 10 עצים ו- 51 צלעות. הוכיחו או הפריכו בפחות מ- 30 מלים את העובדה שיש בו עץ עם יותר מ- 6 קדקודים.',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'compute',
        topic: 'hamilton_path',
        topics: ['bipartite'],
        points: 8,
        summary: 'מספר מעגלי המילטון בגרף הדו-צדדי השלם $K_{10,10}$ (עד כדי נקודת התחלה וכיוון)',
        wording: {
          text: 'מעגל המילטון בגרף הוא מעגל פשוט העובר בכל קדקודי הגרף. כמה מעגלי המילטון יש בגרף הדו-צדדי השלם $K_{10,10}$? שימו לב: במעגל אין חשיבות לנקודת ההתחלה או לכיוון, למשל בגרף עם קדקודים $a,b,c,d$ יחשבו שלושת המעגלים הבאים לאותו מעגל:\n$(a\\to b\\to c\\to d\\to a)$, $(b\\to c\\to d\\to a\\to b)$, $(d\\to c\\to b\\to a\\to d)$,\nשכן השני הוא כמו הראשון, רק עם נקודת התחלה אחרת, והשלישי הוא אותו מעגל בסדר הפוך.',
        },
      },
      {
        id: '14',
        number: 14,
        type: 'compute',
        topic: 'bipartite',
        topics: ['connectivity'],
        points: 8,
        summary:
          '$B(G)$ = מספר הצביעות התקינות של $G$ בשחור/לבן (שכנים בצבעים שונים) — הערך המקסימלי האפשרי כש-$G$ בעל 20 קדקודים ו-101 צלעות, ונמקו',
        wording: {
          text: 'יהי $G$ גרף. נסמן ב $B(G)$ את מספר הדרכים השונות בהן ניתן לצבוע את קדקודי $G$ כך שכל קדקוד נצבע בשחור או בלבן וקדקודים שכנים מקבלים צבעים שונים. מהו הערך המקסימלי האפשרי של $B(G)$ אם נתון של $G$ יש 20 קדקודים ו 101 צלעות? נמקו בקצרה!',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2008 (תשס"ח) — מועד ב'.  (27.06.08).
  //  Flat format: 17 שאלות, 6 נק' כל אחת; הציון לא בהכרח שווה לסכום הנקודות.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2008w_ב_I',
    source: '80181_2008_1_2_1',
    year: 2008,
    moed: 'ב',
    semester: 'winter',
    date: '27.06.08',
    lecturers: ["פרופ' גיל קלעי", "פרופ' אהוד פרידגוט"],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל השאלות',
        points: 100,
        choose: 17,
        from: [
          '1',
          '2',
          '3',
          '4',
          '5',
          '6',
          '7',
          '8',
          '9',
          '10',
          '11',
          '12',
          '13',
          '14',
          '15',
          '16',
          '17',
        ],
        note: "17 שאלות, 6 נק' כל אחת; הציון אינו בהכרח סכום הנקודות (גדול או שווה לו)",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'compute',
        topic: 'binomial',
        points: 6,
        summary: 'חשבו ובטאו בביטוי סגור את $\\sum_{k=1}^{17}\\binom{17}{k}\\binom{k}{2}$',
        wording: {
          text: 'רישמו במלבן למה שווה הסכום הבא\n$\\sum_{k=1}^{17}\\binom{17}{k}\\binom{k}{2}=$',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'compute',
        topic: 'fourth_problem',
        topics: ['counting_basic'],
        points: 6,
        summary: 'בכמה דרכים לחלק 100 אשכוליות זהות ו-50 תפוזים זהים ל-50 ילדים שונים',
        wording: {
          text: 'בכמה דרכים ניתן לחלק 100 אשכוליות (זהות) ו50 תפוזים (זהים) ל50 ילדים (שונים)?',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'permutations_combinations',
        points: 6,
        summary:
          'בכמה דרכים לחלק 17 גברים שונים ו-17 נשים שונות לזוגות, כך שכל זוג מורכב מאישה וגבר',
        wording: {
          text: 'בכמה דרכים ניתן לחלק 17 גברים (שונים) ו17 נשים (שונות) לזוגות, אשה עם גבר?',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'permutations_combinations',
        points: 6,
        summary: 'בכמה דרכים לחלק 34 אנשים שונים ל-17 זוגות לא-מסומנים',
        wording: { text: 'בכמה דרכים ניתן לחלק 34 אנשים (שונים) לזוגות?' },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'multinomial',
        topics: ['binomial'],
        points: 6,
        summary:
          'חשבו $\\sum_{x_1+x_2+x_3=17}\\binom{17}{x_1,x_2,x_3}$ (סכום על כל השלשות $x_i\\in\\mathbb{N}$)',
        wording: {
          text: 'למה שווה הסכום הבא, כשהסכימה היא על כל השלשות הסדורות $(x_1,x_2,x_3)$ של מספרים טבעיים שסכומם שבע עשרה? (לצורך העניין אפס מוגדר כמספר טבעי).\n$\\sum\\binom{17}{x_1,x_2,x_3}=$',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'fourth_problem',
        points: 6,
        summary:
          'כמה מחוברים יש בסכום שבשאלה הקודמת — מספר השלשות $(x_1,x_2,x_3)\\in\\mathbb{N}^3$ עם $x_1+x_2+x_3=17$',
        wording: { text: 'כמה מחוברים יש בסכום שבשאלה הקודמת?' },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        topic: 'inclusion_exclusion',
        topics: ['fourth_problem'],
        points: 6,
        summary:
          'עשר מתרגלות בודקות 40 בחינות — מספר חלוקות העומס שבהן כל אחת בודקת בין 1 ל-10 בחינות ($\\sum_{i=1}^{10}x_i=40$, $1\\le x_i\\le 10$)',
        wording: {
          text: 'עשר מתרגלות בודקות 40 בחינות. בכמה דרכים ניתן לחלק את עומס הבדיקה אם דורשים שכל אחת תבדוק לפחות בחינה אחת ולא יותר מעשר בחינות?',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'prufer_sequence',
        topics: ['trees', 'degree_sequence'],
        points: 6,
        summary:
          'מספר העצים על $\\{1,\\ldots,10\\}$ שבהם קדקוד יחיד בדרגה 3 וכל יתר הקדקודים בדרגה 1 או 2',
        wording: {
          text: 'כמה עצים יש על קבוצת הקדקודים $\\{1,2,...10\\}$ שבם יש קדקוד יחיד בדרגה שלוש וכל שאר הקדקודים הם בדרגה שתיים או אחד?',
        },
      },
      {
        id: '9',
        topics: ['trees'],
        number: 9,
        type: 'compute',
        topic: 'prufer_sequence',
        points: 6,
        summary: 'מספר העצים על $\\{1,\\ldots,10\\}$ שבהם $\\{1,2\\}$ היא צלע',
        wording: {
          text: 'כמה עצים יש על קבוצת הקדקודים $\\{1,2,...10\\}$ שבם $\\{1,2\\}$ היא צלע?',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'compute',
        topic: 'power_set',
        topics: ['counting_basic', 'binomial'],
        points: 6,
        summary: '$A=P(\\{1,\\ldots,17\\})$ — מספר איברי $A$ (תת-קבוצות) שגודלם זוגי',
        wording: {
          text: 'תהי $A=P[\\{1,2,...17\\}]$ קבוצת כל התת-קבוצות של $\\{1,2,...17\\}$. מספר האיברים של $A$ שגודלם הוא זוגי הוא:',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'compute',
        topic: 'sets',
        topics: ['power_set'],
        points: 6,
        summary:
          '$B=a_1\\Delta a_2\\Delta\\cdots\\Delta a_m$ כש-$a_i$ עוברים על כל איברי $A$ מהשאלה הקודמת — מספר איברי $B$, או הסבירו מדוע $B$ אינה מוגדרת היטב',
        wording: {
          text: 'נגדיר $B=a_1\\Delta a_2\\Delta...\\Delta a_m$ כשהקבוצות $a_i$ המופיעות בהפרשים הסימטריים הן כל איברי הקבוצה $A$ המוגדרת בשאלה הקודמת. חשבו מהו מספר האיברים ב$B$, או הסבירו בפחות משלושים מלים מדוע $B$ אינה מוגדרת היטב.',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'compute',
        topic: 'stable_matching',
        topics: ['matching'],
        points: 6,
        summary:
          'אורי, עומר, גיל ואהוד מתחלקים לזוגות; בהינתן ההעדפות — רשמו את בני הזוג האפשריים של גיל אם דורשים שהזיווג יהיה יציב',
        wording: {
          text: 'אורי, עומר, גיל ואהוד צריכים להתחלק לזוגות למטרת בדיקת בחינות במתמטיקה דיסקרטית. העדפותיהם לגבי בחירת בן הזוג הן:\nאורי: עומר $>$ גיל $>$ אהוד\nעומר: גיל $>$ אהוד $>$ אורי\nגיל: אהוד $>$ אורי $>$ עומר\nאהוד: אורי $>$ עומר $>$ גיל\nרישמו במלבן את רשימת בני הזוג האפשריים של גיל אם דורשים שהזיווג יהיה יציב.',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'compute',
        topic: 'inclusion_exclusion',
        topics: ['derangement', 'permutations'],
        points: 6,
        summary:
          'מספר התמורות של $\\{1,\\ldots,17\\}$ שבהן אף איבר אינו עובר לאיבר הגדול ממנו בדיוק ב-1, וגם 17 אינו עובר ל-1',
        wording: {
          text: 'כמה פונקציות חד-חד ערכות יש מהקבוצה $\\{1,2,...17\\}$ לעצמה כך שאף איבר לא עובר לאיבר הגדול ממנו בדיוק באחד, וכמו כן 17 אינו עובר ל 1?',
        },
      },
      {
        id: '14',
        number: 14,
        type: 'compute',
        topic: 'catalan',
        topics: ['lattice_paths'],
        points: 6,
        summary:
          'מספר הסדרות באורך 100 עם בדיוק 50 איברים $+1$ ו-50 איברים $-1$ שבהן כל סכום חלקי (i האיברים הראשונים) אי-שלילי',
        wording: {
          text: 'כמה סדרות יש באורך 100 שבן יש בדיוק חמישים איברים השווים ל1, בדיוק חמישים איברים השווים ל $-1$, וכך שלכל $100\\ge i\\ge0$ סכום $i$ האיברים הראשונים בסדרה הוא אי-שלילי?',
        },
      },
      {
        id: '15',
        number: 15,
        type: 'compute',
        topic: 'lattice_paths',
        points: 6,
        summary:
          'באותו אוסף סדרות (50 פעמים $+1$ ו-50 פעמים $-1$) — מספר הסדרות שקיימים בהן $i<j$ עם סכום $i$ הראשונים שלילי וסכום $j$ הראשונים חיובי',
        wording: {
          text: 'כמה סדרות יש באורך 100 שבן יש בדיוק חמישים איברים השווים ל1, בדיוק חמישים איברים השווים ל $-1$ כך שקיימים $j<i$ כך שסכום $i$ האיברים הראשונים הוא שלילי וסכום $j$ האיברים הראשונים הוא חיובי?',
        },
      },
      {
        id: '16',
        number: 16,
        type: 'compute',
        topic: 'graph_basic',
        topics: ['connectivity'],
        points: 6,
        summary: 'מהו מספר הצלעות המקסימלי בגרף פשוט בן 100 קדקודים שאינו מכיל מעגל באורך זוגי',
        wording: {
          text: 'מהו מספר הצלעות הגדול ביותר האפשרי בגרף פשוט בעל 100 קדקודים שאינו מכיל מעגל באורך איזוגי? (גרף פשוט = חסר לולאות וללא צלעות כפולות).',
        },
      },
      {
        id: '17',
        number: 17,
        type: 'compute',
        topic: 'ramsey',
        points: 6,
        summary:
          'מצאו ביטוי $f(k,n)$ כך שאם ערכו קטן מ-1 אזי בכל צביעה של צלעות $K_n$ בשלושה צבעים קיים תת-גרף שלם $K_k$ חד-צבעי',
        wording: {
          text: 'רישמו במלבן פונקציה $f(k,n)$ כך שאם $k$ ו $n$ הם כאלו שעבורם ערכה של הפונקציה קטן מ1 אזי מובטח שבכל צביעה של צלעות הגרף השלם על $n$ קדקודים בשלושה צבעים בהכרח יש תת-גרף שלם על $k$ קדקודים שכל צלעותיו צבועות באותו צבע. לדוגמא, הפונקציה $f(k,n)=k/n$ איננה עונה על הדרישות, כי למשל כש $n=4$ ו $k=3$ ערך הפונקציה קטן מ1 אבל בכל זאת ניתן לצבוע את צלעות הגרף השלם על 4 קדקודים בשלושה צבעים ללא משולש חד-צבעי.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2008 (תשס"ח) — מועד ג'.  (13.10.08).
  //  Flat format: 16 שאלות, 6 נק' כל אחת; קנס על תשובה שגויה בשאלה 9 בלבד.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2008w_ג_I',
    source: '80181_2008_1_3_1',
    year: 2008,
    moed: 'ג',
    semester: 'winter',
    date: '13.10.08',
    lecturers: ["פרופ' גיל קלעי", "פרופ' אהוד פרידגוט"],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל השאלות',
        points: 100,
        choose: 16,
        from: [
          '1',
          '2',
          '3',
          '4',
          '5',
          '6',
          '7',
          '8',
          '9',
          '10',
          '11',
          '12',
          '13',
          '14',
          '15',
          '16',
        ],
        note: "16 שאלות, 6 נק' כל אחת; קנס על תשובה שגויה בשאלה 9 בלבד",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'compute',
        topic: 'inclusion_exclusion',
        topics: ['fourth_problem'],
        points: 6,
        summary:
          'גיל, אהוד, עומר ואורי בודקים 230 מחברות זהות — מספר חלוקות העומס שבהן כל אחד בודק לפחות 15 מחברות (חשוב רק כמה כל אחד בודק)',
        wording: {
          text: 'גיל, אהוד, עומר ואורי בודקים 230 מחברות בחינה במתמטיקה דיסקרטית. בכמה דרכים ניתן לחלק את עומס הבדיקה כך שכל אחד יבדוק לפחות 15 מחברות אם מה שחשוב זה רק כמה מחברות כל אחד בודק?',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'compute',
        topic: 'inclusion_exclusion',
        topics: ['injection_surjection'],
        points: 6,
        summary:
          'כשאלה 1 אך המחברות שונות זו מזו וחשוב גם מי בודק כל מחברת (התאמת 230 מחברות שונות ל-4 בודקים, כל אחד $\\ge15$)',
        wording: {
          text: 'מה מספר הדרכים לחלק את עומס הבדיקה, כמו בשאלה הקודמת, אלא שכעת המחברות שונות זו מזו, וחשוב גם מי בודק כל מחברת?',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'inclusion_exclusion',
        topics: ['fourth_problem'],
        points: 6,
        summary:
          'עשר מתרגלות בודקות 50 בחינות — מספר החלוקות שבהן כל אחת בודקת בין 1 ל-10 בחינות ($\\sum x_i=50$, $1\\le x_i\\le10$)',
        wording: {
          text: 'עשר מתרגלות בודקות 50 בחינות. בכמה דרכים ניתן לחלק את עומס הבדיקה אם דורשים שכל אחת תבדוק לפחות בחינה אחת ולא יותר מעשר בחינות?',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'counting_basic',
        points: 6,
        summary: 'מספר המחרוזות ב-$\\{0,1,2,3\\}^{17}$ שסכום הקואורדינטות שלהן אי-זוגי',
        wording: {
          text: 'מהו מספר המחרוזות ב $\\{0,1,2,3\\}^{17}$ בהן סכום הקואורדינאטות הוא איזוגי?',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'prufer_sequence',
        topics: ['trees', 'degree_sequence'],
        points: 6,
        summary:
          'מספר העצים על $\\{1,\\ldots,12\\}$ עם $d(1)=d(2)=5$, $d(3)=3$ ו-$d(4)=\\cdots=d(12)=1$',
        wording: {
          text: 'כמה עצים יש על קבוצת הקדקודים $\\{1,2,...,12\\}$ אם דורשים $d(1)=d(2)=5$, $d(3)=3$, $d(4)=d(5)=...=d(12)=1$?',
        },
      },
      {
        id: '6',
        topics: ['trees'],
        number: 6,
        type: 'compute',
        topic: 'prufer_sequence',
        points: 6,
        summary: 'מספר העצים על $\\{1,\\ldots,n\\}$ שבהם $\\{1,2\\}$ היא צלע',
        wording: {
          text: 'כמה עצים יש על קבוצת הקדקודים $\\{1,2,...,n\\}$ שבם $\\{1,2\\}$ היא צלע?',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        topic: 'connectivity',
        topics: ['trees', 'degree_sequence'],
        points: 6,
        summary:
          'יער עם 170 קדקודים ו-100 קדקודים בדרגה 1 (עלים) — כתבו את מספר רכיבי הקשירות, או הסבירו מדוע אין די מידע',
        wording: {
          text: 'ביער יש 170 קדקודים ו 100 קדקדים בדרגה 1 (עלים). כתבו את מספר רכיבי הקשירות או הסבירו בפחות משלושים מלים מדוע אין מידע מספיק לפתרון השאלה.',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'permutations_combinations',
        points: 6,
        summary:
          'בכמה דרכים להושיב 17 גברים ו-17 נשים בשורה על ספסל כך שאין גבר ליד גבר ואין אישה ליד אישה (סידור מתחלף)',
        wording: {
          text: 'בכמה דרכים ניתן לסדר על ספסל 17 גברים ו17 נשים אם אסור להושיב גבר ליד גבר ואישה ליד אישה?',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'compute',
        topic: 'permutations_combinations',
        points: 6,
        summary: 'כיצד משתנה התשובה לשאלה הקודמת אם הישיבה סביב שולחן עגול (סיבובים נחשבים זהים)',
        wording: {
          text: 'כיצד תשתנה התשובה לשאלה הנ"ל אם הישיבה היא סביב שולחן עגול (וסידורים נחשבים זהים אם אחד מתקבל מהשני ע"י סיבוב)?',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'compute',
        topic: 'permutations_combinations',
        topics: ['inclusion_exclusion'],
        points: 6,
        summary:
          '$\\mathrm{FIX}(\\sigma)$ = מספר נקודות השבת של $\\sigma$ — חשבו $\\sum_{\\sigma\\in S_{19}}\\binom{\\mathrm{FIX}(\\sigma)}{4}$',
        wording: {
          text: 'עבור תמורה $\\sigma$ נסמן ב $FIX(\\sigma)$ את מספר נקודות השבת שלה. חשבו את $\\sum\\binom{FIX(\\sigma)}{4}$ כשהסכום הוא על כל התמורות של המספרים $1...19$.',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'compute',
        topic: 'catalan',
        points: 6,
        summary: 'בכמה דרכים לחלק מצולע קמור בעל 17 צלעות למשולשים בעזרת אלכסונים שאינם נחתכים',
        wording: {
          text: 'בכמה דרכים ניתן לחלק מצולע קמור בעל שבע עשרה צלעות למשולשים בעזרת אלכסונים שאינם נחתכים?',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'compute',
        topic: 'graph_basic',
        points: 6,
        summary: 'כמה גרפים (מסומנים) שונים יש על קבוצת הקדקודים $\\{1,2,3,4,5\\}$',
        wording: { text: 'כמה גרפים שונים יש על קבוצת הקדקודים $\\{1,2,3,4,5\\}$?' },
      },
      {
        id: '13',
        number: 13,
        type: 'compute',
        topic: 'trees',
        topics: ['graph_basic'],
        points: 6,
        summary: 'מהו מספר הצלעות המקסימלי בגרף פשוט בן 100 קדקודים שאינו מכיל מעגל',
        wording: {
          text: 'מהו מספר הצלעות הגדול ביותר האפשרי בגרף פשוט בעל 100 קדקודים שאינו מכיל מעגל? (גרף פשוט = חסר לולאות וללא צלעות כפולות).',
        },
      },
      {
        id: '14',
        number: 14,
        type: 'counterexample',
        topic: 'degree_sequence',
        points: 6,
        summary: 'ציירו גרף 3-רגולרי על 13 קדקודים, או הסבירו מדוע אין כזה',
        wording: {
          text: 'ציירו גרף 3-רגולרי בעל שלשה עשר קדקודים או הסבירו בפחות משלושים מלים מדוע אין גרף כזה.',
        },
      },
      {
        id: '15',
        number: 15,
        type: 'compute',
        topic: 'stable_matching',
        topics: ['matching'],
        points: 6,
        summary:
          'אורי, עומר, גיל ואהוד מתחלקים לזוגות; בהינתן ההעדפות — רשמו את בני הזוג האפשריים והבלתי-אפשריים של אורי אם דורשים זיווג יציב',
        wording: {
          text: 'אורי, עומר, גיל ואהוד צריכים להתחלק לזוגות למטרת בדיקת בחינות במתמטיקה דיסקרטית. העדפותיהם לגבי בחירת בן הזוג הן:\nאורי: עומר $>$ אהוד $>$ גיל\nעומר: אהוד $>$ אורי $>$ גיל\nגיל: אהוד $>$ אורי $>$ עומר\nאהוד: אורי $>$ עומר $>$ גיל\nרישמו במלבן את רשימת בני הזוג האפשריים של אורי ואת רשימת בני הזוג הבלתי אפשריים של אורי אם דורשים שהזיווג יהיה יציב.',
        },
      },
      {
        id: '16',
        number: 16,
        type: 'proof_short',
        topic: 'combinatorial_proof',
        topics: ['binomial'],
        points: 6,
        summary: 'הוכיחו בפחות מ-30 מילים מדוע המקדם הבינומי $\\binom{17}{6}$ מתחלק ב-17',
        wording: { text: 'הוכח בפחות משלושים מלים מדוע המקדם הבינומי (17 בחר 6) מתחלק ב-17.' },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2009 (תשס"ט) — מועד א'.  (23.02.09).
  //  3 parts: א (1 מתוך 2, מקס' 23), ב (6 קצרות ×7=42), ג (6 אמת/שקר ×6=36).
  // ════════════════════════════════════════════════════════════════
  {
    code: '2009w_א_I',
    source: '80181_2009_1_1_1',
    year: 2009,
    moed: 'א',
    semester: 'winter',
    date: '23.02.09',
    lecturers: ['ד"ר שולמית סולומון', "פרופ' צליל סלע"],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 23,
        choose: 1,
        from: ['1', '2'],
        note: 'ענו על אחת משתי השאלות',
      },
      {
        name: 'פרק ב',
        points: 42,
        choose: 6,
        from: ['3', '4', '5', '6', '7', '8'],
        note: "שש שאלות קצרות — 7 נק' כל אחת",
      },
      {
        name: 'פרק ג',
        points: 36,
        choose: 6,
        from: ['9', '10', '11', '12', '13', '14'],
        note: "סמנו נכון/לא נכון בכל שאלה: תשובה נכונה מזכה ב-6 נק', תשובה לא נכונה מורידה 2 נק'",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'proof_theorem',
        topic: 'graph_basic',
        points: 23,
        summary:
          'נסחו והוכיחו את משפט Mantel (מספר הצלעות המקסימלי בגרף נטול משולשים, עבור $n$ זוגי)',
        wording: { text: 'נסחו והוכיחו את משפט Mantel (עבור $n$ זוגי).' },
      },
      {
        id: '2',
        number: 2,
        type: 'proof_theorem',
        topic: 'planar_graph',
        points: 23,
        summary: 'הוכיחו ש-$K_{3,3}$ אינו מישורי',
        wording: { text: 'הוכיחו כי $K_{3,3}$ אינו מישורי.' },
      },

      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'permutations_combinations',
        points: 7,
        summary: 'מספר הדרכים לחלק את $\\{1,\\ldots,2n\\}$ ל-$n$ זוגות',
        wording: { text: 'מהו מספר הדרכים לחלק את הקבוצה $\\{1,...,2n\\}$ ל- $n$ זוגות?' },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'relations',
        points: 7,
        summary: 'קבוצה סופית $S$, $|S|=n$ — כמה יחסים על $S$ הם גם רפלקסיביים וגם סימטריים',
        wording: {
          text: 'תהי $S$ קבוצה סופית, $|S|=n$. כמה יחסים שהם גם רפלקסיביים וגם סימטריים ניתן להגדיר על $S$?',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'erdos_szekeres',
        points: 7,
        summary:
          'סדרו את המספרים $\\{1,\\ldots,n^2\\}$ כך שלסדרה המתקבלת אין תת-סדרה מונוטונית באורך $n+1$',
        wording: {
          text: 'סדרו את המספרים $\\{1,...,n^2\\}$ כך שלסדרה המתקבלת אין תת-סדרה מונוטונית באורך $n+1$.',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'trees',
        topics: ['degree_sequence'],
        points: 7,
        summary: 'מבין כל העצים על $\\{1,\\ldots,20\\}$ — לכמה מהם קוטר 18',
        wording: { text: 'מבין כל העצים על הקודקודים $\\{1,...,20\\}$ לכמה יש קוטר 18?' },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        topic: 'binomial',
        points: 7,
        summary: 'חשבו $\\sum_{k=0}^{10}\\left(\\tfrac{1}{2}\\right)^k(-1)^k\\binom{10}{k}$',
        wording: { text: '$\\sum_{k=0}^{10}\\left(\\frac{1}{2}\\right)^k(-1)^k\\binom{10}{k}=$' },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'permutations_combinations',
        points: 7,
        summary:
          'בכמה דרכים לסדר על ספסל 10 גברים, 10 נשים וילד אחד כך שאין גבר ליד גבר ואין אישה ליד אישה',
        wording: {
          text: 'בכמה דרכים ניתן לסדר על ספסל 10 גברים, 10 נשים וילד אחד, אם אסור להושיב גבר ליד גבר ואשה לידה אשה?',
        },
      },

      {
        id: '9',
        number: 9,
        type: 'counterexample',
        closed: 'multi',
        topic: 'planar_graph',
        points: 6,
        summary: 'אמת/שקר: גרף בעל 5 קדקודים ו-9 צלעות הוא מישורי',
        wording: { text: 'נכון / לא נכון: גרף בעל 5 קודקודים ו- 9 צלעות הוא מישורי.' },
      },
      {
        id: '10',
        number: 10,
        type: 'counterexample',
        closed: 'multi',
        topic: 'pigeonhole',
        points: 6,
        summary:
          'אמת/שקר: בכל סידור של $\\{1,\\ldots,16\\}$ על מעגל קיימים שלושה מספרים רצופים שסכומם 26',
        wording: {
          text: 'נכון / לא נכון: נסדר את המספרים $\\{1,...,16\\}$ על מעגל בסדר כלשהוא. אזי קיימים שלושה מספרים רצופים שסכומם 26.',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'compute',
        closed: 'multi',
        topic: 'ramsey',
        points: 6,
        summary: 'אמת/שקר: $5<R(3,3)$',
        wording: { text: 'נכון / לא נכון: $5<R(3,3)$' },
      },
      {
        id: '12',
        number: 12,
        type: 'counterexample',
        closed: 'multi',
        topic: 'pigeonhole',
        points: 6,
        summary: 'אמת/שקר: בכל קבוצה של 20 מספרים טבעיים יש שניים שסכומם מתחלק ב-5',
        wording: {
          text: 'נכון / לא נכון: בכל קבוצה של 20 מספרים טבעיים, ישנם שני מספרים שסכומם מתחלק ב- 5.',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'counterexample',
        closed: 'multi',
        topic: 'divisibility',
        topics: ['binomial'],
        points: 6,
        summary: 'אמת/שקר: לכל ראשוני $p>4$ מתקיים $p^2\\mid\\binom{p}{4}$',
        wording: { text: 'נכון / לא נכון: לכל $4<p$, $p$ ראשוני, $p^2\\mid\\binom{p}{4}$' },
      },
      {
        id: '14',
        number: 14,
        type: 'compute',
        closed: 'multi',
        topic: 'euler_path',
        topics: ['hamilton_path'],
        points: 6,
        summary:
          'אמת/שקר: הגרף המתקבל מ-$K_{25}$ על-ידי הסרת 4 מעגלי המילטון זרים בצלעות מכיל מעגל אוילר',
        wording: {
          text: 'נכון / לא נכון: יהי $G$ הגרף המתקבל מ- $K_{25}$ ע"י הסרת 4 מעגלי המילטון זרים בצלעות. אזי יש ב- $G$ מעגל אוילר.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2009 (תשס"ט) — מועד ב'.  (15.05.09).
  //  3 parts: א (1 מתוך 2, מקס' 23), ב (6 קצרות ×7=42), ג (6 אמת/שקר ×6=36).
  // ════════════════════════════════════════════════════════════════
  {
    code: '2009w_ב_I',
    source: '80181_2009_1_2_1',
    year: 2009,
    moed: 'ב',
    semester: 'winter',
    date: '15.05.09',
    lecturers: ['ד"ר שולמית סולומון', "פרופ' צליל סלע"],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 23,
        choose: 1,
        from: ['1', '2'],
        note: 'ענו על אחת משתי השאלות',
      },
      {
        name: 'פרק ב',
        points: 42,
        choose: 6,
        from: ['3', '4', '5', '6', '7', '8'],
        note: "שש שאלות קצרות — 7 נק' כל אחת",
      },
      {
        name: 'פרק ג',
        points: 36,
        choose: 6,
        from: ['9', '10', '11', '12', '13', '14'],
        note: "סמנו נכון/לא נכון בכל שאלה: תשובה נכונה מזכה ב-6 נק', תשובה לא נכונה מורידה 2 נק'",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'proof_theorem',
        topic: 'planar_graph',
        points: 23,
        summary: 'נסחו והוכיחו את נוסחת אוילר לגרפים מישוריים',
        wording: { text: 'נסחו והוכיחו את נוסחת אוילר לגרפים מישוריים.' },
      },
      {
        id: '2',
        number: 2,
        type: 'proof_theorem',
        topic: 'erdos_szekeres',
        points: 23,
        summary: 'נסחו והוכיחו את משפט ארדש-סקרש על קיום תת-סדרות מונוטוניות',
        wording: { text: 'נסחו והוכיחו את משפט ארדש-סקרש על קיום תת-סדרות מונוטוניות.' },
      },

      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'multinomial',
        topics: ['binomial'],
        points: 7,
        summary: 'מהו המקדם של $x^5y^3$ בפיתוח $(2+x+y)^{10}$',
        wording: { text: 'מהו המקדם של $x^5y^3$ בפיתוח של $(2+x+y)^{10}$?' },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'inclusion_exclusion',
        topics: ['fourth_problem'],
        points: 7,
        summary: 'מספר הפתרונות השלמים של $\\sum_{i=1}^{5}x_i=15$ עם $1\\le x_i\\le 4$',
        wording: {
          text: 'מהו מספר הפתרונות השלמים של: $\\sum_{i=1}^{5}x_i=15$ אם $1\\le x_i\\le4$?',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'prufer_sequence',
        topics: ['trees', 'degree_sequence'],
        points: 7,
        summary: 'כמה עצים יש על $\\{1,\\ldots,10\\}$ עם $d(4)=d(5)=d(6)=3$ ו-$d(1)=d(2)=d(3)=2$',
        wording: {
          text: 'כמה עצים על הקודקודים $\\{1,...,10\\}$ ישנם אם:\n$d(1)=d(2)=d(3)=2$, $d(4)=d(5)=d(6)=3$?',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'recurrence',
        points: 7,
        summary:
          'קוף עולה סולם בן $n$ שלבים, בכל צעד עולה שלב אחד או שניים — בכמה דרכים יגיע לשלב ה-$n$',
        wording: {
          text: 'קוף עולה על סולם בעל $n$ שלבים. בכל שלב הוא עולה צעד אחד או שני צעדים. בכמה דרכים יוכל הקוף להגיע לשלב ה- $n$ בסולם?',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        topic: 'lattice_paths',
        points: 7,
        summary:
          'בבחירות מועמד אחד זוכה ב-$a$ קולות ומועמד שני ב-$b$ קולות, $b<a$ — בכמה אופנים למנות את הקולות כך שהראשון מוביל לכל אורך המנייה',
        wording: {
          text: 'במערכת בחירות זכה מועמד אחד ב- $a$ קולות ומועמד שני ב- $b$ קולות, כך ש: $b<a$. בכמה אופנים ניתן למנות את הקולות כשהמועמד הראשון יוביל לכל אורך המנייה?',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'permutations_with_repetition',
        points: 7,
        summary: 'בכמה דרכים לסדר בשורה 3 פילים, 2 זברות וחמישה קרנפים',
        wording: { text: 'בכמה דרכים ניתן לסדר 3 פילים, 2 זברות וחמישה קרנפים בשורה?' },
      },

      {
        id: '9',
        number: 9,
        type: 'counterexample',
        closed: 'multi',
        topic: 'cardinality',
        topics: ['sets'],
        points: 6,
        summary: 'אמת/שקר: אם $A,B$ קבוצות זרות אזי $|A\\cup B|<|A|+|B|$',
        wording: { text: 'נכון / לא נכון: תהיינה $A,B$ קבוצות זרות אזי $|A\\cup B|<|A|+|B|$.' },
      },
      {
        id: '10',
        number: 10,
        type: 'counterexample',
        closed: 'multi',
        topic: 'divisibility',
        points: 6,
        summary: 'אמת/שקר: לכל $n$ מתקיים $2^n\\mid\\dfrac{(2n)!}{n!}$',
        wording: { text: 'נכון / לא נכון: לכל $n$: $2^n\\mid\\frac{(2n)!}{n!}$.' },
      },
      {
        id: '11',
        number: 11,
        type: 'counterexample',
        closed: 'multi',
        topic: 'ramsey',
        points: 6,
        summary: 'אמת/שקר: עבור $1<m,n$ מתקיים $R(m,n)<R(2,m,n)$',
        wording: { text: 'נכון / לא נכון: יהיו $1<m,n$ אזי $R(m,n)<R(2,m,n)$' },
      },
      {
        id: '12',
        number: 12,
        type: 'counterexample',
        closed: 'multi',
        topic: 'erdos_szekeres',
        points: 6,
        summary:
          'אמת/שקר: בכל סדרה $a_1,\\ldots,a_{101}$ של מספרים ממשיים שונים קיימת תת-סדרה מונוטונית באורך 11',
        wording: {
          text: 'נכון / לא נכון: בסדרה $a_1,...,a_{101}$ של מספרים ממשיים שונים קיימת תת-סדרה מונוטונית באורך 11.',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'compute',
        closed: 'multi',
        topic: 'euler_path',
        topics: ['hamilton_path'],
        points: 6,
        summary:
          'אמת/שקר: בגרף המתקבל מ-$K_{30}$ בהסרת 2 מעגלי המילטון זרים בצלעות ניתן לכסות את הצלעות ב-15 מסילות זרות בצלעות',
        wording: {
          text: 'נכון / לא נכון: יהי $G$ הגרף המתקבל מ- $K_{30}$ ע"י הסרת 2 מעגלי המילטון זרים בצלעות. אזי ניתן לכסות את צלעות $G$ ע"י 15 מסילות זרות בצלעות.',
        },
      },
      {
        id: '14',
        number: 14,
        type: 'counterexample',
        closed: 'multi',
        topic: 'matching',
        points: 6,
        summary:
          'אמת/שקר: בגרף דו-צדדי $K$-רגולרי ($3<K$, $|V_1|=|V_2|$) קיימים שני זיווגים מושלמים זרים בקשתות',
        wording: {
          text: 'נכון / לא נכון: בגרף דו-צדדי $K$ רגולרי, $3<K$, $G(V_1,V_2,E)$, בו $|V_1|=|V_2|$, קיימים שני זיווגים מושלמים זרים בקשתות.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2009 (תשס"ט) — מועד ג'.  (14.10.09).
  //  3 parts: א (1 מתוך 2, מקס' 23), ב (6 קצרות ×7=42), ג (6 אמת/שקר ×6=36).
  // ════════════════════════════════════════════════════════════════
  {
    code: '2009w_ג_I',
    source: '80181_2009_1_3_1',
    year: 2009,
    moed: 'ג',
    semester: 'winter',
    date: '14.10.09',
    lecturers: ['ד"ר שולמית סולומון', "פרופ' צליל סלע"],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'פרק א',
        points: 23,
        choose: 1,
        from: ['1', '2'],
        note: 'ענו על אחת משתי השאלות',
      },
      {
        name: 'פרק ב',
        points: 42,
        choose: 6,
        from: ['3', '4', '5', '6', '7', '8'],
        note: "שש שאלות קצרות — 7 נק' כל אחת",
      },
      {
        name: 'פרק ג',
        points: 36,
        choose: 6,
        from: ['9', '10', '11', '12', '13', '14'],
        note: "סמנו נכון/לא נכון בכל שאלה: תשובה נכונה מזכה ב-6 נק', תשובה לא נכונה מורידה 2 נק'",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'proof_theorem',
        topic: 'planar_graph',
        points: 23,
        summary: 'הוכיחו ש-$K_5$ אינו מישורי',
        wording: { text: 'הוכיחו כי $K_5$ איננו מישורי.' },
      },
      {
        id: '2',
        number: 2,
        type: 'proof_theorem',
        topic: 'euler_path',
        points: 23,
        summary: 'נסחו והוכיחו את משפט אוילר על קיום מעגלים ומסילות אוילר בגרפים',
        wording: { text: 'נסחו והוכיחו את משפט אוילר הדן בקיום מעגלים ומסילות בגרפים.' },
      },

      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'trees',
        topics: ['degree_sequence'],
        points: 7,
        summary: 'מבין כל העצים על $\\{1,\\ldots,15\\}$ — לכמה מהם קוטר 13',
        wording: { text: 'מבין כל העצים על הקודקודים $\\{1,...,15\\}$ לכמה יש קוטר 13?' },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'permutations_combinations',
        points: 7,
        summary: 'מספר הדרכים לחלק את $\\{1,\\ldots,15\\}$ לחמש שלשות',
        wording: { text: 'מהו מספר הדרכים לחלק את הקבוצה: $\\{1,...,15\\}$ לשלשות?' },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'graph_basic',
        points: 7,
        summary: 'כמה מעגלים פשוטים ייתכנו לכל היותר בגרף קשיר בעל $n$ קדקודים',
        wording: { text: 'כמה מעגלים פשוטים ייתכנו לכל היותר בגרף קשיר בעל $n$ קודקודים?' },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'graph_basic',
        points: 7,
        summary: 'כמה גרפים לא-מכוונים שקדקודיהם $\\{1,\\ldots,n\\}$ ישנם',
        wording: { text: 'כמה גרפים לא מכוונים שקודקודיהם $\\{1,...,n\\}$ ישנם?' },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        topic: 'trees',
        points: 7,
        summary: 'כמה עצים לא-מתויגים (עד כדי איזומורפיזם) בעלי 5 קדקודים ישנם',
        wording: { text: 'כמה עצים לא מתוייגים בעלי 5 קודקודים ישנם?' },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'connectivity',
        topics: ['graph_basic'],
        points: 7,
        summary: 'המספר המזערי של צלעות בגרף קשיר בעל $n$ קדקודים שקוטרו 2',
        wording: { text: 'מהו המספר המזערי של צלעות בגרף קשיר עם $n$ קודקודים מקוטר 2?' },
      },

      {
        id: '9',
        number: 9,
        type: 'counterexample',
        closed: 'multi',
        topic: 'euler_path',
        points: 6,
        summary:
          'אמת/שקר: בגרף קשיר לא-מכוון שבו כל קדקוד בדרגה זוגית ניתן לכוון את הצלעות כך שדרגת היציאה של כל קדקוד שווה לדרגת הכניסה',
        wording: {
          text: 'נכון / לא נכון: יהי $G$ גרף קשיר לא מכוון שבו לכל קודקוד דרגה זוגית, אזי ניתן לכוון את צלעות $G$ כך שדרגת היציאה של כל קודקוד תהיה שווה לדרגת הכניסה שלו.',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'counterexample',
        closed: 'multi',
        topic: 'divisibility',
        points: 6,
        summary: 'אמת/שקר: $6^n\\mid\\dfrac{(3n)!}{n!}$',
        wording: { text: 'נכון / לא נכון: $6^n\\mid\\frac{(3n)!}{n!}$' },
      },
      {
        id: '11',
        number: 11,
        type: 'counterexample',
        closed: 'multi',
        topic: 'cardinality',
        topics: ['sets'],
        points: 6,
        summary: 'אמת/שקר: לכל קבוצות $A,B$ מתקיים $|A\\cup B|=|A|+|B|$',
        wording: { text: 'נכון / לא נכון: תהיינה $A,B$ קבוצות. אזי: $|A\\cup B|=|A|+|B|$' },
      },
      {
        id: '12',
        number: 12,
        type: 'counterexample',
        closed: 'multi',
        topic: 'graph_basic',
        points: 6,
        summary: 'אמת/שקר: גרף בעל $n$ קדקודים ו-$n$ צלעות מכיל מעגל',
        wording: {
          text: 'נכון / לא נכון: יהי $G$ גרף בעל $n$ קודקודים ו- $n$ צלעות. אזי $G$ מכיל מעגל.',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'counterexample',
        closed: 'multi',
        topic: 'ramsey',
        points: 6,
        summary: 'אמת/שקר: בכל קבוצה של 7 אנשים יש 3 המכירים זה את זה או 3 שאינם מכירים זה את זה',
        wording: {
          text: 'נכון / לא נכון: בכל קבוצה של 7 אנשים יש 3 אנשים שמכירים זה את זה או 3 אנשים שאינם מכירים זה את זה.',
        },
      },
      {
        id: '14',
        number: 14,
        type: 'counterexample',
        closed: 'multi',
        topic: 'bipartite',
        points: 6,
        summary:
          'אמת/שקר: ניתן לצבוע את קדקודי מעגל $C$ בעל $n$ קדקודים בשני צבעים כך ששכנים מקבלים צבעים שונים',
        wording: {
          text: 'נכון / לא נכון: יהי $C$ גרף מעגלי בעל $n$ קודקודים. אזי ניתן לצבוע את קודקודי $C$ בשני צבעים, כך שלכל שני קודקודים שכנים צבעים שונים.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2010 (תש"ע) — מועד א'.  (09.02.10).
  //  3 parts: א (5 שאלות ×6=30, ענו על כולן), ב (1 מתוך 2 ×30), ג (2 מתוך 3 ×20=40).
  // ════════════════════════════════════════════════════════════════
  {
    code: '2010w_א_I',
    source: '80181_2010_1_1_1',
    year: 2010,
    moed: 'א',
    semester: 'winter',
    date: '09.02.10',
    lecturers: ["פרופ' אהוד פרידגוט", "פרופ' אלכסנדר לובוצקי"],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'חלק ראשון',
        points: 30,
        choose: 5,
        from: ['1', '2', '3', '4', '5'],
        note: "ענו על כל חמש השאלות — 6 נק' כל אחת, ללא נימוקים",
      },
      {
        name: 'חלק שני',
        points: 30,
        choose: 1,
        from: ['6', '7'],
        note: "ענו על אחת משתי השאלות — 30 נק'",
      },
      {
        name: 'חלק שלישי',
        points: 40,
        choose: 2,
        from: ['8', '9', '10'],
        note: "ענו על שתיים משלוש — 20 נק' כל אחת",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'compute',
        topic: 'power_set',
        topics: ['counting_basic'],
        points: 6,
        summary: 'מספר תת-הקבוצות של $\\{1,\\ldots,17\\}$',
        wording: { text: 'השלימו: מספר התת-קבוצות של $\\{1,2,...,17\\}$ הוא ___' },
      },
      {
        id: '2',
        number: 2,
        type: 'compute',
        topic: 'power_set',
        topics: ['binomial'],
        points: 6,
        summary: 'מספר תת-הקבוצות של $\\{1,\\ldots,17\\}$ שגודלן זוגי',
        wording: { text: 'השלימו: מספר התת-קבוצות של $\\{1,2,...,17\\}$ שגודלן הוא זוגי הוא ___' },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'lattice_paths',
        points: 6,
        summary:
          'מספר הדרכים לסדר 17 פלוסים ו-15 מינוסים בסדרה כך שבכל רישא לא-ריקה מספר המינוסים קטן ממש ממספר הפלוסים',
        wording: {
          text: 'השלימו: מספר הדרכים לסדר 17 פלוסים ו15 מינוסים בסדרה כך שבכל רישא לא ריקה שלה מספר המינוסים קטן ממש ממספר הפלוסים הוא___',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'connectivity',
        topics: ['trees'],
        points: 6,
        summary: 'יער עם 17 קדקודים ו-15 צלעות — מספר רכיבי הקשירות',
        wording: { text: 'השלימו: ביער עם 17 קדקודים ו15 צלעות מספר רכיבי הקשירות הוא ___' },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'inclusion_exclusion',
        points: 6,
        summary: 'רשמו את הנוסחה ל-$|A\\cup B\\cup C\\cup D|$',
        wording: { text: 'השלימו: אם $A,B,C,D$ קבוצות אז $|A\\cup B\\cup C\\cup D|=$' },
      },

      {
        id: '6',
        number: 6,
        type: 'proof_theorem',
        topic: 'matching',
        points: 30,
        summary: 'נסחו והוכיחו את משפט החתונה של הול',
        wording: { text: 'נסחו והוכיחו את משפט החתונה של הול.' },
      },
      {
        id: '7',
        number: 7,
        type: 'proof_theorem',
        topic: 'erdos_szekeres',
        points: 30,
        summary: 'נסחו והוכיחו את משפט ארדש-סקרש',
        wording: { text: 'נסחו והוכיחו את משפט ארדש-סקרש.' },
      },

      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'binomial',
        topics: ['combinatorial_proof'],
        points: 20,
        summary:
          'חשבו בשתי דרכים שונות את $\\sum_{k=0}^{n}k\\binom{n}{k}$ (אחת מהן הוכחה קומבינטורית)',
        wording: {
          text: 'חשבו בשתי דרכים שונות את הסכום $\\sum_{k=0}^{n}k\\binom{n}{k}$ (הוכחות קומבינטוריות תתקבלנה בברכה, אבל כל גישה אחרת היא בסדר גם כן).',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'compute',
        topic: 'permutations_combinations',
        topics: ['functions'],
        points: 20,
        summary:
          '$F$ אוסף כל הפונקציות מ-$\\{1,\\ldots,17\\}$ לעצמה — חשבו את ממוצע מספר נקודות השבת $\\dfrac{\\sum_{f\\in F}\\mathrm{fix}(f)}{|F|}$',
        wording: {
          text: 'תהי $F$ קבוצת כל הפונקציות מהקבוצה $\\{1,2,...,17\\}$ לעצמה. חשבו באופן מפורט ומנומק את המספר הממוצע של נקודות שבת של איבר ב$F$. כלומר אם נסמן, עבור פונקציה $f\\in F$, את מספר נקודות השבת שלה ב $fix(f)$ אתם מתבקשים לחשב את\n$\\frac{\\sum_{f\\in F}fix(f)}{|F|}$.',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'proof_short',
        topic: 'trees',
        topics: ['graph_basic'],
        points: 20,
        summary:
          '$G$ גרף סופי פשוט. הראו שאם $G$ גרף קשיר מינימלי (השמטת כל צלע מנתקת אותו) אז $G$ חסר-מעגלים מקסימלי (הוספת כל צלע יוצרת מעגל)',
        wording: {
          text: 'יהי $G$ גרף סופי פשוט. הראו שאם $G$ גרף קשיר מינימאלי ( מינימאלי פירושו שהשמטת כל צלע ממנו יוצרת גרף לא קשיר) אז $G$ חסר מעגלים מקסימאלי (מקסימאלי פירושו שהוספת כל צלע חדשה אליו יוצרת מעגל.) אם אתם מסתמכים על למה צטטו אותה במדויק (אך אין צורך להוכיחה).',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2010 (תש"ע) — מועד ב'.  (30.04.10).
  //  3 parts: ראשון (5 שאלות ×6=30, ענו על כולן), שני (1 מתוך 2 ×30), שלישי (2 מתוך 3 ×20=40).
  // ════════════════════════════════════════════════════════════════
  {
    code: '2010w_ב_I',
    source: '80181_2010_1_2_1',
    year: 2010,
    moed: 'ב',
    semester: 'winter',
    date: '30.04.10',
    lecturers: ["פרופ' אהוד פרידגוט", "פרופ' אלכסנדר לובוצקי"],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'חלק ראשון',
        points: 30,
        choose: 5,
        from: ['1', '2', '3', '4', '5'],
        note: "ענו על כל חמש — 6 נק' כל אחת, ללא נימוקים",
      },
      {
        name: 'חלק שני',
        points: 30,
        choose: 1,
        from: ['6', '7'],
        note: "ענו על אחת משתי השאלות — 30 נק'",
      },
      {
        name: 'חלק שלישי',
        points: 40,
        choose: 2,
        from: ['8', '9', '10'],
        note: "ענו על שתיים משלוש — 20 נק' כל אחת",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'compute',
        topic: 'binomial',
        topics: ['counting_basic'],
        points: 6,
        summary: '$\\sum_{i=0}^{17}\\binom{17}{i}\\binom{17}{17-i}$',
        wording: { text: 'השלימו: $\\sum_{i=0}^{17}\\binom{17}{i}\\binom{17}{17-i}=$' },
      },
      {
        id: '2',
        number: 2,
        type: 'compute',
        topic: 'multinomial',
        points: 6,
        summary: 'המקדם של $x^3y^4z^{10}$ בפיתוח של $(x+y+z)^{17}$',
        wording: { text: 'השלימו: המקדם של $x^3y^4z^{10}$ בפיתוח של $(x+y+z)^{17}$ הוא ___' },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'prufer_sequence',
        topics: ['trees'],
        points: 6,
        summary:
          'מספר העצים המתויגים על $\\{v_1,\\ldots,v_{17}\\}$ שבהם $\\{v_{16},v_{17}\\}$ היא צלע',
        wording: {
          text: 'מספר העצים על 17 הקדקודים המסומנים $v_1,v_2,...,v_{17}$ בהן יש צלע בין $v_{16}$ לבין $v_{17}$ הוא ___',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'catalan',
        points: 6,
        summary: 'מספר הדרכים לחלק מצולע קמור בעל 17 צלעות למשולשים באמצעות אלכסונים שאינם נחתכים',
        wording: {
          text: 'השלימו: מספר הדרכים לחלק מצולע קמור בעל 17 צלעות למשולשים באמצעות אלכסונים לא נחתכים הוא ___',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'degree_sequence',
        topics: ['graph_basic'],
        points: 6,
        summary: 'בגרף 2-רגולרי על 17 קדקודים — מה מספר הצלעות לפחות ולכל היותר',
        wording: {
          text: 'השלימו: בגרף 2-רגולרי על 17 קדקודים מספר הצלעות הוא לפחות ___ ולכל היותר ___',
        },
      },

      {
        id: '6',
        number: 6,
        type: 'proof_theorem',
        topic: 'matching',
        points: 30,
        summary: 'נסחו והוכיחו את משפט החתונה של הול',
        wording: { text: 'נסחו והוכיחו את משפט החתונה של הול' },
      },
      {
        id: '7',
        number: 7,
        type: 'proof_theorem',
        topic: 'inclusion_exclusion',
        points: 30,
        summary: 'נסחו והוכיחו את עקרון ההכלה וההדחה',
        wording: { text: 'נסחו והוכיחו את עקרון ההכלה והדחה.' },
      },

      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'fourth_problem',
        topics: ['counting_basic'],
        points: 20,
        summary: 'מספר הדרכים לחלק 17 תפוזים זהים או פחות מכך לחמישה ילדים שונים',
        wording: {
          text: 'חשבו את מספר הדרכים לחלק 17 תפוזים (זהים) או פחות מכך לחמשה ילדים שונים, והסבירו את תשובתכם.',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'proof_short',
        topic: 'trees',
        topics: ['graph_basic'],
        points: 20,
        summary: 'תנו שתי הגדרות שקולות לעץ והוכיחו שאחת גוררת את השנייה',
        wording: {
          text: 'יהי $G$ גרף על $n$ קדקודים. תנו שתי הגדרות שונות לכך ש$G$ הוא עץ והראו שאחת מהן גוררת את השנייה. אם אתם מסתמכים על למה צטטו אותה במדויק (אך אין צורך להוכיחה)',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'compute',
        topic: 'derangement',
        topics: ['inclusion_exclusion'],
        points: 20,
        summary: 'מספר הפרמוטציות של $\\{1,\\ldots,17\\}$ שאין להן נקודת שבת',
        wording: {
          text: 'מהו מספר הפרמוטציות של המספרים $\\{1,2,....,17\\}$ שאין להן נקודת שבת? אין צורך לתת את התשובה כמספר, די בביטוי מתמטי (למשל סכום של מכפלות.) הסבירו את תשובתכם בצורה מפורטת. שימו לב שאתם מתבקשים לתת ביטוי מדויק ולא קירוב.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2011 (תשע"א) — מועד א'.  (24.01.11).
  //  20 שאלות × 5 נק' = 100.  ללא חלקים.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2011w_א_I',
    source: '80181_2011_1_1_1',
    year: 2011,
    moed: 'א',
    semester: 'winter',
    date: '24.01.11',
    lecturers: ["פרופ' ארז לפיד", "פרופ' אהוד פרידגוט"],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'proof_theorem',
        topic: 'trees',
        points: 5,
        summary: 'הגדירו עץ',
        wording: { text: 'הגדירו עץ' },
      },
      {
        id: '2',
        number: 2,
        type: 'proof_theorem',
        topic: 'sets',
        points: 5,
        summary: 'הגדירו את המכפלה הקרטסית $A\\times B$ לקבוצות $A,B$',
        wording: { text: 'תהיינה $A$ ו $B$ קבוצות. הגדירו את המכפלה הקרטזית $A\\times B$' },
      },
      {
        id: '3',
        number: 3,
        type: 'proof_theorem',
        topic: 'ramsey',
        points: 5,
        summary: 'לשני שלמים חיוביים $k,t$ — הגדירו את מספר רמזי $R(k,t)$',
        wording: { text: 'יהיו $k$, $t$ שני שלמים חיוביים, הגדירו את מספר רמזי $R(k,t)$' },
      },
      {
        id: '4',
        number: 4,
        type: 'counterexample',
        topic: 'power_set',
        topics: ['cardinality'],
        points: 5,
        summary:
          'הוכיחו או הפריכו (פחות מ-40 מילים): לכל קבוצה סופית $A$ מתקיים $|A|<|P(A)\\times A|$',
        wording: {
          text: 'הוכיחו או הפריכו בפחות מארבעים מילים שלכל קבוצה סופית $A$ מתקיים $|A|<|P(A)\\times A|$, כש $P(A)$ היא קבוצת החזקה של $A$. אין צורך להוכיח טענות עליהם אתם מסתמכים.',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'counting_basic',
        points: 5,
        summary: 'מספר הסדרות באורך 20 שכל איבר בהן הוא $1$ או $-1$ וסכום האיברים הוא $0$',
        wording: {
          text: 'מה מספר הסדרות באורך 20 כך שכל איבר הוא 1 או $-1$, וסכום האיברים הוא 0?',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'lattice_paths',
        points: 5,
        summary:
          'בכמה מהסדרות שבשאלה 5 קיימים $1\\leq k<m\\leq 20$ כך שסכום $k$ האיברים הראשונים חיובי וסכום $m$ האיברים הראשונים שלילי',
        wording: {
          text: 'בכמה מהסדרות שבשאלה הקודמת יש $1\\le k<m\\le20$ כך שסכום $k$ האיברים הראשונים חיובי וסכום $m$ האיברים הראשונים שלילי?',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        topic: 'permutations_combinations',
        points: 5,
        summary:
          'מספר הדרכים לחלק קבוצה של 18 ילדים לשלוש קבוצות שוות גודל וללא שמות לקבוצות (משנה רק מי עם מי)',
        wording: {
          text: 'בכמה דרכים ניתן לחלק קבוצה של 18 ילדים לשלוש קבוצות שוות גודל? (אין שמות לקבוצות, משנה רק מי עם מי)',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'permutations_combinations',
        points: 5,
        summary: 'מספר הדרכים לחלק 18 ילדים לשלוש קבוצות שוות גודל — "הפועל", "ביתר", "מכבי"',
        wording: {
          text: 'בכמה דרכים ניתן לחלק 18 ילדים לשלוש קבוצות שוות גודל – קבוצה שתקרא "הפועל", קבוצה שתקרא "ביתר" וקבוצה שתקרא "מכבי"?',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'compute',
        topic: 'functions',
        topics: ['counting_basic'],
        points: 5,
        summary:
          'מספר הדרכים לחלק 18 ילדים לשלוש קבוצות (גם ריקות, לא בהכרח שוות) — "הפועל", "ביתר", "מכבי"',
        wording: {
          text: 'בכמה דרכים ניתן לחלק 18 ילדים לשלוש קבוצות (אפשר גם ריקות), לאו דווקא שוות-גודל, הפועל, ביתר ומכבי?',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'compute',
        topic: 'fourth_problem',
        points: 5,
        summary: 'מספר הדרכים לחלק 18 כדורי-סל זהים בין שלוש הקבוצות הפועל, ביתר ומכבי',
        wording: {
          text: 'בכמה דרכים ניתן לחלק 18 כדורי-סל זהים בין שלוש הקבוצות הפועל, ביתר ומכבי?',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'compute',
        topic: 'fourth_problem',
        topics: ['inclusion_exclusion'],
        points: 5,
        summary:
          'מספר הדרכים לחלק 18 כדורי-סל זהים בין 5 קבוצות שונות כך שאף קבוצה לא מקבלת יותר מ-5 כדורים',
        wording: {
          text: 'בכמה דרכים ניתן לחלק 18 כדורי סל זהים בין 5 קבוצות שונות, אבל ללא שקבוצה כלשהי תקבל יותר מחמשה כדורים?',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'compute',
        topic: 'prufer_sequence',
        topics: ['trees'],
        points: 5,
        summary: 'כמה עצים על $\\{1,\\ldots,17\\}$ יש כך ש-$1$ הוא עלה וגם $\\{1,2\\}$ היא צלע',
        wording: {
          text: 'כמה עצים יש על קבוצת הקדקודים $\\{1,2,...,17\\}$ כך ש1 הוא עלה, ו $\\{1,2\\}$ היא צלע?',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'compute',
        topic: 'prufer_sequence',
        topics: ['trees'],
        points: 5,
        summary: 'כמה עצים על $\\{1,\\ldots,17\\}$ יש כך שהדרגה של $1$ היא $2$',
        wording: { text: 'כמה עצים יש על קבוצת הקדקודים $\\{1,2,...,17\\}$ כך שהדרגה של 1 היא 2?' },
      },
      {
        id: '14',
        number: 14,
        type: 'compute',
        topic: 'prufer_sequence',
        topics: ['trees'],
        points: 5,
        summary:
          'יהי $A$ מספר העצים על $\\{1,\\ldots,17\\}$ שבהם $\\deg(1)=2$, ו-$B$ כאלה שבהם גם $\\{1,2\\}$ צלע — מה הוא $A/B$',
        wording: {
          text: 'יהי $A$ מספר העצים על קבוצת הקדקודים $\\{1,2,...,17\\}$ כך שהדרגה של 1 היא 2. יהי $B$ מספר העצים על קבוצת הקדקודים הנ"ל בהם הדרגה של 1 היא 2 וגם $\\{1,2\\}$ היא צלע. למה שווה $\\frac{A}{B}$?',
        },
      },
      {
        id: '15',
        number: 15,
        type: 'compute',
        topic: 'graph_basic',
        topics: ['trees', 'connectivity'],
        points: 5,
        summary:
          'גרף עם 37 קדקודים, 10 רכיבי קשירות ומעגל יחיד — מהם כל הערכים האפשריים של מספר הצלעות $X$',
        wording: {
          text: 'בגרף יש 37 קדקודים, 10 רכיבי קשירות, מעגל אחד, ו$X$ צלעות. מהם כל הערכים האפשריים של $X$?',
        },
      },
      {
        id: '16',
        number: 16,
        type: 'compute',
        topic: 'planar_graph',
        points: 5,
        summary:
          'גרף מישורי עם 20 קדקודים שבו כל פאה (כולל אינסופית) היא מחומש — מהם הערכים האפשריים של $X$ (מספר הצלעות)',
        wording: {
          text: 'נתון גרף מישורי בעל 20 קדקודים ו $X$ צלעות, בו כל הפאות (כולל הפאה האינסופית) הן מחומשות. מהם הערכים האפשריים של $X$?',
        },
      },
      {
        id: '17',
        number: 17,
        type: 'compute',
        topic: 'ramsey',
        points: 5,
        summary:
          'בכלא $X$ אסירים, ומנהל הכלא חילק את הפתקים של כל זוגות האסירים לשתי ערימות; כנופיה של 10 אסירים מרוצה אם כל פתקי הזוגות שלה באותה ערימה. המנהל הצליח לחלק כך שאין כנופיה מרוצה — מה ניתן לומר על $X$',
        wording: {
          text: 'בכלא הגדול בסין יש $X$ אסירים, וכל תא מכיל שני אסירים. מנהל הכלא הכין ערימה של כל הפתקים האפשריים של זוגות אסירים (שאולי יחלקו תא בסופו של דבר), ורוצה למיין אותם לשתי ערימות. כנופיה של 10 אסירים תהיה מרוצה אם כל הפתקים שעליהם שמות של זוגות מחברי הכנופיה נמצאים באותה ערימה. מסתבר שהמנהל הצליח לחלק לשתי ערימות כך שלא ניתן למצוא 10 אסירים שיוצרים כנופיה מרוצה. מה תוכלו לומר על $X$, מספר האסירים בכלא?',
        },
      },
      {
        id: '18',
        number: 18,
        type: 'counterexample',
        topic: 'erdos_szekeres',
        points: 5,
        summary:
          'הוכיחו או הפריכו (פחות מ-40 מילים): קיימת סדרה של 8 מספרים ללא תת-סדרה מונוטונית עולה באורך 3 או תת-סדרה מונוטונית יורדת באורך 5',
        wording: {
          text: 'הוכיחו או הפריכו בפחות מארבעים מילים קיום סדרה של 8 מספרים ללא תת סדרה מונוטונית עולה באורך 3 או או תת סדרה מונוטונית יורדת באורך 5.',
        },
      },
      {
        id: '19',
        number: 19,
        type: 'counterexample',
        topic: 'hamilton_path',
        topics: ['graph_basic'],
        points: 5,
        summary:
          'אליס: כל 3-רגולרי על 8 קדקודים הוא המילטוני. בוב: אף 3-רגולרי כזה אינו המילטוני. גידי: לא אחד. דודו: שניהם. הכריעו (פחות מ-40 מילים)',
        wording: {
          text: 'אליס טוענת שבכל גרף שלוש-רגולרי על שמונה קדקודים יש מעגל המילטון. בוב טוען שבכל גרף רגולרי על שמונה קדקודים אין מעגל המילטון. גידי טוען שלא אליס צודקת ולא בוב. דודו טוען שגם אליס וגם בוב צודקים. הכריעו את היוכוח בארבעים מלים או פחות. לצורך השאלה הזאת ציור אינו שווה אלף מלים אלא מלה אחת בלבד.',
        },
      },
      {
        id: '20',
        number: 20,
        type: 'compute',
        topic: 'binomial',
        topics: ['counting_basic'],
        points: 5,
        summary:
          'מינור ריבועי של מטריצה ריבועית מתקבל ממחיקת מספר שווה (אפילו אפס) של שורות ועמודות — כמה מינורים ריבועיים יש למטריצה $17\\times 17$',
        wording: {
          text: 'מינור ריבועי של מטריצה ריבועית מתקבל ממחיקת מספר כלשהו (אפילו אפס) של עמודות המטריצה ומספר שווה של שורות המטריצה. כמה מינורים ריבועיים יש למטריצה $17\\times17$?',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2011 (תשע"א) — מועד ב'.  (25.02.11).
  //  20 שאלות × 5 נק' = 100.  ללא חלקים.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2011w_ב_I',
    source: '80181_2011_1_2_1',
    year: 2011,
    moed: 'ב',
    semester: 'winter',
    date: '25.02.11',
    lecturers: ["פרופ' ארז לפיד", "פרופ' אהוד פרידגוט"],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'proof_theorem',
        topic: 'injection_surjection',
        points: 5,
        summary: 'הגדירו מתי פונקציה $f: A\\to B$ היא חד-חד-ערכית',
        wording: { text: 'הגדירו מתי פונקציה $f$ מקבוצה $A$ לקבוצה $B$ היא חד חד ערכית.' },
      },
      {
        id: '2',
        number: 2,
        type: 'proof_theorem',
        topic: 'planar_graph',
        points: 5,
        summary: 'הסבירו מתי גרף $G$ נקרא "מישורי"',
        wording: { text: 'יהי $G$ גרף. הסבירו מתי $G$ נקרא "מישורי".' },
      },
      {
        id: '3',
        number: 3,
        type: 'proof_theorem',
        topic: 'ramsey',
        points: 5,
        summary: 'לשני שלמים חיוביים $k,t$ — הגדירו את מספר רמזי $R(k,t)$',
        wording: { text: 'יהיו $k$, $t$ שני שלמים חיוביים, הגדירו את מספר רמזי $R(k,t)$' },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'counting_basic',
        points: 5,
        summary: 'מספר הסדרות באורך 20 שכל איבר בהן הוא $X$, $Y$ או $Z$',
        wording: { text: 'מה מספר הסדרות באורך 20 כך שכל איבר בסדרה הוא $X$, $Y$ או $Z$?' },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'catalan',
        topics: ['lattice_paths'],
        points: 5,
        summary:
          'בכמה מהסדרות מהשאלה הקודמת יש בדיוק 10 מופעי $X$, ולכל $k\\in\\{1,\\ldots,10\\}$ יש לפחות $k$ מופעי $X$ בין $2k-1$ האיברים הראשונים',
        wording: {
          text: "בכמה מהסדרות שבשאלה הקודמת יש בדיוק עשרה $X$'ים, ולכל $k$ בין 1 ל 10 יש לפחות $k$ $X$'ים בין $2k-1$ האיברים הראשונים בסדרה?",
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'permutations_combinations',
        points: 5,
        summary: 'מספר הדרכים לחלק 18 ילדים לשלוש קבוצות שוות גודל — "הפועל", "ביתר", "מכבי"',
        wording: {
          text: 'בכמה דרכים ניתן לחלק 18 ילדים לשלוש קבוצות שוות גודל – קבוצה שתקרא "הפועל", קבוצה שתקרא "ביתר" וקבוצה שתקרא "מכבי"?',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        topic: 'multinomial',
        topics: ['combinatorial_proof'],
        points: 5,
        summary: 'למה שווה הסכום $\\sum_{x,y,z}\\binom{18}{x}\\binom{18-x}{y}\\binom{18-x-y}{z}$',
        wording: {
          text: 'למה שווה הסכום $\\sum_{x,y,z}\\binom{18}{x}\\binom{18-x}{y}\\binom{18-x-y}{z}$?',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'injection_surjection',
        topics: ['inclusion_exclusion'],
        points: 5,
        summary:
          'מספר הדרכים לחלק 18 ילדים לשלוש קבוצות לא ריקות (לא בהכרח שוות) — "הפועל", "ביתר", "מכבי"',
        wording: {
          text: 'בכמה דרכים ניתן לחלק 18 ילדים לשלוש קבוצות לא ריקות, לאו דווקא שוות-גודל, הפועל, ביתר ומכבי ללא הגבלה על הגדלים, מלבד ההגבלה שאינן ריקות?',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'compute',
        topic: 'fourth_problem',
        points: 5,
        summary:
          'מספר הדרכים לחלק 18 כדורי-סל זהים בין שלוש הקבוצות הפועל, ביתר ומכבי כך שכל קבוצה תקבל לפחות כדור אחד',
        wording: {
          text: 'בכמה דרכים ניתן לחלק 18 כדורי-סל זהים בין שלוש הקבוצות הפועל, ביתר ומכבי, כך שכל קבוצה תקבל לפחות כדור אחד?',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'compute',
        topic: 'binomial',
        topics: ['combinatorial_proof'],
        points: 5,
        summary:
          'כמה ועדים (כולל הוועד הריק) ניתן להרכיב מ-17 בנים ו-17 בנות אם מספר הבנים חייב להיות שווה למספר הבנות',
        wording: {
          text: 'כמה ועדים (כולל הועד הריק) ניתן להרכיב מכיתה של 17 בנים ו17 בנות, אם דורשים שמספר הבנים בועד יהיה שווה למספר הבנות?',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'compute',
        topic: 'prufer_sequence',
        topics: ['trees'],
        points: 5,
        summary:
          'כמה עצים יש על $\\{1,\\ldots,17\\}$ כך ש-$\\{1,2\\}$ היא צלע והדרגה של $1$ היא $1$',
        wording: {
          text: 'כמה עצים יש על קבוצת הקדקודים $\\{1,2,...,17\\}$ כך ש $\\{1,2\\}$ היא צלע, והדרגה של 1 היא אחד?',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'compute',
        topic: 'prufer_sequence',
        topics: ['trees'],
        points: 5,
        summary:
          'כמה עצים יש על $\\{1,\\ldots,17\\}$ כך ש-$\\{1,2\\}$ היא צלע והדרגה של $1$ גדולה מ-$1$',
        wording: {
          text: 'כמה עצים יש על קבוצת הקדקודים $\\{1,2,...,17\\}$ כך ש $\\{1,2\\}$ היא צלע, והדרגה של 1 גדולה מאחד?',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'compute',
        topic: 'hamilton_path',
        topics: ['bipartite'],
        points: 5,
        summary: 'כמה מעגלי המילטון יש בגרף הדו-צדדי השלם $K_{4,4}$ (ללא נקודת התחלה ואין כיוון)',
        wording: {
          text: 'כמה מעגלי המילטון יש בגרף הדו צדדי השלם $K_{4,4}$? (למען הסר ספק, למעגל אין נקודת התחלה, ואין כוון)',
        },
      },
      {
        id: '14',
        number: 14,
        type: 'compute',
        topic: 'hamilton_path',
        topics: ['bipartite'],
        points: 5,
        summary: 'כמה מעגלי המילטון יש בגרף הדו-צדדי השלם $K_{4,5}$',
        wording: { text: 'כמה מעגלי המילטון יש בגרף הדו צדדי השלם $K_{4,5}$?' },
      },
      {
        id: '15',
        number: 15,
        type: 'compute',
        topic: 'euler_path',
        topics: ['bipartite'],
        points: 5,
        summary: 'כמה מעגלי אוילר יש בגרף הדו-צדדי השלם $K_{5,5}$',
        wording: { text: 'כמה מעגלי אוילר יש בגרף הדו צדדי השלם $K_{5,5}$?' },
      },
      {
        id: '16',
        number: 16,
        type: 'compute',
        topic: 'ramsey',
        points: 5,
        summary:
          'רשמו את המספר הגדול ביותר $n$ עליו ידוע בוודאות שניתן לצבוע $K_n$ בשני צבעים ללא $K_{20}$ מונוכרומטי (תת-גרף שלם בן 20 שכל צלעותיו בצבע אחד)',
        wording: {
          text: 'רשמו את המספר הגדול ביותר $n$ עליו אתם יודעים בוודאות שניתן לצבוע את צלעות הגרף השלם על $n$ קדקודים באדום ובכחול ללא תת גרף שלם על 20 קדקודים שכל צלעותיו צבועות באותו צבע.',
        },
      },
      {
        id: '17',
        number: 17,
        type: 'compute',
        topic: 'multinomial',
        points: 5,
        summary: 'המקדם של $X^3Y^4Z^{10}$ בפיתוח של $(X+Y+Z)^{17}$',
        wording: { text: 'מה המקדם של $X^3Y^4Z^{10}$ בפיתוח של $(X+Y+Z)^{17}$?' },
      },
      {
        id: '18',
        number: 18,
        type: 'proof_short',
        topic: 'binomial',
        topics: ['combinatorial_proof'],
        points: 5,
        summary:
          'מצאו בטיעון קומבינטורי למה שווה $\\sum_{k=0}^{17}k\\binom{17}{k}$ (פחות מ-40 מילים)',
        wording: {
          text: 'מצאו באמצעות טיעון קומבינטורי למה שווה הסכום $\\sum_{k=0}^{17}k\\binom{17}{k}$ והסבירו בארבעים מלים או פחות את תשובתכם.',
        },
      },
      {
        id: '19',
        number: 19,
        type: 'counterexample',
        topic: 'matching',
        topics: ['bipartite'],
        points: 5,
        summary:
          '30 אנשים, כל אחד בדיוק ב-5 חוגים, כל חוג 5 אנשים — הוכיחו או הפריכו (פחות מ-40 מילים): תמיד ניתן לבחור נציג אחד מכל חוג ללא נציג משותף לשני חוגים',
        wording: {
          text: 'נתונה קבוצה של 30 אנשים המשתתפים בחוגים שונים. כל אדם משתתף בדיוק בחמישה חוגים שונים, ובכל חוג משתתפים בדיוק חמישה אנשים. הוכיחו או הפריכו בארבעים מילים או פחות שבמצב כזה תמיד ניתן לבחור מכל חוג נציג אחד מבלי שאדם כלשהו יהיה נציג של שני חוגים. אם אתם מוכיחים את הטענה אין צורך להוכיח טענות עליהם אתם מעוניינים להתבסס. אם אתם מביאים דוגמא נגדית הוכיחו שהיא אכן דוגמא נגדית.',
        },
      },
      {
        id: '20',
        number: 20,
        type: 'counterexample',
        topic: 'graph_coloring',
        topics: ['graph_basic'],
        points: 5,
        summary:
          'גרף שלכל תת-קבוצה לא-ריקה $W$ יש פחות מ-$3|W|$ צלעות שני קצותיהן ב-$W$ — הוכיחו או הפריכו (פחות מ-40 מילים): ניתן לצבוע קדקודיו ב-6 צבעים שכנים בצבעים שונים',
        wording: {
          text: 'נתון גרף על קבוצת קדקודים $V$. נתון שלכל תת-קבוצה לא ריקה $W$ של $V$ יש לגרף פחות מ $3|W|$ צלעות ששני הקדקודים שלהם ב$W$. הוכיחו או הפריכו בפחות מארבעים מלים שניתן לצבוע את קדקודי הגרף בשישה צבעים כך שלקדקודים שכנים יש צבעים שונים. (הערה: אין צורך להוכיח טענות עליהן אתם מסתמכים)',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2012 (תשע"ב) — מועד א'.  (22.02.12).
  //  17 שאלות × 6 נק' (Q9: 4 תתי-שאלות × 2 נק' כ"א). ענו על כולן.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2012w_א_I',
    source: '80181_2012_1_1_1',
    year: 2012,
    moed: 'א',
    semester: 'winter',
    date: '22.02.12',
    lecturers: ["פרופ' אהוד פרידגוט", "פרופ' מנחם מגידור"],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'compute',
        topic: 'derangement',
        topics: ['inclusion_exclusion'],
        points: 6,
        summary:
          'בנשף ריקודים יש 20 זוגות (גבר+אשה). בכמה דרכים לארגן ריקוד כך שכל אשה רוקדת עם גבר אך לא עם בן זוגה?',
        wording: {
          text: 'בנשף ריקודים יש 20 זוגות, בכל זוג גבר ואשה. בכמה דרכים ניתן לארגן ריקוד זוגות, בו כל אשה רוקדת עם גבר, אבל אף אחת איננה רוקדת עם בן זוגה? רשמו את התשובה כביטוי מתמטי, לאו דווקא כמספר.',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'compute',
        topic: 'sets',
        points: 6,
        summary:
          'לכל $i=1,\\ldots,10$ הגדירו $A_i=\\{i,i+1,\\ldots,10\\}$ — רשמו את כל איברי $A_1\\Delta A_2\\Delta\\cdots\\Delta A_{10}$',
        wording: {
          text: 'עבור $i=1,2,...,10$ נגדיר $A_i=\\{i,i+1,...,10\\}$. רשמו את כל איברי $A_1\\Delta A_2\\Delta...\\Delta A_{10}$',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'binomial',
        topics: ['counting_basic'],
        points: 6,
        summary:
          'סדרו מהגדול לקטן: $1000!,\\; 2^{1000},\\; \\binom{1001}{499},\\; \\binom{1001}{500}$',
        wording: {
          text: 'סדרו את ארבעה הביטויים הבאים מהגדול אל הקטן (בצורת $D<C<B<A$)\n$\\binom{1001}{500}$, $\\binom{1001}{499}$, $2^{1000}$, $1000!$',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'lattice_paths',
        topics: ['binomial'],
        points: 6,
        summary:
          'כמה סדרות $a_1,\\ldots,a_{100}$ עם $a_i\\in\\{1,-1\\}$, $\\sum a_i=0$, ו-$\\exists 1\\leq n<m\\leq 100$ כך ש-$\\sum_{i=1}^n a_i>0$ וגם $\\sum_{i=m}^{100}a_i>0$? (רשמו באמצעות מקדמים בינומיים)',
        wording: {
          text: 'כמה סדרות $a_1,a_2,...,a_{100}$ יש כך שכל התנאים הבאים מתקיימים?\nא. $0=\\sum_{i=1}^{100}a_i$\nב. לכל $1\\le i\\le100$, $a_i=1$ או $a_i=-1$\nג. קיימים $1\\le n<m\\le100$ כך ש $\\sum_{i=1}^{n}a_i>0$ וגם $\\sum_{i=m}^{100}a_i>0$.\nרשמו את התשובה באמצעות מקדם או מקדמים בינומיים.',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'fourth_problem',
        topics: ['inclusion_exclusion'],
        points: 6,
        summary:
          'כמה דרכים לחלק 11 מושבים בין 5 מפלגות כך שכל מפלגה מקבלת לפחות 1 ולכל היותר 3 מושבים?',
        wording: {
          text: 'יש לאייש ועדה בת 11 חברים ע"י נציגים של 5 מפלגות נתונות, כך שכל מפלגה תיוצג על ידי נציג אחד לפחות, אך לאף מפלגה לא יהיו יותר משלושה נציגים. בכמה דרכים ניתן לחלק את מכסת החברות בועדה בין המפלגות? רשמו ביטוי מתמטי ולא מספר.',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'proof_theorem',
        topic: 'ramsey',
        points: 6,
        summary: 'הגדירו את מספר רמזי $R(a,b)$',
        wording: { text: 'הגדירו את מספר רמזי $R(a,b)$' },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        topic: 'inclusion_exclusion',
        topics: ['counting_basic'],
        points: 6,
        summary: 'כמה מילים באורך 17 מהאותיות $A,B,C,D,E$ כך שלפחות אחת מ-$A,B,C$ מופיעה?',
        wording: {
          text: 'כמה מילים באורך 17 ניתן ליצור מהאותיות $A,B,C,D,E$ כך שלפחות אחת מהאותיות $A,B,C$ תופיע?',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'binomial',
        topics: ['combinatorial_proof'],
        points: 6,
        summary: '$\\sum_k\\sum_m\\binom{5}{k}\\binom{6}{m}\\binom{10}{13-m-k}=$',
        wording: { text: '$\\sum_k\\sum_m\\binom{5}{k}\\binom{6}{m}\\binom{10}{13-m-k}=$' },
      },
      {
        id: '9',
        number: 9,
        type: 'counterexample',
        closed: 'multi',
        topic: 'trees',
        topics: ['connectivity', 'graph_basic'],
        points: 8,
        summary:
          '$F$ יער עם 10 רכיבי קשירות; $G$ מתקבל מ-$F$ ע"י הוספת 9 צלעות. לכל אפשרות — תמיד/לעולם לא/לפעמים: (א) ל-$G$ אין מעגלים (ב) $G$ קשיר (ג) $G$ לא-קשיר וחסר מעגלים (ד) $G$ קשיר ויש בו מעגלים',
        wording: {
          text: '$F$ הוא יער ובו עשרה רכיבי קשירות. $G$ מתקבל מ $F$ ע"י הוספת 9 צלעות חדשות ללא הוספת קדקודים. ליד כל אחת מהאפשרויות מטה הקיפו בעיגול את אחד מהביטויים: תמיד / לעולם לא / לפעמים.\nא. ב $G$ אין מעגלים  תמיד / לעולם לא / לפעמים\nב. $G$ הוא קשר  תמיד / לעולם לא / לפעמים\nג. $G$ איננו קשיר ואין בו מעגלים  תמיד / לעולם לא / לפעמים\nד. $G$ קשיר ויש בו מעגלים  תמיד / לעולם לא / לפעמים.',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'compute',
        topic: 'ramsey',
        topics: ['bipartite'],
        points: 6,
        summary:
          'המספר המינימלי $n$ כך שבכל צביעה של $K_n$ בשני צבעים מובטח מעגל אדום באורך אי-זוגי או $K_{50}$ כחול',
        wording: {
          text: 'יהי $n$ המספר המינימלי כך שבכל צביעה של צלעות $K_n$ בשני צבעים, אדום וכחול, מובטח מעגל אדום באורך אי-זוגי, או עותק כחול של $K_{50}$. מהו $n$?',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'compute',
        topic: 'binomial',
        points: 6,
        summary: '$\\sum_{k=0}^{15}(-1)^k\\binom{17}{k}=$ (שימו לב לגבולות הסכימה!)',
        wording: {
          text: '$\\sum_{k=0}^{15}(-1)^k\\binom{17}{k}=$ (שימו לב לגבולות הסכימה!!)\nכאן, בניגוד לשאלות אחרות, רצוי לכתוב מספר ולא ביטוי מתמטי אחר!',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'counterexample',
        closed: 'multi',
        topic: 'injection_surjection',
        topics: ['function_composition', 'cardinality'],
        points: 6,
        summary:
          '$A,B,C$ קבוצות סופיות ו-$f:A\\to B, g:B\\to C, h:C\\to A$ חח"ע — האם $h\\circ g\\circ f$ היא על: תמיד/לעולם לא/לפעמים (6 נק׳ על תשובה נכונה, 3- על שגויה)',
        wording: {
          text: 'תהיינה $A,B,C$ קבוצות סופיות. $f:A\\to B$, $g:B\\to C$, $h:C\\to A$ פונקציות חד-חד-ערכיות. אזי $h\\circ g\\circ f$ היא על  תמיד / לעולם לא / לפעמים.',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'compute',
        topic: 'sets',
        topics: ['functions'],
        points: 6,
        summary:
          'רשמו אפיון קצר (עד 40 מילים) של כל הקבוצות $B$ כך ש-$\\{1,2,3\\}\\times B = B\\times\\{1,2,3\\}$',
        wording: {
          text: 'רשמו אפיון קצר (עד 40 מילים) של כל הקבוצות $B$ כך ש $\\{1,2,3\\}\\times B=B\\times\\{1,2,3\\}$',
        },
      },
      {
        id: '14',
        number: 14,
        type: 'compute',
        topic: 'power_set',
        topics: ['binomial', 'counting_basic'],
        points: 6,
        summary: 'לכמה תת-קבוצות של $\\{1,2,\\ldots,18\\}$ יש מספר אי-זוגי של איברים?',
        wording: {
          text: 'לכמה תת קבוצות של $\\{1,2,...,18\\}$ יש מספר אי זוגי של איברים? רשמו ביטוי מתמטי ולאו דווקא מספר.',
        },
      },
      {
        id: '15',
        number: 15,
        type: 'counterexample',
        topic: 'pigeonhole',
        topics: ['sets'],
        points: 6,
        summary:
          'הוכיחו או הפריכו (עד 40 מילים): לכל קבוצה $A$ של 7 שלמים בין 1 ל-18 יש ל-$A$ שתי תת-קבוצות $B,C$ עם סכום איברים שווה',
        wording: {
          text: 'הוכיחו או הפריכו ב 40 מילים או פחות: אם $A$ היא קבוצה של 7 מספרים שלמים בין 1 ל 18 אזי בהכרח יש ל $A$ שתי תת-קבוצות $B$ ו $C$ כך שסכום האיברים ב $B$ שווה לסכום האיברים ב $C$.',
        },
      },
      {
        id: '16',
        number: 16,
        type: 'compute',
        topic: 'catalan',
        topics: ['recurrence'],
        points: 6,
        summary:
          '$D_n$ = מספר משולשות מצולע קמור בעל $n+2$ קדקודים; $D_0=D_1=1,D_2=2,D_3=5$ — בטאו את $D_{10}$ באמצעות $D_0,\\ldots,D_9$',
        wording: {
          text: 'יהי $D_n$ מספר הדרכים לחלק מצולע קמור בעל $n+2$ קדקודים למשולשים באמצעות אלכסונים פנימיים שאינם נחתכים (מלבד בקדקודי המצולע). נגדיר $D_0=D_1=1$, ולשם הבהרה, שימו לב ש $D_2=2$ ו $D_3=5$.\nבטאו את $D_{10}$ באמצעות $D_0,D_1,...,D_9$',
        },
      },
      {
        id: '17',
        number: 17,
        type: 'counterexample',
        topic: 'erdos_szekeres',
        points: 6,
        summary:
          'הוכיחו או הפריכו (עד 40 מילים): קיום סדרה של 16 מספרים שונים ללא תת-סדרה מונוטונית באורך 5',
        wording: {
          text: 'הוכיחו או הפריכו ב 40 מילים או פחות את קיומה של סדרה של 16 מספרים שונים ללא תת סדרה מונוטונית באורך 5.\nהדרכה לאילו הרוצים להוכיח קיום: לא די להציג סדרה כזאת – יש לנמק.\nהדרכה לאלו הרוצים להפריך קיום: ניתן להסתמך על משפטים שנלמדו בכיתה, אך יש לצטט אותם במדוייק.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2012 (תשע"ב) — מועד ב'.  (15.03.12).
  //  17 שאלות × 6 נק' (Q4,Q6,Q7 מרובי-ברירה; Q9: חלק א' 6+חלק ב' 2 נק').
  // ════════════════════════════════════════════════════════════════
  {
    code: '2012w_ב_I',
    source: '80181_2012_1_2_1',
    year: 2012,
    moed: 'ב',
    semester: 'winter',
    date: '15.03.12',
    lecturers: ["פרופ' אהוד פרידגוט", "פרופ' מנחם מגידור"],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'compute',
        topic: 'binomial',
        points: 6,
        summary: '$\\sum_{i=0}^{8}\\binom{17}{i}=$ (שימו לב לגבולות הסכימה!)',
        wording: {
          text: '$\\sum_{i=0}^{8}\\binom{17}{i}=$ ___ (שימו לב לגבולות הסכימה!!)\nבטאו את התשובה באמצעות ביטוי מתמטי פשוט ולא מספר.',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'compute',
        topic: 'prufer_sequence',
        topics: ['trees', 'counting_basic'],
        points: 6,
        summary: 'כמה עצים מכיל $K_{20}$ שיש בהם בדיוק 18 קדקודים?',
        wording: { text: 'כמה עצים מכיל הגרף $K_{20}$ בהם יש בדיוק 18 קדקודים?' },
      },
      {
        id: '3',
        number: 3,
        type: 'counterexample',
        topic: 'trees',
        topics: ['degree_sequence'],
        points: 6,
        summary:
          'הוכיחו או הפריכו (עד 40 מילים): קיים עץ על 17 קדקודים שיש בו קדקוד מדרגה 5 ובדיוק 4 עלים',
        wording: {
          text: 'הוכיחו או הפריכו בפחות מ 40 מילים: קיים עץ על 17 קדקודים בו יש קדקוד מדרגה 5 ובדיוק 4 עלים.',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'counterexample',
        closed: 'multi',
        topic: 'erdos_szekeres',
        points: 6,
        summary:
          'סדרה $a_1,\\ldots,a_{81}$ של שלמים שונים — תמיד/לעולם לא/לפעמים: (א) יש תת-סדרה מונוטונית באורך 9 (ב) יש תת-סדרה מונוטונית באורך 10 (ג) אם אין עולה באורך 9 אז יש יורדת באורך 11',
        wording: {
          text: 'תהי $a_1,a_2,...,a_{81}$ סדרה של מספרים שלמים שונים. ליד כל משפט מטה הקיפו בעיגול את אחד מהביטויים: תמיד / לעולם לא / לפעמים. תשובה נכונה = 2+ נקודות, תשובה שגוייה = מינוס נקודה, חוסר תשובה = 0 נקודות.\nא. לסדרה יש תת סדרה מונוטונית באורך 9  תמיד / לעולם לא / לפעמים\nב. לסדרה יש תת סדרה מונוטונית באורך 10  תמיד / לעולם לא / לפעמים\nג. אם אין לסדרה תת סדרה עולה באורך 9 אזי יש לה תת סדרה יורדת באורך 11  תמיד / לעולם לא / לפעמים',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'multinomial',
        points: 6,
        summary: '$\\sum_{a_1+a_2+a_3=17}\\binom{17}{a_1,a_2,a_3}=$ (סכום על כל שלשות טבעיים)',
        wording: {
          text: '$\\sum\\binom{17}{a_1,a_2,a_3}=$ ___\n(הסכום הוא על כל השלשות $a_1,a_2,a_3$ של מספרים טיבעיים). בטאו את התשובה כביטוי מתמטי, לאו דווקא מספר.',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'counterexample',
        closed: 'multi',
        topic: 'injection_surjection',
        topics: ['function_composition'],
        points: 6,
        summary:
          '$f:A\\to B,\\ g:B\\to C$ — לכל תנאי, נכון אם הוא מבטיח ש-$f$ על: (א) $g\\circ f$ על ו-$g$ חח"ע (ב) $g\\circ f$ חח"ע (ג) $g$ על וגם $g\\circ f$ על (2 נק׳ לסעיף, 1- על שגויה)',
        wording: {
          text: 'תהיינה $A,B,C$ קבוצות, $f:A\\to B$ , $g:B\\to C$ פונקציות. להלן שלושה תנאים. לכל אחד מהם הקיפו בעיגול "נכון" אם הוא מבטיח ש $f$ היא על ו"לא נכון" אם איננו מבטיח בהכרח ש $f$ היא על (תשובה נכונה = 2 נקודות, תשובה שגוייה = מינוס נקודה, חוסר תשובה = 0 נקודות).\nא. $g\\circ f$ על ו $g$ חח"ע  נכון / לא נכון\nב. $g\\circ f$ חח"ע  נכון / לא נכון\nג. $g$ על וגם $g\\circ f$ על  נכון / לא נכון',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'counterexample',
        closed: 'multi',
        topic: 'degree_sequence',
        topics: ['graph_basic'],
        points: 6,
        summary:
          '99 אנשים לוחצים ידיים (גרף פשוט) — תמיד נכון/תמיד לא נכון/לעתים נכון: (א) כולם לחצו בדיוק 33 ידיים (ב) סכום הלחיצות זוגי (ג) כולם לחצו מספרים שונים של ידיים',
        wording: {
          text: '99 אנשים לחצו ידיים זה לזה במסיבה. איש לא לחץ את היד של עצמו, ואף שני אנשים לא לחצו יד יותר מפעם אחת (אם כי יתכן שלא לחצו ידיים זה לזה כלל). להלן שלוש אפשרויות. ליד כל אחת הקיפו בעיגול נכון תמיד / תמיד לא נכון / לעתים נכון. (תשובה נכונה = 2 נקודות, תשובה שגוייה = מינוס נקודה, חוסר תשובה = 0 נקודות).\nא. כל האנשים לחצו בדיוק 33 ידיים.  נכון תמיד / תמיד לא נכון / לעתים נכון\nב. אם שואלים כל אחד כמה לחיצות לחץ, וסוכמים את התשובות (בהנחה שהן אמת), מקבלים מספר זוגי.  נכון תמיד / תמיד לא נכון / לעתים נכון\nג. אם שואלים כל אחד כמה לחיצות לחץ, נקבל 99 תשובות שונות (בהנחה שהתשובות נכונות).  נכון תמיד / תמיד לא נכון / לעתים נכון .',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'binomial',
        topics: ['combinatorial_proof'],
        points: 6,
        summary: '$\\sum_{K=0}^{17}\\binom{17}{K}\\binom{K}{3}=$',
        wording: {
          text: '$\\sum_{K=0}^{17}\\binom{17}{K}\\binom{K}{3}=$ ___\nרשמו את התשובה כביטוי מתמטי, לאו דווקא מספר.',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'proof_short',
        topic: 'euler_path',
        topics: ['hamilton_path', 'graph_basic'],
        points: 8,
        summary:
          '$G$ מתקבל מ-$K_{17}$ ע"י הסרת 4 מעגלי המילטון זרי צלעות — (א) הוכיחו ב-40 מילים ש-$G$ קשיר (ב) הוכיחו ב-30 מילים ש-$G$ אוילרי (מעגל שמכיל כל צלע)',
        wording: {
          text: 'יהי $G$ גרף המתקבל מ $K_{17}$ ע"י הסרת 4 מעגלי המילטון שאף שנים מהם אינם חולקים צלע (לכל מעגל צלעות שונות).\nא. הוכיחו ב 40 מילים או פחות: ש $G$ קשיר.\nב. בהסתמך על כך ש $G$ קשיר, הוכיחו ב 30 מילים או פחות שב $G$ יש מעגל המכיל את כל הצלעות. אם אתם מסתמכים על הוכחה/תוצאה שנלמדה בכיתה צטטו אותה במדוייק.',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'compute',
        topic: 'derangement',
        topics: ['permutations_combinations'],
        points: 6,
        summary: 'מספר הדרכים לסדר 10 זוגות סביב שולחן עגול כך שאף אחד לא ישב ליד בן/בת זוגו',
        wording: {
          text: 'מספר הדרכים לסדר 10 זוגות סביב שולחן עגול כך שאף אחד לא יישב ליד בן/בת זוגו הוא',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'compute',
        topic: 'fourth_problem',
        topics: ['counting_basic', 'permutations_combinations'],
        points: 6,
        summary:
          '200 מבחנים לחלק בין 4 בודקים — (א) כמה דרכים לחלק כמות (200 זהים); (ב) כמה דרכים לחלק את המחברות השונות',
        wording: {
          text: 'מנחם, אהוד, שקד ומוטי צריכים לבדוק 200 מבחנים במתמטיקה דיסקרטית.\nא. בכמה דרכים ניתן לחלק את עומס הבדיקה (כמה מחברות יבדוק כל אחד)?\nב. בכמה דרכים ניתן לחלק ביניהם את המחברות השונות?',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'compute',
        topic: 'prufer_sequence',
        topics: ['trees'],
        points: 6,
        summary:
          'כמה עצים יש על $\\{1,\\ldots,17\\}$ כך ש: (א) 1 הוא עלה; (ב) $\\{1,2\\}$ צלע; (ג) $\\{1,2\\},\\{2,3\\},\\{1,3\\}$ כולן צלעות',
        wording: {
          text: 'כמה עצים יש על קבוצת הקדקודים $\\{1,2,...,17\\}$ כך ש\nא. 1 הוא עלה?\nב. 2 מחובר ל 1 בצלע?\nג. 1 מחובר ל 2 בצלע, 2 מחובר ל 3 בצלע, ו 3 מחובר ל 1 בצלע?',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'compute',
        topic: 'ramsey',
        points: 6,
        summary:
          'בהינתן $R(4,3)=9$ — מהו המספר המינימלי $n$ כך שבכל צביעה של $K_n$ בשני צבעים מובטח $K_4$ מונוכרומטי? (פחות מ-30 מילים)',
        wording: {
          text: 'נתון שמספר רמזי $9=R(4,3)$. מה תוכלו לאמר על המספר הקטן ביותר $n$ כך שבכל צביעה של צלעות $K_n$ בשני צבעים מובטח עותק חד־צבעי של $K_4$? הסבירו את תשובתכם ב 30 מילים או פחות.',
        },
      },
      {
        id: '14',
        number: 14,
        type: 'counterexample',
        topic: 'trees',
        topics: ['pigeonhole', 'connectivity'],
        points: 6,
        summary:
          'יער עם 71 קדקודים ו-64 צלעות — הוכיחו או הפריכו (פחות מ-40 מילים): יש בו עץ עם לפחות 10 צלעות',
        wording: {
          text: 'יהי $F$ יער ובו 71 קדקודים ו 64 צלעות. הוכיחו או הפריכו בפחות מ 40 מילים שיש ב $F$ עץ עם לפחות 10 צלעות.',
        },
      },
      {
        id: '15',
        number: 15,
        type: 'compute',
        topic: 'permutations_combinations',
        points: 6,
        summary:
          '(א) 9 חתולים שונים ל-3 שקים זהים של 3 חתולים כ"א; (ב) 9 חתולים ל-3 שקים זהים בחלוקה 2-3-4',
        wording: {
          text: 'א. יש להכניס 9 חתולים (שונים) ל 3 שקים (זהים), שלושה חתולים בשק. (לחתול לא משנה באיזה שק הוא – רק מיהם שכניו לשק). בכמה דרכים ניתן לעשות זאת?\nב. שוב 9 חתולים שונים, 3 שקים זהים, אך הפעם החלוקה בין השקים היא 2-3-4 (שני חתולים בשק אחד, שלושה באחר, וארבעה בשק האחרון). כמה דרכים יש כעת?',
        },
      },
      {
        id: '16',
        number: 16,
        type: 'proof_short',
        topic: 'sets',
        topics: ['functions', 'power_set'],
        points: 6,
        summary:
          '$A$ = תת-קבוצות של $\\{1,\\ldots,17\\}$ עם סכום זוגי, $B$ = עם סכום אי-זוגי — מצאו פונקציה חח"ע $\\phi:A\\to B$',
        wording: {
          text: 'תהי $A$ קבוצת כל התת־קבוצות של $\\{1,2,...,17\\}$ שסכום איבריהן זוגי, ו $B$ קבוצת כל התת־קבוצות שסכום איבריהן אי זוגי. מצאו פונקציה חח"ע $\\phi:A\\to B$',
        },
      },
      {
        id: '17',
        number: 17,
        type: 'compute',
        topic: 'sets',
        topics: ['counting_basic', 'partial_order'],
        points: 6,
        summary:
          'כמה שרשראות $A\\subseteq B\\subseteq C\\subseteq D\\subseteq\\{1,\\ldots,17\\}$ יש?',
        wording: {
          text: 'שרשרת באורך 4 של תת־קבוצות של $\\{1,2,...,17\\}$ היא רבעיה מהצורה $A\\subseteq B\\subseteq C\\subseteq D\\subseteq\\{1,2,...,17\\}$. כמה שרשראות כאלו יש?',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2013 (תשע"ג) — מועד א'.  (06.02.13).
  //  מרצים: גורביץ' + ביגון (חדשים).  18 שאלות × 6 נק'. משך: 3 שעות.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2013w_א_I',
    source: '80181_2013_1_1_1',
    year: 2013,
    moed: 'א',
    semester: 'winter',
    date: '06.02.13',
    lecturers: ["פרופ' אלכסנדר גורביץ'", 'ד"ר בנואה ביגון'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'counterexample',
        topic: 'sets',
        points: 6,
        summary:
          'האם $((A\\cup C)\\times B)\\setminus(C\\times D)\\subset A\\times(B\\cup D)$ לכל קבוצות $A,B,C,D$? הוכיחו (דיאגרמות) או הפריכו',
        wording: {
          text: 'האם ההכלה $((A\\cup C)\\times B)\\setminus(C\\times D)\\subset A\\times(B\\cup D)$ מתקיימת לכל קבוצות $A,B,C,D$?\nאם כן, הראו את ההכלה בעזרת דיאגרמות. אם לא, הביאו דוגמא מפורשת של הקבוצות $A,B,C,D$ אשר אינן מקיימות את ההכלה.',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'counterexample',
        topic: 'injection_surjection',
        topics: ['function_composition'],
        points: 6,
        summary:
          '$f:A\\to B$, $g:B\\to A$, $g\\circ f$ חח"ע ועל — האם $f\\circ g:B\\to B$ חייבת להיות חח"ע ועל? הוכיחו או הפריכו',
        wording: {
          text: 'תהיינה $f:A\\to B$, $g:B\\to A$ פונקציות כך שהפונקציה $g\\circ f:A\\to A$ היא חד־חד־ערכית ועל.\nהאם הפונקציה $f\\circ g:B\\to B$ חייבת להיות חד־חד־ערכית ועל?\nאם כן, הוכיחו. אם לא, הביאו דוגמא נגדית.',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'counterexample',
        topic: 'relations',
        points: 6,
        summary:
          '$R=\\{(x,y)\\in\\mathbb{Z}^2\\mid x<|y|\\}$ — הוכיחו כל תכונה שמתקיימת (רפלקסיבי, סימטרי, טרנזיטיבי) והפריכו את שאינן מתקיימות',
        wording: {
          text: 'האם היחס $R=\\{(x,y)\\in\\mathbb{Z}\\times\\mathbb{Z}\\mid x<|y|\\}$ מעל $\\mathbb{Z}$ הוא רפלקסיבי, סימטרי, טרנזיטיבי?\nהוכיחו את כל התכונות שמתקיימות והביאו דוגמאות נגדיות לכל התכונות שאינן מתקיימות.',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'equivalence_relation',
        topics: ['permutations', 'counting_basic'],
        points: 6,
        summary:
          'ריבוע: צביעות 4 צלעות ב-3 צבעים ללא סמוכים שווי-צבע — מצאו נציגי מחלקות השקילות תחת סיבוב וגודל כל מחלקה',
        wording: {
          text: 'נתון ריבוע במישור.\nתהי $C$ קבוצת צביעות הצלעות של הריבוע בשלושה צבעים - אדום, כחול וצהוב - כך שאין שתי צלעות סמוכות שצבועות באותו צבע.\nנגדיר יחס שקילות $R$ מעל $C$ באופן הבא: זוג צביעות שייך ל־ $R$ אם אחת מהן אפשר לקבל מהשנייה בעזרת סיבוב הריבוע.\nמצאו קבוצת נציגים של היחס $R$, ועבור כל אחד מהנציגים רשמו את מספר האיברים במחלקה שלו.',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'permutations_combinations',
        points: 6,
        summary: 'כמה מספרים בני 4 ספרות מ-$\\{1,\\ldots,6\\}$ שהספרה 1 מופיעה לכל היותר פעם אחת?',
        wording: {
          text: 'כמה מספרים בעלי 4 ספרות ניתן ליצור מהספרות $1,2,3,4,5,6$, כך שהספרה 1 תופיע בהם לכל היותר פעם אחת?\n(שאר הספרות יכולות להופיע יותר מפעם אחת.)',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'inclusion_exclusion',
        topics: ['injection_surjection'],
        points: 6,
        summary: 'חשבו $S(7,4)$ — מספר החלוקות של $\\{1,\\ldots,7\\}$ ל-$\\Lambda=\\{A,B,C,D\\}$',
        wording: {
          text: 'חשבו את $S(7,4)$, כלומר את מספר החלוקות $\\Lambda=\\{A,B,C,D\\}$ של הקבוצה $\\{1,2,3,4,5,6,7\\}$.',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        topic: 'permutations_with_repetition',
        topics: ['inclusion_exclusion'],
        points: 6,
        summary:
          '7 כדורים בשורה (3 אדומים, 2 כחולים, 1 לבן, 1 שחור) — קצה ימני לא אדום, קצה שמאלי לא כחול; כמה סידורים?',
        wording: {
          text: 'נתונים שבעה כדורים: שלושה אדומים, שני כחולים, אחד לבן ואחד שחור.\nבכמה דרכים אפשר לסדר אותם בשורה כך שהכדור בקצה הימני לא יהיה אדום, והכדור בקצה השמאלי לא יהיה כחול?\n(הכדורים באותו הצבע נחשבים לזהים.)',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'fourth_problem',
        topics: ['inclusion_exclusion'],
        points: 6,
        summary: 'כמה פתרונות שלמים ל-$x_1+\\cdots+x_5=8$ עם $0\\leq x_1\\leq 3$ ו-$2\\leq x_2$?',
        wording: {
          text: 'כמה פתרונות במספרים שלמים יש למשוואה $x_1+x_2+x_3+x_4+x_5=8$ שמקיימים את התנאים $0\\le x_1\\le3$, $2\\le x_2$?',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'proof_short',
        topic: 'binomial',
        topics: ['combinatorial_proof'],
        points: 6,
        summary:
          'הוכיחו $\\sum_{k=0}^{n}(-1)^k 4^k 3^{n-k}\\binom{n}{k}=(-1)^n$ לכל $n\\in\\mathbb{N}$',
        wording: {
          text: 'הוכיחו כי לכל $n\\in\\mathbb{N}$ מתקיימת הזהות $3^n\\binom{n}{0}-2^2\\cdot3^{n-1}\\binom{n}{1}+2^4\\cdot3^{n-2}\\binom{n}{2}-\\dots+(-1)^n2^{2n}\\binom{n}{n}=(-1)^n$',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'compute',
        topic: 'injection_surjection',
        topics: ['inclusion_exclusion', 'permutations_combinations'],
        points: 6,
        summary:
          '$X=\\{a,b,c\\}$, $Y=\\{1,\\ldots,7\\}$ — כמה חח"ע $f:X\\to Y$ עם $f(a)\\notin\\{1,2\\}$, $f(b)\\neq 2$, $f(c)\\neq 3$?',
        wording: {
          text: 'יהיו $X=\\{a,b,c\\}$ ו־ $Y=\\{1,2,3,4,5,6,7\\}$.\nכמה פונקציות חד־חד־ערכיות $f:X\\to Y$ ישנן אשר מקיימות את התנאים $f(a)\\ne1,\\ f(a)\\ne2,\\ f(b)\\ne2,\\ f(c)\\ne3$?',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'proof_short',
        topic: 'pigeonhole',
        points: 6,
        summary:
          '$X\\subseteq\\{1,3,5,\\ldots,299\\}$, $|X|=25$ — הוכיחו שיש $A\\neq B$ בגודל 2 עם סכומים שווים',
        wording: {
          text: 'תהי $X$ תת־קבוצה של $\\{1,3,...,297,299\\}$ (קבוצת כל המספרים האי־זוגיים בין 1 לבין 299), $|X|=25$.\nהוכיחו שקיימות שתי תת־קבוצות שונות $A,B$ של $X$ כך ש־ $|A|=|B|=2$, וסכום האיברים של $A$ שווה לסכום האיברים של $B$.',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'compute',
        topic: 'lattice_paths',
        points: 6,
        summary: 'כמה מסלולים באורך 10 מ-$(0,0)$ ל-$(6,4)$ שאינם עוברים מעל הישר $y=x$?',
        wording: {
          text: 'מהו מספר המסלולים באורך 10 מהנקודה $(0,0)$ לנקודה $(6,4)$ אשר אינם עולים מעל הישר $y=x$, (כלומר לא עוברים דרך אף נקודה $(x,y)$ כאשר $x<y$)?\nכל צעד במסלול הוא ימינה, כלומר מ־ $(a,b)$ ל־ $(a+1,b)$, או כלפי מעלה, כלומר מ־ $(a,b)$ ל־ $(a,b+1)$.',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'compute',
        topic: 'recurrence',
        points: 6,
        summary:
          '$x_n$ = מספר מילים באורך $n$ מ-$\\{a,b\\}$ ללא תת-מחרוזת $aaa$ — נוסחת נסיגה ותנאי התחלה',
        wording: {
          text: 'נסמן ב־ $x_n$ את מספר המילים באורך $n$ שניתן להרכיב מהאותיות $a$ ו־ $b$ אשר אינן מכילות את הצירוף $aaa$.\nתנו נוסחת נסיגה ותנאיי התחלה עבור $x_n$.',
        },
      },
      {
        id: '14',
        number: 14,
        type: 'compute',
        topic: 'recurrence',
        points: 6,
        summary: '$x_n=2x_{n-1}+3x_{n-2}+8$, $x_1=0$, $x_2=20$ — ביטוי מפורש לאיבר הכללי $x_n$',
        wording: {
          text: 'נתונה נוסחת נסיגה $x_n=2x_{n-1}+3x_{n-2}+8$ עם תנאי התחלה $x_1=0,\\ x_2=20$. תנו ביטוי מפורש לאיבר כללי $x_n$.',
        },
      },
      {
        id: '15',
        number: 15,
        type: 'counterexample',
        topic: 'graph_basic',
        topics: ['degree_sequence'],
        points: 6,
        summary:
          "$G$: קדקודים $1,\\ldots,8$, צלעות $\\{1,5\\},\\{1,7\\},\\{1,8\\},\\{2,7\\},\\{3,5\\},\\{3,6\\},\\{3,7\\},\\{4,7\\}$; $G'$: קדקודים $a,\\ldots,h$, צלעות $\\{a,b\\},\\{a,c\\},\\{a,d\\},\\{a,f\\},\\{c,h\\},\\{d,g\\},\\{d,h\\},\\{e,h\\}$ — האם $G$ ו-$G'$ איזומורפיים? אם כן, בנו את האיזומורפיזם; אם לא, הוכיחו",
        wording: {
          text: "גרפים $G=(V,E)$ ו־ $G'=(V',E')$ מוגדרים באופן הבא:\n$V=\\{1,2,3,4,5,6,7,8\\}$ ו־ $E=\\{\\{1,5\\},\\{1,7\\},\\{1,8\\},\\{2,7\\},\\{3,5\\},\\{3,6\\},\\{3,7\\},\\{4,7\\}\\}$,\n$V'=\\{a,b,c,d,e,f,g,h\\}$ ו־ $E'=\\{\\{a,b\\},\\{a,c\\},\\{a,d\\},\\{a,f\\},\\{c,h\\},\\{d,g\\},\\{d,h\\},\\{e,h\\}\\}$.\nהאם $G$ ו־ $G'$ איזומורפיים? אם כן, בנו את האיזומורפיזם. אם לא, הוכיחו את זה.",
        },
      },
      {
        id: '16',
        number: 16,
        type: 'proof_short',
        topic: 'planar_graph',
        topics: ['graph_basic'],
        points: 6,
        summary:
          '$V$ = כל תת-קבוצות בגודל 3 של $\\{1,\\ldots,6\\}$; צומת $v,w$ קשורים אם $|v\\cap w|=2$ — הוכיחו ש-$G$ אינו מישורי',
        wording: {
          text: 'יהי $V$ אוסף של כל תת־הקבוצות של $\\{1,2,3,4,5,6\\}$ המכילות שלושה איברים בדיוק.\nנגדיר $G=(V,E)$ באופן הבא: אם $v,w\\in V$, אז $\\{v,w\\}\\in E$ אם ורק אם $|v\\cap w|=2$.\nהוכיחו כי $G$ אינו מישורי.',
        },
      },
      {
        id: '17',
        number: 17,
        type: 'compute',
        topic: 'euler_path',
        topics: ['bipartite'],
        points: 6,
        summary:
          'מהי העוצמה המינימלית של פירוק $K_{7,10}$ למסילות כך שכל צלע במסילה אחת בדיוק? הוכיחו',
        wording: {
          text: 'מהי העוצמה המינימלית של קבוצת מסילות בגרף דו־צדדי שלם $K_{7,10}$ אשר מקיימת את התנאי הבא:\nכל צלע של $K_{7,10}$ נמצאת בדיוק במסילה אחת מהמסילות של הקבוצה?\nהסבירו איך לבנות את הקבוצה והוכיחו כי אין קבוצה קטנה יותר אשר מקיימת את התנאי.\n(נזכיר שעל פי ההגדרה קודקוד יכול להופיע במסילה יותר מפעם אחת, וצלע - לא.)',
        },
      },
      {
        id: '18',
        number: 18,
        type: 'proof_short',
        topic: 'ramsey',
        points: 6,
        summary: 'הוכיחו: כל 3-צביעה של צלעות $K_{70}$ מכילה $K_2$ אדום, $K_5$ כחול, או $K_5$ צהוב',
        wording: {
          text: 'הוכיחו כי אם צלעותיו של $K_{70}$ צבועות בשלושה צבעים - אדום, כחול וצהוב,\nאז יש בו $K_2$ שצלעותיו אדומים, או $K_5$ שצלעותיו כחולים, או $K_5$ שצלעותיו צהובים.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2013 (תשע"ג) — מועד ב'.  (10.03.13).
  //  מרצים: גורביץ' + ביגון.  18 שאלות × 6 נק'. משך: 3 שעות.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2013w_ב_I',
    source: '80181_2013_1_2_1',
    year: 2013,
    moed: 'ב',
    semester: 'winter',
    date: '10.03.13',
    lecturers: ["פרופ' אלכסנדר גורביץ'", 'ד"ר בנואה ביגון'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'counterexample',
        topic: 'sets',
        points: 6,
        summary:
          'האם $((A\\cup B)\\setminus(A\\cap B))\\cap C\\subset A\\cap(B\\cup C)$ לכל קבוצות $A,B,C$? הוכיחו (דיאגרמות) או הפריכו; אם לא — הביאו דוגמה עם $|A\\cup B\\cup C|\\leq 1$',
        wording: {
          text: 'האם ההכלה $((A\\cup B)\\setminus(A\\cap B))\\cap C\\subset A\\cap(B\\cup C)$ מתקיימת לכל קבוצות $A,B,C$?\nאם כן, הראו את ההכלה בעזרת דיאגרמות ון. אם לא, הביאו דוגמא מפורשת של הקבוצות $A,B,C$ אשר אינן מקיימות את ההכלה, אבל מקיימות את הדרישה הבאה: $|A\\cup B\\cup C|\\le1$.',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'counterexample',
        topic: 'cardinality',
        topics: ['functions'],
        points: 6,
        summary:
          '$S=\\{f:\\mathbb{N}\\to\\{0,1,2\\}\\mid f^{-1}(\\{2\\})$ סופית$\\}$ — האם $S$ בת מניה? הוכיחו',
        wording: {
          text: 'תהי $S$ קבוצת הפונקציות $f:\\mathbb{N}\\to\\{0,1,2\\}$ שעבורן $f^{-1}(\\{2\\})$ היא קבוצה סופית. האם $S$ היא בת מניה? הוכיחו את תשובתכם באופן מדויק ומסודר. (בפתרון מותר להסתמך ללא הוכחה על העובדה כי כל תת־קבוצה אינסופית של קבוצה בת מניה הינה גם כן בת מניה.)',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'counterexample',
        topic: 'relations',
        points: 6,
        summary:
          '$R=\\{(x,y)\\in\\mathbb{Z}^2\\mid y\\leq 2x+1\\}$ — רפלקסיבי? סימטרי? טרנזיטיבי? הוכיחו כל תכונה/הפריכו',
        wording: {
          text: 'האם היחס $R=\\{(x,y)\\in\\mathbb{Z}\\times\\mathbb{Z}\\mid y\\le2x+1\\}$ מעל $\\mathbb{Z}$ הוא רפלקסיבי, סימטרי, טרנזיטיבי?\nהוכיחו את כל התכונות שמתקיימות והביאו דוגמאות נגדיות לכל התכונות שאינן מתקיימות.',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'equivalence_relation',
        topics: ['counting_basic'],
        points: 6,
        summary:
          '$A=\\{(x,y)\\in\\mathbb{Z}^2\\mid -2\\leq x,y\\leq 2\\}$, $R$: $x_1y_1=x_2y_2$ — מצאו נציגים ואת מספר האיברים בכל מחלקת שקילות',
        wording: {
          text: 'נתונה קבוצה $A=\\{(x,y)\\in\\mathbb{Z}\\times\\mathbb{Z}\\mid -2\\le x\\le2\\ ,\\ -2\\le y\\le2\\}$. נגדיר יחס שקילות $R$ מעל $A$ באופן הבא:\n$R=\\{((x_1,y_1),(x_2,y_2))\\in A\\times A\\mid x_1y_1=x_2y_2\\}$. מצאו קבוצת נציגים של היחס $R$, ועבור כל אחד מהנציגים רשמו את מספר האיברים במחלקה שלו.',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'permutations_combinations',
        topics: ['inclusion_exclusion'],
        points: 6,
        summary:
          '5 פריטים (גבינה, תפוח, מלפפון, ענבים, לימון) ב-3 מדפי מקרר — לפחות אחד בתחתון, גבינה ולימון לא יחד; כמה אופנים?',
        wording: {
          text: 'בכמה אופנים ניתן להכניס גבינה, תפוח, מלפפון, עגבניה ולימון למקרר בעל שלושה מדפים כך שבמדף התחתון יהיה לפחות מאכל אחד, וגם הגבינה והלימון לא יהיו באותו מדף?',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'permutations_combinations',
        topics: ['counting_basic'],
        points: 6,
        summary:
          'משולש עם 5 נקודות על כל צלע (לא בקודקודים) — כמה מרובעים (4 נקודות, לא 3 על אותו ישר) אפשר לבחור?',
        wording: {
          text: 'נתון משולש במישור. על כל אחת מצלעותיו מסומנות 5 נקודות שאינן בקודקודי המשולש. כמה מרובעים עם הקודקודים בנקודות המסומנות קיימים? (שימו לב כי על מנת שארבע נקודות יגדירו מרובע, אף שלוש מתוכן לא יכולות להיות על אותו ישר.)',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        topic: 'permutations_combinations',
        points: 6,
        summary:
          '8 ספרים שונים (3 אנגלית, 2 צרפתית, 2 יפנית, 1 סינית) על מדף כך שכל שפה יחד; קצה שמאלי: ביפנית או בסינית',
        wording: {
          text: 'בכמה אופנים ניתן לסדר על מדף 3 ספרים באנגלית, 2 ספרים בצרפתית, 2 ספרים ביפנית וספר אחד בסינית כך שהספרים בכל שפה יהיו סמוכים זה לזה וגם הספר שבקצה השמאלי של המדף יהיה ביפנית או בסינית? (כל הספרים שונים זה מזה.)',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'permutations_with_repetition',
        points: 6,
        summary:
          'כמה מספרים אי-זוגיים בני 8 ספרות מכילים בדיוק: ספרה 1 פעם, ספרה 2 פעמיים, ספרה 3 פעמיים, ספרה 4 שלוש פעמים?',
        wording: {
          text: 'כמה מספרים אי־זוגיים בעלי 8 ספרות מכילים את הספרה 1 פעם אחת, את הספרה 2 פעמיים, את הספרה 3 פעמיים ואת הספרה 4 שלוש פעמים?',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'compute',
        topic: 'fourth_problem',
        topics: ['counting_basic'],
        points: 6,
        summary:
          '4 טעמי גלידה (כולל שוקולד), 10 כדורים ללא סדר — כמה אפשרויות עם 2 עד 6 כדורי שוקולד?',
        wording: {
          text: 'בחנות גלידה יש 4 טעמים שונים של גלידה שאחד מהם הוא טעם שוקולד. בכמה אופנים ניתן לקנות 10 כדורי גלידה כך שבינהם יהיו לפחות 2 אך לא יותר מ־6 כדורים בטעם שוקולד? (אין חשיבות לסדר הכדורים.)',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'compute',
        topic: 'euler_phi',
        topics: ['inclusion_exclusion'],
        points: 6,
        summary: 'חשבו $|\\{x\\in\\mathbb{N}\\mid x\\leq 400,\\; \\gcd(x,70)=1\\}|$',
        wording: {
          text: 'חשבו את $|\\{x\\in\\mathbb{N}\\mid x\\le400,\\ \\ gcd(x,70)=1\\}|$. ($gcd(a,b)$ מסמן את המחלק המשותף הגדול ביותר של $a$ ו־ $b$.)',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'proof_short',
        topic: 'pigeonhole',
        points: 6,
        summary:
          '$A\\subset\\{1,2,\\ldots,1001\\}$, $|A|=183$ — הוכיחו שיש $x<y<z$ ב-$A$ עם $z-x\\leq 10$',
        wording: {
          text: 'תהי $A\\subset\\{1,2,3,\\dots,1001\\}$, $|A|=183$. הוכיחו כי קיימים $x\\in A,y\\in A,z\\in A$ כך ש־ $x<y<z$ וגם $z-x\\le10$.',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'proof_short',
        topic: 'erdos_szekeres',
        points: 6,
        summary:
          '82 זוגות ממשיים $(x_i,y_i)$ עם כל $x_i$ שונים וכל $y_i$ שונים — הוכיחו שיש $s<t<u<v$ כך שגם $x_{s,t,u,v}$ וגם $y_{s,t,u,v}$ מונוטוניים',
        wording: {
          text: 'נתונות 82 זוגות סדורים של מספרים ממשיים $(x_1,y_1),(x_2,y_2),\\dots,(x_{82},y_{82})$ כך שלכל $1\\le i<j\\le82$ מתקיים $x_i\\ne x_j$ וגם $y_i\\ne y_j$. הוכיחו כי קיימים מספרים שלמים $1\\le s<t<u<v\\le82$ כך שכל אחת מהסדרות $x_s,x_t,x_u,x_v$ ו־ $y_s,y_t,y_u,y_v$ הינה מונוטונית. (סדרה $a,b,c,d$ נקראת מונוטונית אם $a<b<c<d$ או $a>b>c>d$.)',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'compute',
        topic: 'recurrence',
        points: 6,
        summary:
          '$x_n$ = מילים באורך $n$ מ-$\\{a,b,c,d\\}$ שאף אחד מ-$ab,ac,ad,ba,bb,bc$ לא מופיע — נוסחת נסיגה ותנאי התחלה',
        wording: {
          text: 'נסמן ב־ $x_n$ את מספר המילים באורך $n$ שניתן להרכיב מהאותיות $a,b,c,d$ כך שבהן לא מופיע אף אחד מהצירופים הבאים: $ab$, $ac$, $ad$, $ba$, $bb$, $bc$. תנו נוסחת נסיגה ותנאיי התחלה עבור $x_n$.',
        },
      },
      {
        id: '14',
        number: 14,
        type: 'compute',
        topic: 'recurrence',
        points: 6,
        summary: '$x_n=5x_{n-1}+7$, $x_1=2$ — ביטוי מפורש לאיבר הכללי $x_n$',
        wording: {
          text: 'נתונה נוסחת נסיגה $x_n=5x_{n-1}+7$ עם תנאי התחלה $x_1=2$. תנו ביטוי מפורש לאיבר כללי $x_n$.',
        },
      },
      {
        id: '15',
        number: 15,
        type: 'proof_short',
        topic: 'connectivity',
        topics: ['graph_basic', 'degree_sequence'],
        points: 6,
        summary: 'גרף $G=(V,E)$ עם $|V|=7$, $|E|=16$ — הוכיחו ש-$G$ קשיר',
        wording: { text: 'נתון גרף $G=(V,E)$ בו $|V|=7$ ו־ $|E|=16$. הוכיחו כי $G$ קשיר.' },
      },
      {
        id: '16',
        number: 16,
        type: 'compute',
        topic: 'trees',
        topics: ['degree_sequence'],
        points: 6,
        summary:
          'עץ שדרגות קודקודיו ≤3, בדיוק 13 עלים — כמה קודקודי דרגה 3 ייתכנו? רשמו כל אפשרות, הדגימו בשרטוט והוכיחו',
        wording: {
          text: 'נתון עץ שהדרגות של קודקודיו לא עולות על 3. בנוסף נתון כי לעץ 13 עלים בדיוק. כמה קודקודים מדרגה 3 יכולים להיות לעץ הזה? רשמו את כל התשובות האפשריות, לכל תשובה אפשרית הביאו דוגמא של גרף מתאים (שרטוט), והוכיחו כי אין אפשרויות אחרות.',
        },
      },
      {
        id: '17',
        number: 17,
        type: 'compute',
        topic: 'planar_graph',
        topics: ['graph_basic'],
        points: 6,
        summary: 'פאון שכל פאותיו ריבועים או משושים, ובכל קודקוד נפגשות 3 פאות — כמה פאות מרובעות?',
        wording: {
          text: 'נתון פאון כך שכל אחת מפאותיו היא מרובע או משושה. בנוסף נתון כי בכל אחד מקודקודיו נפגשות שלוש פאות. מצאו את מספר הפאות המרובעות של הפאון.',
        },
      },
      {
        id: '18',
        number: 18,
        type: 'counterexample',
        topic: 'hamilton_path',
        topics: ['bipartite'],
        points: 6,
        summary:
          '$Q_4$ (היפרקוב 4-ממדי) + קודקוד $v$ המחובר ל-$0000$ ו-$1111$ — האם יש מעגל המילטון? הוכיחו',
        wording: {
          text: "נזכיר כי גרף הקובייה הארבע־מימדית $Q_4=(V,E)$ מוגדר באופן הבא: $V=\\{0000,0001,0010,\\dots,1111\\}$ היא קבוצה של כל הסדרות באורך 4 המורכבות מאפסים ואחדים, וזוג סדרות מ־ $V$ שייך ל־ $E$ אם ורק אם הסדרות שונות זו מזו במקום אחד בדיוק. נגדיר גרף $G=(V',E')$ באופן הבא: $V'=V\\cup\\{v\\}$, כאשר $v$ קודקוד נוסף, $v\\notin V$, $E'=E\\cup\\{\\{0000,v\\},\\{1111,v\\}\\}$. האם יש מעגל המילטון ב־ $G$? הוכיחו את תשובתכם באופן מדויק ומסודר.",
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2014 (תשע"ד) — מועד א'.  (29.01.14).
  //  מרצים: גורביץ' + לובוצקי (חדש).  13 שאלות × 8 נק'. משך: 2.5 שעות.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2014w_א_I',
    source: '80181_2014_1_1_1',
    year: 2014,
    moed: 'א',
    semester: 'winter',
    date: '29.01.14',
    lecturers: ["פרופ' אלכסנדר גורביץ'", "פרופ' אלכסנדר לובוצקי"],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'counterexample',
        topic: 'functions',
        topics: ['sets'],
        points: 8,
        summary:
          '$f:A\\to B$, $C\\subset A$, $D\\subset B$ — האם $C\\cap f^{-1}(D)=f^{-1}(f(C)\\cap D)$ תמיד? הוכיחו או הפריכו',
        wording: {
          text: 'נתונה פונקציה $f:A\\to B$, $C\\subset A$, $D\\subset B$. האם בהכרח מתקיימת הזהות $C\\cap f^{-1}(D)=f^{-1}(f(C)\\cap D)$? אם כן, הוכיחו. אם לא, הביאו דוגמא נגדית.',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'counterexample',
        topic: 'injection_surjection',
        topics: ['function_composition'],
        points: 8,
        summary:
          'קיימות $f:A\\to B$, $g:B\\to C$ כך ש-$g$ על אך לא חח"ע, ו-$g\\circ f$ חח"ע אך לא על? הוכיחו/הפריכו + דוגמה',
        wording: {
          text: 'האם קיימות קבוצות $A,B,C$ ופונקציות $f:A\\to B$, $g:B\\to C$ כך ש־ $g$ היא על, אך לא חד־חד־ערכית, ואילו $g\\circ f$ היא חד־חד־ערכית, אך לא על. אם כן, הביאו דוגמא של פונקציות כאלה. אם לא, הוכיחו.',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'partial_order',
        topics: ['sets', 'power_set'],
        points: 8,
        summary:
          '$A=P(\\{1,2,3\\})$, יחס $R$: $(S,T)\\in R$ אם $S\\cup\\{1\\}\\subseteq T$ או $S=T$ — שרטטו דיאגרמת הסה, מצאו מינימליים ומקסימליים',
        wording: {
          text: 'קבוצה $A=P(\\{1,2,3\\})$ היא הקבוצה של כל התת־קבוצות של $\\{1,2,3\\}$. יחס סדר חלקי $R$ מעל $A$ מוגדר באופן הבא: $R=\\{(S,T)\\in A\\times A\\mid S\\cup\\{1\\}\\subset T\\vee S=T\\}$. שרטטו את דיאגרמת הסה עבור $R$ ומצאו את כל האיברים המינימליים והמקסימליים.',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'permutations_combinations',
        topics: ['counting_basic', 'inclusion_exclusion'],
        points: 8,
        summary: '8 אנשים סביב שולחן עגול: אבי ממול בני, גדי לא סמוך לדודו — כמה סידורים?',
        wording: {
          text: 'בכמה אופנים ניתן להושיב 8 אנשים (וביניהם אבי, בני, גדי ודודו) מסביב לשולחן עגול כך שאבי ישב ממול בני, וגם גדי לא ישב ליד דודו? שני סידורי האנשים ששונים בסיבוב ציקלי נספרים כאופן אחד.',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'permutations_combinations',
        topics: ['inclusion_exclusion'],
        points: 8,
        summary:
          '8 ילדים בשורה, חולצות: בדיוק 3 אדומות, לפחות 1 צהובה, לפחות 1 כחולה — כמה אופנים?',
        wording: {
          text: 'בכמה אופנים ניתן להלביש 8 ילדים הניצבים בשורה בחולצות אדומות, צהובות וכחולות (חולצות באותו צבע נחשבות זהות) כך שיהיו בדיוק 3 ילדים בחולצה אדומה, לפחות ילד אחד בחולצה צהובה ולפחות ילד אחד בחולצה כחולה?',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'fourth_problem',
        topics: ['permutations_with_repetition'],
        points: 8,
        summary: '14 ספרות: עשר 1 וארבע 2, מספר אי-זוגי, לפחות שתי 1 בין כל שתי 2 — כמה מספרים?',
        wording: {
          text: 'כמה מספרים אי־זוגיים בעלי 14 ספרות ניתן להרכיב מעשר ספרות 1 וארבע ספרות 2 כך שבין כל זוג ספרות 2 תהיינה לפחות שתי ספרות 1?',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'proof_short',
        topic: 'inclusion_exclusion',
        topics: ['binomial', 'combinatorial_proof'],
        points: 8,
        summary:
          'הוכיחו לכל $n\\geq 5$: $\\sum_{k=0}^{n-1}(-1)^k\\binom{n}{k}(n-k)^4=0$ (רמז: עבור $n=4$ אגף שמאל שווה ל-24)',
        wording: {
          text: 'הוכיחו כי לכל $n\\in\\mathbb{N}$, $5\\le n$ מתקיימת הזהות\n$n^4-\\binom{n}{1}(n-1)^4+\\binom{n}{2}(n-2)^4-\\binom{n}{3}(n-3)^4+\\dots+(-1)^{n-2}\\binom{n}{n-2}\\cdot2^4+(-1)^{n-1}\\binom{n}{n-1}\\cdot1^4=0$.\nרמז: שימו לב כי כאשר $n=4$ הביטוי בצד שמאל של הזהות שווה ל־ 24.',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'euler_phi',
        topics: ['divisibility'],
        points: 8,
        summary:
          '$n,m\\in\\mathbb{N}$, $\\gcd(n,m)=5^{2014}$ — חשבו $\\dfrac{\\Phi(nm)}{\\Phi(n)\\Phi(m)}$',
        wording: {
          text: 'נתונים $n,m\\in\\mathbb{N}$ כך ש־ $gcd(n,m)=5^{2014}$. חשבו את $\\frac{\\Phi(nm)}{\\Phi(n)\\Phi(m)}$. ($\\Phi$ מסמן את פונקצית אוילר.)',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'proof_short',
        topic: 'pigeonhole',
        points: 8,
        summary:
          '$A=\\{1,\\ldots,12\\}$, $B=\\{1,\\ldots,15\\}$, $S\\subset A\\times B$, $|S|=21$ — הוכיחו שיש $(x_1,y_1)\\neq(x_2,y_2)$ ב-$S$ עם $|x_1-x_2|+|y_1-y_2|\\leq 4$',
        wording: {
          text: 'נתונות קבוצות $A=\\{1,2,\\dots,12\\}$, $B=\\{1,2,\\dots,15\\}$. תהי $S\\subset A\\times B$ כך ש־ $|S|=21$. הוכיחו כי קיימים שני זוגות שונים $(x_1,y_1)$, $(x_2,y_2)$ בקבוצה $S$ כך שמתקיים $|x_1-x_2|+|y_1-y_2|\\le4$.',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'compute',
        topic: 'recurrence',
        points: 8,
        summary:
          '$a_n$ = מילים באורך $n$ מ-$\\{A,B,C,D,E,F\\}$ שאף אחד מ-$AB,BC,CD,DE,EF,FA$ לא מופיע — נוסחת נסיגה ותנאי התחלה',
        wording: {
          text: 'נסמן ב־ $a_n$ את מספר המילים באורך $n$ שניתן להרכיב מהאותיות $A,B,C,D,E,F$ כך שבהן לא מופיע אף אחד מהצירופים הבאים: $FA$, $EF$, $DE$, $CD$, $BC$, $AB$. מצאו נוסחת נסיגה ותנאיי התחלה עבור $a_n$.',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'compute',
        topic: 'lattice_paths',
        points: 8,
        summary: 'כמה מסלולים באורך 12 מ-$(0,0)$ ל-$(6,6)$ שאינם עוברים מעל $y=x+2$?',
        wording: {
          text: 'מהו מספר המסלולים באורך 12 מהנקודה $(0,0)$ לנקודה $(6,6)$ אשר אינם עולים מעל הישר $y=x+2$, (כלומר לא עוברים דרך אף נקודה $(x,y)$ כאשר $x+2<y$)?\nכל צעד במסלול הוא ימינה, כלומר מ־ $(a,b)$ ל־ $(a+1,b)$, או כלפי מעלה, כלומר מ־ $(a,b)$ ל־ $(a,b+1)$.',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'compute',
        topic: 'planar_graph',
        topics: ['graph_basic'],
        points: 8,
        summary: 'פאון עם 6 מתומנים, שאר פאותיו משולשים, 3 פאות בכל קודקוד — כמה צלעות?',
        wording: {
          text: 'נתון פאון שבין פאותיו יש 6 מתומנים, ושאר פאותיו הינם משולשים. בנוסף נתון כי בכל אחד מקודקודיו נפגשים 3 פאות. מצאו את מספר המקצועות (צלעות) של הפאון.',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'compute',
        topic: 'trees',
        topics: ['degree_sequence', 'connectivity'],
        points: 8,
        summary:
          'יער: 16 קדקודים, 6 רכיבי קשירות, לכל קודקוד $\\deg v\\geq1$ — מהו מספר העלים המינימלי והמקסימלי? הביאו דוגמאות והוכיחו',
        wording: {
          text: 'נתון גרף $G=(V,E)$ חסר מעגלים פשוטים כך ש־ $|V|=16$ וגם $\\deg(v)\\ne0$ לכל $v\\in V$. בנוסף נתון כי ל־ $G$ יש 6 רכיבי קשירות בדיוק. מהם המספר המינימלי והמספר המקסימלי של עלים שיכול להיות ל־ $G$? הביאו דוגמאות הגרפים (שירטוטים) המתאימות לתשובות שלכם והוכיחו כי הן מספקות אפשרות מינימלית ואפשרות מקסימלית.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2014 (תשע"ד) — מועד ב'.  (04.04.14).
  //  מרצים: גורביץ' + לובוצקי.  13 שאלות × 8 נק'. משך: 2.5 שעות.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2014w_ב_I',
    source: '80181_2014_1_2_1',
    year: 2014,
    moed: 'ב',
    semester: 'winter',
    date: '04.04.14',
    lecturers: ["פרופ' אלכסנדר גורביץ'", "פרופ' אלכסנדר לובוצקי"],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'counterexample',
        topic: 'sets',
        points: 8,
        summary:
          'האם $(A\\times B)\\setminus(C\\times(B\\setminus D))\\subset A\\times(B\\cap D)$ תמיד? הוכיחו או הפריכו + דוגמה',
        wording: {
          text: 'האם ההכלה $(A\\times B)\\setminus(C\\times(B\\setminus D))\\subset A\\times(B\\cap D)$ מתקיימת לכל קבוצות $A,B,C,D$?\nאם כן, הראו את ההכלה בעזרת דיאגרמות. אם לא, הביאו דוגמא מפורשת של הקבוצות $A,B,C,D$ אשר אינן מקיימות את ההכלה.',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'counterexample',
        topic: 'injection_surjection',
        topics: ['function_composition'],
        points: 8,
        summary:
          '$f:A\\to B$, $g:B\\to A$, $h:A\\to B$, $l:B\\to A$ עם $l\\circ h=g\\circ h=g\\circ f=id_A$ — האם בהכרח $l\\circ f=id_A$? הוכיחו/הפריכו',
        wording: {
          text: 'תהיינה $f:A\\to B$, $h:A\\to B$, $g:B\\to A$, $l:B\\to A$ פונקציות כך שמתקיים $l\\circ h=g\\circ h=g\\circ f=id_A$.\nהאם בהכרח מתקיים $l\\circ f=id_A$? אם כן, הוכיחו. אם לא, הביאו דוגמא נגדית.',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'counterexample',
        topic: 'relations',
        topics: ['partial_order'],
        points: 8,
        summary:
          '$R$ סדר חלקי, $S$ סימטרי, $R\\subseteq S$ — האם $S$ חייב להיות טרנזיטיבי? הוכיחו/הפריכו',
        wording: {
          text: 'יהיו $R,S$ יחסים מעל קבוצה $A$ כך ש־ $R$ הוא יחס סדר חלקי, $S$ הוא יחס סימטרי, $R\\subset S$. האם $S$ חייב להיות טרנזיטיבי?\nאם כן, הוכיחו. אם לא, הביאו דוגמא נגדית.',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'permutations_combinations',
        points: 8,
        summary:
          'מספרים בני 5 ספרות שונות מ-$\\{0,...,6\\}$, מתחלקים ב-5, מכילים את 5, הספרה השמאלית ≠ 0 — כמה?',
        wording: {
          text: 'כמה מספרים בעלי 5 ספרות שונות ניתן להרכיב מ־ $0,1,2,3,4,5,6$ כך שהם יתחלקו ב־ 5 וגם יכילו את 5. (הספרה השמאלית במספר כלשהו אינה יכולה להיות אפס.)',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'permutations_with_repetition',
        points: 8,
        summary:
          '4 כדורים אדומים, 4 כחולים, 3 צהובים בשורה: הקצה הימני, האמצע (מקום 6) והשמאלי בצבעים שונים — כמה?',
        wording: {
          text: 'בכמה אופנים ניתן לסדר 4 כדורים אדומים, 4 כדורים כחולים ו־ 3 כדורים צהובים בשורה כך שהכדור בקצה הימני, הכדור בקצה השמאלי והכדור באמצע השורה יהיו בצבעים שונים? (הכדורים באותו הצבע נחשבים לזהים.)',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'fourth_problem',
        topics: ['inclusion_exclusion'],
        points: 8,
        summary:
          '15 כדורים זהים ל-4 מגרות מסודרות: כל מגרה ≥2, מגרה עליונה ≤5, מגרה תחתונה ≤5 — כמה אופנים?',
        wording: {
          text: 'בכמה אופנים ניתן להכניס 15 כדורים זהים ל־ 4 מגרות מסודרות זו מעל זו כך שבכל מגרה יהיו לפחות שני כדורים, במגרה העליונה יהיו לכל היותר חמישה כדורים וגם במגרה התחתונה יהיו לכל היותר חמישה כדורים?',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'proof_short',
        topic: 'combinatorial_proof',
        topics: ['binomial'],
        points: 8,
        summary:
          'הוכיחו לכל $n\\geq 3$: $1\\cdot2\\binom{n}{2}-2\\cdot3\\binom{n}{3}+3\\cdot4\\binom{n}{4}-\\ldots+(-1)^n(n-1)n\\binom{n}{n}=0$',
        wording: {
          text: 'הוכיחו כי לכל $n\\in\\mathbb{N}$, $3\\le n$ מתקיימת הזהות\n$1\\cdot2\\cdot\\binom{n}{2}-2\\cdot3\\cdot\\binom{n}{3}+3\\cdot4\\cdot\\binom{n}{4}-4\\cdot5\\cdot\\binom{n}{5}+\\dots+(-1)^n(n-1)n\\binom{n}{n}=0$.',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'proof_short',
        topic: 'inclusion_exclusion',
        topics: ['combinatorial_proof'],
        points: 8,
        summary:
          'הוכיחו כי $7^n-\\binom{7}{1}6^n+\\binom{7}{2}5^n-\\binom{7}{3}4^n+\\binom{7}{4}3^n-\\binom{7}{5}2^n+\\binom{7}{6}1^n$ מתחלק ב-$7!$ לכל $n\\in\\mathbb{N}$',
        wording: {
          text: 'הוכיחו כי המספר $7^n-\\binom{7}{1}\\cdot6^n+\\binom{7}{2}\\cdot5^n-\\binom{7}{3}\\cdot4^n+\\binom{7}{4}\\cdot3^n-\\binom{7}{5}\\cdot2^n+\\binom{7}{6}$ מתחלק ב־ $7!$ לכל $n\\in\\mathbb{N}$.\n(נזכיר כי $7!=1\\cdot2\\cdot3\\cdot4\\cdot5\\cdot6\\cdot7$)',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'proof_short',
        topic: 'pigeonhole',
        points: 8,
        summary:
          'לוח $9\\times 8$ פחות 4 פינות (68 משבצות) עם מספרים שלמים, הפרש שכנים ≤5 — הוכיחו שיש שתי משבצות שרשום בהן אותו מספר',
        wording: {
          text: 'במשבצות הלוח $9\\times8$ שמפינותיו נגזרו 4 משבצות רשומים מספרים שלמים כך שהפרש המספרים הרשומים במשבצות סמוכות (המשבצות בעלות צלע משותפת) קטן או שווה ל־ 5. הוכיחו כי יש שתי משבצות בהן רשום אותו מספר.',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'compute',
        topic: 'recurrence',
        points: 8,
        summary:
          '$a_n$ = מספרים בני $n$ ספרות מ-$\\{1,2,3\\}$ כך שמכפלת כל שלוש ספרות סמוכות זוגית ($a_1=3$, $a_2=9$) — נוסחת נסיגה ותנאי התחלה',
        wording: {
          text: 'נסמן ב־ $a_n$ את כמות המספרים בעלי $n$ ספרות שניתן להרכיב מהספרות $1,2,3$ כך שהמכפלה של כל שלוש ספרות סמוכות תהיה זוגית. למשל עבור $n=1$ יש שלושה מפרים כאלה, ועבור $n=2$ יש תשעה מספרים. מצאו נוסחת נסיגה ותנאי התחלה עבור $a_n$.',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'proof_short',
        topic: 'induction',
        points: 8,
        summary:
          '$a_1=1$, $a_n=\\frac{1}{20}a_{n-1}^2+\\frac{1}{5}a_{n-1}+3$ — הוכיחו שקיים $A$ כך ש-$a_n<A$ לכל $n$',
        wording: {
          text: 'הסדרה $a_n$ מוגדרת באופן הבא: $a_1=1$, $a_n=\\frac{1}{20}a_{n-1}^2+\\frac{1}{5}a_{n-1}+3$ לכל $2\\le n$.\nהוכיחו כי קיים $A$ כך ש־ $a_n<A$ לכל $n$ טבעי.',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'counterexample',
        topic: 'planar_graph',
        points: 8,
        summary:
          'גרף סריג $3\\times 3\\times 3$: $V=\\{1,2,3\\}^3$, צלעות בין קודקודים הנבדלים בקואורדינטה אחת ב-1 — האם מישורי?',
        wording: {
          text: 'הגרף $G=(V,E)$ מוגדר באופן הבא: $V=\\{1,2,3\\}\\times\\{1,2,3\\}\\times\\{1,2,3\\}$, $E=E_1\\cup E_2\\cup E_3$ כאשר\n$E_1=\\{\\{(a,b,c),(a+1,b,c)\\}\\mid 1\\le a\\le2,\\ 1\\le b\\le3,\\ 1\\le c\\le3\\}$,\n$E_2=\\{\\{(a,b,c),(a,b+1,c)\\}\\mid 1\\le a\\le3,\\ 1\\le b\\le2,\\ 1\\le c\\le3\\}$,\n$E_3=\\{\\{(a,b,c),(a,b,c+1)\\}\\mid 1\\le a\\le3,\\ 1\\le b\\le3,\\ 1\\le c\\le2\\}$. האם הגרף $G$ מישורי?',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'compute',
        topic: 'trees',
        topics: ['degree_sequence'],
        points: 8,
        summary:
          'יער: $|E|=11$, $1\\leq\\deg(v)\\leq 3$, בדיוק 10 עלים — מהם המינימום והמקסימום של רכיבי קשירות? הביאו דוגמאות והוכיחו',
        wording: {
          text: 'נתון גרף $G=(V,E)$ חסר מעגלים פשוטים כך ש־ $|E|=11$ וגם $1\\le\\deg(v)\\le3$ לכל $v\\in V$. בנוסף נתון כי ב־ $G$ יש בדיוק 10 עלים. מהם המספר המינימלי והמספר המקסימלי של רכיבי קשירות ב־ $G$? הביאו דוגמאות הגרפים (שירטוטים) המתאימות לתשובות שלכם והוכיחו כי הן מספקות אפשרות מינימלית ואפשרות מקסימלית.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2015 (תשע"ה) — מועד א'.  (01.02.15).
  //  מרצים: גורביץ' + נבו (מרצה חדש).  13 שאלות × 8 נק'. משך: 2.5 שעות.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2015w_א_I',
    source: '80181_2015_1_1_1',
    year: 2015,
    moed: 'א',
    semester: 'winter',
    date: '01.02.15',
    lecturers: ["פרופ' אלכסנדר גורביץ'", "פרופ' עמנואל נבו"],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'compute',
        topic: 'propositional_logic',
        points: 8,
        summary:
          'נתונה טבלת אמת של $f(A_1,A_2,A_3)$ ($f=1$ כאשר $\\neg A_3\\land(A_1\\lor A_2)$) — בנו דיאגרמת החלטה בינארית (BDD) לפי סדר $A_1,A_2,A_3$',
        wording: {
          text: 'נתונה טבלת אמת עבור פונקציה בוליאנית $f(A_1,A_2,A_3)$\n$\\begin{array}{|c|c|c|c|}\\hline A_1&A_2&A_3&f\\\\\\hline 1&1&1&0\\\\ 1&1&0&1\\\\ 1&0&1&0\\\\ 1&0&0&1\\\\ 0&1&1&0\\\\ 0&1&0&1\\\\ 0&0&1&0\\\\ 0&0&0&0\\\\\\hline\\end{array}$\nבנו דיאגרמת החלטה בינארית ($BDD$) עבור $f$ ביחס לסדר המשתנים המופיע בטבלת האמת.',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'counterexample',
        topic: 'sets',
        points: 8,
        summary:
          'האם $C\\cap(A\\cup B)\\subseteq(A\\cup(B\\cap C))\\setminus(A\\cap B)$ תמיד? הוכיחו או הפריכו (עם $|A\\cup B\\cup C|\\leq 1$)',
        wording: {
          text: 'האם ההכלה $C\\cap(A\\cup B)\\subset(A\\cup(B\\cap C))\\setminus(A\\cap B)$ מתקיימת לכל קבוצות $A,B,C$? אם כן, הראו את ההכלה בעזרת דיאגרמות ון. אם לא, הביאו דוגמא מפורשת של הקבוצות $A,B,C$ אשר אינן מקיימות את ההכלה, אבל מקיימות את הדרישה הבאה: $|A\\cup B\\cup C|\\le1$.',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'equivalence_relation',
        topics: ['counting_basic'],
        points: 8,
        summary:
          '$A=\\{0,1\\}^4$, $R$: $(a_1,a_2,a_3,a_4)R(b_1,b_2,b_3,b_4)$ אם $\\sum a_i=\\sum b_i$ — מצאו נציגים ומספר האיברים בכל מחלקה',
        wording: {
          text: 'יחס שקילות $R$ מעל קבוצה $A=\\{0,1\\}\\times\\{0,1\\}\\times\\{0,1\\}\\times\\{0,1\\}$ מוגדר באופן הבא:\n$R=\\{((a_1,a_2,a_3,a_4),(b_1,b_2,b_3,b_4))\\in A\\times A\\mid a_1+a_2+a_3+a_4=b_1+b_2+b_3+b_4\\}$.\nמצאו קבוצת נציגים עבור $R$ וליד כל אחד מהנציגים רשמו את מספר האיברים במחלקה שלו.',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'permutations_combinations',
        topics: ['inclusion_exclusion'],
        points: 8,
        summary:
          'מספרים בני 6 ספרות מ-$\\{1,2,3,4\\}$, ספרה 1 מופיעה בדיוק פעם אחת, ספרת המאות ≠ ספרת העשרות — כמה?',
        wording: {
          text: 'כמה מספרים בעלי 6 ספרות ניתן ליצור מהספרות $1,2,3,4$, כך שהספרה 1 תופיע בהם בדיוק פעם אחת וגם ספרת המאות תהיה שונה מספרת העשרות?',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'permutations_with_repetition',
        points: 8,
        summary: '2R, 2Y, 2B, 2G (כדורים זהים בצבע) בשורה: הכדורים בשני הקצוות בצבע זהה — כמה?',
        wording: {
          text: 'בכמה אופנים ניתן לסדר בשורה 2 כדורים אדומים, 2 כדורים צהובים, 2 כדורים כחולים ו־ 2 כדורים ירוקים כך שהכדורים בקצוות השורה יהיו באותו צבע? כדורים באותו צבע נחשבים זהים.',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'proof_short',
        topic: 'induction',
        topics: ['recurrence'],
        points: 8,
        summary:
          '$a_n=a_{n-1}+a_{n-3}$, $a_1=1,a_2=2,a_3=3$ — הוכיחו שכל מספר טבעי ניתן להצגה כסכום של איברים שונים של הסדרה',
        wording: {
          text: 'הסדרה $a_n$ מוגדרת על ידי נוסחת נסיגה $a_n=a_{n-1}+a_{n-3}$ ותנאי התחלה $a_1=1$, $a_2=2$, $a_3=3$. הוכיחו כי כל מספר טבעי ניתן להצגה כסכום של (אחד או יותר) איברים שונים של הסדרה $a_n$.',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        topic: 'recurrence',
        points: 8,
        summary: '$a_n=-a_{n-1}+6a_{n-2}-8$, $a_1=7,a_2=27$ — ביטוי מפורש לאיבר הכללי',
        wording: {
          text: 'נתונה נוסחת נסיגה $a_n=-a_{n-1}+6a_{n-2}-8$ עם תנאי התחלה $a_1=7$, $a_2=27$. מצאו ביטוי מפורש לאיבר כללי של הסדרה $a_n$.',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'fourth_problem',
        topics: ['inclusion_exclusion'],
        points: 8,
        summary: 'פתרונות שלמים אי-שליליים ל-$x_1+x_2+x_3+x_4+x_5=11$ עם $x_i\\leq 4$',
        wording: {
          text: 'מהו מספר הפתרונות השלמים האי־שליליים של המשוואה $x_1+x_2+x_3+x_4+x_5=11$ בתנאי ש־ $x_i\\le4$ לכל $1\\le i\\le5$?',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'proof_short',
        topic: 'erdos_szekeres',
        topics: ['pigeonhole'],
        points: 8,
        summary:
          'המספרים 1–34 על מעגל בסדר כלשהו — הוכיחו שניתן לחתוך את המעגל במקום מסוים כך שבסדרה באורך 34 (בכיוון השעון) תהיה תת-סדרה עולה באורך 6 או יורדת באורך 10',
        wording: {
          text: 'המספרים השלמים מ־ 1 עד 34 רשומים על מעגל בסדר כלשהו. הוכיחו כי ניתן לחתוך את המעגל במקום מסוים כך שלסדרת המספרים באורך 34 שתיווצר (בכיוון השעון) תהיה תת־סדרה עולה באורך 6 או תת־סדרה יורדת באורך 10.',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'counterexample',
        topic: 'planar_graph',
        topics: ['graph_basic'],
        points: 8,
        summary:
          '$G=(V,E)$: $V=\\{1,2,3\\}^2$, $\\{(a_1,a_2),(b_1,b_2)\\}\\in E\\Leftrightarrow a_2\\neq b_2$ — האם $G$ מישורי?',
        wording: {
          text: 'הגרף $G=(V,E)$ מוגדר באופן הבא: $V=\\{1,2,3\\}\\times\\{1,2,3\\}$, $E=\\{\\{(a_1,a_2),(b_1,b_2)\\}\\mid a_2\\ne b_2\\}$. האם הגרף $G$ מישורי?',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'counterexample',
        topic: 'hamilton_path',
        topics: ['bipartite'],
        points: 8,
        summary:
          '$Q_4$ + קודקוד $v\\notin V$ המחובר ל-$0000$ ו-$0001$ — האם קיים מעגל המילטון בגרף המתקבל?',
        wording: {
          text: "הגרף $Q_4=(V,E)$ הנו הקוביה הארבע־מימדית, $V=\\{0000,0001,0010,\\dots,1111\\}$. נגדיר גרף $G=(V',E')$ באופן הבא: $V'=V\\cup\\{v\\}$, כאשר $v$ קודקוד נוסף, $v\\notin V$, $E'=E\\cup\\{\\{0000,v\\},\\{0001,v\\}\\}$. האם קיים ב־ $G$ מעגל המילטון?",
        },
      },
      {
        id: '12',
        number: 12,
        type: 'compute',
        topic: 'euler_path',
        topics: ['counting_basic'],
        points: 8,
        summary:
          'סדרו 9 מספרים מ-$\\{1,2,3\\}$ על מעגל כך שכל אחד מ-9 הזוגות הסדורים ב-$\\{1,2,3\\}^2$ מופיע כתת-סדרה רציפה של הסידור המעגלי בכיוון השעון',
        wording: {
          text: 'סדרו 9 מספרים על מעגל כך שכל אחת מתשע סדרות באורך שתיים שניתן להרכיב מהמספרים $1,2,3$ תהיה תת־סדרה רציפה של הסידור המעגלי בכיוון השעון.',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'compute',
        topic: 'trees',
        topics: ['prufer_sequence'],
        points: 8,
        summary: 'כמה עצים מתויגים על $V=\\{v_1,...,v_6\\}$ יש להם לפחות שלושה עלים?',
        answer: '$6^4 - 6!/2 = 1296-360=936$',
        wording: {
          text: 'מהו מספר העצים המתויגים $T=(V,E)$ על הקבוצה $V=\\{v_1,v_2,v_3,v_4,v_5,v_6\\}$ כך שיש להם לפחות שלושה עלים.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // ════════════════════════════════════════════════════════════════
  //  2015 (תשע"ה) — מועד ב'.  (24.03.15).
  //  מרצים: גורביץ' + נבו.  13 שאלות × 8 נק'. משך: 2.5 שעות.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2015w_ב_I',
    source: '80181_2015_1_2_1',
    year: 2015,
    moed: 'ב',
    semester: 'winter',
    date: '24.03.15',
    lecturers: ["פרופ' אלכסנדר גורביץ'", "פרופ' עמנואל נבו"],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'compute',
        topic: 'propositional_logic',
        points: 8,
        summary: 'נתונה טבלת אמת של $f(P,Q,R)$ — הגדירו את $f$ בצורה נורמלית קוניונקטיבית (CNF)',
        wording: {
          text: 'נתונה טבלת אמת עבור פונקציה בוליאנית $f(P,Q,R)$\n$\\begin{array}{|c|c|c|c|}\\hline P&Q&R&f\\\\\\hline 1&1&1&1\\\\ 1&1&0&0\\\\ 1&0&1&0\\\\ 1&0&0&1\\\\ 0&1&1&1\\\\ 0&1&0&1\\\\ 0&0&1&1\\\\ 0&0&0&0\\\\\\hline\\end{array}$\nהגדירו את $f$ ע"י פסוק מורכב בצורה נורמלית קוניונקטיבית ($CNF$).',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'counterexample',
        topic: 'sets',
        points: 8,
        summary:
          'האם $(A\\times(D\\setminus B))\\cup(C\\times D)\\subseteq((A\\cup C)\\times(B\\cup D))\\setminus(A\\times B)$ תמיד? הוכיחו או הפריכו',
        wording: {
          text: 'האם ההכלה $(A\\times(D\\setminus B))\\cup(C\\times D)\\subset((A\\cup C)\\times(B\\cup D))\\setminus(A\\times B)$ מתקיימת לכל קבוצות $A,B,C,D$?\nאם כן, הראו את ההכלה בעזרת דיאגרמות. אם לא, הביאו דוגמא מפורשת של הקבוצות $A,B,C,D$ אשר אינן מקיימות את ההכלה.',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'partial_order',
        topics: ['divisibility'],
        points: 8,
        summary:
          '$A=\\{2,3,5,6,7,8,15,16,30\\}$, $R$: $(a,b)\\in R$ אם $b\\mid a$ — שרטטו דיאגרמת הסה, מצאו מינימליים ומקסימליים',
        wording: {
          text: 'יחס סדר חלקי $R$ מעל קבוצה $A=\\{2,3,5,6,7,8,15,16,30\\}$ מוגדר באופן הבא: $(a,b)\\in R$ אם $b$ מתחלק ב־ $a$.\nשרטטו את דיאגרמת הסה עבור $R$ ומצאו את כל האיברים המינימליים והמקסימליים.',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'permutations_combinations',
        points: 8,
        summary:
          'לוח $3\\times 7$: סמנו 6 משבצות כך שבכל שורה בדיוק 2 מסומנות ובכל עמודה לכל היותר 1 — כמה אופנים?',
        answer: '$\\binom{7}{2}\\binom{5}{2}\\binom{3}{2}=630$',
        wording: {
          text: 'נתון לוח משבצות בעל 3 שורות ו־ 7 עמודות. בכמה אופנים ניתן לסמן 6 משבצות על הלוח כך שבכל שורה תהיינה 2 משבצות מסומנות, וגם בכל עמודה תהיה לכל היותר משבצת מסומנת אחת?',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'fourth_problem',
        topics: ['inclusion_exclusion'],
        points: 8,
        summary: '17 כדורים זהים ל-5 מגרות מסודרות: עליונה=3, אמצעית≥4, תחתונה≤5 — כמה אופנים?',
        answer: '$\\binom{13}{3}-\\binom{7}{3}=251$',
        wording: {
          text: 'בכמה אופנים ניתן להכניס 17 כדורים זהים ל־ 5 מגרות מסודרות זו מעל זו כך שבמגרה העליונה יהיו בדיוק 3 כדורים, במגרה האמצעית יהיו לפחות 4 כדורים ובמגרה התחתונה יהיו לכל היותר 5 כדורים?',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'recurrence',
        points: 8,
        summary: '$x_n$ = מילים באורך $n$ מ-$\\{A,B,C\\}$ שאינן מכילות $AB, AC, BB$ — נוסחת נסיגה',
        answer: '$x_n=x_{n-1}+x_{n-2}+2$, $x_1=3$, $x_2=6$',
        wording: {
          text: 'נסמן ב־ $x_n$ את מספר המילים באורך $n$ שניתן להרכיב מהאותיות $A,B,C$ כך שבהן לא מופיע אף אחד מהצירופים הבאים: $BB$, $AC$, $AB$. מצאו נוסחת נסיגה ותנאי התחלה עבור $x_n$.',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        topic: 'functions',
        topics: ['inclusion_exclusion', 'counting_basic'],
        points: 8,
        summary:
          '$|A|=5$, $B=\\{1,2,3,4\\}$ — כמה פונקציות $f:A\\to B$ כך שלכל $1\\le i\\le 3$ קיים $a\\in A$ עם $i\\le f(a)\\le i+1$?',
        answer: 'הכלה-הדחה על המשלים: $4^5-(3\\cdot2^5-2)=930$',
        wording: {
          text: 'נתונה קבוצה $A$ כך ש־ $|A|=5$ וקבוצה $B=\\{1,2,3,4\\}$. מצאו את מספר הפונקציות $f$ מ־ $A$ ל־ $B$ אשר מקיימות את התנאי הבא: לכל $1\\le i\\le3$ קיים $a\\in A$ כך ש־ $i\\le f(a)\\le i+1$.',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'proof_short',
        topic: 'pigeonhole',
        points: 8,
        summary:
          '$S\\subseteq\\{7,...,36\\}$, $|S|=8$ — הוכיחו שיש שתי תת-קבוצות שונות לא-ריקות של $S$ בעלות סכום שווה',
        answer: 'שובך: $2^8-1=255$ תת-קבוצות לא ריקות, וסכומיהן בין 7 ל-260 (254 ערכים)',
        wording: {
          text: 'תהי $S$ תת־קבוצה של $\\{7,8,9,...,35,36\\}$ (קבוצת כל המספרים הטבעיים בין 7 לבין 36), $|S|=8$.\nהוכיחו שקיימות שתי תת־קבוצות שונות לא ריקות $A,B$ של $S$ כך שסכום האיברים של $A$ שווה לסכום האיברים של $B$.',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'counterexample',
        topic: 'graph_basic',
        topics: ['connectivity', 'degree_sequence'],
        points: 8,
        summary:
          '$V=\\{1,...,90\\}$, $G_1$: $|a{-}b|=10$ או $80$; $G_2$: $|a{-}b|=9$ או $81$ — האם איזומורפיים?',
        answer: 'לא: $G_1$=10 מעגלי-9, $G_2$=9 מעגלי-10',
        wording: {
          text: 'גרפים $G_1=(V,E_1)$ ו־ $G_2=(V,E_2)$ מוגדרים באופן הבא: $V=\\{1,2,\\dots,90\\}$ (קבוצת כל המספרים הטבעיים בין 1 לבין 90), $E_1=\\{\\{a,b\\}\\mid |a-b|=10\\vee|a-b|=80\\}$ ו־ $E_2=\\{\\{a,b\\}\\mid |a-b|=9\\vee|a-b|=81\\}$. האם $G_1$ ו־ $G_2$ איזומורפיים?\nאם כן, בנו את האיזומורפיזם. אם לא, הוכיחו.',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'counterexample',
        topic: 'trees',
        topics: ['graph_basic'],
        points: 8,
        summary:
          'האם ניתן לחלק את קבוצת הצלעות של $K_7$ לתת-קבוצות כך שכל אחת היא קבוצת הצלעות של עץ פורש?',
        answer: 'לא: $21/6\\notin\\mathbb{N}$',
        wording: {
          text: 'האם קיימת חלוקה של קבוצת הצלעות של גרף שלם $K_7$ לתת־קבוצות כך שכל אחת מהן היא קבוצת הצלעות של עץ פורש של $K_7$?',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'compute',
        topic: 'planar_graph',
        points: 8,
        summary:
          'ספירה פוליהדרלית: פאות משולשים ומחומשים, כל קדקוד 4 פאות, אין שתי פאות מאותו סוג עם צלע משותפת — כמה קדקודים?',
        answer: '$V=30$, איקוסידודקהדרון',
        wording: {
          text: 'נתונה ספירה פוליהדרלית כך שכל אחת מפאותיה היא משולש או מחומש ובכל אחד מקודקודיה נפגשות ארבע פאות. בנוסף נתון כי אין שתי פאות משולשות בעלות צלע משותפת וגם אין שתי פאות מחומשות בעלות צלע משותפת. מצאו את מספר הקודקודים של הספירה הפוליהדרלית.',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'compute',
        topic: 'lattice_paths',
        points: 8,
        summary:
          'מסלולים באורך 14 מ-$(0,0)$ ל-$(7,7)$ שאינם עולים מעל $y=x+1$ ואינם יורדים מתחת ל-$y=x-3$ — כמה?',
        answer: 'DP: 1094',
        wording: {
          text: 'מהו מספר המסלולים באורך 14 מהנקודה $(0,0)$ לנקודה $(7,7)$ אשר אינם עולים מעל הישר $y=x+1$ וגם אינם יורדים מתחת לישר $y=x-3$? כל צעד במסלול הוא ימינה, כלומר מ־ $(a,b)$ ל־ $(a+1,b)$, או כלפי מעלה, כלומר מ־ $(a,b)$ ל־ $(a,b+1)$.',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'compute',
        topic: 'trees',
        topics: ['prufer_sequence'],
        points: 8,
        summary:
          'כמה עצים מתויגים על $V=\\{v_1,...,v_8\\}$ עם $\\deg v_1=1$, $\\deg v_2=3$, $\\deg v_3=4$?',
        answer: 'פרופר: $5\\cdot\\frac{6!}{2!\\,3!\\,1!}=300$',
        wording: {
          text: 'מהו מספר העצים $T=(V,E)$ על הקבוצה $V=\\{v_1,v_2,v_3,v_4,v_5,v_6,v_7,v_8\\}$ כך ש־ $\\deg\\ v_1=1$ וגם $\\deg\\ v_2=3$ וגם $\\deg\\ v_3=4$.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2016 (תשע"ו) — מועד א'.  (24.01.16).
  //  מרצים: גורביץ' + נבו.  13 שאלות × 8 נק'. משך: 2.5 שעות.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2016w_א_I',
    source: '80181_2016_1_1_1',
    year: 2016,
    moed: 'א',
    semester: 'winter',
    date: '24.01.16',
    lecturers: ["פרופ' אלכסנדר גורביץ'", "פרופ' עמנואל נבו"],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'counterexample',
        topic: 'sets',
        points: 8,
        summary:
          'האם $(C\\times D)\\setminus(A\\times(D\\setminus B))\\subset(A\\times D)\\cup(C\\times(D\\setminus B))$ לכל $A,B,C,D$? הוכיחו או הפריכו',
        wording: {
          text: 'האם ההכלה $(C\\times D)\\setminus(A\\times(D\\setminus B))\\subset(A\\times D)\\cup(C\\times(D\\setminus B))$ מתקיימת לכל קבוצות $A,B,C,D$?\nאם כן, הראו את ההכלה בעזרת דיאגרמות. אם לא, הביאו דוגמא מפורשת של הקבוצות $A,B,C,D$ אשר אינן מקיימות את ההכלה.',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'counterexample',
        topic: 'relations',
        points: 8,
        summary:
          '$R=\\{(x,y)\\in\\mathbb{N}^2\\mid y^2\\mid 2x\\}$ — האם רפלקסיבי, סימטרי, אנטי-סימטרי, טרנזיטיבי? הוכיחו/הפריכו',
        wording: {
          text: 'האם היחס $R$ מעל $\\mathbb{N}=\\{1,2,3,\\dots\\}$, כאשר $(x,y)\\in R$ אם $2x$ מתחלק ב־ $y^2$, הוא רפלקסיבי, סימטרי, אנטי־סימטרי, טרנזיטיבי?\nהוכיחו את כל התכונות שמתקיימות והביאו דוגמאות נגדיות לכל התכונות שאינן מתקיימות.',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'equivalence_relation',
        topics: ['power_set'],
        points: 8,
        summary:
          '$A=P(\\{0,1,2,3\\})$, $R$: $(S,T)\\in R$ אם $S\\setminus\\{0,1\\}=T\\setminus\\{0,1\\}$ — מצאו נציגים ומספר האיברים בכל מחלקה',
        answer: '4 מחלקות, כ"א בגודל 4',
        wording: {
          text: 'קבוצה $A=P(\\{0,1,2,3\\})$ היא הקבוצה של כל התת־קבוצות של $\\{0,1,2,3\\}$. יחס שקילות $R$ מעל $A$ מוגדר באופן הבא: $R=\\{(S,T)\\in A\\times A\\mid S\\setminus\\{0,1\\}=T\\setminus\\{0,1\\}\\}$. מצאו קבוצת נציגים של היחס $R$, ועבור כל אחד מהנציגים רשמו את מספר האיברים במחלקה שלו.',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'counting_basic',
        topics: ['permutations_combinations'],
        points: 8,
        summary:
          '6 פירות שונים ל-5 מדפים: בעליון, באמצעי ובתחתון בדיוק פרי אחד, בשאר המדפים כל מספר — כמה אופנים?',
        answer: '$6\\cdot5\\cdot4\\cdot2^3=960$',
        wording: {
          text: 'בכמה אופנים ניתן להכניס 6 פירות שונים למקרר בעל 5 מדפים כך שבמדף העליון יהיה בדיוק פרי אחד, במדף התחתון יהיה בדיוק פרי אחד וגם במדף האמצעי יהיה בדיוק פרי אחד? (בשאר המדפים יכול להיות מספר פירות כלשהו.)',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'fourth_problem',
        topics: ['permutations_with_repetition'],
        points: 8,
        summary:
          'סידור 12 כדורים לבנים + 4 שחורים בשורה: בין כל שניים שחורים רצופים לפחות 2 לבנים, ושני הקצוות בצבעים שונים — ספרו את כל הסידורים האפשריים',
        wording: {
          text: 'בכמה אופנים ניתן לסדר 12 כדורים לבנים ו־ 4 כדורים שחורים בשורה כך שבין כל זוג כדורים שחורים יהיו לפחות שני כדורים לבנים וגם הכדורים בקצוות השורה יהיו בצבעים שונים?',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'recurrence',
        points: 8,
        summary: '$a_n=4a_{n-2}+9$, $a_1=1$, $a_2=13$ — מצאו נוסחה מפורשת',
        wording: {
          text: 'נתונה נוסחת נסיגה $a_n=4a_{n-2}+9$ עם תנאי התחלה $a_1=1$, $a_2=13$. מצאו ביטוי לאיבר כללי של הסדרה $a_n$.',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        topic: 'lattice_paths',
        points: 8,
        summary:
          'סדרות בינאריות $(a_1,\\ldots,a_{12})$ עם $\\sum a_k=7$ ו-$\\sum_{k=1}^m a_k\\geq m/2$ לכל $m$ — ספרו את כל הסדרות',
        wording: {
          text: 'מצאו את מספר הסדרות $a_1,a_2,a_3,a_4,a_5,a_6,a_7,a_8,a_9,a_{10},a_{11},a_{12}$ אשר מקיימות את התנאים הבאים:\n$a_k^2=a_k$ (כלומר $a_k$ שווה לאפס או לאחד), $\\sum_{i=1}^{12}a_i=7$, $\\sum_{i=1}^ka_i\\ge k/2$ לכל $1\\le k\\le12$.',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'euler_phi',
        points: 8,
        summary: '$|\\{x\\in\\mathbb{N}\\mid x\\leq1000,\\,\\gcd(x,42)=1\\}|$ — חשבו',
        answer: '286',
        wording: {
          text: 'חשבו את המספר $|\\{x\\in\\mathbb{N}\\mid x\\le1000,\\ gcd(x,42)=1\\}|$ כאשר $\\mathbb{N}=\\{1,2,3,\\dots\\}$ ו־ $gcd$ מסמן את המחלק המשותף המקסימלי.',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'proof_short',
        topic: 'pigeonhole',
        points: 8,
        summary: 'הוכיחו שקיים $n\\in\\mathbb{N}$ כך ש-$1+2+2^2+\\cdots+2^n$ מתחלק ב-101',
        answer: 'שובך יונים על השאריות מודולו 101',
        wording: {
          text: 'הוכיחו כי קיים מספר טבעי $n$ כך שהמספר $1+2+2^2+2^3+\\dots+2^n$ מתחלק ב־ 101.',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'counterexample',
        topic: 'planar_graph',
        points: 8,
        summary: '$Q_3$ + הצלע $\\{000,111\\}$ — האם הגרף המתקבל מישורי? הוכיחו',
        wording: {
          text: "הגרף $Q_3=(V,E)$ הנו הקוביה התלת־מימדית, $V=\\{000,001,010,011,100,101,110,111\\}$.\nהאם הגרף $G'=(V,E\\cup\\{\\{000,111\\}\\})$ מישורי?",
        },
      },
      {
        id: '11',
        number: 11,
        type: 'counterexample',
        topic: 'euler_path',
        topics: ['hamilton_path'],
        points: 8,
        summary: 'אוקטאהדרון: האם יש מעגל אוילר? האם יש מעגל המילטון? הוכיחו',
        answer: 'שניהם: כן',
        wording: {
          text: 'האם בגרף התמניון (אוקטהדרון) קיים מעגל אוילר? האם קיים בו מעגל המילטון?',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'compute',
        topic: 'prufer_sequence',
        topics: ['trees'],
        points: 8,
        summary: 'עצים ממוספרים על 8 קודקודים עם בדיוק 4 עלים — ספרו',
        answer:
          '$\\binom{8}{4}\\cdot\\sum_{k=0}^{4}(-1)^k\\binom{4}{k}(4-k)^6=70\\cdot1560=109200$',
        wording: {
          text: 'מהו מספר העצים $T=(V,E)$ על הקבוצה $V=\\{v_1,v_2,v_3,v_4,v_5,v_6,v_7,v_8\\}$ כך שיש להם בדיוק ארבעה עלים?',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'proof_short',
        topic: 'matching',
        points: 8,
        summary:
          'הוכיחו שקיימת פונקציה חח"ע ועל $f:A\\to B$ ($A$=תת-קבוצות בגודל 3, $B$=תת-קבוצות בגודל 7 של $\\{1,\\ldots,10\\}$) כך ש-$|f(S)\\cap S|=2$ לכל $S\\in A$',
        wording: {
          text: 'נגדיר $A=\\{S\\subset\\{1,2,3,\\dots10\\}\\mid |S|=3\\}$, $B=\\{T\\subset\\{1,2,3,\\dots10\\}\\mid |T|=7\\}$.\nהוכיחו כי קיימת פונקציה $f:A\\to B$ חח"ע ועל כך ש־ $|f(S)\\cap S|=2$ לכל $S\\in A$.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2016 (תשע"ו) — מועד ב'.  (14.04.16).
  //  מרצים: גורביץ' + נבו.  13 שאלות × 8 נק'. משך: 2.5 שעות.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2016w_ב_I',
    source: '80181_2016_1_2_1',
    year: 2016,
    moed: 'ב',
    semester: 'winter',
    date: '14.04.16',
    lecturers: ["פרופ' אלכסנדר גורביץ'", "פרופ' עמנואל נבו"],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'counterexample',
        topic: 'sets',
        points: 8,
        summary:
          'האם $A\\setminus B\\subset A\\cap((B\\setminus C)\\cup(C\\setminus B))$ לכל $A,B,C$? הוכיחו או הפריכו',
        wording: {
          text: 'האם ההכלה $A\\setminus B\\subset A\\cap((B\\setminus C)\\cup(C\\setminus B))$ מתקיימת לכל קבוצות $A,B,C$?\nאם כן, הראו את ההכלה בעזרת דיאגרמות ון. אם לא, הביאו דוגמא מפורשת של הקבוצות $A,B,C$ אשר אינן מקיימות את ההכלה.',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'compute',
        topic: 'propositional_logic',
        points: 8,
        summary: 'מצאו CNF לפונקציה $f(P,Q,R)=P\\to\\neg(Q\\to R)$',
        wording: {
          text: 'פונקציה בוליאנית $f(P,Q,R)$ מוגדרת בעזרת הפסוק הבא: $f(P,Q,R)=P\\to\\neg(Q\\to R)$.\nהגדירו את $f$ ע"י פסוק מורכב בצורה נורמלית קוניונקטיבית ($CNF$).',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'partial_order',
        points: 8,
        summary:
          'יחס $R$ על $\\{1,2,3,4,6,8,12,16\\}$: $(a,b)\\in R$ אם $b$ מתחלק ב-$4a$ או $a=b$ — ציירו את דיאגרמת הסה וזהו איברים מינימליים/מקסימליים',
        wording: {
          text: 'יחס סדר חלקי $R$ מעל קבוצה $A=\\{1,2,3,4,6,8,12,16\\}$ מוגדר באופן הבא: $(a,b)\\in R$ אם $b$ מתחלק ב־ $4a$ או $a=b$.\nשרטטו את דיאגרמת הסה עבור $R$ ומצאו את כל האיברים המינימליים והמקסימליים.',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'permutations_combinations',
        points: 8,
        summary:
          'רשת $4\\times6$: בדיוק תא אחד מסומן בכל עמודה, לכל היותר תא אחד בשורה התחתונה — ספרו',
        wording: {
          text: 'נתון לוח משבצות בעל 4 עמודות ו־6 שורות. בכמה אופנים אפשר לסמן משבצות על הלוח כך שבכל עמודה תהיה בדיוק משבצת מסומנת אחת וגם בשורה התחתונה תהיה לכל היותר משבצת מסומנת אחת?',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'fourth_problem',
        points: 8,
        summary: '$x_1+\\cdots+x_7=30$, $x_i\\geq i$ — כמה פתרונות שלמים אי-שליליים?',
        answer: '$y_i=x_i-i$, $\\sum y_i=2$: $\\binom{8}{6}=28$',
        wording: {
          text: 'מהו מספר הפתרונות השלמים האי־שליליים של המשוואה $x_1+x_2+x_3+x_4+x_5+x_6+x_7=30$ בתנאי ש־ $i\\le x_i$ לכל $1\\le i\\le7$?',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'proof_short',
        topic: 'induction',
        points: 8,
        summary: 'הוכיחו כי $7^n+3n+8$ מתחלק ב-9 לכל $n$ טבעי',
        wording: { text: 'הוכיחו כי $7^n+3n+8$ מתחלק ב־ 9 לכל $n$ טבעי.' },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        topic: 'recurrence',
        points: 8,
        summary:
          'מילים מ-$\\{A,B,C,D\\}$ שאינן מכילות את $AB,AC,AD,BA,BB$ — נוסחת נסיגה ותנאי התחלה; מהו סדר הנוסחה (כמה תנאי התחלה דרושים)?',
        wording: {
          text: 'נסמן ב־ $x_n$ את מספר המילים באורך $n$ שניתן להרכיב מהאותיות $A,B,C,D$ כך שבהן לא מופיע אף אחד מהצירופים הבאים: $BB$, $BA$, $AD$, $AC$, $AB$. מצאו נוסחת נסיגה ותנאי התחלה עבור $x_n$. מהו הסדר של נוסחת הנסיגה (כלומר, מהו מספר תנאי ההתחלה ההכרחיים לקביעת הסדרה באופן חד־משמעי)?',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'inclusion_exclusion',
        topics: ['injection_surjection'],
        points: 8,
        summary:
          'כמה פונקציות חח"ע $f:\\{a,b,c,d\\}\\to\\{1,\\ldots,8\\}$ מקיימות $f(a)\\notin\\{1,2,3\\}$, $f(b)\\neq1$, $f(c)\\neq1$?',
        wording: {
          text: 'יהיו $X=\\{a,b,c,d\\}$ ו־ $Y=\\{1,2,3,4,5,6,7,8\\}$. מהו מספר הפונקציות החד־חד־ערכיות $f:X\\to Y$ אשר מקיימות את התנאים הבאים: $f(a)\\ne1,\\ f(a)\\ne2,\\ f(a)\\ne3,\\ f(b)\\ne1,\\ f(c)\\ne1$?',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'proof_short',
        topic: 'pigeonhole',
        points: 8,
        summary:
          '$S\\subset\\{1,\\ldots,8\\}^2$, $|S|=17$ — הוכיחו שקיימות שתי נקודות ב-$S$ עם $\\max(|x_1-x_2|,|y_1-y_2|)=1$',
        answer: 'שובך: 16 ריבועי $2\\times2$',
        wording: {
          text: 'נתונה קבוצה $A=\\{1,2,\\dots,8\\}$. תהי $S\\subset A\\times A$ כך ש־ $|S|=17$.\nהוכיחו כי קיימים שני זוגות שונים $(x_1,y_1)$, $(x_2,y_2)$ בקבוצה $S$ כך שמתקיים $\\max(|x_1-x_2|,|y_1-y_2|)=1$.',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'compute',
        topic: 'graph_basic',
        points: 8,
        summary:
          'גרף שקודקודיו כל תת-הקבוצות בגודל 4 של $\\{1,\\ldots,10\\}$, צלע כאשר $|v\\cap w|=1$ — ספרו צלעות',
        answer: '8400',
        wording: {
          text: 'יהי $V$ אוסף של כל התת־קבוצות של $\\{1,2,3,4,5,6,7,8,9,10\\}$ המכילות 4 איברים בדיוק.\nנגדיר $G=(V,E)$ באופן הבא: אם $v,w\\in V$ אז $\\{v,w\\}\\in E$ אם ורק אם $|v\\cap w|=1$. מצאו את $|E|$.',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'counterexample',
        topic: 'euler_path',
        topics: ['hamilton_path'],
        points: 8,
        summary:
          '$Q_4\\setminus\\{0000,1111\\}$ — האם יש מסלול אוילר? האם יש מסלול המילטון? הוכיחו',
        wording: {
          text: "הגרף $Q_4=(V,E)$ הנו הקוביה הארבע־מימדית, $V=\\{0000,0001,0010,\\dots,1111\\}$.\nנסמן $E'=\\{e\\in E\\mid 0000\\in e\\vee1111\\in e\\}$ (כלומר $E'$ היא קבוצת הצלעות של הקוביה אשר מכילות את 0000 או 1111).\nנגדיר $G=(V\\setminus\\{0000,1111\\},E\\setminus E')$. האם קיימת ב־ $G$ מסילת אוילר? האם קיימת ב־ $G$ מסילת המילטון?",
        },
      },
      {
        id: '12',
        number: 12,
        type: 'compute',
        topic: 'prufer_sequence',
        topics: ['trees'],
        points: 8,
        summary: 'עצים ממוספרים על 7 קודקודים שבהם כל קודקוד בדרגה $\\leq5$ — ספרו',
        answer: '$7^5-7=16800$',
        wording: {
          text: 'מהו מספר העצים $T=(V,E)$ על הקבוצה $V=\\{v_1,v_2,v_3,v_4,v_5,v_6,v_7\\}$ כך ש־ $\\deg v_i\\le5$ לכל $1\\le i\\le7$?',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'proof_short',
        topic: 'ramsey',
        points: 8,
        summary: 'הראו שניתן לצבוע את צלעות $K_{10}$ באדום ובכחול ללא $K_3$ אדום וללא $K_5$ כחול',
        wording: {
          text: 'הראו שניתן לצבוע את צלעותיו של $K_{10}$ באדום וכחול כך שלא יהיה לו תת־גרף $K_3$ שצלעותיו אדומות וגם לא יהיה לו תת־גרף $K_5$ שצלעותיו כחולות.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2017 (תשע"ז) — מועד א'.  (10.02.17).
  //  מרצים: גורביץ' + נבו.  13 שאלות × 8 נק'. משך: 2.5 שעות.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2017w_א_I',
    source: '80181_2017_1_1_1',
    year: 2017,
    moed: 'א',
    semester: 'winter',
    date: '10.02.17',
    lecturers: ["פרופ' אלכסנדר גורביץ'", "פרופ' עמנואל נבו"],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'compute',
        topic: 'propositional_logic',
        points: 8,
        summary:
          'נתונות BDD עבור $f(P,Q,R)$ ו-$g(P,Q)$; בנו BDD עבור: א) $k(P,Q,R,S)=g(f(P,Q,R),S)$; ב) $l(P,Q,R,S)=f(P,Q,g(R,S))$',
        wording: {
          text: 'נתונות דיאגרמות החלטה בינאריות עבור הפונקציות $f(P,Q,R)$ ו־ $g(P,Q)$.\n@figure\nחץ רציף פירושו 1, חץ מקווקו פירושו 0.\nבנו דיאגרמת החלטה בינארית עבור הפונקציות הבאות\nא) $k(P,Q,R,S)=g(f(P,Q,R),S)$\nב) $l(P,Q,R,S)=f(P,Q,g(R,S))$',
          figure: {
            width: 545,
            height: 190,
            label:
              'שתי דיאגרמות. f(P,Q,R): מ-P חץ מקווקו ל-Q וחץ רציף ל-R התחתון; מ-Q חץ רציף ל-R העליון וחץ מקווקו ל-1; מ-R העליון חץ מקווקו ל-0 וחץ רציף ל-1; מ-R התחתון חץ רציף ל-0 וחץ מקווקו ל-1. g(P,Q): מ-P חץ רציף ל-Q וחץ מקווקו ל-1; מ-Q חץ רציף ל-0 וחץ מקווקו ל-1.',
            marks: [
              { kind: 'node', id: 'fP', at: [25, 30], label: '$P$' },
              { kind: 'node', id: 'fQ', at: [105, 30], label: '$Q$' },
              { kind: 'node', id: 'fR1', at: [185, 30], label: '$R$' },
              { kind: 'node', id: 'f0', at: [265, 30], label: '0' },
              { kind: 'node', id: 'fR2', at: [185, 125], label: '$R$' },
              { kind: 'node', id: 'f1', at: [265, 125], label: '1' },
              { kind: 'edge', from: 'fP', to: 'fQ', dashed: true, arrow: true },
              { kind: 'edge', from: 'fQ', to: 'fR1', arrow: true },
              { kind: 'edge', from: 'fR1', to: 'f0', dashed: true, arrow: true },
              { kind: 'edge', from: 'fQ', to: 'f1', dashed: true, arrow: true },
              { kind: 'edge', from: 'fR1', to: 'f1', arrow: true },
              { kind: 'edge', from: 'fP', to: 'fR2', arrow: true, bend: -28 },
              { kind: 'edge', from: 'fR2', to: 'f0', arrow: true },
              { kind: 'edge', from: 'fR2', to: 'f1', dashed: true, arrow: true },
              { kind: 'text', at: [145, 170], text: '$f(P,Q,R)$' },
              { kind: 'node', id: 'gP', at: [355, 30], label: '$P$' },
              { kind: 'node', id: 'gQ', at: [435, 30], label: '$Q$' },
              { kind: 'node', id: 'g0', at: [515, 30], label: '0' },
              { kind: 'node', id: 'g1', at: [515, 125], label: '1' },
              { kind: 'edge', from: 'gP', to: 'gQ', arrow: true },
              { kind: 'edge', from: 'gQ', to: 'g0', arrow: true },
              { kind: 'edge', from: 'gQ', to: 'g1', dashed: true, arrow: true },
              { kind: 'edge', from: 'gP', to: 'g1', dashed: true, arrow: true, bend: -22 },
              { kind: 'text', at: [435, 170], text: '$g(P,Q)$' },
            ],
          },
        },
      },
      {
        id: '2',
        number: 2,
        type: 'counterexample',
        topic: 'functions',
        points: 8,
        summary:
          'האם בהכרח $f(C)\\cup D=f(C\\cup f^{-1}(D))$ לכל $f:A\\to B$, $C\\subseteq A$, $D\\subseteq B$? הוכיחו או הפריכו',
        wording: {
          text: 'תהי $f:A\\to B$ פונקציה, $C$ תת־קבוצה של $A$, $D$ תת־קבוצה של $B$. האם בהכרח מתקיים כי $f(C)\\cup D=f(C\\cup f^{-1}(D))$?\nאם כן, הוכיחו. אם לא, הביאו דוגמא נגדית.',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'counterexample',
        topic: 'relations',
        points: 8,
        summary:
          '$R=\\{((x_1,x_2),(y_1,y_2))\\mid x_1=y_1$ או $x_2<y_2\\}$ על $\\mathbb{N}^2$ — האם רפלקסיבי, סימטרי, אנטי-סימטרי, טרנזיטיבי? הוכיחו/הפריכו',
        wording: {
          text: 'יחס $R$ על $\\mathbb{N}\\times\\mathbb{N}$ מוגדר באופן הבא: $R=\\{((x_1,x_2),(y_1,y_2))\\in(\\mathbb{N}\\times\\mathbb{N})\\times(\\mathbb{N}\\times\\mathbb{N})\\mid x_1=y_1\\vee x_2<y_2\\}$. קבעו האם הוא רפלקסיבי, סימטרי, אנטי־סימטרי, טרנזיטיבי. הוכיחו את כל התכונות שמתקיימות והביאו דוגמאות נגדיות לכל התכונות שאינן מתקיימות.',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'counting_basic',
        points: 8,
        summary:
          'מלפון, ענבניה, תפוח ואגס ל-5 מדפים מסודרים: המלפון יהיה במדף גבוה יותר מהענבניה (ללא הגבלה על מספר פירות במדף) — ספרו',
        wording: {
          text: 'בכמה דרכים ניתן להכניס מלפפון, עגבניה, תפוח ואגס למקרר בעל 5 מדפים המסודרים זה מעל זה, כך שהמלפפון יהיה במדף גבוה יותר מהעגבניה? (אין הגבלה כלשהי על מספר הפירות במדפים).',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'fourth_problem',
        topics: ['inclusion_exclusion'],
        points: 8,
        summary:
          '18 כדורים זהים ל-6 מגרות מסודרות: כל מגרה לפחות 2, המגרה העליונה לכל היותר 6 — ספרו',
        wording: {
          text: 'בכמה אופנים ניתן להכניס 18 כדורים זהים ל־ 6 מגרות מסודרות זו מעל זו כך שבכל מגרה יהיו לפחות 2 כדורים וגם במגרה העליונה יהיו לכל היותר 6 כדורים?',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'recurrence',
        points: 8,
        summary:
          '$a_n=5a_{n-1}-4a_{n-2}+3$, $a_1=7$, $a_2=30$: א) בדקו שהסדרה $b_n=-n$ מקיימת את נוסחת הנסיגה; ב) מצאו נוסחה מפורשת',
        answer: '$a_n=2\\cdot4^n-n$',
        wording: {
          text: 'נתונה נוסחת נסיגה $a_n=5a_{n-1}-4a_{n-2}+3$.\nא) בדקו שהסדרה $b_n=-n$ מקיימת את נוסחת הנסיגה.\nב) מצאו את האיבר הכללי של הסדרה המוגדרת ע"י נוסחת הנסיגה הנתונה, עם תנאי ההתחלה $a_1=7$, $a_2=30$.',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        topic: 'lattice_paths',
        topics: ['catalan'],
        points: 8,
        summary: 'מסלולים באורך 14 מ-$(0,0)$ ל-$(7,7)$ דרך $(4,4)$ שאינם עולים מעל $y=x$ — כמה?',
        wording: {
          text: 'מהו מספר המסלולים באורך 14 מהנקודה $(0,0)$ לנקודה $(7,7)$ אשר עוברים דרך הנקודה $(4,4)$ ואינם עולים מעל הישר $y=x$, (כלומר לא עוברים דרך אף נקודה $(x,y)$ כאשר $x<y$)?\nכל צעד במסלול הוא ימינה, כלומר מ־ $(a,b)$ ל־ $(a+1,b)$, או כלפי מעלה, כלומר מ־ $(a,b)$ ל־ $(a,b+1)$.',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'inclusion_exclusion',
        points: 8,
        summary:
          'פונקציות $f:A\\to\\{4,...,10\\}$ ($|A|=3$) כך שקיימים $k,l,m\\in A$ עם $2\\mid f(k)$, $3\\mid f(l)$, $5\\mid f(m)$ — כמה?',
        wording: {
          text: 'נתונה קבוצה $A$ כך ש־ $|A|=3$ וקבוצה $B=\\{4,5,6,7,8,9,10\\}$. מצאו את מספר הפונקציות $f$ מ־ $A$ ל־ $B$ אשר מקיימות את התנאים הבאים: קיים $k\\in A$ כך ש־ $f(k)$ מתחלק ב־ 2, קיים $l\\in A$ כך ש־ $f(l)$ מתחלק ב־ 3, וגם קיים $m\\in A$ כך ש־ $f(m)$ מתחלק ב־ 5.',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'proof_short',
        topic: 'erdos_szekeres',
        points: 8,
        summary:
          '257 שלישיות ממשיות עם כל הקואורדינטות שונות — הוכיחו שקיימות $u<v<w$ כך ששלשת ה-$x$, ה-$y$ וה-$z$ מונוטוניות',
        wording: {
          text: 'נתונות 257 שלושות סדורות של מספרים ממשיים $(x_1,y_1,z_1),(x_2,y_2,z_2),\\dots,(x_{257},y_{257},z_{257})$ כך שלכל $1\\le i<j\\le257$ מתקיים $x_i\\ne x_j$, $y_i\\ne y_j$ וגם $z_i\\ne z_j$. הוכיחו כי קיימים מספרים שלמים $1\\le u<v<w\\le257$, כך שכל אחת מתוך שלוש הסדרות $(x_u,x_v,x_w)$, $(y_u,y_v,y_w)$ ו־ $(z_u,z_v,z_w)$ הנה מונוטונית. (סדרה $(a,b,c)$ נקראת מונוטונית אם $a<b<c$ או $a>b>c$.)',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'counterexample',
        topic: 'trees',
        topics: ['graph_basic'],
        points: 8,
        summary:
          '$V$ = תת-קבוצות גודל 4 של $\\{1,...,7\\}$, צלע כאשר $|v\\cap w|=2$ — האם קבוצת הצלעות מתפצלת לעצים פורשים?',
        wording: {
          text: 'יהי $V$ אוסף של כל התת־קבוצות של $\\{1,2,3,4,5,6,7\\}$ המכילות 4 איברים בדיוק.\nהגרף $G=(V,E)$ מוגדר באופן הבא: אם $v,w\\in V$, אז $\\{v,w\\}\\in E$ אם ורק אם $|v\\cap w|=2$.\nהאם קיימת חלוקת קבוצת הצלעות של $G$ לתת־קבוצות כך שכל אחת מהן היא קבוצת הצלעות של עץ פורש של $G$?',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'counterexample',
        topic: 'planar_graph',
        points: 8,
        summary:
          '$Q_4$ ללא הצלעות $\\{0010,0011\\},\\{0110,0111\\},\\{1010,1011\\},\\{1110,1111\\}$ — האם הגרף המתקבל מישורי?',
        wording: {
          text: "יהא $Q_4=(V,E)$ גרף הקוביה הארבע־מימדית,\n$V=\\{0000,0001,0010,0011,0100,0101,0110,0111,1000,1001,1010,1011,1100,1101,1110,1111\\}$.\nהאם הגרף $G'=(V,E\\setminus\\{\\{0010,0011\\},\\{0110,0111\\},\\{1010,1011\\},\\{1110,1111\\}\\})$ מישורי?",
        },
      },
      {
        id: '12',
        number: 12,
        type: 'counterexample',
        topic: 'euler_path',
        topics: ['hamilton_path'],
        points: 8,
        summary:
          'אם צלעות $G$ מתפצלות למעגלי המילטון — האם $G$ בהכרח בעל מעגל אוילר? הוכיחו או הפריכו',
        wording: {
          text: 'נתון גרף $G=(V,E)$ כך שקיימת חלוקת קבוצת הצלעות של $G$ לתת־קבוצות כאשר כל אחת מהן היא קבוצת הצלעות של מעגל המילטון ב־ $G$. האם ב־ $G$ בהכרח קיים מעגל אוילר? אם כן, הוכיחו. אם לא, הביאו דוגמא נגדית.',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'compute',
        topic: 'prufer_sequence',
        topics: ['trees'],
        points: 8,
        summary: 'עצים ממוספרים על $\\{v_1,...,v_8\\}$ עם לפחות שני קודקודים מדרגה 3 — ספרו',
        wording: {
          text: 'מהו מספר העצים $T=(V,E)$ על הקבוצה $V=\\{v_1,v_2,v_3,v_4,v_5,v_6,v_7,v_8\\}$ כך שיש להם לפחות שני קודקודים מדרגה 3?',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2017 (תשע"ז) — מועד ב'.  (31.03.17).
  //  מרצים: גורביץ' + נבו.  13 שאלות × 8 נק'. משך: 2.5 שעות.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2017w_ב_I',
    source: '80181_2017_1_2_1',
    year: 2017,
    moed: 'ב',
    semester: 'winter',
    date: '31.03.17',
    lecturers: ["פרופ' אלכסנדר גורביץ'", "פרופ' עמנואל נבו"],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'compute',
        topic: 'propositional_logic',
        points: 8,
        summary: '$f(P,Q,R)=(P\\to Q)\\land R$: א) בנו טבלת אמת; ב) בנו BDD עבור $f$',
        wording: {
          text: 'פונקציה בוליאנית $f(P,Q,R)$ מוגדרת בעזרת הפסוק הבא: $f(P,Q,R)=(P\\to Q)\\wedge R$.\nא) בנו טבלת אמת עבור $f$\nב) בנו דיאגרמת החלטה בינארית ($BDD$) עבור $f$',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'counterexample',
        topic: 'functions',
        topics: ['injection_surjection'],
        points: 8,
        summary:
          '$f:A\\to B$ חח"ע, $D_1,D_2\\subseteq B$: האם $f^{-1}(D_1)\\subset f^{-1}(D_2)\\Rightarrow D_1\\subset D_2$? הוכיחו או הפריכו',
        wording: {
          text: 'תהי $f:A\\to B$ פונקציה חד־חד־ערכית, $D_1,D_2$ תת־קבוצות של $B$ כך ש־ $f^{-1}(D_1)\\subset f^{-1}(D_2)$.\nהאם בהכרח מתקיים כי $D_1\\subset D_2$? אם כן, הוכיחו. אם לא, הביאו דוגמא נגדית.',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'counterexample',
        topic: 'relations',
        topics: ['functions'],
        points: 8,
        summary:
          '$R_f=\\{(x,y)\\mid y=f(x)\\}$: האם $R_f$ אנטי-סימטרי ⟹ $f$ חח"ע או $\\exists x:f(x)=x$? הוכיחו או הפריכו',
        wording: {
          text: 'נתונה פונקציה $f:A\\to A$ ויחס $R_f$ על $A$: $R_f=\\{(x,y)\\in A\\times A\\mid y=f(x)\\}$. האם הטענה הבאה נכונה:\nאם $R_f$ אנטי־סימטרי, אז $f$ חד־חד־ערכית או קיים $x\\in A$ כך ש־ $f(x)=x$.\nאם הטענה נכונה, הוכיחו אותה. אם לא, הביאו דוגמא נגדית.',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'counting_basic',
        points: 8,
        summary: 'כמה מספרים זוגיים בעלי 4 ספרות שונות מכילים את הספרה 2?',
        wording: { text: 'כמה מספרים זוגיים בעלי 4 ספרות שונות מכילים את הספרה 2?' },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'permutations_with_repetition',
        points: 8,
        summary:
          'סידור 3R+3B+2G+2Y כדורים בשורה כך שכדורי שני הקצוות בצבעים שונים (כדורים בצבע זהה — זהים)',
        wording: {
          text: 'בכמה אופנים ניתן לסדר 3 כדורים אדומים, 3 כדורים כחולים, 2 כדורים ירוקים ו־ 2 כדורים צהובים בשורה כך שהכדור בקצה הימני והכדור בקצה השמאלי יהיו בצבעים שונים? (כדורים באותו הצבע נחשבים זהים).',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'recurrence',
        points: 8,
        summary:
          'מילים מ-$\\{A,B,C,D\\}$ ללא $AA,BB,CC,DD,AB,BC,CD,DA$: א) מצאו נסיגה ותנאי התחלה; ב) מצאו נוסחה מפורשת',
        wording: {
          text: 'נסמן ב־ $a_n$ את מספר המילים באורך $n$ שניתן להרכיב מהאותיות $A,B,C,D$ כך שהצירופים הבאים לא יופיעו בשום מקום במילה: $AA,BB,CC,DD,AB,BC,CD,DA$.\nא) מצאו נוסחת נסיגה ותנאי ההתחלה עבור הסדרה $a_n$.\nב) מצאו את האיבר הכללי של הסדרה $a_n$.',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        topic: 'lattice_paths',
        topics: ['catalan'],
        points: 8,
        summary:
          'מסלולים באורך 16 מ-$(0,0)$ ל-$(8,8)$ דרך $(4,4)$, מתחת ל-$y=x$ (כולל), ללא מעבר ב-$(1,1),(2,2),(3,3)$',
        wording: {
          text: 'מהו מספר המסלולים באורך 16 מהנקודה $(0,0)$ לנקודה $(8,8)$ אשר עוברים דרך הנקודה $(4,4)$, אינם עוברים דרך אף אחת מהנקודות $(1,1),(2,2),(3,3)$, וגם אינם עולים מעל הישר $y=x$, כלומר אינם עוברים דרך אף נקודה $(x,y)$ כאשר $x<y$?\nכל צעד במסלול הוא ימינה, כלומר מ־ $(a,b)$ ל־ $(a+1,b)$, או כלפי מעלה, כלומר מ־ $(a,b)$ ל־ $(a,b+1)$.',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'inclusion_exclusion',
        topics: ['fourth_problem'],
        points: 8,
        summary: '$x_1+\\cdots+x_6=15$, $0\\leq x_i\\leq5$ לכל $i$ — ספרו פתרונות שלמים אי-שליליים',
        wording: {
          text: 'מהו מספר הפתרונות השלמים האי־שליליים של המשוואה $x_1+x_2+x_3+x_4+x_5+x_6=15$ בתנאי ש־ $x_i\\le5$ לכל $1\\le i\\le6$?',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'proof_short',
        topic: 'pigeonhole',
        points: 8,
        summary:
          '$S\\subset\\{1,...,10\\}\\times\\{1,...,12\\}$, $|S|=61$ — הוכיחו שקיימות שלוש נקודות ב-$S$ המקיימות $x_1=x_2$, $|y_1-y_2|=1$, $|x_2-x_3|=1$, $y_2=y_3$',
        wording: {
          text: 'נתונות קבוצות $A=\\{1,2,\\dots,10\\}$, $B=\\{1,2,\\dots,12\\}$. תהי $S\\subset A\\times B$ כך ש־ $|S|=61$.\nהוכיחו כי קיימים שלושה זוגות $(x_1,y_1)$, $(x_2,y_2)$, $(x_3,y_3)$ בקבוצה $S$ כך שמתקיים:\n$x_1=x_2,\\ |y_1-y_2|=1,\\ |x_2-x_3|=1,\\ y_2=y_3$',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'compute',
        topic: 'trees',
        topics: ['connectivity'],
        points: 8,
        summary:
          'יער עם 11 צלעות, דרגות 1/2/3, בדיוק 10 עלים — מצאו מינימום ומקסימום של רכיבי קשירות (עם דוגמאות)',
        wording: {
          text: 'נתון גרף $G$ חסר מעגלים פשוטים בעל 11 צלעות כך שהדרגה של כל אחד מקודקודיו היא 1 או 2 או 3, וגם יש בו בדיוק 10 קודקודים מדרגה 1. מהם המספר המינימלי והמספר המקסימלי של רכיבי קשירות שיכול להיות ב־ $G$?\nהביאו דוגמאות הגרפים (שירטוטים) המתאימות לתשובות שלכם והוכיחו כי הן מספקות אפשרות מינימלית ואפשרות מקסימלית.',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'compute',
        topic: 'planar_graph',
        points: 8,
        summary:
          'פוליהדרון קמור עם 60 קודקודים, 3 פאות בכל קודקוד, פאות משולשות ומעושרות — מצאו את מספר הפאות המשולשות',
        wording: {
          text: 'נתונה ספירה פוליהדרלית בעלת 60 קודקודים כך שבכל אחד מהם נפגשות 3 פאות.\nבנוסף נתון כי כל אחת מהפאות של הספירה הפוליהדרלית היא משולש או מעושר. מצאו את מספר הפאות המשולשות.',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'counterexample',
        topic: 'hamilton_path',
        points: 8,
        summary:
          "$G=(V,E)$ בעל מעגל המילטון ו-$u,w\\in V$; $G'$ מתקבל בהוספת קודקוד $v\\notin V$ עם $E'=E\\cup\\{\\{v,u\\},\\{v,w\\}\\}$ — האם $G'$ בהכרח בעל מעגל המילטון? הוכיחו או הפריכו",
        wording: {
          text: "נתון גרף $G=(V,E)$ כך שבו יש מעגל המילטון, $u,w\\in V$.\nהגרף $G'=(V',E')$ מוגדר באופן הבא: $V'=V\\cup\\{v\\}$, כאשר $v$ קודקוד נוסף, $v\\notin V$, $E'=E\\cup\\{\\{v,u\\},\\{v,w\\}\\}$.\nהאם ב־ $G'$ בהכרח קיים מעגל המילטון? אם כן, הוכיחו. אם לא, הביאו דוגמא נגדית.",
        },
      },
      {
        id: '13',
        number: 13,
        type: 'compute',
        topic: 'prufer_sequence',
        topics: ['trees'],
        points: 8,
        summary: 'עצים ממוספרים על $\\{v_1,...,v_8\\}$ כך ש-$\\deg v_1=4$ — ספרו',
        answer: '6860',
        wording: {
          text: 'מהו מספר העצים $T=(V,E)$ על הקבוצה $V=\\{v_1,v_2,v_3,v_4,v_5,v_6,v_7,v_8\\}$ כך ש־ $\\deg v_1=4$?',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2018 (תשע"ח) — מועד א'.  (22.02.18).
  //  מרצים: גורביץ' + ביגון.  15 שאלות (10 פתוחות × 8נק + 5 MC × 5נק). 3 שעות.
  //  שאלות פתוחות: 1,3,4,6,7,9,10,12,13,15 | MC: 2,5,8,11,14
  // ════════════════════════════════════════════════════════════════
  {
    code: '2018w_א_I',
    source: '80181_2018_1_1_1',
    year: 2018,
    moed: 'א',
    semester: 'winter',
    date: '22.02.18',
    lecturers: ["פרופ' אלכסנדר גורביץ'", 'ד"ר בנואה ביגון'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'counterexample',
        topic: 'injection_surjection',
        points: 8,
        summary:
          'האם קיימות $A,B,C$ ופונקציות $f:A\\to B$ חח"ע (לא על), $g:B\\to C$ כך ש-$g\\circ f$ על אך לא חח"ע? הוכיחו או הפריכו',
        wording: {
          text: 'האם קיימות קבוצות $A,B,C$ ופונקציות $f:A\\to B$, $g:B\\to C$ כך ש־ $f$ היא חח"ע, אך לא על, ואילו $g\\circ f$ היא על, אך לא חח"ע?',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'compute',
        closed: 'american',
        topic: 'counting_basic',
        points: 5,
        summary: 'מספרים בני 6 ספרות מ-$\\{1,2,3,4\\}$ כך שסכום כל שתי ספרות סמוכות אי-זוגי — כמה?',
        answer: '128',
        wording: {
          text: 'כמה מספרים בעלי 6 ספרות ניתן להרכיב כך שכל ספרה במספר תהיה אחת מהספרות $1,2,3,4$, והסכום של כל שתי ספרות סמוכות יהיה אי־זוגי?\n64  128  256  1024  2048  4096',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'counterexample',
        topic: 'cardinality',
        points: 8,
        summary:
          '$A=\\{f\\in\\{0,1,2\\}^{\\mathbb{N}}\\mid f^{-1}(\\{1\\}),f^{-1}(\\{2\\})$ סופיות$\\}$ — האם $A$ בת-מנייה? הוכיחו',
        wording: {
          text: 'נתונה הקבוצה $A=\\left\\{f\\in\\{0,1,2\\}^{\\mathbb{N}}:\\ f^{-1}(\\{1\\}),\\ f^{-1}(\\{2\\})\\text{ are finite}\\right\\}$, כלומר $A$ היא הקבוצה של כל הפונקציות $f:\\mathbb{N}\\to\\{0,1,2\\}$ כך ש־ $f^{-1}(\\{1\\})$ היא קבוצה סופית וגם $f^{-1}(\\{2\\})$ היא קבוצה סופית. האם $A$ היא בת־מניה?',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'proof_short',
        topic: 'pigeonhole',
        points: 8,
        summary:
          '30 מספרים שלמים שונים ב-$[1,110]$ — הוכיחו שניתן לבחור שלושה זוגות שונים בעלי אותו סכום',
        wording: {
          text: 'נתונים 30 מספרים שלמים שונים $x_1,x_2,\\dots,x_{30}$ כאשר $1\\le x_i\\le110$ לכל $1\\le i\\le30$. הוכיחו שמהמספרים הללו ניתן לבחור שלושה זוגות שונים בעלי אותו סכום.',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        closed: 'american',
        topic: 'inclusion_exclusion',
        points: 5,
        summary:
          '6 קורסים מ-15 (6 מתמטיקה + 6 מחשבים + 3 פיזיקה) עם לפחות אחד מכל מקצוע — כמה דרכים?',
        answer: '3915',
        wording: {
          text: 'באוניברסיטה מתקיימים 6 קורסים במתמטיקה, 6 קורסים במדעי המחשב ו־ 3 קורסים בפיזיקה (כל הקורסים שונים זה מזה).\nבכמה דרכים ניתן לבחור 6 קורסים מבין המקצועות השונים, כך שנבחר לפחות קורס אחד מכל מקצוע?\n3909  3911  3913  3915  3917  3919',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'counterexample',
        topic: 'sets',
        points: 8,
        summary:
          'האם לכל $A,B,C$ בהכרח אחת מ: $(A\\cup B)\\setminus C\\subset A\\setminus(B\\cap C)$ או $A\\setminus(B\\cap C)\\subset(A\\cup B)\\setminus C$? הוכיחו או הפריכו (עם דיאגרמות ון)',
        wording: {
          text: 'האם לכל הקבוצות $A,B,C$ בהכרח מתקיימת לפחות אחת מתוך שתי ההכלות הבאות:\n$(A\\cup B)\\setminus C\\subset A\\setminus(B\\cap C)$, $A\\setminus(B\\cap C)\\subset(A\\cup B)\\setminus C$?\nאם כן, הסבירו בעזרת דיאגרמות ון. אם לא, הביאו דוגמה מפורשת של הקבוצות $A,B,C$ כך שאף אחת משתי ההכלות אינה מתקיימת.',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        topic: 'partial_order',
        points: 8,
        summary:
          'סדר לקסיקוגרפי $R$ על $A=\\{0,1\\}^3$ — שרטטו דיאגרמת חסה ומצאו את האיברים המינימליים והמקסימליים',
        wording: {
          text: 'יחס סדר חלקי $R$ מעל קבוצה $A=\\{0,1\\}\\times\\{0,1\\}\\times\\{0,1\\}$ מוגדר באופן הבא:\n$R=\\{((a_1,a_2,a_3),(b_1,b_2,b_3))\\in A\\times A\\mid a_1<b_1\\text{ or }(a_1=b_1\\text{ and }(a_2<b_2\\text{ or }(a_2=b_2\\text{ and }a_3\\le b_3)))\\}$.\nשרטטו דיאגרמת הסה עבור $R$ ומצאו את כל האיברים המינימליים והמקסימליים.',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        closed: 'american',
        topic: 'prufer_sequence',
        topics: ['trees'],
        points: 5,
        summary:
          'עצים על $\\{v_1,...,v_8\\}$: $\\deg v_1=\\deg v_2=\\deg v_3=1$, $\\deg v_i>1$ לכל $4\\leq i\\leq8$ — כמה?',
        answer: '1800',
        wording: {
          text: 'מהו מספר העצים $T=(V,E)$ על הקבוצה $V=\\{v_1,v_2,v_3,v_4,v_5,v_6,v_7,v_8\\}$ כך ש־ $\\deg v_1=\\deg v_2=\\deg v_3=1$ וגם $\\deg v_i>1$ לכל $4\\le i\\le8$?\n360  375  1250  1800  1875  15625',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'counterexample',
        topic: 'euler_path',
        points: 8,
        summary:
          '$S$ סופית ולא ריקה, $V=P(S)$, $\\{v,w\\}\\in E\\Leftrightarrow v\\cap w=\\emptyset$ ($G$ קשיר: $\\emptyset$ מחובר לכל קודקוד אחר) — האם קיים ב-$G$ מעגל אוילר? מסלול אוילר?',
        wording: {
          text: 'נתונה קבוצה סופית ולא ריקה $S$. תהי $V=P(S)$ הקבוצה של כל תת־הקבוצות של $S$.\nהגרף $G=(V,E)$ מוגדר באופן הבא: אם $v,w\\in V$, אז $\\{v,w\\}\\in E$ אם ורק אם $v\\cap w=\\emptyset$.\n(נשים לב כי $G$ קשיר – הקודקוד $\\emptyset$ מחובר לכל קודקוד אחר.)\nהאם קיים ב־ $G$ מעגל אוילר? האם קיימת ב־ $G$ מסילת אוילר?',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'counterexample',
        topic: 'graph_basic',
        points: 8,
        summary: '$G=(V,E)$: $10|\\deg v$ לכל $v\\in V$ — האם בהכרח $10||E|$? הוכיחו או הפריכו',
        answer: 'נגדית: $K_{11}$, $|E|=55$',
        wording: {
          text: 'נתון גרף $G=(V,E)$ כך ש־ $\\deg v$ מתחלק ב־10 לכל $v\\in V$. האם בהכרח $|E|$ מתחלק ב־10?',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'compute',
        closed: 'american',
        topic: 'fourth_problem',
        points: 5,
        summary: '13 כדורים זהים ל-5 מגרות מסודרות, כל מגרה מספר אי-זוגי — כמה?',
        answer: '70',
        wording: {
          text: 'בכמה אופנים ניתן להכניס 13 כדורים זהים ל־ 5 מגרות מסודרות זו מעל זו, כך שבכל מגרה יהיה מספר אי־זוגי של כדורים?\n56  70  210  252  495  792',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'compute',
        topic: 'planar_graph',
        points: 8,
        summary:
          'פוליהדרון קמור: 6 פאות שישיות + שאר משולשות, 3 פאות בכל קודקוד — מצאו מספר קודקודים',
        answer: '16',
        wording: {
          text: 'נתונה ספירה פוליהדרלית שפאותיה הן: 6 משושים, והשאר – משולשים.\nבנוסף, נתון כי בכל אחד מקודקודיה נפגשות 3 פאות. מצאו את מספר הקודקודים של הספירה הפוליהדרלית.',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'compute',
        topic: 'recurrence',
        points: 8,
        summary:
          '$a_n$ = מספרים בני $n$ ספרות מ-$\\{1,2,3,4\\}$ כך שמכפלת כל שתי ספרות סמוכות זוגית — נסיגה ותנאי התחלה',
        answer: '$a_n=2a_{n-1}+4a_{n-2}$, $a_1=4$, $a_2=12$',
        wording: {
          text: 'נסמן ב־$a_n$ את כמות המספרים בעלי $n$ ספרות שניתן להרכיב מהספרות $1,2,3,4$, כך שהמכפלה של כל שתי ספרות סמוכות תהיה זוגית. מצאו נוסחת נסיגה ותנאיי התחלה עבור $a_n$.',
        },
      },
      {
        id: '14',
        number: 14,
        type: 'compute',
        closed: 'american',
        topic: 'lattice_paths',
        points: 5,
        summary: 'סדרות $\\pm1$ באורך 12, סכום=2, כל סכום חלקי $\\geq-1$ — כמה?',
        answer: '572',
        wording: {
          text: 'מצאו את מספר הסדרות $a_1,a_2,a_3,a_4,a_5,a_6,a_7,a_8,a_9,a_{10},a_{11},a_{12}$ אשר מקיימות את כל התנאים הבאים:\n$a_k\\in\\{-1,1\\}$ לכל $1\\le k\\le12$,\n$\\sum_{i=1}^{12}a_i=2$,\n$\\sum_{i=1}^ka_i\\ge-1$ לכל $1\\le k\\le12$.\n132  220  297  429  572  924',
        },
      },
      {
        id: '15',
        number: 15,
        type: 'counterexample',
        topic: 'matching',
        points: 8,
        summary:
          "$G'=(V,E\\setminus I)$ כאשר $I$ = 6 צלעות של $Q_4$: $\\{1000,1100\\},\\{1000,1010\\},\\{1000,1001\\},\\{1001,0001\\},\\{0101,0001\\},\\{0011,0001\\}$ — האם קיים זיווג מושלם?",
        wording: {
          text: "יהא $Q_4=(V,E)$ גרף הקוביה הארבע־מימדית,\n$V=\\{0000,0001,0010,0011,0100,0101,0110,0111,1000,1001,1010,1011,1100,1101,1110,1111\\}$.\nנסמן $I=\\{\\{1000,1100\\},\\{1000,1010\\},\\{1000,1001\\},\\{1001,0001\\},\\{0101,0001\\},\\{0011,0001\\}\\}$.\nהאם בגרף $G'=(V,E\\setminus I)$ קיים זיווג מושלם?",
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2018 (תשע"ח) — מועד ב'.  (15.03.18).
  //  מרצים: גורביץ' + ביגון.  15 שאלות (10 פתוחות × 8נק + 5 MC × 5נק). 3 שעות.
  //  שאלות פתוחות: 1,3,5,6,8,9,11,12,13,15 | MC: 2,4,7,10,14
  // ════════════════════════════════════════════════════════════════
  {
    code: '2018w_ב_I',
    source: '80181_2018_1_2_1',
    year: 2018,
    moed: 'ב',
    semester: 'winter',
    date: '15.03.18',
    lecturers: ["פרופ' אלכסנדר גורביץ'", 'ד"ר בנואה ביגון'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'proof_short',
        topic: 'induction',
        points: 8,
        summary:
          'הוכיחו באינדוקציה שלכל $n\\geq1$ מתקיים $3n+4<2^{n+2}$ (תזכורת: 0 אינו מספר טבעי)',
        wording: {
          text: 'הוכיחו באינדוקציה שלכל מספר טבעי $n$ מתקיים $3n+4<2^{n+2}$. (תזכורת: 0 אינו מספר טבעי.)',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'compute',
        closed: 'american',
        topic: 'counting_basic',
        points: 5,
        summary:
          'ריבוע עם 4 נקודות על כל צלע (לא בקודקוד) — כמה משולשים עם קודקודים בנקודות המסומנות?',
        answer: '544',
        wording: {
          text: 'נתון ריבוע במישור. על כל אחת מצלעותיו מסומנות 4 נקודות שאינן בקודקודי הריבוע. כמה משולשים עם הקודקודים בנקודות המסומנות קיימים?\n540  548  556  544  552  560',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'counterexample',
        topic: 'matching',
        points: 8,
        summary:
          "$Q_4$ ללא צלעות מעגל המילטון $(v_0,v_1,...,v_{15},v_0)$: $I=\\{\\{v_0,v_1\\},...,\\{v_{15},v_0\\}\\}$ — האם ב-$G'=(V,E\\setminus I)$ קיים זיווג מושלם?",
        wording: {
          text: "יהא $Q_4=(V,E)$ גרף הקוביה הארבע־מימדית,\n$V=\\{0000,0001,0010,0011,0100,0101,0110,0111,1000,1001,1010,1011,1100,1101,1110,1111\\}$.\nיהי $(v_0,v_1,\\dots,v_{15},v_{16}=v_0)$ מעגל המילטון כלשהו ב־ $Q_4$. נסמן $I=\\{\\{v_0,v_1\\},\\{v_1,v_2\\},\\{v_2,v_3\\},\\dots,\\{v_{15},v_{16}\\}\\}$.\nהאם בגרף $G'=(V,E\\setminus I)$ בהכרח קיים זיווג מושלם?",
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        closed: 'american',
        topic: 'injection_surjection',
        points: 5,
        summary: 'פונקציות על $f:A\\to B$ ($|A|=6,|B|=4$) עם $f(a)=b$ לאיברים נתונים — כמה?',
        answer: '390',
        wording: {
          text: 'נתונות קבוצות $A,B$ כך ש־ $|A|=6$, $|B|=4$, ואיברים $a\\in A$, $b\\in B$. מצאו את מספר הפונקציות על $f:A\\to B$ כך שמתקיים $f(a)=b$.\n150  390  780  151  391  781',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'counterexample',
        topic: 'relations',
        topics: ['functions'],
        points: 8,
        summary:
          '$f:A\\to A$ עם $f\\circ f\\circ f=f$, $R_f=\\{(x,y)\\mid y=f(x)\\}$: האם בהכרח $R_f$ סימטרי או $R_f$ טרנזיטיבי? הוכיחו או הפריכו',
        wording: {
          text: 'נתונה פונקציה $f:A\\to A$ כך ש־ $f\\circ f\\circ f=f$, ויחס $R_f$ על $A$: $R_f=\\{(x,y)\\in A\\times A\\mid y=f(x)\\}$.\nהאם בהכרח מתקיים כי $R_f$ סימטרי או $R_f$ טרנזיטיבי? אם כן, הוכיחו. אם לא, הביאו דוגמה נגדית.',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'proof_short',
        topic: 'combinatorial_proof',
        points: 8,
        summary:
          'הוכיחו כי $\\binom{3n}{n}=\\sum_{k=0}^{n}\\binom{2n}{k}\\binom{n}{k}$ לכל $n$ טבעי',
        wording: {
          text: 'הוכיחו כי לכל $n$ טבעי מתקיימת הזהות: $\\binom{3n}{n}=\\binom{2n}{0}\\binom{n}{0}+\\binom{2n}{1}\\binom{n}{1}+\\dots+\\binom{2n}{n-1}\\binom{n}{n-1}+\\binom{2n}{n}\\binom{n}{n}$.',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        closed: 'american',
        topic: 'lattice_paths',
        points: 5,
        summary: 'מסלולים באורך 16 מ-$(0,0)$ ל-$(8,8)$ דרך $(3,6)$, מתחת ל-$y=x+3$ — כמה?',
        wording: {
          text: 'מהו מספר המסלולים באורך 16 מהנקודה $(0,0)$ לנקודה $(8,8)$ אשר עוברים דרך הנקודה $(3,6)$ ואינם עולים מעל הישר $y=x+3$, (כלומר לא עוברים דרך אף נקודה $(x,y)$ כאשר $x+3<y$)?\nכל צעד במסלול הוא ימינה, כלומר מ־ $(a,b)$ ל־ $(a+1,b)$, או כלפי מעלה, כלומר מ־ $(a,b)$ ל־ $(a,b+1)$.\n55  69  672  62  336  1008',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'counterexample',
        topic: 'sets',
        points: 8,
        summary:
          'האם $(A\\times C)\\cup((A\\setminus B)\\times D)\\subset((A\\setminus B)\\times(C\\cup D))\\cup(B\\times D)$ מתקיים לכל $A,B,C,D$? הוכיחו (דיאגרמות ון) או הפריכו',
        wording: {
          text: 'האם ההכלה $(A\\times C)\\cup((A\\setminus B)\\times D)\\subset((A\\setminus B)\\times(C\\cup D))\\cup(B\\times D)$ מתקיימת לכל קבוצות $A,B,C,D$?\nאם כן, הראו את ההכלה בעזרת דיאגרמות. אם לא, הביאו דוגמא מפורשת של הקבוצות $A,B,C,D$ אשר אינן מקיימות את ההכלה.',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'counterexample',
        topic: 'hamilton_path',
        points: 8,
        summary:
          "$G$ בעל מעגל המילטון ו-$u,w\\in V$; $G'=G+v$ ($v$ מחובר ל-$u$ ול-$w$) — האם $G'$ בהכרח בעל מסלול המילטון? הוכיחו",
        wording: {
          text: "נתון גרף $G=(V,E)$ שיש בו מעגל המילטון, ונתונים שני קודקודים $u,w\\in V$.\nהגרף $G'=(V',E')$ מוגדר באופן הבא: $V'=V\\cup\\{v\\}$, כאשר $v$ קודקוד נוסף (כלומר $v\\notin V$), וגם $E'=E\\cup\\{\\{v,u\\},\\{v,w\\}\\}$.\nהאם בהכרח קיימת ב־ $G'$ מסילת המילטון?",
        },
      },
      {
        id: '10',
        number: 10,
        type: 'compute',
        closed: 'american',
        topic: 'inclusion_exclusion',
        topics: ['fourth_problem'],
        points: 5,
        summary: '$x_1+\\cdots+x_5=30$, $0\\leq x_i\\leq7$ — כמה פתרונות שלמים אי-שליליים?',
        answer: '126',
        wording: {
          text: 'מהו מספר הפתרונות השלמים האי־שליליים של המשוואה $x_1+x_2+x_3+x_4+x_5=30$ בתנאי ש־ $x_i\\le7$ לכל $1\\le i\\le5$?\n126  504  2016  252  1008  7076',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'counterexample',
        topic: 'planar_graph',
        points: 8,
        summary:
          '$G=(V,E)$: $V=\\{1,...,8\\}$, $E=\\{\\{u,v\\}\\mid u>4, v<5, u-v<6\\}$ — האם $G$ מישורי?',
        answer: 'בדיקה: $|E|=13>2|V|-4=12$',
        wording: {
          text: 'הגרף $G=(V,E)$ מוגדר באופן הבא: $V=\\{1,2,3,4,5,6,7,8\\}$, $E=\\{\\{u,v\\}\\mid u>4,\\ v<5,\\ u-v<6\\}$.\nהאם הגרף $G$ מישורי?',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'proof_short',
        topic: 'pigeonhole',
        points: 8,
        summary:
          '$A=\\{1,3,5,...,155\\}$, $S\\subset A$, $|S|=22$ — הוכיחו שניתן לבחור 4 זוגות שונים מ-$S$ כך שארבעת ההפרשים (בערך מוחלט) שווים',
        wording: {
          text: 'נתון: $A=\\{1,3,5,7,\\dots,153,155\\}$ (קבוצת כל המספרים האי־זוגיים בין 1 לבין 155) ו־ $S\\subset A$ כך ש־ $|S|=22$. בוחרים ב־$S$ ארבע תת־קבוצות שונות בגודל 2, ובכל תת־קבוצה מחשבים את ההפרש (בערך מוחלט) בין שני איבריה. הוכיחו שניתן לבחור ארבע תתי־הקבוצות כך שארבעת ההפרשים יהיו שווים.',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'proof_short',
        topic: 'cardinality',
        points: 8,
        summary:
          'בנו פונקציה חד-חד-ערכית ועל מ-$\\{0,1,2\\}^{\\mathbb{N}}$ ל-$\\{0,1,2,3,4,5,6,7,8\\}^{\\mathbb{N}}$',
        wording: {
          text: 'בנו פונקציה חד־חד־ערכית ועל מ־ $\\{0,1,2\\}^{\\mathbb{N}}$ ל־ $\\{0,1,2,3,4,5,6,7,8\\}^{\\mathbb{N}}$.',
        },
      },
      {
        id: '14',
        number: 14,
        type: 'compute',
        closed: 'american',
        topic: 'prufer_sequence',
        topics: ['trees'],
        points: 5,
        summary:
          'עצים על $\\{v_1,...,v_7\\}$: $\\deg v_1=1$, $\\deg v_i<6$ לכל $2\\leq i\\leq7$ — כמה?',
        answer: '7770',
        wording: {
          text: 'מהו מספר העצים $T=(V,E)$ על הקבוצה $V=\\{v_1,v_2,v_3,v_4,v_5,v_6,v_7\\}$ כך ש־ $\\deg v_1=1$ וגם $\\deg v_i<6$ לכל $2\\le i\\le7$?\n1289  7769  7776  1290  7770  7777',
        },
      },
      {
        id: '15',
        number: 15,
        type: 'counterexample',
        topic: 'connectivity',
        points: 8,
        summary:
          '$G=(V,E)$: $|V|=16$, $\\deg v\\geq7$ לכל $v$ — האם $G$ בהכרח קשיר? הוכיחו או הפריכו',
        answer: 'נגדית: $K_8\\cup K_8$',
        wording: {
          text: 'נתון גרף $G=(V,E)$, כך ש־ $|V|=16$ וגם $\\deg v\\ge7$ לכל $v\\in V$. האם $G$ בהכרח קשיר?',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2019 (תשע"ט) — מועד א'.  (14.02.19).
  //  מרצים: גורביץ' + ביגון.  15 שאלות (10 פתוחות × 8נק + 5 MC × 5נק). 3 שעות.
  //  שאלות פתוחות: 2,3,5,6,8,9,11,12,14,15 | MC: 1,4,7,10,13
  // ════════════════════════════════════════════════════════════════
  {
    code: '2019w_א_I',
    source: '80181_2019_1_1_1',
    year: 2019,
    moed: 'א',
    semester: 'winter',
    date: '14.02.19',
    lecturers: ["פרופ' אלכסנדר גורביץ'", 'ד"ר בנואה ביגון'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'compute',
        closed: 'american',
        topic: 'counting_basic',
        points: 5,
        summary:
          'מספרים תלת-ספרתיים מ-$\\{1,...,7\\}$ (חזרות מותרות) כך שמכפלת הספרות זוגית — כמה?',
        answer: '$7^3-4^3=279$',
        wording: {
          text: 'כמה מספרים תלת־ספרתיים ניתן להרכיב מהספרות $1,2,3,4,5,6,7$ (מותר להשתמש בכל ספרה יותר מפעם אחת) כך שמכפלת שלושת הספרות של המספר תהיה זוגית?\n8  21  31  34  35  42  56  84  132  279  316  495  505  525  595  605  1287  1764  2106  2160  3905  3915  4785  4786',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'counterexample',
        topic: 'functions',
        points: 8,
        summary:
          'האם בהכרח $f(C_1\\setminus C_2)=f(C_1)\\setminus f(C_2)$ לכל $f:A\\to B$ ו-$C_1,C_2\\subseteq A$? הוכיחו או הפריכו',
        wording: {
          text: 'תהי $f:A\\to B$ פונקציה, $C_1,C_2$ תת־קבוצות של $A$. האם בהכרח מתקיימת הזהות $f(C_1\\setminus C_2)=f(C_1)\\setminus f(C_2)$?\nאם כן, הוכיחו. אם לא, הביאו דוגמה נגדית.',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'counterexample',
        topic: 'cardinality',
        points: 8,
        summary:
          '$A=\\{f\\in\\{0,1\\}^{\\mathbb{N}}:\\exists k\\in\\mathbb{N}\\,\\forall n\\in\\mathbb{N}\\,f(n+k)=f(n)\\}$ — האם $A$ בת-מנייה?',
        answer: 'כן — איחוד בן-מנייה של קבוצות סופיות',
        wording: {
          text: 'נתונה הקבוצה $A=\\left\\{f\\in\\{0,1\\}^{\\mathbb{N}}:\\exists k\\in\\mathbb{N}\\ \\forall n\\in\\mathbb{N}\\ f(n+k)=f(n)\\right\\}$. האם $A$ היא בת־מניה?',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        closed: 'american',
        topic: 'fourth_problem',
        points: 5,
        summary:
          '6 כדורים לבנים ו-16 כדורים שחורים בשורה: בין כל שני לבנים סמוכים מספר זוגי גדול מאפס של שחורים, ובשני הקצוות לבנים — כמה?',
        answer: '35',
        wording: {
          text: 'בכמה אופנים ניתן לסדר 6 כדורים לבנים ו־16 כדורים שחורים בשורה כך ש־ בין כל זוג כדורים לבנים יהיה מספר זוגי גדול מאפס של כדורים שחורים, וגם בקצוות השורה יהיו כדורים לבנים?\n8  21  31  34  35  42  56  84  132  279  316  495  505  525  595  605  1287  1764  2106  2160  3905  3915  4785  4786',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'counterexample',
        topic: 'hamilton_path',
        topics: ['graph_basic'],
        points: 8,
        summary:
          "$G=(V,E)$ עם $|V|>2$ בעל מעגל המילטון, $G'=(V\\times\\{1,2,3\\}, E_1\\cup E_2)$: $E_1=\\{\\{(u,i),(v,i)\\}\\mid\\{u,v\\}\\in E\\}$ (עותק של $G$ בכל שכבה), $E_2=\\{\\{(v,i),(v,i+1)\\}\\mid v\\in V,\\ i\\in\\{1,2\\}\\}$ — האם בהכרח קיים ב-$G'$ מעגל המילטון? הוכיחו או הפריכו",
        wording: {
          text: "נתון גרף $G=(V,E)$ עם $|V|>2$ שבו קיים מעגל המילטון.\nהגרף $G'=(V',E')$ מוגדר באופן הבא: $V'=V\\times\\{1,2,3\\}$, $E'=E_1\\cup E_2$ כאשר\n$E_1=\\{\\{(u,i),(v,i)\\}\\mid\\{u,v\\}\\in E,\\ i\\in\\{1,2,3\\}\\}$, $E_2=\\{\\{(v,i),(v,i+1)\\}\\mid v\\in V,\\ i\\in\\{1,2\\}\\}$.\nהאם ב־ $G'$ בהכרח קיים מעגל המילטון? אם כן, הוכיחו. אם לא, הביאו דוגמה נגדית.",
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'planar_graph',
        points: 8,
        summary:
          'פוליהדרון בעל 12 פאות (משולשות או מרובעות), 4 פאות בכל קודקוד — מצאו את מספר הפאות המשולשות',
        answer: '8',
        wording: {
          text: 'נתון פוליהדרון בעל 12 פאות כאשר כל אחת מהן היא משולש או מרובע.\nבנוסף, נתון כי בכל אחד מקודקודיו נפגשות 4 פאות. מצאו את מספר הפאות המשולשות.',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        closed: 'american',
        topic: 'lattice_paths',
        topics: ['catalan'],
        points: 5,
        summary:
          'מסלולים באורך 12 מ-$(0,0)$ ל-$(6,6)$ שאינם עוברים באף אחת מהנקודות $(1,1),\\ldots,(5,5)$ — כמה?',
        answer: '$2C_5=84$',
        wording: {
          text: 'מהו מספר המסלולים באורך 12 מהנקודה $(0,0)$ לנקודה $(6,6)$ אשר אינם עוברים דרך אף אחת מהנקודות $(1,1),(2,2),(3,3),(4,4),(5,5)$?\nכל צעד במסלול הוא ימינה, כלומר מ־ $(a,b)$ ל־ $(a+1,b)$, או כלפי מעלה, כלומר מ־ $(a,b)$ ל־ $(a,b+1)$.\n8  21  31  34  35  42  56  84  132  279  316  495  505  525  595  605  1287  1764  2106  2160  3905  3915  4785  4786',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'propositional_logic',
        points: 8,
        summary: '$A=P\\oplus Q$ (XOR): א) מצאו CNF ל-$A$; ב) מצאו DNF ל-$A$',
        wording: {
          text: 'נתון פסוק $A=P\\oplus Q$ תלוי בשני פסוקים בסיסיים $P,Q$. [תזכורת: $A=1$ אם ורק אם בדיוק אחד משני הפסוקים $P,Q$ שווה 1.]\nא) מצאו פסוק בצורה נורמלית קוניונקטיבית (CNF) ששקול ל־ $A$.\nב) מצאו פסוק בצורה נורמלית דיזיונקטיבית (DNF) ששקול ל־ $A$.',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'proof_short',
        topic: 'graph_basic',
        topics: ['pigeonhole'],
        points: 8,
        summary:
          '$G=(V,E)$: $|V|=10$, $|E|=42$ — הוכיחו: קיימים 8 קודקודים מדרגה $\\geq8$, או קיימים $v_1,v_2,v_3\\in V$ שלושה קודקודים בלתי-תלויים',
        wording: {
          text: 'נתון גרף $G=(V,E)$ כך ש־ $|V|=10$ וגם $|E|=42$. הוכיחו כי\nקיימים $v_1,v_2,\\dots,v_8\\in V$ כך ש־ $\\deg(v_i)\\ge8$ לכל $1\\le i\\le8$,\nאו קיימים $v_1,v_2,v_3\\in V$ כך ש־ $\\{v_1,v_2\\}\\notin E,\\{v_1,v_3\\}\\notin E,\\{v_2,v_3\\}\\notin E$.',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'compute',
        closed: 'american',
        topic: 'inclusion_exclusion',
        points: 5,
        summary: 'לוח $5\\times3$, מסמנים 9 תאים כך שכל עמודה מכילה לפחות תא מסומן אחד — כמה?',
        answer: '3915',
        wording: {
          text: 'נתון לוח משבצות בעל 5 עמודות ו־ 3 שורות.\nבכמה אופנים אפשר לסמן 9 משבצות על הלוח כך שבכל עמודה תהיה לפחות משבצת מסומנת אחת?\n8  21  31  34  35  42  56  84  132  279  316  495  505  525  595  605  1287  1764  2106  2160  3905  3915  4785  4786',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'counterexample',
        topic: 'relations',
        points: 8,
        summary:
          '$R=\\{((x_1,x_2),(y_1,y_2))\\in(\\mathbb{N}\\times\\mathbb{N})^2\\mid x_1<y_1$ או $x_2<y_2\\}$ — האם רפלקסיבי, סימטרי, אנטי-סימטרי, טרנזיטיבי? הוכיחו/הפריכו',
        wording: {
          text: 'האם היחס $R=\\{((x_1,x_2),(y_1,y_2))\\in(\\mathbb{N}\\times\\mathbb{N})\\times(\\mathbb{N}\\times\\mathbb{N})\\mid x_1<y_1\\vee x_2<y_2\\}$ על $\\mathbb{N}\\times\\mathbb{N}$\nהוא רפלקסיבי, סימטרי, אנטי־סימטרי, טרנזיטיבי?\nהוכיחו את כל התכונות שמתקיימות והביאו דוגמאות נגדיות לכל התכונות שאינן מתקיימות.',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'proof_short',
        topic: 'combinatorial_proof',
        points: 8,
        summary: 'הוכיחו: $\\sum_{k=2}^{n}(k-1)k\\binom{n}{k}=(n-1)n2^{n-2}$ לכל $n\\geq2$ טבעי',
        wording: {
          text: 'הוכיחו כי לכל $n$ טבעי, $2\\le n$, מתקיימת הזהות: $1\\cdot2\\binom{n}{2}+2\\cdot3\\binom{n}{3}+3\\cdot4\\binom{n}{4}+\\dots+(n-1)n\\binom{n}{n}=(n-1)n2^{n-2}$',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'compute',
        closed: 'american',
        topic: 'prufer_sequence',
        topics: ['trees'],
        points: 5,
        summary: 'עצים על $\\{1,...,6\\}$ עם לפחות 3 עלים ו-1 הוא עלה — כמה?',
        answer: '505',
        wording: {
          text: 'מהו מספר העצים $T=(V,E)$ על הקבוצה $V=\\{1,2,3,4,5,6\\}$ כך שיש להם לפחות שלושה עלים כאשר אחד מהעלים הוא 1?\n8  21  31  34  35  42  56  84  132  279  316  495  505  525  595  605  1287  1764  2106  2160  3905  3915  4785  4786',
        },
      },
      {
        id: '14',
        number: 14,
        type: 'proof_short',
        topic: 'pigeonhole',
        points: 8,
        summary: 'הוכיחו שקיים מספר שכל ספרותיו הן 1 (כמו 111 או 11111) המתחלק ב-2019',
        wording: {
          text: 'הוכיחו כי קיים מספר טבעי שכל ספרותיו הן 1 (כמו לדוגמה 111 או 11111) אשר מתחלק ב־ 2019.',
        },
      },
      {
        id: '15',
        number: 15,
        type: 'proof_short',
        topic: 'induction',
        points: 8,
        summary: "סדרת פיבונאצ'י ($F_0=F_1=1$): הוכיחו $F_n^2=F_{n-1}F_{n+1}+(-1)^n$ לכל $n$",
        wording: {
          text: 'הסדרה $F_n$ מוגדרת באופן הבא: $F_0=1$, $F_1=1$, $F_n=F_{n-1}+F_{n-2}$ לכל $2\\le n$.\nהוכיחו כי לכל $n$ טבעי מתקיימת הזהות: $F_n^2=F_{n-1}F_{n+1}+(-1)^n$.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2019 (תשע"ט) — מועד ב'.  (07.03.19).
  //  מרצים: גורביץ' + ביגון.  15 שאלות (10 פתוחות × 8נק + 5 MC × 5נק). 3 שעות.
  //  שאלות פתוחות: 2,3,5,6,8,9,11,12,14,15 | MC: 1,4,7,10,13
  // ════════════════════════════════════════════════════════════════
  {
    code: '2019w_ב_I',
    source: '80181_2019_1_2_1',
    year: 2019,
    moed: 'ב',
    semester: 'winter',
    date: '07.03.19',
    lecturers: ["פרופ' אלכסנדר גורביץ'", 'ד"ר בנואה ביגון'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'compute',
        closed: 'american',
        topic: 'permutations_combinations',
        points: 5,
        summary:
          'מספרים בני 6 ספרות שונות מ-$\\{1,...,6\\}$ (כל ספרה פעם אחת), אי-זוגיים וגדולים מ-200,000 — כמה?',
        answer: '312',
        wording: {
          text: 'כמה מספרים אי־זוגיים בעלי 6 ספרות שונות ניתן להרכיב מ־ $1,2,3,4,5,6$ כך שהם יהיו גדולים מהמספר $200,000$ (מאתיים אלף)?\n12  24  50  100  180  184  185  186  190  288  300  312  360  630  1260  1680  1890  6450  6455  6460  6470  6474  6475  6720',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'counterexample',
        topic: 'planar_graph',
        points: 8,
        summary:
          '$G=(V,E)$: $V=\\{1,...,10\\}$, $E=\\{\\{u,v\\}\\mid|u-v|\\in\\{1,3,7,9\\}\\}$ — האם $G$ מישורי?',
        answer: 'לא מישורי: הגרף דו-צדדי (כל ההפרשים אי-זוגיים) ו-$|E|=20>16=2|V|-4$',
        wording: {
          text: 'הגרף $G=(V,E)$ מוגדר באופן הבא: $V=\\{1,2,3,4,5,6,7,8,9,10\\}$, $E=\\{\\{u,v\\}\\mid |u-v|\\in\\{1,3,7,9\\}\\}$.\nהאם הגרף $G$ מישורי?',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'counterexample',
        topic: 'functions',
        points: 8,
        summary:
          '$f,g:A\\to A$ כך ש-$f\\circ f=f\\circ g=g\\circ f$ — האם בהכרח $f\\circ f=g\\circ g$? הוכיחו או הפריכו',
        wording: {
          text: 'תהיינה $f:A\\to A$ ו־ $g:A\\to A$ פונקציות כך שמתקיים $f\\circ g=g\\circ f=f\\circ f$. האם בהכרח $f\\circ f=g\\circ g$?\nאם כן – הוכיחו, אם לא – הביאו דוגמה נגדית.',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        closed: 'american',
        topic: 'counting_basic',
        points: 5,
        summary: '7 ילדים ב-4 צבעי חולצות, בדיוק 2 אדום ובדיוק 2 צהוב, שאר ירוק/כחול — כמה?',
        answer: '$C(7,2)\\cdot C(5,2)\\cdot2^3=1680$',
        wording: {
          text: 'בכמה אופנים ניתן להלביש 7 ילדים בחולצות אדומות, צהובות, ירוקות וכחולות (חולצות באותו צבע נחשבות זהות, אין חובה להשתמש בכל הצבעים), כך שיהיו בדיוק 2 ילדים בחולצה אדומה, וגם בדיוק 2 ילדים בחולצה צהובה?\n12  24  50  100  180  184  185  186  190  288  300  312  360  630  1260  1680  1890  6450  6455  6460  6470  6474  6475  6720',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'proof_short',
        topic: 'pigeonhole',
        points: 8,
        summary:
          '$A=\\{1,...,10\\}$, $B=\\{1,...,13\\}$, $S\\subset A\\times B$, לכל $b\\in B$: $|\\{a\\mid(a,b)\\in S\\}|=7$ — הוכיחו שקיים $a\\in A$ עם $|\\{b\\mid(a,b)\\in S\\}|\\geq10$',
        wording: {
          text: 'נתונות הקבוצות $A=\\{1,2,...,10\\}$ ו־$B=\\{1,2,...,13\\}$. תהי $S\\subset A\\times B$ כך שלכל $b\\in B$ מתקיים $|\\{a\\in A\\mid(a,b)\\in S\\}|=7$.\nהוכיחו כי קיים $a\\in A$ כך ש־ $|\\{b\\in B\\mid(a,b)\\in S\\}|\\ge10$.',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'recurrence',
        points: 8,
        summary:
          'מילים באורך $n$ מ-$\\{A,B,C\\}$ שאינן מכילות $AB, AC, CA, CCC$ — נוסחת נסיגה ותנאי התחלה',
        wording: {
          text: 'מצאו נוסחת נסיגה ותנאי ההתחלה עבור מספר המלים באורך $n$ שניתן להרכיב מהאותיות $A,B,C$ כך שבהן לא מופיעים הצירופים הבאים: $AB,AC,CA,CCC$.',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        closed: 'american',
        topic: 'lattice_paths',
        topics: ['catalan'],
        points: 5,
        summary: 'סדרות $\\pm1$ באורך 16, כל סכום חלקי $\\geq0$, סכום ב-6=0, ב-10=0, ב-16=0 — כמה?',
        answer: '$C_3\\cdot C_2\\cdot C_3=50$',
        wording: {
          text: 'מצאו את מספר הסדרות $a_1,a_2,a_3,\\dots,a_{15},a_{16}$ אשר מקיימות את התנאים הבאים:\n$a_k^2=1$ לכל $1\\le k\\le16$, $\\sum_{i=1}^6a_i=\\sum_{i=1}^{10}a_i=\\sum_{i=1}^{16}a_i=0$,\n$\\sum_{i=1}^ka_i\\ge0$ לכל $1\\le k\\le16$.\n12  24  50  100  180  184  185  186  190  288  300  312  360  630  1260  1680  1890  6450  6455  6460  6470  6474  6475  6720',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'proof_short',
        topic: 'combinatorial_proof',
        points: 8,
        summary:
          'הוכיחו: $\\binom{k}{k}+\\binom{k+1}{k}+\\cdots+\\binom{n}{k}=\\binom{n+1}{k+1}$ לכל $k\\leq n$ טבעיים',
        wording: {
          text: 'הוכיחו כי לכל $k,n$ טבעיים, $k\\le n$, מתקיימת הזהות: $\\binom{k}{k}+\\binom{k+1}{k}+\\binom{k+2}{k}+\\dots+\\binom{n}{k}=\\binom{n+1}{k+1}$.',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'compute',
        topic: 'trees',
        points: 8,
        summary:
          'יער עם 9 קודקודים ובדיוק 3 עלים — מצאו את כל ערכי $|E|$ האפשריים עם דוגמאות, והוכיחו שאין אחרים.',
        answer: 'ענ׳: $\\{3,4,5,6,7,8\\}$',
        wording: {
          text: 'יהי $G=(V,E)$ גרף ללא מעגלים פשוטים כאשר $|V|=9$ ובדיוק 3 מתוך 9 הקודקודים הינם עלים. כמה צלעות יכולות להיות ב־ $G$? רשמו את כל התשובות האפשריות, לכל תשובה אפשרית הביאו דוגמה של גרף מתאים, והוכיחו כי אין אפשרויות אחרות.',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'compute',
        closed: 'american',
        topic: 'fourth_problem',
        topics: ['inclusion_exclusion'],
        points: 5,
        summary: '8 כדורים ל-5 מגרות: מגרה עליונה לכל היותר 4, כל אחרת לכל היותר 3 — כמה?',
        answer: '186',
        wording: {
          text: 'בכמה אופנים ניתן להכניס 8 כדורים זהים ל־ 5 מגרות מסודרות זו מעל זו כך שבמגרה העליונה יהיו לכל היותר 4 כדורים ובכל מגרה אחרת יהיו לכל היותר 3 כדורים?\n12  24  50  100  180  184  185  186  190  288  300  312  360  630  1260  1680  1890  6450  6455  6460  6470  6474  6475  6720',
        },
      },
      {
        id: '11',
        topics: ['counting_basic'],
        number: 11,
        type: 'compute',
        topic: 'equivalence_relation',
        points: 8,
        summary:
          'ריבוע — צלעותיו נצבעות ב-3 צבעים (כל צבע $\\geq1$); שתי צביעות שקולות אם אחת מתקבלת בסיבוב — כמה מחלקות? מה גודל כל מחלקה?',
        answer: '9 מחלקות, גודל 4',
        wording: {
          text: 'נתון ריבוע במישור. תהא $C$ קבוצת הצביעות של צלעות הריבוע בשלושה צבעים – אדום, כחול וצהוב – כך שמשתמשים בכל אחד מהם עבור צלע אחת לפחות. נגדיר יחס שקילות $R$ על $C$ באופן הבא: זוג צביעות שייך ל־$R$ אם אפשר לקבל צביעה אחת מהשניה על ידי סיבוב הריבוע. מצאו קבוצת נציגים של מחלקות השקילות של $R$, ועבור כל אחד מהנציגים רשמו את מספר האיברים במחלקה שלו.',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'counterexample',
        topic: 'ramsey',
        points: 8,
        summary:
          'צלעות $K_7$ ($V=\\{1,...,7\\}$) צבועות אדום/כחול, כל הצלעות $\\{1,i\\}$ אדומות — האם בהכרח יש $K_4$ אדום או $K_3$ כחול? הוכיחו/הפריכו',
        wording: {
          text: 'צלעותיו של הגרף השלם $K_7$ עם $V=\\{1,2,3,4,5,6,7\\}$ צבועים בשני צבעים – אדום וכחול, כאשר כל הצלעות $\\{1,i\\}$ ($2\\le i\\le7$) צבועות באדום. האם בהכרח יש לו תת־גרף $K_4$ שצלעותיו אדומות או תת־גרף $K_3$ שצלעותיו כחולות? אם כן – הוכיחו, אם לא – הביאו דוגמה נגדית.',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'compute',
        closed: 'american',
        topic: 'prufer_sequence',
        topics: ['trees'],
        points: 5,
        summary:
          'עצים על $\\{1,...,7\\}$: $\\deg(1)=2$ ו-$\\deg(t)\\leq4$ לכל $2\\leq t\\leq7$ — כמה?',
        answer: '$5\\cdot(6^4-6)=6450$',
        wording: {
          text: 'מהו מספר העצים $T=(V,E)$ על הקבוצה $V=\\{1,2,3,4,5,6,7\\}$ כך ש־ $\\deg(1)=2$ וגם $\\deg(t)<5$ לכל $2\\le t\\le7$?\n12  24  50  100  180  184  185  186  190  288  300  312  360  630  1260  1680  1890  6450  6455  6460  6470  6474  6475  6720',
        },
      },
      {
        id: '14',
        number: 14,
        type: 'counterexample',
        topic: 'sets',
        points: 8,
        summary:
          'לכל $A,B,C,D$ — האם לפחות אחת מהכלות הבאות מתקיימת: $(A\\cup C)\\times(B\\cup D)\\setminus(C\\times B)\\subset(A\\setminus C)\\times B\\cup A\\times D$ או הכלה הפוכה? הוכיחו',
        wording: {
          text: 'האם לכל הקבוצות $A,B,C,D$ בהכרח מתקיימת לפחות אחת מתוך שתי ההכלות הבאות:\n$((A\\cup C)\\times(B\\cup D))\\setminus(C\\times B)\\subset((A\\setminus C)\\times B)\\cup(A\\times D)$, $((A\\setminus C)\\times B)\\cup(A\\times D)\\subset((A\\cup C)\\times(B\\cup D))\\setminus(C\\times B)$?\nאם כן, הסבירו בעזרת דיאגרמות. אם לא, הביאו דוגמה מפורשת של הקבוצות $A,B,C,D$ כך שאף אחת משתי ההכלות אינה מתקיימת.',
        },
      },
      {
        id: '15',
        number: 15,
        type: 'proof_short',
        topic: 'cardinality',
        points: 8,
        summary:
          'בנו פונקציה חח"ע ועל מ-$A=[-1,1]$ ל-$B=\\{(x,y)\\in\\mathbb{R}^2\\mid|x|\\leq1,|y|\\leq1,xy=0\\}$ (צלב), או הוכיחו שלא קיימת',
        wording: {
          text: 'בנו במפורש פונקציה חח"ע ועל $f:A\\to B$, או הוכיחו שפונקציה כזאת לא קיימת, כאשר:\n$A=[-1,1]$ (כלומר, $A=\\{x\\in\\mathbb{R}\\mid -1\\le x\\le1\\}$), $B=\\{(x,y)\\in\\mathbb{R}^2\\mid |x|\\le1,|y|\\le1,xy=0\\}$.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2019 (תשע"ט) — מועד קיץ א'.  (28.07.19).
  //  מרצה: ד"ר נעה ניצן, מתרגל: מוחמד אבו-ראדי.
  //  פורמט שונה: 11 שאלות (חלק א': 6 שאלות עונים על 5, ×16נק; חלק ב': 5 שאלות ×4נק). 2.5 שעות.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2019s_א_I',
    source: '80181_2019_2_1_1',
    year: 2019,
    moed: 'א',
    semester: 'spring',
    date: '28.07.19',
    lecturers: ['ד"ר נעה ניצן'],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'חלק א',
        points: 80,
        choose: 5,
        from: ['1', '2', '3', '4', '5', '6'],
        note: "ענו על 5 מתוך 6 — 16 נק' כל שאלה",
      },
      {
        name: 'חלק ב',
        points: 20,
        choose: 5,
        from: ['7', '8', '9', '10', '11'],
        note: "ענו על כל 5 — 4 נק' כל שאלה",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'proof_short',
        topic: 'cardinality',
        points: 16,
        summary:
          'בנו במפורש פונקציה $[0,1]\\to(5,7)$ חח"ע ועל, והוכיחו שהיא על (אין צורך להוכיח חח"ע)',
        wording: {
          text: 'שוויון עוצמות: בנו באופן מפורט פונקציה $f:[0,1]\\to(5,7)$ שהינה חח"ע ועל. הוכיחו כי היא אכן על. (אין צורך להוכיח כי היא חח"ע).',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'compute',
        topic: 'recurrence',
        points: 16,
        summary:
          '$a_n$ = מילים באורך $n$ מ-$\\{A,B,C\\}$ ללא $AC,BB,BA,AB$: א) חשבו $a_1,a_2$; ב) מצאו נסיגה ל-$a_n$',
        wording: {
          text: 'עבור $n\\ge1$ נסמן ב-$a_n$ את מספר המילים באורך $n$ המורכבות מהאותיות $A,B,C$ כך שלא מופיעים בה הצירופים הבאים: $AC,BB,BA,AB$.\nא) חשבו את $a_1,a_2$.\nב) מצאו נוסחת נסיגה ל-$a_n$.',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'inclusion_exclusion',
        points: 16,
        summary:
          'מספר התמורות $\\sigma:[15]\\to[15]$ עם $\\sigma(1)\\neq1$, $\\sigma(2)\\neq2$, $\\sigma(4)\\neq15$',
        wording: {
          text: 'חשבו מה מספר התמורות $\\sigma:[15]\\to[15]$ המקיימות $\\sigma(1)\\ne1,\\sigma(2)\\ne2,\\sigma(4)\\ne15$.',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'proof_short',
        topic: 'pigeonhole',
        points: 16,
        summary:
          '$a_1<\\cdots<a_{30}$ מספרים טבעיים ב-$[1,45]$: הוכיחו שקיימים $i,j$ עם $a_i-a_j=14$',
        wording: {
          text: 'תהי $a_1<a_2<\\dots<a_{30}$ סדרת מספרים טבעיים כך שלכל $1\\le i\\le30$ מתקיים $1\\le a_i\\le45$. הוכיחו כי קיימים $1\\le i,j\\le30$ כך ש-$a_i-a_j=14$.',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'proof_short',
        topic: 'planar_graph',
        points: 16,
        summary: 'הראו כי לפאון קמור שבו כל פאה היא משולש או מחומש, מספר הפאות זוגי',
        wording: {
          text: 'הראו כי לפאון קמור שבו כל פאה היא או מחומש או משולש יש מספר זוגי של פאות.',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'proof_short',
        topic: 'combinatorial_proof',
        points: 16,
        summary: 'הוכיחו כי המקדם של $x^0$ ב-$(1+x)^9(1+\\frac{1}{x})^{12}$ הוא $\\binom{21}{9}$',
        wording: {
          text: 'הוכיחו כי המקדם של $x^0$ בפיתוח של הביטוי $(1+x)^9(1+\\frac{1}{x})^{12}$ הוא $\\binom{21}{9}$.',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        topic: 'prufer_sequence',
        topics: ['trees'],
        points: 4,
        summary: 'כמה עצים ממוספרים על $\\{1,...,17\\}$ עם $\\deg(17)=1$?',
        answer: '$16^{15}$',
        wording: {
          text: 'כמה עצים מתויגים על קבוצת הקדקודים $\\{1,2...,17\\}$ ישנם כך שדרגתו של הקדקוד 17 היא 1?',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'planar_graph',
        points: 4,
        summary: 'כמה גרפים מישוריים ממוספרים על $\\{1,2,3,4,5\\}$?',
        answer: '$2^{10}-1=1023$',
        wording: { text: 'כמה גרפים מישוריים ניתן לבנות על קבוצת הקדקודים $V=\\{1,2,3,4,5\\}$?' },
      },
      {
        id: '9',
        number: 9,
        type: 'compute',
        topic: 'relations',
        points: 4,
        summary: 'כמה יחסים אנטי-סימטריים על $\\{1,...,16\\}$?',
        answer: '$2^{16}\\cdot3^{120}$',
        wording: {
          text: 'כמה יחסים בינאריים אנטי-סימטריים קיימים מעל הקבוצה $\\{1,2,\\dots,16\\}$?',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'compute',
        topic: 'permutations_with_repetition',
        points: 4,
        summary:
          'מילים באורך 20: $A\\times8$, $B\\times7$, $C\\times5$, האות האחרונה $\\neq B$ — כמה?',
        answer: '$13\\cdot19!/(8!\\,7!\\,5!)$',
        wording: {
          text: 'כמה מילים באורך 20 ניתן להרכיב מהאותיות $\\{A,B,C\\}$ כך שהאות $A$ מופיעה 8 פעמים, האות $B$ מופיעה 7 פעמים והאות $C$ מופיעה 5 פעמים שבהן האות האחרונה אינה $B$?',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'compute',
        topic: 'graph_coloring',
        topics: ['bipartite'],
        points: 4,
        summary: 'מספר הצביעה של גרף הקובייה התלת-ממדית $Q_3$ — כמה?',
        answer: '2, דו-צדדי',
        wording: { text: 'מספר הצביעה של הגרף המתקבל מהקוביה התלת מימדית הוא:' },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2019 (תשע"ט) — מועד קיץ ב'.  (16.08.19).
  //  מרצה: ד"ר נעה ניצן.  פורמט זהה למועד קיץ א' (11 שאלות, 2.5 שעות).
  // ════════════════════════════════════════════════════════════════
  {
    code: '2019s_ב_I',
    source: '80181_2019_2_2_1',
    year: 2019,
    moed: 'ב',
    semester: 'spring',
    date: '16.08.19',
    lecturers: ['ד"ר נעה ניצן'],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'חלק א',
        points: 80,
        choose: 5,
        from: ['1', '2', '3', '4', '5', '6'],
        note: "ענו על 5 מתוך 6 — 16 נק' כל שאלה",
      },
      {
        name: 'חלק ב',
        points: 20,
        choose: 5,
        from: ['7', '8', '9', '10', '11'],
        note: "ענו על כל 5 — 4 נק' כל שאלה",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'compute',
        topic: 'propositional_logic',
        points: 16,
        summary:
          'בנו טבלת אמת עבור $\\lnot\\bigl(P\\leftrightarrow[Q\\to(R\\vee P)]\\bigr)$. מצאו פסוק שקול בצורת CNF.',
        wording: {
          text: 'בנו טבלת אמת עבור הפסוק: $\\neg(P\\leftrightarrow[Q\\to(R\\vee P)])$. מצאו פסוק בצורת CNF השקול לפסוק הנתון.',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'proof_short',
        topic: 'equivalence_relation',
        points: 16,
        summary:
          'נתון יחס $R=\\{((x_1,y_1),(x_2,y_2))\\mid x_1-x_2=y_2-y_1\\}$ על $\\mathbb{R}^2$. הוכיחו כי זהו יחס שקילות ואפיינו את מחלקות השקילות.',
        wording: {
          text: 'נתון יחס בינארי על הקבוצה $A=\\mathbb{R}^2$ הנתון ע"י $R=\\{((x_1,y_1),(x_2,y_2))\\mid x_1-x_2=y_2-y_1\\}$. הוכיחו כי זהו יחס שקילות ואפיינו את מחלקות השקילות הנוצרות ב-$A=\\mathbb{R}^2$ ע"י יחס זה.',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'lattice_paths',
        topics: ['inclusion_exclusion'],
        points: 16,
        summary:
          'עכבר הולך מ-$(0,0)$ ל-$(6,6)$ בצעדים ימינה/למעלה. חתולים ב-$(3,3)$ ו-$(2,0)$; נקודות מהצורה $(x,x+2)$ אסורות. בכמה דרכים?',
        wording: {
          text: 'עכבר עומד על השריג בנקודה $(0,0)$ ומעוניין להגיע לגבינה הנמצאת בנקודה $(6,6)$. בכל אחת מהנקודות $(3,3)$, $(2,0)$ עומד חתול. בכמה דרכים יכול העכבר להגיע לגבינה בצעדים ימינה ולמעלה בלבד, מבלי להיתקל באף חתול ומבלי לגעת בנקודות מהצורה $(x,x+2)$?',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'proof_short',
        topic: 'matching',
        topics: ['pigeonhole'],
        points: 16,
        summary:
          'במפלגה 35 ח"כים, 5 מכל אחת מ-7 ערים. הם מחולקים ל-7 ועדות (5 ח"כים כל אחת). הוכיחו שקיימת קבוצה של 7 ח"כים עם נציג מכל ועדה ומכל עיר.',
        wording: {
          text: 'במפלגת הגמלאים 35 חברי כנסת, 5 מכל אחת משבע הערים הגדולות. הם מחולקים לשבע ועדות כך שבכל ועדה יושבים 5 ח"כים מהמפלגה. הוכיחו כי ניתן למצוא קבוצה של 7 חברי כנסת ממפלגת הגמלאים המכילה נציג מכל אחת מ 7 הועדות וכן נציג מכל אחת מ 7 הערים הגדולות.',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'proof_theorem',
        topic: 'ramsey',
        points: 16,
        summary: 'הגדירו $R(3,3,3)$ והוכיחו כי $R(3,3,3)\\le 17$.',
        wording: { text: 'הגדירו מהו מספר רמזי $R(3,3,3)$ והוכיחו כי $R(3,3,3)\\le17$.' },
      },
      {
        id: '6',
        number: 6,
        type: 'proof_short',
        topic: 'binomial',
        topics: ['combinatorial_proof'],
        points: 16,
        summary:
          'הוכיחו בכל דרך כי לכל $n$ טבעי: $\\displaystyle\\sum_{k=0}^{n}\\binom{2n+1}{k}=4^n$.',
        wording: {
          text: 'הוכיחו בכל דרך שתבחרו כי עבור $n$ טבעי מתקיים: $\\sum_{k=0}^n\\binom{2n+1}{k}=4^n$',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        topic: 'multinomial',
        points: 4,
        summary: 'מהו המקדם של $x^{57}$ בפיתוח $\\bigl(x^2-\\tfrac{1}{2x}+2\\bigr)^{30}$?',
        wording: {
          text: 'מהו המקדם של $x^{57}$ כאשר פותחים את הביטוי $\\left(x^2-\\frac{1}{2x}+2\\right)^{30}$?',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'trees',
        topics: ['connectivity'],
        points: 4,
        summary: 'גרף $G$ חסר מעגלים עם 17 קודקודים ו-13 צלעות. כמה רכיבי קשירות?',
        wording: { text: '$G$ גרף חסר מעגלים עם 17 קדקודים ו-13 צלעות. כמה רכיבי קשירות בגרף?' },
      },
      {
        id: '9',
        number: 9,
        type: 'compute',
        topic: 'relations',
        points: 4,
        summary:
          'כמה יחסים בינאריים על $A=\\{1,2,\\ldots,10\\}$ הם בו-זמנית רפלקסיביים, סימטריים ואנטי-סימטריים?',
        wording: {
          text: 'כמה יחסים בינאריים רפלקסיביים שהינם סימטריים ואנטי-סימטריים קיימים מעל הקבוצה $A=\\{1,2,\\dots,10\\}$?',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'compute',
        topic: 'permutations_combinations',
        points: 4,
        summary:
          'בכמה דרכים ניתן להושיב 5 ילדים (שונים) בשורה של 10 כסאות כך שאין שני ילדים על שני כסאות צמודים?',
        wording: {
          text: 'בכמה דרכים ניתן להושיב חמישה ילדים (שונים זה מזה) בשורה של עשרה כסאות כך שלא יהיו שני ילדים היושבים על שני כסאות הצמודים זה לזה?',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'compute',
        topic: 'power_set',
        topics: ['functions'],
        points: 4,
        summary: 'נתון $A=\\emptyset$. מצאו כמה פונקציות $f:P(P(P(P(A))))\\to\\{1,2,3\\}$ קיימות.',
        wording: {
          text: 'נתון כי $A=\\emptyset$. מצאו את מספר הפונקציות $f:P(P(P(A)))\\to\\{1,2,3\\}$',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2020 (תש"פ) — מועד א'.  (24/02/20).
  //  15 שאלות: 12 פתוחות ×8 נק' + 3 רבות-ברירה ×4 נק' (סה"כ 108, מקס' 100).
  // ════════════════════════════════════════════════════════════════
  {
    code: '2020w_א_I',
    source: '80181_2020_1_1_1',
    year: 2020,
    moed: 'א',
    semester: 'winter',
    date: '24.02.20',
    lecturers: ["פרופ' אורית רז", "פרופ' אלכסנדר גורביץ'", 'ד"ר בנואה ביגון'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'שאלות פתוחות',
        points: 96,
        choose: 12,
        from: ['1', '2', '3', '5', '6', '8', '9', '11', '12', '13', '14', '15'],
        note: "12 שאלות פתוחות — 8 נק' כל אחת",
      },
      {
        name: 'שאלות רבות ברירה',
        points: 12,
        choose: 3,
        from: ['4', '7', '10'],
        note: "3 שאלות אמריקאיות — 4 נק' כל אחת, ללא נימוק",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        closed: 'american',
        topics: ['sets'],
        points: 8,
        summary:
          'נתונות $A=\\{4,8\\}$ ו-$B=\\{3,5,6\\}$. קבעו לגבי כל אחת מארבע הטענות עם כמתים $\\forall/\\exists$ על $y<x<2y$ האם היא נכונה.',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'propositional_logic',
            summary: '$\\forall x\\in A\\,\\exists y\\in B\\; y<x<2y$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'propositional_logic',
            summary: '$\\exists x\\in A\\,\\forall y\\in B\\; y<x<2y$',
          },
          {
            id: 'ג',
            type: 'compute',
            topic: 'propositional_logic',
            summary: '$\\forall y\\in B\\,\\exists x\\in A\\; y<x<2y$',
          },
          {
            id: 'ד',
            type: 'compute',
            topic: 'propositional_logic',
            summary: '$\\exists y\\in B\\,\\forall x\\in A\\; y<x<2y$',
          },
        ],
        wording: {
          text: 'יהיו $A=\\{4,8\\}$ ו-$B=\\{3,5,6\\}$. קבעו האם הטענה נכונה.',
          parts: [
            { id: 'א', text: '$\\forall x\\in A\\,\\exists y\\in B\\ y<x<2y$' },
            { id: 'ב', text: '$\\exists x\\in A\\,\\forall y\\in B\\ y<x<2y$' },
            { id: 'ג', text: '$\\forall y\\in B\\,\\exists x\\in A\\ y<x<2y$' },
            { id: 'ד', text: '$\\exists y\\in B\\,\\forall x\\in A\\ y<x<2y$' },
          ],
        },
      },
      {
        id: '2',
        number: 2,
        type: 'counterexample',
        topic: 'function_composition',
        topics: ['injection_surjection', 'functions'],
        points: 8,
        summary:
          'נתונות $f:A\\to B$ ו-$g,h:B\\to A$ כך ש-$f$ חח"ע וגם $g\\circ f=h\\circ f$. האם בהכרח $g=h$?',
        wording: {
          text: 'תהיינה $f:A\\to B$, $h,g:B\\to A$ פונקציות כך ש-$f$ חד-חד-ערכית וגם מתקיים $g\\circ f=h\\circ f$. האם בהכרח $g=h$?',
        },
      },
      {
        id: '3',
        number: 3,
        topics: ['function_composition'],
        points: 8,
        summary:
          'נתונות התמורות $f=\\binom{1\\,2\\,3\\,4\\,5\\,6\\,7}{2\\,3\\,1\\,5\\,6\\,7\\,4}$ ו-$g=\\binom{1\\,2\\,3\\,4\\,5\\,6\\,7}{1\\,2\\,3\\,6\\,7\\,4\\,5}$.',
        subparts: [
          {
            id: 'א',
            type: 'counterexample',
            topic: 'permutations',
            summary: 'האם קיים $k$ טבעי כך ש-$f=g^k$?',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'permutations',
            summary: 'האם קיים $k$ טבעי כך ש-$g=f^k$?',
          },
        ],
        wording: {
          text: 'נתונות תמורות: $f=\\begin{pmatrix}1&2&3&4&5&6&7\\\\2&3&1&5&6&7&4\\end{pmatrix}$ ו-$g=\\begin{pmatrix}1&2&3&4&5&6&7\\\\1&2&3&6&7&4&5\\end{pmatrix}$.',
          parts: [
            { id: 'א', text: 'האם קיים $k$ טבעי כך ש-$f=g^k$?' },
            { id: 'ב', text: 'האם קיים $k$ טבעי כך ש-$g=f^k$?' },
          ],
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        closed: 'american',
        topic: 'counting_basic',
        topics: ['inclusion_exclusion'],
        points: 4,
        summary:
          'לוח משבצות $4\\times 6$ (4 עמודות, 6 שורות). בכמה אופנים לסמן משבצות כך שבכל עמודה בדיוק משבצת מסומנת אחת, ובשורה התחתונה לפחות משבצת מסומנת אחת?',
        wording: {
          text: 'נתון לוח משבצות בעל 4 עמודות ו-6 שורות. בכמה אופנים אפשר לסמן משבצות על הלוח כך שבכל עמודה תהיה בדיוק משבצת מסומנת אחת, וגם בשורה התחתונה תהיה לפחות משבצת מסומנת אחת?\n25  50  100  196  392  480  495  625  671  680  715  784  786  792  1024  1296  3072  4096',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'counterexample',
        topic: 'relations',
        points: 8,
        summary: 'יהיו $R,S$ יחסים טרנזיטיביים מעל קבוצה $A$. האם $R\\setminus S$ בהכרח טרנזיטיבי?',
        wording: {
          text: 'יהיו $S,R$ יחסים טרנזיטיביים מעל קבוצה $A$. האם $R\\setminus S$ בהכרח טרנזיטיבי?',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'proof_short',
        topic: 'binomial',
        topics: ['combinatorial_proof'],
        points: 8,
        summary:
          'הוכיחו כי לכל $n$ טבעי: $\\displaystyle\\sum_{k=0}^{n-1}(n-k)\\,3^{k}\\binom{n}{k}=n\\cdot 2^{2n-2}$.',
        wording: {
          text: 'הוכיחו כי לכל $n$ טבעי מתקיימת הזהות: $n\\cdot3^0\\binom{n}{0}+(n-1)\\cdot3^1\\binom{n}{1}+(n-2)\\cdot3^2\\binom{n}{2}+\\dots+(n-(n-1))\\cdot3^{n-1}\\binom{n}{n-1}=n\\cdot2^{2n-2}$',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        closed: 'american',
        topic: 'fourth_problem',
        topics: ['inclusion_exclusion'],
        points: 4,
        summary:
          'מספר הפתרונות השלמים האי-שליליים של $x_1+x_2+x_3+x_4+x_5=9$ בתנאי $x_1\\ge 1$ וגם $x_5\\le 5$.',
        wording: {
          text: 'מהו מספר הפתרונות השלמים האי-שליליים של המשוואה $x_1+x_2+x_3+x_4+x_5=9$ בתנאי ש-$1\\le x_1$ וגם $x_5\\le5$?\n25  50  100  196  392  480  495  625  671  680  715  784  786  792  1024  1296  3072  4096',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'proof_short',
        topic: 'pigeonhole',
        points: 8,
        summary:
          '$A=\\{1,3,5,\\ldots,25\\}$ (המספרים האי-זוגיים עד 25) ו-$S\\subset A$ עם $|S|=7$. הוכיחו שקיימות $X,Y\\subseteq S$ שונות ולא ריקות, שבכל אחת מהן מספר זוגי של איברים, וסכום איברי $X$ שווה לסכום איברי $Y$.',
        wording: {
          text: 'נתון: $A=\\{1,3,5,7,\\dots,23,25\\}$ (קבוצת כל המספרים האי-זוגיים בין 1 לבין 25) ו-$S\\subset A$ כך ש-$|S|=7$.\nהוכיחו שקיימות שתי תתי-קבוצות שונות ולא ריקות $X,Y\\subset S$ כך שכל אחת מהן בעלת מספר זוגי של איברים וסכום איברי הקבוצה $X$ שווה לסכום איברי הקבוצה $Y$.',
        },
      },
      {
        id: '9',
        number: 9,
        points: 8,
        summary: 'הוכיחו את אי-שוויוני בונפרוני התחתונים עבור עוצמת איחוד קבוצות סופיות.',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'inclusion_exclusion',
            summary:
              '$|A_1\\cup A_2\\cup A_3|\\ge |A_1|+|A_2|+|A_3|-|A_1\\cap A_2|-|A_1\\cap A_3|-|A_2\\cap A_3|$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'inclusion_exclusion',
            summary:
              '$\\bigl|\\bigcup_{i=1}^{n}A_i\\bigr|\\ge\\sum_{i=1}^{n}|A_i|-\\sum_{1\\le i<j\\le n}|A_i\\cap A_j|$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהיינה $A_1,A_2,A_3$ קבוצות סופיות. הוכיחו: $|A_1\\cup A_2\\cup A_3|\\ge|A_1|+|A_2|+|A_3|-|A_1\\cap A_2|-|A_1\\cap A_3|-|A_2\\cap A_3|$',
            },
            {
              id: 'ב',
              text: 'תהיינה $A_1,\\dots,A_n$ קבוצות סופיות. הוכיחו: $|A_1\\cup\\dots\\cup A_n|\\ge\\sum_{i=1}^n|A_i|-\\sum_{1\\le i<j\\le n}|A_i\\cap A_j|$',
            },
          ],
        },
      },
      {
        id: '10',
        number: 10,
        type: 'compute',
        closed: 'american',
        topic: 'catalan',
        topics: ['lattice_paths'],
        points: 4,
        summary:
          'מספר הסדרות $a_1,\\ldots,a_{16}$ עם $a_k^2=1$, $\\sum_{i=1}^{16}a_i=\\sum_{i=1}^{8}a_i=0$, וסכומים חלקיים $\\sum_{i=1}^{k}a_i\\ne 0$ לכל $1\\le k\\le 7$ ולכל $9\\le k\\le 15$.',
        wording: {
          text: 'מצאו את מספר הסדרות $a_1,a_2,a_3,\\dots,a_{15},a_{16}$ אשר מקיימות את התנאים הבאים: $a_k^2=1$ לכל $1\\le k\\le16$ ; $\\sum_{i=1}^{16}a_i=\\sum_{i=1}^8a_i=0$ ; $\\sum_{i=1}^k a_i\\ne0$ לכל $1\\le k\\le7$ וגם לכל $9\\le k\\le15$.\n25  50  100  196  392  480  495  625  671  680  715  784  786  792  1024  1296  3072  4096',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'proof_short',
        topic: 'recurrence',
        topics: ['induction'],
        points: 8,
        summary:
          'הסדרה $a_n=4a_{n-1}-3a_{n-2}-4$ עם $a_1=7,\\;a_2=21$. הוכיחו כי $a_n=2\\cdot 3^{n}+2n-1$ לכל $n$ טבעי.',
        wording: {
          text: 'הסדרה $a_n$ מוגדרת באופן הבא: $a_1=7$, $a_2=21$, $a_n=4a_{n-1}-3a_{n-2}-4$ לכל $3\\le n$.\nהוכיחו כי $a_n=2\\cdot3^n+2n-1$ לכל $n$ טבעי.',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'compute',
        topic: 'asymptotics',
        points: 8,
        summary:
          '$f(n)=\\sum_{i=1}^{n}i^{2}2^{i}$. מצאו $k,l$ ממשיים כך ש-$f=\\Theta(g)$ עבור $g(n)=n^{k}\\cdot 2^{ln}$.',
        wording: {
          text: 'הפונקציה $f:\\mathbb{N}\\to\\mathbb{R}^+$ מוגדרת ע"י $f(n)=1^2\\cdot2^1+2^2\\cdot2^2+3^2\\cdot2^3+\\dots+n^2\\cdot2^n$ לכל $n$ טבעי.\nמצאו $k,l$ ממשיים כך ש-$f=\\Theta(g)$ כאשר $g:\\mathbb{N}\\to\\mathbb{R}^+$ מוגדרת ע"י $g(n)=n^k\\cdot2^{ln}$ לכל $n$ טבעי.',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'compute',
        topic: 'connectivity',
        topics: ['trees', 'degree_sequence'],
        points: 8,
        summary:
          'גרף $G=(V,E)$ עם $|E|=8$, ללא מעגלים פשוטים וללא קודקודים מדרגה 0, ובו 11 עלים בדיוק. רשמו את כל מספרי רכיבי הקשירות האפשריים, הוכיחו שאין אחרים ותנו דוגמה לכל אחד.',
        wording: {
          text: 'נתון גרף $G=(V,E)$ עם $|E|=8$, ללא מעגלים פשוטים וללא קודקודים מדרגה 0. בנוסף נתון כי ב-$G$ יש 11 עלים בדיוק.\nכמה רכיבי קשירות יכולים להיות ב-$G$? רשמו את כל התשובות האפשריות והוכיחו כי אין תשובות אחרות.\nבנוסף לכל תשובה אפשרית הביאו דוגמה של גרף מתאים.',
        },
      },
      {
        id: '14',
        number: 14,
        topics: ['euler_path', 'graph_basic'],
        points: 8,
        summary:
          'בגרף קשיר $G=(V,E)$ עם $|V|=7,\\;|E|=8$: האם ייתכן מעגל המילטון? האם ייתכן מעגל אוילר?',
        subparts: [
          {
            id: 'א',
            type: 'counterexample',
            topic: 'hamilton_path',
            summary: 'האם ייתכן כי ב-$G$ קיים מעגל המילטון?',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'euler_path',
            summary: 'האם ייתכן כי ב-$G$ קיים מעגל אוילר?',
          },
        ],
        wording: {
          text: 'בגרף קשיר $G=(V,E)$ מתקיים $|V|=7$, $|E|=8$.',
          parts: [
            { id: 'א', text: 'האם יתכן כי ב-$G$ קיים מעגל המילטון?' },
            { id: 'ב', text: 'האם יתכן כי ב-$G$ קיים מעגל אוילר?' },
          ],
        },
      },
      {
        id: '15',
        number: 15,
        type: 'counterexample',
        topic: 'ramsey',
        topics: ['graph_coloring'],
        points: 8,
        summary:
          'צלעות $K_6$ צבועות באדום/כחול. נתון שהצלע $e=\\{u,v\\}$ אדומה וכן כל צלע בעלת קודקוד משותף עם $e$. האם בהכרח קיים $K_4$ שכל צלעותיו באותו צבע?',
        wording: {
          text: 'צלעות הגרף $K_6$ צבועים בשני צבעים - אדום וכחול. נתון שהצלע $e=\\{u,v\\}$ צבועה באדום, וגם כל צלע בעלת קודקוד משותף עם $e$ צבועה באדום. האם בהכרח קיים תת-גרף $K_4$ שכל צלעותיו צבועים באותו צבע?',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2020 (תש"פ) — מועד ב'.  (09/09/20).
  //  אותו פורמט כמו מועד א': 12 פתוחות ×8 + 3 אמריקאיות ×4.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2020w_ב_I',
    source: '80181_2020_1_2_1',
    year: 2020,
    moed: 'ב',
    semester: 'winter',
    date: '09.09.20',
    lecturers: ["פרופ' אורית רז", "פרופ' אלכסנדר גורביץ'", 'ד"ר בנואה ביגון'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'שאלות פתוחות',
        points: 96,
        choose: 12,
        from: ['1', '2', '3', '5', '6', '8', '9', '11', '12', '13', '14', '15'],
        note: "12 שאלות פתוחות — 8 נק' כל אחת",
      },
      {
        name: 'שאלות רבות ברירה',
        points: 12,
        choose: 3,
        from: ['4', '7', '10'],
        note: "3 שאלות אמריקאיות — 4 נק' כל אחת, ללא נימוק",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        points: 8,
        summary: 'האם הפסוקים המורכבים $A,B$ שקולים?',
        subparts: [
          {
            id: 'א',
            type: 'counterexample',
            topic: 'propositional_logic',
            summary: '$A=(P\\to Q)\\to R$ מול $B=(P\\to R)\\to Q$',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'propositional_logic',
            summary: '$A=P\\to(Q\\to R)$ מול $B=Q\\to(P\\to R)$',
          },
        ],
        wording: {
          text: 'האם הפסוקים המורכבים $A,B$ שקולים כאשר',
          parts: [
            { id: 'א', text: '$A=(P\\to Q)\\to R$, $B=(P\\to R)\\to Q$' },
            { id: 'ב', text: '$A=P\\to(Q\\to R)$, $B=Q\\to(P\\to R)$' },
          ],
        },
      },
      {
        id: '2',
        number: 2,
        type: 'counterexample',
        topic: 'injection_surjection',
        topics: ['function_composition'],
        points: 8,
        summary:
          'נתונות $f,h,g,l:A\\to A$ עם $f=h\\circ h$, $g=l\\circ l$, ו-$f$ הופכית של $g$. האם בהכרח $h$ הופכית של $l$?',
        wording: {
          text: 'תהיינה $f:A\\to A$, $h:A\\to A$, $g:A\\to A$, $l:A\\to A$ פונקציות כך שמתקיים $f=h\\circ h$, $g=l\\circ l$ וגם $f$ היא פונקציה הופכית של $g$. האם בהכרח $h$ היא פונקציה הופכית של $l$? אם כן, הוכיחו. אם לא, הביאו דוגמה נגדית.',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'recurrence',
        topics: ['counting_basic'],
        points: 8,
        summary:
          'מצאו נוסחת נסיגה ותנאי התחלה למספר המילים באורך $n$ מעל $\\{A,B\\}$ שבהן לא מופיעים הצירופים $AAA$ ו-$AAB$.',
        wording: {
          text: 'מצאו את נוסחת הנסיגה ואת תנאי ההתחלה עבור מספר המילים באורך $n$ שניתן להרכיב מהאותיות $A,B$ כך שהצירופים $AAA$ ו-$AAB$ לא יופיעו בשום מקום במילה.',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        closed: 'american',
        topic: 'counting_basic',
        points: 4,
        summary:
          'לוח משבצות $4\\times 13$ (4 עמודות, 13 שורות). בכמה אופנים לסמן 5 משבצות כך שבשורה התחתונה יהיו בדיוק 3 מסומנות ובכל שאר השורות לכל היותר אחת?',
        wording: {
          text: 'נתון לוח משבצות בעל 4 עמודות ו-13 שורות. בכמה אופנים אפשר לסמן 5 משבצות על הלוח כך שבשורה התחתונה יהיו בדיוק 3 משבצות מסומנות ובכל שאר השורות תהיה לכל היותר משבצת מסומנת אחת?\n154  164  166  170  173  176  900  1020  1200  1220  1240  1260  2112  2442  2460  4224  4884  8448',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'partial_order',
        topics: ['relations'],
        points: 8,
        summary:
          'יחס סדר חלקי על $A=\\{1,\\ldots,7\\}$: $R=\\{(a,b)\\mid a+1<b\\ \\text{או}\\ a=b\\}$. שרטטו דיאגרמת הסה ומצאו את כל האיברים המינימליים והמקסימליים.',
        wording: {
          text: 'יחס סדר חלקי $R$ מעל קבוצה $A=\\{1,2,3,4,5,6,7\\}$ מוגדר באופן הבא: $R=\\{(a,b)\\in A\\times A\\mid a+1<b\\text{ or }a=b\\}$\n(לא צריך להוכיח שזה אכן יחס סדר).\nשרטטו דיאגרמת הסה עבור $R$ ומצאו את כל האיברים המינימליים והמקסימליים.',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'proof_short',
        topic: 'binomial',
        topics: ['combinatorial_proof'],
        points: 8,
        summary:
          'הוכיחו כי לכל $n$ טבעי: $\\binom{2n}{1}+\\binom{2n}{3}+\\binom{2n}{5}+\\ldots+\\binom{2n}{2n-1}=2^{2n-1}$.',
        wording: {
          text: 'הוכיחו כי לכל $n$ טבעי מתקיימת הזהות: $\\binom{2n}{1}+\\binom{2n}{3}+\\binom{2n}{5}+\\dots+\\binom{2n}{2n-1}=2^{2n-1}$',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        closed: 'american',
        topic: 'permutations_with_repetition',
        topics: ['inclusion_exclusion'],
        points: 4,
        summary:
          'בכמה אופנים לסדר בשורה 4 כדורים אדומים, 3 כחולים ו-2 צהובים כך שארבעת האדומים אינם ברצף? (כדורים באותו צבע זהים.)',
        wording: {
          text: 'בכמה אופנים ניתן לסדר 4 כדורים אדומים, 3 כדורים כחולים ו-2 כדורים צהובים בשורה כך שארבעת הכדורים האדומים לא יהיו ברצף? כדורים באותו הצבע נחשבים זהים.\n154  164  166  170  173  176  900  1020  1200  1220  1240  1260  2112  2442  2460  4224  4884  8448',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'proof_short',
        topic: 'pigeonhole',
        points: 8,
        summary:
          '$A=\\{1,2,\\ldots,100\\}$ ו-$S\\subset A$ עם $|S|=76$. הוכיחו שקיימת תת-קבוצה של $S$ בת ארבעה איברים שסכומם 202.',
        wording: {
          text: 'נתון: $A=\\{1,2,3,\\dots,99,100\\}$ (קבוצת כל המספרים הטבעיים בין 1 לבין 100) ו-$S\\subset A$ כך ש-$|S|=76$.\nהוכיחו שקיימת תת-קבוצה של $S$ בת ארבעה איברים כך שסכום איבריה שווה ל-202.',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'proof_short',
        topic: 'catalan',
        topics: ['lattice_paths'],
        points: 8,
        summary:
          '$C(n)$ = מספר המסלולים באורך $2n$ מ-$(0,0)$ ל-$(n,n)$ (צעדי ימינה/מעלה) שאינם עולים מעל $y=x$. הוכיחו כי $C(n)\\le 4^{n-1}$.',
        wording: {
          text: 'נזכיר כי $C(n)$ מסמן את מספר המסלולים באורך $2n$ מהנקודה $(0,0)$ לנקודה $(n,n)$ אשר אינם עולים מעל הישר $y=x$, כל צעד במסלול הוא ימינה, כלומר מ-$(a,b)$ ל-$(a+1,b)$, או כלפי מעלה, כלומר מ-$(a,b)$ ל-$(a,b+1)$.\nהוכיחו כי $C(n)\\le4^{n-1}$ לכל $n$ טבעי.',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'compute',
        closed: 'american',
        topic: 'euler_phi',
        topics: ['inclusion_exclusion'],
        points: 4,
        summary:
          'חשבו את $\\bigl|\\{x\\in\\mathbb{N}\\mid x\\le 490,\\ \\gcd(x,7070)=1\\}\\bigr|$.',
        wording: {
          text: 'חשבו את המספר $|\\{x\\in\\mathbb{N}\\mid x\\le490,\\ gcd(x,7070)=1\\}|$\n($gcd$ פירושו מחלק משותף מקסימלי).\n154  164  166  170  173  176  900  1020  1200  1220  1240  1260  2112  2442  2460  4224  4884  8448',
        },
      },
      {
        id: '11',
        number: 11,
        topics: ['function_composition'],
        points: 8,
        summary: '$f,g$ תמורות של $[6]$ מסדר 3.',
        subparts: [
          {
            id: 'א',
            type: 'counterexample',
            topic: 'permutations',
            summary: 'האם ייתכן ש-$f\\circ g$ מסדר 5?',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'permutations',
            summary: 'האם ייתכן ש-$f\\circ g$ מסדר 5 וגם $g\\circ f=f\\circ g$?',
          },
        ],
        wording: {
          text: 'תהיינה $f,g$ תמורות של $[6]$ מסדר 3.',
          parts: [
            { id: 'א', text: 'האם יתכן כי $f\\circ g$ היא מסדר 5?' },
            {
              id: 'ב',
              text: 'האם יתכן כי $f\\circ g$ היא מסדר 5 וגם $g\\circ f=f\\circ g$? ($[6]$ פירושו הקבוצה $\\{1,2,3,4,5,6\\}$).',
            },
          ],
        },
      },
      {
        id: '12',
        number: 12,
        type: 'compute',
        topic: 'asymptotics',
        points: 8,
        summary:
          '$f(n)=\\tfrac{2}{1}+\\tfrac{3}{2}+\\tfrac{4}{3}+\\ldots+\\tfrac{n+1}{n}$. מצאו $k$ ממשי כך ש-$f=\\Theta(n^{k})$.',
        wording: {
          text: 'הפונקציה $f:\\mathbb{N}\\to\\mathbb{R}^+$ מוגדרת ע"י $f(n)=\\frac21+\\frac32+\\frac43+\\dots+\\frac{n+1}{n}$ לכל $n$ טבעי.\nמצאו $k$ ממשי כך ש-$f=\\Theta(g)$ כאשר $g:\\mathbb{N}\\to\\mathbb{R}^+$ מוגדרת ע"י $g(n)=n^k$ לכל $n$ טבעי.',
        },
      },
      {
        id: '13',
        number: 13,
        topics: ['pigeonhole', 'graph_basic'],
        points: 8,
        summary: 'גרף $G=(V,E)$ עם $|V|=8$ ו-$|E|=17$.',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'degree_sequence',
            summary: 'הוכיחו שקיים $v\\in V$ עם $\\deg(v)\\ge 5$.',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'graph_basic',
            summary: 'הוכיחו שב-$G$ קיים משולש.',
          },
        ],
        wording: {
          text: 'נתון גרף $G=(V,E)$ כך ש-$|V|=8$ ו-$|E|=17$.',
          parts: [
            { id: 'א', text: 'הוכיחו כי קיים קודקוד $v\\in V$ כך ש-$\\deg(v)\\ge5$.' },
            {
              id: 'ב',
              text: 'הוכיחו כי בגרף $G$ קיים משולש, כלומר קיימים $v_1,v_2,v_3\\in V$ כך ש-$\\{v_1,v_2\\},\\{v_1,v_3\\},\\{v_2,v_3\\}\\in E$.',
            },
          ],
        },
      },
      {
        id: '14',
        number: 14,
        type: 'compute',
        topic: 'euler_path',
        topics: ['graph_basic'],
        points: 8,
        summary:
          "$Q_3$ גרף הקובייה התלת-ממדית. $G'=(V,E')$ עם $E\\subseteq E'$ שבו קיים מעגל אוילר — מהו המספר המינימלי ומהו המקסימלי של צלעות $G'$? הוכיחו ותנו דוגמה.",
        wording: {
          text: "יהי $Q_3=(V,E)$ גרף הקוביה התלת-מימדית, $V=\\{000,001,010,011,100,101,110,111\\}$.\nיהי $G'=(V,E')$ גרף כך ש-$E\\subset E'$, כלומר קבוצת הקודקודים של $G'$ שווה לקבוצת הקודקודים של $Q_3$, וקבוצת הצלעות של $G'$ מכילה את קבוצת הצלעות של $Q_3$. בנוסף נתון כי ב-$G'$ קיים מעגל אוילר.\nמהו המספר המינימלי ומהו המספר המקסימלי של צלעות שיכול להיות ל-$G'$?\nהוכיחו את תשובתכם והביאו דוגמה מתאימה בכל אחד מהמקרים.",
        },
      },
      {
        id: '15',
        number: 15,
        type: 'counterexample',
        topic: 'matching',
        topics: ['bipartite'],
        points: 8,
        summary:
          'בגרף דו-צדדי $G=(V,E)$ שני הצדדים בעלי אותו מספר איברים וגם $\\deg(v)\\ge 2$ לכל $v\\in V$. האם בהכרח קיים זיווג מושלם?',
        wording: {
          text: 'בגרף דו-צדדי $G=(V,E)$ מתקיים כי הצדדים הם בעלי אותו מספר איברים וגם $\\deg(v)\\ge2$ לכל $v\\in V$.\nהאם ב-$G$ בהכרח קיים זיווג מושלם?',
        },
      },
    ],
  },
  // ════════════════════════════════════════════════════════════════
  //  2021 (תשפ"א) — מועד א'.  (15.07.21).
  //  קורס 80181-2, מורה: ד"ר מוריה סיגרון. 13 שאלות ×8 נק' (מקס' 100), 3 שעות.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2021s_א_I',
    source: '80181_2021_2_1_1',
    year: 2021,
    moed: 'א',
    semester: 'spring',
    date: '15.07.21',
    lecturers: ['ד"ר מוריה סיגרון'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל השאלות',
        points: 104,
        choose: 13,
        from: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13'],
        note: "13 שאלות ×8 נק' — הציון הסופי לא יעלה על 100",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        closed: 'multi',
        topics: ['sets'],
        points: 8,
        summary:
          'נתונות $A=\\{1,2,3\\}$ ו-$B=\\{2,4,6,8\\}$. קבעו לכל טענה עם כמתים האם היא נכונה (ללא הוכחה).',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'propositional_logic',
            summary: '$\\forall x\\in A\\,\\exists y\\in B\\;\\; y=2x$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'propositional_logic',
            summary: '$\\exists x\\in A\\,\\forall y\\in B\\;\\; y=2x$',
          },
          {
            id: 'ג',
            type: 'compute',
            topic: 'propositional_logic',
            summary: '$\\forall y\\in B\\,\\exists x\\in A\\;\\; y=2x$',
          },
          {
            id: 'ד',
            type: 'compute',
            topic: 'propositional_logic',
            summary: '$\\exists y\\in B\\,\\forall x\\in A\\;\\; \\tfrac{y}{x}\\in\\mathbb{Z}$',
          },
        ],
        wording: {
          text: 'יהיו הקבוצות $A=\\{1,2,3\\}$, $B=\\{2,4,6,8\\}$. לכל טענה קבעו בקצרה האם היא נכונה. אין צורך להוכיח או להפריך.',
          parts: [
            { id: 'א', text: '$\\forall x\\in A\\ \\exists y\\in B\\ y=2x$.' },
            { id: 'ב', text: '$\\exists x\\in A\\ \\forall y\\in B\\ y=2x$.' },
            { id: 'ג', text: '$\\forall y\\in B\\ \\exists x\\in A\\ y=2x$.' },
            {
              id: 'ד',
              text: '$\\exists y\\in B\\ \\forall x\\in A\\ \\frac{y}{x}\\in\\mathbb{Z}$.',
            },
          ],
        },
      },
      {
        id: '2',
        number: 2,
        topics: ['function_composition'],
        points: 8,
        summary: 'נתונות $f:A\\to B$ ו-$g:B\\to C$.',
        subparts: [
          {
            id: 'א',
            type: 'counterexample',
            topic: 'injection_surjection',
            summary: 'הפריכו: אם $g\\circ f$ על אז $f$ על.',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'injection_surjection',
            summary: 'הוכיחו: אם $g\\circ f$ על וגם $g$ חח"ע אז $f$ על.',
          },
        ],
        wording: {
          text: 'יהיו $f:A\\to B$, $g:B\\to C$ פונקציות.',
          parts: [
            { id: 'א', text: 'הפריכו: אם $g\\circ f$ על אז $f$ על.' },
            { id: 'ב', text: 'הוכיחו: אם $g\\circ f$ על וגם $g$ חח"ע אז $f$ על.' },
          ],
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'derangement',
        topics: ['permutations'],
        points: 8,
        summary: 'חשבו את מספר התמורות ב-$S_8$ שהן בו-זמנית אי-סדר מלא (derangement) ומסדר 2.',
        wording: {
          text: 'חשבו את מספר התמורות ב-$S_8$ שמקיימות בו זמנית את שני התנאים הבאים: (א) אי-סדר מלא (ב) מסדר 2.',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'permutations_combinations',
        points: 8,
        summary:
          'זוג הורים וארבעת ילדיהם יושבים בשורה. ההורים יושבים זה לצד זה אך לא ליד הבת הבכורה. בכמה אופנים?',
        wording: {
          text: 'זוג הורים וארבעת ילדיהם רוצים לשבת בשורה כך שההורים יושבים זה לצד זה, אבל לא ליד ביתם הבכורה. בכמה אופנים הם יכולים לשבת?',
        },
      },
      {
        id: '5',
        number: 5,
        topics: ['partial_order'],
        points: 8,
        summary:
          '$R$ יחס סדר על $A\\ne\\emptyset$. מגדירים $S$ על $A$: $(a,b)\\in S$ אם' +
          ' ורק אם קיים $c\\in A$ עם $(a,c)\\in R$ וגם $(b,c)\\in R$.',
        subparts: [
          {
            id: 'א',
            points: 3,
            type: 'proof_short',
            topic: 'relations',
            summary: 'הוכיחו כי $S$ רפלקסיבי.',
          },
          {
            id: 'ב',
            points: 2,
            type: 'proof_short',
            topic: 'relations',
            summary: 'הוכיחו כי $S$ סימטרי.',
          },
          {
            id: 'ג',
            points: 3,
            type: 'counterexample',
            topic: 'relations',
            summary: 'הציגו דוגמה שבה $S$ אינו טרנזיטיבי.',
          },
        ],
        wording: {
          text: 'נתון יחס סדר $R$ על קבוצה לא ריקה $A$, כלומר $R$ רפלקסיבי, אנטי-סימטרי וטרנזיטיבי. נגדיר יחס $S$ על $A$ באופן הבא: $(a,b)\\in S$ אם ורק אם יש $c\\in A$ כך שגם $(a,c)\\in R$ וגם $(b,c)\\in R$.',
          parts: [
            { id: 'א', text: 'הוכיחו כי $S$ רפלקסיבי.' },
            { id: 'ב', text: 'הוכיחו כי $S$ סימטרי.' },
            { id: 'ג', text: 'הציגו דוגמה שבה $S$ לא טרנזיטיבי.' },
          ],
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'fourth_problem',
        topics: ['inclusion_exclusion'],
        points: 8,
        summary:
          'מספר הפתרונות השלמים האי-שליליים של $x_1+x_2+x_3=40$ המקיימים $x_1\\ge 5$ וגם $x_2\\le 20$.',
        wording: {
          text: 'מהו מספר הפתרונות בשלמים אי-שליליים של המשוואה $x_1+x_2+x_3=40$, שמקיימים גם $x_1\\ge5$ וגם $x_2\\le20$?',
        },
      },
      {
        id: '7',
        number: 7,
        topics: ['counting_basic'],
        points: 8,
        summary: 'בכד 12 כדורים שונים: 4 כחולים, 3 אדומים, 5 צהובים. מוציאים 6 כדורים בבת אחת.',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'permutations_combinations',
            summary: 'הוצאו בדיוק 2 כדורים מכל צבע.',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'inclusion_exclusion',
            summary: 'הוצאו לפחות כדור כחול אחד, לפחות 2 אדומים ולפחות 2 צהובים.',
          },
        ],
        wording: {
          text: 'בכד 12 כדורים שונים זה מזה. מתוכם: 4 כחולים, 3 אדומים, 5 צהובים. מוציאים בבת אחת 6 כדורים מהכד. חשבו את מספר האפשרויות בהן:',
          parts: [
            { id: 'א', text: 'הוצאו בדיוק 2 כדורים מכל צבע.' },
            {
              id: 'ב',
              text: 'הוצאו לפחות כדור אחד כחול, לפחות 2 כדורים אדומים ולפחות 2 כדורים צהובים.',
            },
          ],
        },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'recurrence',
        points: 8,
        summary:
          'מצאו נוסחת נסיגה ותנאי התחלה למספר הדרכים לרצף לוח $2\\times n$ במרצפות $2\\times 2$, $2\\times 1$ ו-$1\\times 2$ (אין צורך בנוסחה סגורה).',
        wording: {
          text: 'מצאו נוסחה רקורסיבית ותנאי התחלה עבור מספר הדרכים בהן ניתן לרצף לוח שמידותיו $2\\times n$ על ידי מרצפות שגודלן $1\\times2,2\\times2$. אין צורך להגיע לנוסחה כללית.',
        },
      },
      {
        id: '9',
        number: 9,
        points: 8,
        summary: 'שריג $3\\times 7$ של נקודות; כל נקודה נצבעת באדום או בכחול.',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'pigeonhole',
            summary: 'הוכיחו שבשורה העליונה יש לפחות 4 נקודות באותו צבע.',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'pigeonhole',
            summary:
              'הוכיחו שבכל צביעה כזו קיים מלבן שארבעת קודקודיו צבועים באותו צבע (רמז: התבוננו בעמודות של הנקודות שמצאתם בסעיף א).',
          },
        ],
        wording: {
          text: 'נתון שריג בגודל $7\\times3$ מהצורה\n@figure\nצובעים את כל הנקודות באדום ובכחול (כל נקודה צבועה באחד הצבעים).',
          figure: {
            width: 210,
            height: 90,
            label: 'שלוש שורות של שבע נקודות.',
            marks: [
              { kind: 'node', id: 'p00', at: [15, 15], dot: true },
              { kind: 'node', id: 'p01', at: [45, 15], dot: true },
              { kind: 'node', id: 'p02', at: [75, 15], dot: true },
              { kind: 'node', id: 'p03', at: [105, 15], dot: true },
              { kind: 'node', id: 'p04', at: [135, 15], dot: true },
              { kind: 'node', id: 'p05', at: [165, 15], dot: true },
              { kind: 'node', id: 'p06', at: [195, 15], dot: true },
              { kind: 'node', id: 'p10', at: [15, 45], dot: true },
              { kind: 'node', id: 'p11', at: [45, 45], dot: true },
              { kind: 'node', id: 'p12', at: [75, 45], dot: true },
              { kind: 'node', id: 'p13', at: [105, 45], dot: true },
              { kind: 'node', id: 'p14', at: [135, 45], dot: true },
              { kind: 'node', id: 'p15', at: [165, 45], dot: true },
              { kind: 'node', id: 'p16', at: [195, 45], dot: true },
              { kind: 'node', id: 'p20', at: [15, 75], dot: true },
              { kind: 'node', id: 'p21', at: [45, 75], dot: true },
              { kind: 'node', id: 'p22', at: [75, 75], dot: true },
              { kind: 'node', id: 'p23', at: [105, 75], dot: true },
              { kind: 'node', id: 'p24', at: [135, 75], dot: true },
              { kind: 'node', id: 'p25', at: [165, 75], dot: true },
              { kind: 'node', id: 'p26', at: [195, 75], dot: true },
            ],
          },
          parts: [
            { id: 'א', text: 'הוכיחו שבשורה העליונה יש לפחות 4 נקודות שצבועות באותו הצבע.' },
            {
              id: 'ב',
              text: "הוכיחו שבכל צביעה כזאת קיים מלבן שארבעת קודקודיו צבועים באותו הצבע (רמז: ניתן להתבונן על העמודות של הנקודות שמצאתם בסעיף א').",
            },
          ],
        },
      },
      {
        id: '10',
        number: 10,
        topics: ['trees'],
        points: 8,
        summary: '$V=\\{v_1,\\ldots,v_6\\}$ — מנייה של עצים מסומנים על $V$.',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'prufer_sequence',
            summary: 'כמה עצים על $V$ שבהם $v_1$ עלה ו-$\\{v_1,v_2\\}$ צלע?',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'prufer_sequence',
            summary: 'כמה עצים על $V$ שבהם $v_1,v_2,v_3$ הם עלים?',
          },
        ],
        wording: {
          text: 'תהי הקבוצה $V=\\{v_1,\\dots,v_6\\}$.',
          parts: [
            {
              id: 'א',
              text: 'מהו מספר העצים על $V$ שבהם $v_1$ הוא עלה ויש בהם את הצלע $\\{v_1,v_2\\}$?',
            },
            { id: 'ב', text: 'מהו מספר העצים על $V$ שבהם $v_1,v_2,v_3$ הם עלים?' },
          ],
        },
      },
      {
        id: '11',
        number: 11,
        type: 'compute',
        topic: 'asymptotics',
        points: 8,
        summary:
          '$f(n)=\\sum_{i=1}^{n}\\sqrt{i}$. מצאו $a\\in\\mathbb{R}$ כך ש-$f(n)=\\Theta(n^{a})$.',
        wording: {
          text: 'תהי הפונקציה $f(n)=\\sum_{i=1}^n\\sqrt{i}$. מצאו מספר $a\\in\\mathbb{R}$ כך שמתקיים $f(n)=\\Theta(n^a)$.',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'proof_short',
        topic: 'ramsey',
        points: 8,
        summary: 'הוכיחו כי מספר רמזי $R(3,n)$ גדול ממש מ-$n$ לכל $n=2,3,4,\\ldots$',
        wording: { text: 'הוכיחו כי מספר רמזי $R(3,n)$ גדול ממש מ-$n$ לכל $n=2,3,4,\\dots$.' },
      },
      {
        id: '13',
        number: 13,
        type: 'compute',
        topic: 'lattice_paths',
        topics: ['inclusion_exclusion'],
        points: 8,
        summary:
          'בשריג $7\\times 7$ (נקודות $(i,j)$, $0\\le i,j\\le 6$) ו-$D=\\{(1,1),(2,2),(3,3),(4,4),(5,5)\\}$ — כמה מסלולים באורך 12 מ-$(0,0)$ ל-$(6,6)$ אינם עוברים בנקודות $D$?',
        wording: {
          text: 'נתון שריג בגודל $7\\times7$ שנקודותיו הן $\\{(i,j):0\\le i\\le6,0\\le j\\le6\\}$ ונתונה קבוצת הנקודות $D=\\{(1,1),(2,2),(3,3),(4,4),(5,5)\\}$.\nכמה מסלולים באורך 12 יש בשריג המתחילים ב-$(0,0)$ ומסתיימים ב-$(6,6)$, שעוברים מעל או מתחת לנקודות $D$ אבל לא בנקודות $D$?',
        },
      },
    ],
  },
  // ════════════════════════════════════════════════════════════════
  //  2021 (תשפ"א) — מועד ב'.  (05.08.21).
  //  קורס 80181-2, מורה: ד"ר מוריה סיגרון. 13 שאלות ×8 נק' (מקס' 100), 3 שעות.
  //  הערה: עמוד 11 של השאלון חסר בסריקה — שאלה 13 אינה מתועדת כאן.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2021s_ב_I',
    source: '80181_2021_2_2_1',
    year: 2021,
    moed: 'ב',
    semester: 'spring',
    date: '05.08.21',
    lecturers: ['ד"ר מוריה סיגרון'],
    duration_hours: 3,
    total_points: 100,
    verified: false,
    parts: [
      {
        name: 'כל השאלות',
        points: 104,
        choose: 13,
        from: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13'],
        note: "13 שאלות ×8 נק' — הציון הסופי לא יעלה על 100",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'proof_short',
        topic: 'recurrence',
        topics: ['induction'],
        points: 8,
        summary:
          "סדרת פיבונאצ'י $a_{n+2}=a_{n+1}+a_n$, $a_1=a_2=1$. הוכיחו כי $a_{4n}$ מתחלק ב-3 לכל $n\\in\\mathbb{N}$.",
        wording: {
          text: "תהי $a_1,a_2,a_3,\\dots$ סדרת פיבונאצ'י המוגדרת על ידי $a_1=a_2=1$ וכן $a_{n+2}=a_{n+1}+a_n$. הוכיחו כי $a_{4n}$ מתחלק ב-3 לכל $n\\in\\mathbb{N}$.",
        },
      },
      {
        id: '2',
        number: 2,
        type: 'compute',
        closed: 'multi',
        topic: 'cardinality',
        points: 8,
        summary:
          'השלימו $<$, $>$ או $=$ בין העוצמות (ללא נימוק): $|\\mathbb{N}|$ מול $|\\mathbb{Q}|$; $|\\mathbb{R}\\setminus\\mathbb{Q}|$ מול $|(0,1)|$; $|\\{a+b\\sqrt{2}: a,b\\in\\mathbb{Q}\\}|$ מול $|\\{x+\\pi: x\\in\\mathbb{R}\\}|$; $|(\\mathbb{Q}\\cap(0,1))\\times\\mathbb{Q}|$ מול $|((0,1)\\times\\mathbb{Q})\\cap\\mathbb{Q}|$.',
        wording: {
          text: 'השלימו את הרווחים הבאים באמצעות הסימנים $<$, $>$ או $=$ בהתאם לתשובה הנכונה. אין צורך לנמק.\nא) $|\\mathbb{N}|\\ \\_\\_\\_\\ |\\mathbb{Q}|$\nב) $|\\mathbb{R}\\setminus\\mathbb{Q}|\\ \\_\\_\\_\\ |[0,1)|$\nג) $|\\{a+b\\sqrt2:a,b\\in\\mathbb{Q}\\}|\\ \\_\\_\\_\\ |\\{x+\\pi:x\\in\\mathbb{R}\\}|$\nד) $|(\\mathbb{Q}\\cap(0,1))\\times\\mathbb{Q}|\\ \\_\\_\\_\\ |((0,1)\\times\\mathbb{Q})\\cap\\mathbb{Q}|$',
        },
      },
      {
        id: '3',
        number: 3,
        points: 8,
        summary: '$f:A\\to B$ ו-$D\\subset B$.',
        subparts: [
          {
            id: 'א',
            type: 'counterexample',
            topic: 'functions',
            summary: 'הוכיחו או הפריכו: $f\\bigl(f^{-1}(D)\\bigr)\\subseteq D$.',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'functions',
            summary: 'הוכיחו או הפריכו: $f\\bigl(f^{-1}(D)\\bigr)\\supseteq D$.',
          },
        ],
        wording: {
          text: 'תהי $f:A\\to B$ פונקציה ותהי $D\\subset B$.',
          parts: [
            { id: 'א', text: 'הוכיחו או הפריכו: $f(f^{-1}(D))\\subseteq D$.' },
            { id: 'ב', text: 'הוכיחו או הפריכו: $f(f^{-1}(D))\\supseteq D$.' },
          ],
        },
      },
      {
        id: '4',
        number: 4,
        type: 'proof_short',
        topic: 'binomial',
        points: 8,
        summary:
          'יהי $n\\ge 1$. הראו כי $\\displaystyle\\sum_{k=0}^{n}\\binom{n}{k}36^{k/2}\\,125^{(n-k)/3}(-1)^{n-k}=1$.',
        wording: {
          text: 'יהי $n\\ge1$. הראו כי $\\sum_{k=0}^n\\binom{n}{k}36^{\\frac{k}{2}}\\cdot125^{\\frac{n-k}{3}}\\cdot(-1)^{n-k}=1$.',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'inclusion_exclusion',
        topics: ['permutations_combinations'],
        points: 8,
        summary:
          'בכמה דרכים ניתן לסדר את האותיות א,ב,ג,ד,ה,ו,ז,ח כך שאף אחד מהצירופים "אבג" ו-"בגדה" אינו מופיע?',
        wording: {
          text: 'בכמה דרכים שונות ניתן לסדר את האותיות א,ב,ג,ד,ה,ו,ז,ח כך שאף אחד מהצירופים "אבג", "בגדה" אינו מופיע?',
        },
      },
      {
        id: '6',
        number: 6,
        topics: ['permutations_combinations'],
        points: 8,
        summary: 'חלוקת 20 אנשים ל-4 קבוצות כדורסל בנות 5.',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'permutations_combinations',
            summary: 'כשאין הבדל בין הקבוצות (רק מי עם מי).',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'multinomial',
            summary: 'כשכל קבוצה מקבלת חולצה בצבע אחר.',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'בכמה דרכים ניתן לחלק 20 אנשים ל-4 קבוצות כדורסל (בכל קבוצה יש 5 אנשים)? בסעיף זה נרצה לדעת מי נמצא בקבוצה עם מי, אך אין הבדל בין הקבוצות.',
            },
            { id: 'ב', text: 'מה תהיה התשובה במקרה שבו כל קבוצה מקבלת חולצה בצבע אחר?' },
          ],
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        topic: 'permutations_with_repetition',
        points: 8,
        summary:
          'בכמה דרכים לסדר בשורה 7 כדורים לבנים ו-10 כדורים שחורים כך שלא יהיו 2 כדורים לבנים סמוכים?',
        wording: {
          text: 'בכמה דרכים ניתן לסדר בשורה 7 כדורים לבנים ו-10 כדורים שחורים כך שלא יהיו 2 כדורים לבנים סמוכים?',
        },
      },
      {
        id: '8',
        number: 8,
        points: 8,
        summary: 'תת-סדרות מונוטוניות בסדרות של מספרים שונים.',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'erdos_szekeres',
            summary:
              'בסדרה בת 11 מספרים שונים ללא תת-סדרה עולה באורך 6 — מהו $n$ שעבורו מובטחת תת-סדרה יורדת באורך $n$?',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'erdos_szekeres',
            summary:
              'בנו סדרה בת 10 מספרים שונים ללא תת-סדרה עולה באורך 6 וללא תת-סדרה יורדת באורך $n$.',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'נתונה סדרה בת 11 מספרים שונים שאין לה תת סדרה עולה באורך 6. אזי בהכרח קיימת לה תת סדרה יורדת באורך $n$ כאשר $n=$ ___.',
            },
            {
              id: 'ב',
              text: 'מצאו סדרה בת 10 מספרים שונים שאין לה תת סדרה עולה באורך 6, וגם אין לה תת סדרה יורדת באורך $n$ (כאשר $n$ הוא התשובה לסעיף הקודם).',
            },
          ],
        },
      },
      {
        id: '9',
        number: 9,
        topics: ['power_set'],
        points: 8,
        summary: '$A=\\{1,2,3,4\\}$ ו-$R=\\{(X,Y): X,Y\\in P(A),\\ |X|=|Y|\\}$ יחס על $P(A)$.',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'equivalence_relation',
            summary: 'האם $(\\{1,2\\},\\{2,3,4\\})\\in R$?',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'equivalence_relation',
            summary: 'הסבירו מדוע $R$ יחס שקילות ותארו את מחלקת השקילות של $\\{1,2\\}$.',
          },
          {
            id: 'ג',
            type: 'compute',
            topic: 'equivalence_relation',
            summary: 'כמה מחלקות שקילות יש ל-$R$?',
          },
        ],
        wording: {
          text: 'תהי $A=\\{1,2,3,4\\}$. נגדיר יחס $R$ על $P(A)$ (אוסף תת הקבוצות של $A$) על ידי $R=\\{(X,Y):X,Y\\in P(A),|X|=|Y|\\}$. אין צורך לנמק את סעיפים (a),(c).',
          parts: [
            { id: 'א', text: 'האם $(\\{1,2\\},\\{2,3,4\\})\\in R$? כן / לא' },
            {
              id: 'ב',
              text: '$R$ הוא יחס שקילות (אין צורך להוכיח). כתבו בפירוש את מחלקת השקילות של $\\{1,2\\}$.',
            },
            { id: 'ג', text: 'כמה מחלקות שקילות יש ל-$R$?' },
          ],
        },
      },
      {
        id: '10',
        number: 10,
        topics: ['asymptotics'],
        points: 8,
        summary: '$f(n)$ = מספר הדרכים לצבוע $n$ כדורים זהים ב-5 צבעים.',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'fourth_problem',
            summary: 'מצאו נוסחה מפורשת ל-$f(n)$ (ללא נימוק).',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'asymptotics',
            summary: 'מצאו $k\\in\\mathbb{N}$ כך ש-$f(n)=\\Theta(n^{k})$ והוכיחו.',
          },
        ],
        wording: {
          text: 'תהי $f(n)$ מספר הדרכים לצבוע $n$ כדורים זהים ב-5 צבעים.',
          parts: [
            { id: 'א', text: 'מצאו נוסחה מפורשת ל-$f(n)$: $f(n)=$ ___. אין צורך בנימוק.' },
            {
              id: 'ב',
              text: 'מצאו $k\\in\\mathbb{N}$ כך שמתקיים $f(n)=\\Theta(n^k)$: $k=$ ___. הוכיחו בפירוט את תשובתכם.',
            },
          ],
        },
      },
      {
        id: '11',
        number: 11,
        type: 'compute',
        closed: 'multi',
        topic: 'euler_path',
        topics: ['hamilton_path', 'graph_basic'],
        points: 8,
        summary:
          'גרף הקובייה ה-$n$-ממדית $Q_n$: קבעו (ללא נימוק) האם ב-$Q_4$ קיים מעגל אוילר, האם ב-$Q_4$ קיימת מסילת המילטון, והאם קיימים כאלה ב-$Q_5$.',
        wording: {
          text: 'גרף הקוביה ה-$n$-ממדית מסומן $Q_n$. בסעיפים הבאים הקיפו את התשובה הנכונה בעיגול. אין צורך לנמק.\nא) ב-$Q_4$ יש\\אין מעגל אוילר.\nב) ב-$Q_4$ יש\\אין מסילת המילטון.\nג) ב-$Q_5$ יש\\אין מעגל אוילר.\nד) ב-$Q_5$ יש\\אין מסילת המילטון.',
        },
      },
      {
        id: '12',
        number: 12,
        topics: ['permutations_combinations'],
        points: 8,
        summary: 'נתונים $n$ גברים ו-$n$ נשים.',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'permutations_combinations',
            summary: 'בכמה דרכים לשדך אותם ל-$n$ זוגות (רק מי משודך למי)?',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'derangement',
            summary: 'בכמה דרכים, אם לכל גבר יש בדיוק אחות אחת בין הנשים ואסור לשדך אח ואחות?',
          },
        ],
        wording: {
          text: 'נתונים $n$ גברים ו-$n$ נשים.',
          parts: [
            {
              id: 'א',
              text: 'בכמה דרכים ניתן לשדך אותם ל-$n$ זוגות? (סדר הזוגות לא משנה, רק מי משודך למי).',
            },
            {
              id: 'ב',
              text: 'בכמה דרכים ניתן לשדך אותם ל-$n$ זוגות אם ידוע שלכל גברים יש בדיוק אחות אחת בין הנשים, ואסור לשדך אח ואחות?',
            },
          ],
        },
      },
      {
        id: '13',
        number: 13,
        topics: ['pigeonhole'],
        points: 8,
        summary: 'שארית בחלוקה ב-7.',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'pigeonhole',
            summary: 'בין כל 8 טבעיים יש שניים שהפרשם מתחלק ב-7',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'pigeonhole',
            topics: ['divisibility'],
            summary: 'קיים טבעי שבכתיב עשרוני רק הספרות 0 ו-3, המתחלק ב-7',
          },
        ],
        wording: {
          text: '',
          parts: [
            {
              id: 'א',
              text: 'הראו שבין כל 8 מספרים טבעיים נוכל למצוא שניים שהפרשם מתחלק ב-7.',
            },
            {
              id: 'ב',
              text: 'הוכיחו שקיים מספר טבעי שניתן לכתוב בכתיב עשרוני רק על ידי הספרות $0,3$, שמתחלק ב-7 ללא שארית. (רמז: אפשר להשתמש בסעיף הקודם).',
            },
          ],
        },
      },
    ],
  },
  // ════════════════════════════════════════════════════════════════
  //  2022 (תשפ"ב) — מועד ב' סמסטר א'.  (03/03/22).
  //  14 שאלות: 5 פתוחות ×13 נק' (ענו על 4) + 9 רבות-ברירה ×6 נק'.  2.5 שעות.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2022w_ב_I',
    source: '80181_2022_1_2_1',
    year: 2022,
    moed: 'ב',
    semester: 'winter',
    date: '03.03.22',
    lecturers: ["פרופ' אלכסנדר גורביץ'", "פרופ' אורית רז", 'ד"ר נעה ניצן'],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'שאלות פתוחות',
        points: 52,
        choose: 4,
        from: ['2', '4', '6', '8', '10'],
        note: "ענו על 4 מתוך 5 — 13 נק' כל שאלה",
      },
      {
        name: 'שאלות רבות ברירה',
        points: 54,
        choose: 9,
        from: ['1', '3', '5', '7', '9', '11', '12', '13', '14'],
        note: "ענו על כל 9 — 6 נק' כל שאלה, ללא נימוק",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'compute',
        closed: 'american',
        topic: 'asymptotics',
        topics: ['permutations_with_repetition'],
        points: 6,
        summary:
          '$a_n$ = מספר הדרכים לסדר בשורה 3 כדורים כחולים, 3 צהובים ו-$n$ אדומים (כדורים באותו צבע זהים). מהו סדר קצב הגידול הפולינומיאלי של $(a_n)$?',
        wording: {
          text: 'מהו סדר קצב הגידול הפולינומיאלי של הסדרה $(a_n)$ כאשר $a_n$ הוא מספר הדרכים לסדר בשורה 3 כדורים כחולים, 3 כדורים צהובים ו-$n$ כדורים אדומים?\nכדורים באותו צבע נחשבים זהים.\n5  6  7  8  9',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'proof_short',
        topic: 'binomial',
        topics: ['combinatorial_proof'],
        points: 13,
        summary:
          'הוכיחו כי לכל $k,n\\in\\mathbb{N}$ עם $3\\le k\\le n-3$: $\\binom{n-3}{k-3}+3\\binom{n-3}{k-2}+3\\binom{n-3}{k-1}+\\binom{n-3}{k}=\\binom{n}{k}$.',
        wording: {
          text: 'הוכיחו כי לכל $k,n\\in\\mathbb{N}$ כך ש-$3\\le k\\le n-3$ מתקיים $\\binom{n-3}{k-3}+3\\binom{n-3}{k-2}+3\\binom{n-3}{k-1}+\\binom{n-3}{k}=\\binom{n}{k}$',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        closed: 'american',
        topic: 'partial_order',
        points: 6,
        summary:
          '$A=\\{(x,y)\\in\\mathbb{N}\\times\\mathbb{N}\\mid 3\\le x+y\\le 5\\}$ עם הסדר החלקי $((x_1,y_1),(x_2,y_2))\\in R \\iff x_1\\le x_2$ וגם $y_1\\le y_2$. כמה איברים מינימליים יש ב-$A$? (כאשר $0\\notin\\mathbb{N}$)',
        wording: {
          text: 'נתונה הקבוצה $A=\\{(x,y)\\in\\mathbb{N}\\times\\mathbb{N}\\mid3\\le x+y\\le5\\}$, ויחס סדר חלקי $R=\\{((x_1,y_1),(x_2,y_2))\\in A\\times A\\mid x_1\\le x_2\\wedge y_1\\le y_2\\}$ על $A$. כמה איברים מינימליים יש ב-$A$?\nתזכורת: $0\\notin\\mathbb{N}$.\n2  3  4  5  6',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'proof_short',
        topic: 'pigeonhole',
        points: 13,
        summary:
          '$A=\\{1,\\ldots,7\\}$, $B=\\{1,\\ldots,8\\}$ ו-$S\\subseteq A\\times B$ עם $|S|=29$. הוכיחו שקיימים $(x_1,y_1),(x_2,y_2)\\in S$ עם $x_2=x_1$ ו-$y_2=y_1+1$.',
        wording: {
          text: 'נתונות הקבוצות $A=\\{1,2,\\dots,7\\}$ ו-$B=\\{1,2,\\dots,8\\}$. תהי $S\\subseteq A\\times B$ כך ש-$|S|=29$.\nהוכיחו כי קיימים $(x_1,y_1),(x_2,y_2)\\in S$ כך שמתקיים $x_2=x_1$ וגם $y_2=y_1+1$.',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        closed: 'american',
        topic: 'degree_sequence',
        topics: ['connectivity'],
        points: 6,
        summary:
          'גרף קשיר $G=(V,E)$ שבו בדיוק שישה קודקודים מדרגה 3 ולשאר הקודקודים דרגה קטנה מ-3. מהו המספר המקסימלי של קודקודים מדרגה 1?',
        wording: {
          text: 'נתון גרף קשיר $G=(V,E)$ כך שבין קודקודיו יש בדיוק שישה עם דרגה 3 ולשאר קודקודיו הדרגה קטנה מ-3.\nמהו המספר המקסימלי של קודקודים עם דרגה 1 ב-$G$?\n5  6  7  8  9',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'proof_short',
        topic: 'induction',
        topics: ['recurrence'],
        points: 13,
        summary:
          'סדרה $(a_n)_{n=1}^{\\infty}$ עם $a_1=1$ ו-$a_n\\le a_{n+1}\\le 2a_n$ לכל $n$. הוכיחו שניתן להציג כל מספר טבעי כסכום של איברים שונים של הסדרה.',
        wording: {
          text: 'נתונה סדרה $(a_n)_{n=1}^\\infty$ כך ש-$a_1=1$ וגם לכל $n\\in\\mathbb{N}$ מתקיים $a_n\\le a_{n+1}\\le2a_n$.\nהוכיחו כי ניתן להציג כל מספר טבעי כסכום של (אחד או יותר) איברים שונים של הסדרה.',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        closed: 'american',
        topic: 'fourth_problem',
        points: 6,
        summary:
          'מספר הפתרונות השלמים האי-שליליים של $x_1+\\ldots+x_9=7$ המקיימים $x_1+x_2+x_3=3$.',
        wording: {
          text: 'מהו מספר הפתרונות השלמים האי-שליליים של $x_1+\\dots+x_9=7$ שמקיימים $x_1+x_2+x_3=3$?\n630  700  1260  1400  2520',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'proof_short',
        topic: 'ramsey',
        topics: ['graph_coloring'],
        points: 13,
        summary:
          'צלעות $K_9$ צבועות באדום/כחול, וקיימים $u,v,w$ שכל צלע הנוגעת לפחות באחד מהם אדומה. הוכיחו שקיים $K_6$ אדום כולו או $K_3$ כחול כולו.',
        wording: {
          text: 'צלעות הגרף $K_9$ צבועות בשני צבעים - אדום וכחול. נתון כי בגרף יש שלושה קודקודים שונים: $u,v,w$ כך שכל צלע שמכילה לפחות אחד מהם צבועה באדום. הוכיחו כי בתוך הגרף יש תת-גרף $K_6$ שכל צלעותיו אדומות או תת-גרף $K_3$ שכל צלעותיו כחולות.',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'compute',
        closed: 'american',
        topic: 'permutations_combinations',
        points: 6,
        summary: 'בכמה דרכים לחלק כיתה של $2n$ ילדים ל-$n$ זוגות (ללא חשיבות לסדר הזוגות)?',
        wording: {
          text: 'בכמה דרכים ניתן לחלק כיתה שבה $2n$ ילדים ל-$n$ זוגות? (אין חשיבות לסדר בין הזוגות)\n$\\binom{n+1}{2}\\cdot n!$  $\\frac{(2n)!}{2^n\\cdot n!}$  $\\binom{2n}{n}\\cdot\\frac12$  $\\frac{(2n)!}{2^n}$  $\\binom{n+1}{2}\\cdot(n-1)!$',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'proof_short',
        topic: 'cardinality',
        topics: ['functions'],
        points: 13,
        summary:
          'בנו במפורש פונקציה חח"ע ועל מ-$\\{f:\\mathbb{N}\\to\\{0,1\\}\\}$ אל $\\{f:\\mathbb{N}\\to\\{0,1,\\ldots,7\\}\\}$.',
        wording: {
          text: 'בנו במפורש פונקציה חח"ע ועל מ-$\\{f:\\mathbb{N}\\to\\{0,1\\}\\}$ אל $\\{f:\\mathbb{N}\\to\\{0,1,2,3,4,5,6,7\\}\\}$.',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'compute',
        closed: 'american',
        topic: 'inclusion_exclusion',
        points: 6,
        summary:
          'בסקר בקרב 32 סטודנטים כל אחד אוהב לפחות שתיים מהתוספות זיתים/פטריות/אננס; 21 אוהבי זיתים, 22 אוהבי פטריות, 24 אוהבי אננס. כמה אוהבים את כל השלוש?',
        wording: {
          text: 'בסקר שנערך בקבוצה של 32 סטודנטים לגבי העדפותיהם לתוספות על פיצה התברר כי כל סטודנט מהקבוצה אוהב לפחות שתיים מתוך התוספות הבאות: זיתים, פטריות ואננס. בנוסף, מספר אוהבי הזיתים הוא 21, מספר אוהבי הפטריות הוא 22 ומספר אוהבי האננס הוא 24. כמה סטודנטים אוהבים את כל שלוש התוספות?\n1  2  3  4  5',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'counterexample',
        closed: 'american',
        topic: 'functions',
        topics: ['injection_surjection'],
        points: 6,
        summary:
          'נתונות $f:A\\to B$ ו-$S\\subseteq B$. איזו מהטענות על $f(f^{-1}(S))$ ביחס ל-$S$ (תחת הנחות חח"ע/על) אינה נכונה?',
        wording: {
          text: 'נתונה פונקציה $f:A\\to B$ וקבוצה $S\\subseteq B$. איזו מהטענות הבאות לא נכונה?\nאם $f$ חח"ע אז $f(f^{-1}(S))\\subseteq S$\nאם $f$ חח"ע אז $f(f^{-1}(S))\\supseteq S$\nאם $f$ על אז $f(f^{-1}(S))\\subseteq S$\nאם $f$ על אז $f(f^{-1}(S))\\supseteq S$',
        },
      },
      {
        id: '13',
        number: 13,
        type: 'compute',
        closed: 'american',
        topic: 'trees',
        topics: ['degree_sequence'],
        points: 6,
        summary:
          '$G$ עץ על $V=\\{v_1,\\ldots,v_7\\}$. איזו מהסדרות הנתונות יכולה להיות סדרת הדרגות של $G$?',
        wording: {
          text: 'נתון גרף $G=(V,E)$ עם $V=\\{v_1,v_2,\\dots,v_7\\}$. נתון כי $G$ עץ. איזו מהסדרות הבאות יכולה להיות סדרת הדרגות $(\\deg(v_1),\\deg(v_2),\\dots,\\deg(v_7))$?\n$(1,1,3,2,3,1,1)$  $(1,1,3,3,3,3,3)$  $(3,3,3,3,3,3,4)$  $(4,4,0,2,2,2,2)$  $(1,1,3,3,2,2,0)$',
        },
      },
      {
        id: '14',
        number: 14,
        type: 'counterexample',
        closed: 'american',
        topic: 'relations',
        topics: ['functions'],
        points: 6,
        summary:
          '$R=R_f=\\{(a,b)\\in A\\times A\\mid f(a)=b\\}$ עבור $f:A\\to A$ ו-$|A|\\ge 2$. האם נכון ש-$R$ סימטרי גורר $f=\\mathrm{Id}_A$, והאם $R$ טרנזיטיבי גורר $f=\\mathrm{Id}_A$?',
        wording: {
          text: 'נתונה קבוצה $A$ המקיימת $|A|\\ge2$ וכן נתון יחס $R$ על $A$.\nנתון כי $R=R_f$ כאשר $R_f=\\{(a,b)\\in A\\times A\\mid f(a)=b\\}$, עבור פונקציה $f:A\\to A$.\nלהלן שתי טענות על $R$:\nא. אם $R$ סימטרי אז $f=\\mathrm{Id}_A$.\nב. אם $R$ טרנזיטיבי אז $f=\\mathrm{Id}_A$.\nבחרו באחת מהאפשרויות הבאות:\nא נכונה, ב לא נכונה\nא נכונה, ב נכונה\nא לא נכונה, ב נכונה\nא לא נכונה, ב לא נכונה',
        },
      },
    ],
  },
  // ════════════════════════════════════════════════════════════════
  //  2022 (תשפ"ב) — מועד א' סמסטר ב'.  (19/07/22).
  //  12 שאלות: 6 פתוחות ×12 נק' + 6 רבות-ברירה ×5 נק'.  2.5 שעות.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2022s_א_I',
    source: '80181_2022_2_1_1',
    year: 2022,
    moed: 'א',
    semester: 'spring',
    date: '19.07.22',
    lecturers: ["פרופ' אלכסנדר גורביץ'"],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'שאלות פתוחות',
        points: 72,
        choose: 6,
        from: ['2', '4', '6', '8', '10', '12'],
        note: "6 שאלות פתוחות — 12 נק' כל אחת",
      },
      {
        name: 'שאלות רבות ברירה',
        points: 30,
        choose: 6,
        from: ['1', '3', '5', '7', '9', '11'],
        note: "6 שאלות אמריקאיות — 5 נק' כל אחת, ללא נימוק",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'compute',
        closed: 'american',
        topic: 'permutations',
        points: 5,
        summary: '$s$ תמורה של $[20]$ מסדר 72. מהו הסדר של $s^{420}$?',
        wording: {
          text: 'נתונה תמורה $s$ של $[20]$ מסדר 72. מהו הסדר של $s^{420}$?\n3  6  10  12  18  19  20  28  32  47  54  56  60  64  75  98  100  105  120  146  150  196  210  420',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'proof_short',
        topic: 'binomial',
        topics: ['combinatorial_proof'],
        points: 12,
        summary:
          'הוכיחו כי לכל $n\\in\\mathbb{N}$: $\\binom{4n}{1}+\\binom{4n}{3}+\\binom{4n}{5}+\\ldots+\\binom{4n}{2n-1}=16^{\\,n-1/2}$.',
        wording: {
          text: 'הוכיחו כי לכל $n\\in\\mathbb{N}$ מתקיימת הזהות: $\\binom{4n}{1}+\\binom{4n}{3}+\\binom{4n}{5}+\\dots+\\binom{4n}{2n-1}=16^{n-\\frac12}$',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        closed: 'american',
        topic: 'equivalence_relation',
        topics: ['power_set', 'binomial'],
        points: 5,
        summary:
          '$A=P(\\{1,\\ldots,6\\})$ ו-$R=\\{(S,T)\\in A\\times A\\mid |S|=|T|\\}$ יחס שקילות. מהו גודל מחלקת השקילות הגדולה ביותר?',
        wording: {
          text: 'יחס שקילות $R$ על הקבוצה $A=P(\\{1,2,3,4,5,6\\})$ מוגדר באופן הבא: $R=\\{(S,T)\\in A\\times A\\mid|S|=|T|\\}$.\nמהו הגודל של מחלקת השקילות הגדולה ביותר?\nתזכורת: $P(U)$ מסמן את הקבוצה של כל התת-קבוצות של $U$.\n3  6  10  12  18  19  20  28  32  47  54  56  60  64  75  98  100  105  120  146  150  196  210  420',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'proof_short',
        topic: 'pigeonhole',
        topics: ['modular_arithmetic'],
        points: 12,
        summary: 'הוכיחו כי קיים $n\\in\\mathbb{N}$, $n\\le 119$, כך ש-$5^{n}-1$ מתחלק ב-119.',
        wording: {
          text: 'הוכיחו כי קיים $n\\in\\mathbb{N}$, $n\\le119$, כך שהמספר $5^n-1$ מתחלק ב-119.',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        closed: 'american',
        topic: 'counting_basic',
        points: 5,
        summary:
          'כמה מספרים תלת-ספרתיים אפשר להרכיב מהספרות $1,2,3,4,5$ (עם חזרות) כך שמכפלת שלוש הספרות זוגית?',
        wording: {
          text: 'כמה מספרים תלת-ספרתיים ניתן להרכיב מהספרות $1,2,3,4,5$ (מותר להשתמש בכל ספרה יותר מפעם אחת) כך שמכפלת שלושת הספרות של המספר תהיה זוגית?\n3  6  10  12  18  19  20  28  32  47  54  56  60  64  75  98  100  105  120  146  150  196  210  420',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'recurrence',
        points: 12,
        summary:
          'מצאו נוסחת נסיגה ותנאי התחלה למספר המילים באורך $n$ מעל $\\{A,B,C,D\\}$ שבהן לא מופיעים הצירופים $AB,AC,BA,BC,AD,BD$.',
        wording: {
          text: 'מצאו נוסחת נסיגה ותנאי ההתחלה עבור מספר המילים באורך $n$ שניתן להרכיב מהאותיות $A,B,C,D$ כך שלא מופיעים בהן הצירופים $AB$, $BA$, $AC$, $BC$, $AD$, $BD$.',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        closed: 'american',
        topic: 'catalan',
        points: 5,
        summary:
          'קודקודי מעושר קמור ממוספרים $1..10$ לפי הסדר. בכמה שילושים (טריאנגולציות) של המעושר האלכסון $\\{1,5\\}$ הוא צלע של אחד המשולשים?',
        wording: {
          text: 'הקודקודים של מעושר קמור ממוספרים ע"י המספרים מ-1 עד 10 כך שמספרים עוקבים מתאימים לקודקודים סמוכים.\nמהו מספר השילושים של המעושר שבהם האלכסון בין קודקוד 1 לבין קודקוד 5 מהווה צלע של אחד ממשולשי השילוש?\nתזכורת: שילוש של מצולע קמור הוא חלוקתו למשולשים ע"י אלכסוניו אשר לא נחתכים אלא בקודקודי המצולע.\n3  6  10  12  18  19  20  28  32  47  54  56  60  64  75  98  100  105  120  146  150  196  210  420',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'counterexample',
        topic: 'hamilton_path',
        topics: ['degree_sequence'],
        points: 12,
        summary:
          'בגרף יש בדיוק 5 קודקודים מדרגה 3 ולשאר הקודקודים דרגה קטנה מ-3. האם ייתכן שיש בו מעגל המילטון? הוכיחו או תנו דוגמה.',
        wording: {
          text: 'בגרף אחד יש בדיוק 5 קודקודים מדרגה 3, והדרגות של שאר הקודקודים קטנות מ-3.\nהאם יתכן שבגרף זה יש מעגל המילטון? אם כן, הביאו דוגמא לגרף שכזה. אם לא - הוכיחו.',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'compute',
        closed: 'american',
        topic: 'graph_basic',
        topics: ['counting_basic', 'power_set'],
        points: 5,
        summary:
          '$V=\\{S\\subseteq\\{1,\\ldots,7\\}\\mid |S|=2$ או $|S|=4\\}$ ו-$E=\\{\\{S,T\\}\\mid S\\ne T,\\ S\\subseteq T\\}$. חשבו את $|E|$.',
        wording: {
          text: 'הגרף $G=(V,E)$ מוגדר באופן הבא: $V=\\{S\\subseteq\\{1,2,3,4,5,6,7\\}\\mid|S|=2\\text{ or }|S|=4\\}$, $E=\\{\\{S,T\\}\\mid S,T\\in V,\\ S\\ne T,\\ S\\subseteq T\\}$\nחשבו את $|E|$.\n3  6  10  12  18  19  20  28  32  47  54  56  60  64  75  98  100  105  120  146  150  196  210  420',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'counterexample',
        topic: 'matching',
        topics: ['bipartite'],
        points: 12,
        summary:
          'בגרף דו-צדדי קשיר ששני צדדיו שווים בגודלם ומספר צלעותיו שווה למספר קודקודיו — האם בהכרח קיים זיווג מושלם?',
        wording: {
          text: 'בגרף דו-צדדי קשיר מתקיים כי הצדדים הם בעלי אותו מספר של איברים וגם מספר הצלעות שווה למספר הקודקודים.\nהאם בגרף זה בהכרח קיים זיווג מושלם? אם כן, הוכיחו. אם לא - הביאו דוגמא נגדית.',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'compute',
        closed: 'american',
        topic: 'asymptotics',
        topics: ['counting_basic'],
        points: 5,
        summary:
          '$a_n$ = מספר הדרכים להכניס 20 כדורים שונים ל-$n$ תאים שונים כך שבכל שני תאים לא ריקים מספר הכדורים שווה. מהו סדר קצב הגידול הפולינומיאלי של $(a_n)$?',
        wording: {
          text: 'מצאו את הסדר של קצב הגידול הפולינומיאלי עבור $(a_n)$ כאשר $a_n$ הוא מספר הדרכים להכניס 20 כדורים שונים ל-$n$ תאים כך שבכל שני תאים לא ריקים מספר הכדורים יהיה שווה.\n3  6  10  12  18  19  20  28  32  47  54  56  60  64  75  98  100  105  120  146  150  196  210  420',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'proof_short',
        topic: 'cardinality',
        topics: ['functions'],
        points: 12,
        summary: 'בנו במפורש פונקציה חח"ע ועל מ-$\\mathbb{N}\\times(0,1]$ ל-$(0,1]$.',
        wording: { text: 'בנו במפורש פונקציה חח"ע ועל מ-$(0,1]\\times\\mathbb{N}$ ל-$(0,1]$.' },
      },
    ],
  },
  // ════════════════════════════════════════════════════════════════
  //  2022 (תשפ"ב) — מועד ב' סמסטר ב'.  (11/08/22).
  //  12 שאלות: 6 פתוחות ×12 נק' + 6 רבות-ברירה ×5 נק'.  2.5 שעות.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2022s_ב_I',
    source: '80181_2022_2_2_1',
    year: 2022,
    moed: 'ב',
    semester: 'spring',
    date: '11.08.22',
    lecturers: ["פרופ' אלכסנדר גורביץ'"],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'שאלות פתוחות',
        points: 72,
        choose: 6,
        from: ['2', '4', '6', '8', '10', '12'],
        note: "6 שאלות פתוחות — 12 נק' כל אחת",
      },
      {
        name: 'שאלות רבות ברירה',
        points: 30,
        choose: 6,
        from: ['1', '3', '5', '7', '9', '11'],
        note: "6 שאלות אמריקאיות — 5 נק' כל אחת, ללא נימוק",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'compute',
        closed: 'american',
        topic: 'permutations_combinations',
        points: 5,
        summary:
          'בכמה אופנים 5 אנשים (וביניהם אב ובנו) יכולים להסתדר בשורה כך שהאב יעמוד משמאל לבן אך לא לידו?',
        wording: {
          text: 'בכמה אופנים 5 אנשים (וביניהם אבי ובני) יכולים להסתדר בשורה כך שאבי יעמוד משמאל לבני אך לא לידו?\n3  6  12  15  16  18  19  20  21  24  25  28  30  36  42  45  48  55  66  70  72  90  96  132',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'counterexample',
        topic: 'relations',
        points: 12,
        summary:
          'האם היחס $R=\\{(x,y)\\in\\mathbb{N}\\times\\mathbb{N}\\mid x^{2}=y\\}$ רפלקסיבי, סימטרי, אנטי-סימטרי, טרנזיטיבי? הוכיחו או הביאו דוגמאות נגדיות.',
        wording: {
          text: 'האם היחס $R=\\{(x,y)\\in\\mathbb{N}\\times\\mathbb{N}\\mid x^2=y\\}$ על $\\mathbb{N}$ הוא רפלקסיבי, סימטרי, אנטי-סימטרי, טרנזיטיבי?\nהוכיחו את כל התכונות שמתקיימות והביאו דוגמאות נגדיות לכל התכונות שאינן מתקיימות.',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        closed: 'american',
        topic: 'equivalence_relation',
        topics: ['graph_coloring', 'counting_basic'],
        points: 5,
        summary:
          '$C$ = צביעות צלעות מחומש משוכלל ב-3 צבעים ללא שתי צלעות סמוכות באותו צבע; שתי צביעות שקולות אם אפשר לקבל אחת מהשנייה בסיבוב. כמה מחלקות שקילות?',
        wording: {
          text: 'נתון מחומש משוכלל במישור. תהי $C$ קבוצת הצביעות של צלעות המחומש בשלושה צבעים: שחור, לבן, אדום, כך שאין שתי צלעות סמוכות צבועות באותו צבע. נגדיר יחס שקילות $R$ על $C$ באופן הבא: זוג צביעות שייך ל-$R$ אם אפשר לקבל את האחת מהשניה ע"י סיבוב המחומש. כמה מחלקות שקילות יש ב-$C$?\n3  6  12  15  16  18  19  20  21  24  25  28  30  36  42  45  48  55  66  70  72  90  96  132',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'proof_short',
        topic: 'bipartite',
        topics: ['pigeonhole', 'degree_sequence'],
        points: 12,
        summary:
          '$G$ דו-צדדי עם $|V_1|=16$, $|V_2|=19$ ו-$\\deg(v)\\ge 6$ לכל $v\\in V_1$. הוכיחו שקיים $w\\in V_2$ עם $\\deg(w)\\ge 6$.',
        wording: {
          text: 'יהי $G=(V,E)$ גרף דו-צדדי כאשר $V_1,V_2$ הם הצדדים של $G$. נתון כי $|V_1|=16$, $|V_2|=19$ ובנוסף לכל $v\\in V_1$ מתקיים $\\deg(v)\\ge6$. הוכיחו כי קיים $w\\in V_2$ כך ש-$\\deg(w)\\ge6$.',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        closed: 'american',
        topic: 'fourth_problem',
        points: 5,
        summary:
          'בכמה אופנים לסדר 20 כדורים לבנים ו-4 שחורים בשורה כך שבקצוות יהיו כדורים שחורים ובין כל זוג כדורים שחורים מספר זוגי של לבנים, לפחות 4? (כדורים באותו צבע זהים.)',
        wording: {
          text: 'בכמה אופנים ניתן לסדר 20 כדורים לבנים ו-4 כדורים שחורים בשורה כך שבקצוות השורה יהיו כדורים שחורים, וגם בין כל זוג כדורים שחורים יהיה מספר זוגי גדול או שווה ל-4 של כדורים לבנים? כדורים באותו הצבע נחשבים זהים.\n3  6  12  15  16  18  19  20  21  24  25  28  30  36  42  45  48  55  66  70  72  90  96  132',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'recurrence',
        points: 12,
        summary:
          'מצאו נוסחת נסיגה ותנאי התחלה למספר המילים באורך $n$ מעל $\\{A,B,C,D\\}$ שבהן לא מופיעים הצירופים $AC,BA,AB,BB,AA$.',
        wording: {
          text: 'מצאו נוסחת נסיגה ותנאי ההתחלה עבור מספר המילים באורך $n$ שניתן להרכיב מהאותיות $A,B,C,D$ כך שלא מופיעים בהן הצירופים $AC$, $BA$, $AB$, $BB$, $AA$.',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        closed: 'american',
        topic: 'catalan',
        topics: ['lattice_paths'],
        points: 5,
        summary:
          'מספר הסדרות $a_1,\\ldots,a_{12}$ עם $a_k\\in\\{-1,1\\}$, $\\sum_{i=1}^{12}a_i=0$, סכומים חלקיים אי-שליליים, וקיים $1\\le m\\le 11$ עם $\\sum_{i=1}^{m}a_i=0$.',
        wording: {
          text: 'מצאו את מספר הסדרות $a_1,a_2,a_3,a_4,a_5,a_6,a_7,a_8,a_9,a_{10},a_{11},a_{12}$ אשר מקיימות את התנאים הבאים: $a_k\\in\\{-1,1\\}$, $\\sum_{i=1}^k a_i\\ge0$ לכל $1\\le k\\le12$, $\\sum_{i=1}^{12}a_i=0$ ובנוסף קיים $1\\le m\\le11$ כך ש-$\\sum_{i=1}^m a_i=0$.\n3  6  12  15  16  18  19  20  21  24  25  28  30  36  42  45  48  55  66  70  72  90  96  132',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'counterexample',
        topic: 'euler_path',
        topics: ['degree_sequence'],
        points: 12,
        summary:
          "$G=(V,E)$ עם $|E|\\ge|V|=5$. האם בהכרח קיים גרף $G'$ עם $|V'|=|V|$ ו-$|E'|=|E|$ שבו יש מעגל אוילר? הוכיחו או הביאו דוגמה נגדית.",
        wording: {
          text: "יהי $G=(V,E)$ גרף כך ש-$|E|\\ge|V|=5$. האם בהכרח קיים גרף $G'=(V',E')$ בעל אותו מספר קודקודים ואותו מספר הצלעות כמו $G$, כלומר $|V'|=|V|$ וגם $|E'|=|E|$, כך שב-$G'$ יש מעגל אוילר?\nאם כן - הוכיחו. אם לא - הביאו דוגמא לגרף $G$ שעבורו אין $G'$ כנדרש.",
        },
      },
      {
        id: '9',
        number: 9,
        type: 'compute',
        closed: 'american',
        topic: 'connectivity',
        topics: ['graph_basic'],
        points: 5,
        summary: 'מהו המספר המקסימלי של צלעות בגרף לא קשיר בעל 8 קודקודים?',
        wording: {
          text: 'מהו המספר המקסימלי של צלעות שיכול להיות בגרף לא קשיר בעל 8 קודקודים?\n3  6  12  15  16  18  19  20  21  24  25  28  30  36  42  45  48  55  66  70  72  90  96  132',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'proof_short',
        topic: 'ramsey',
        topics: ['graph_coloring'],
        points: 12,
        summary:
          'צלעות $K_{66}$ צבועות ב-4 צבעים (אדום, כחול, צהוב, ירוק). הוכיחו שקיים תת-גרף $K_3$ שכל צלעותיו באותו צבע.',
        wording: {
          text: 'צלעותיו של $K_{66}$ צבועות בארבעה צבעים - אדום, כחול, צהוב וירוק. הוכיחו כי יש לו תת-גרף $K_3$ שכל צלעותיו צבועות באותו צבע.',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'compute',
        closed: 'american',
        topic: 'asymptotics',
        topics: ['counting_basic'],
        points: 5,
        summary:
          '$a_n$ = מספר הדרכים להכניס 20 כדורים שונים ל-$n$ תאים שונים כך שהתא הראשון אינו ריק. מהו סדר קצב הגידול הפולינומיאלי?',
        wording: {
          text: 'מצאו את הסדר של קצב הגידול הפולינומיאלי עבור $(a_n)$ כאשר $a_n$ הוא מספר הדרכים להכניס 20 כדורים שונים ל-$n$ תאים כך שהתא הראשון לא יהיה ריק.\n3  6  12  15  16  18  19  20  21  24  25  28  30  36  42  45  48  55  66  70  72  90  96  132',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'proof_short',
        topic: 'cardinality',
        points: 12,
        summary: 'הוכיחו כי $\\mathbb{N}\\times\\mathbb{N}\\times\\mathbb{N}$ בת מנייה.',
        wording: {
          text: 'הוכיחו כי $\\mathbb{N}\\times\\mathbb{N}\\times\\mathbb{N}$ היא בת מניה.',
        },
      },
    ],
  },
  // ════════════════════════════════════════════════════════════════
  //  2023 (תשפ"ג) — מועד א' סמסטר א'.  (21/02/23).
  //  12 שאלות: 6 פתוחות ×12 נק' + 6 רבות-ברירה ×5 נק'.  2.5 שעות.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2023w_א_I',
    source: '80181_2023_1_1_1',
    year: 2023,
    moed: 'א',
    semester: 'winter',
    date: '21.02.23',
    lecturers: ['ד"ר נעה ניצן', 'ד"ר צור לוריא', "פרופ' אלכסנדר גורביץ'"],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'שאלות פתוחות',
        points: 72,
        choose: 6,
        from: ['2', '4', '6', '8', '10', '12'],
        note: "6 שאלות פתוחות — 12 נק' כל אחת",
      },
      {
        name: 'שאלות רבות ברירה',
        points: 30,
        choose: 6,
        from: ['1', '3', '5', '7', '9', '11'],
        note: "6 שאלות אמריקאיות — 5 נק' כל אחת, ללא נימוק",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'compute',
        closed: 'american',
        topic: 'partial_order',
        points: 5,
        summary:
          'יחס סדר חלקי על $A=\\{1,\\ldots,100\\}$: $R=\\{(a,b)\\mid \\exists k\\in\\mathbb{N}\\cup\\{0\\},\\ b=2^{k}a\\}$. כמה איברים מינימליים יש ב-$A$?',
        wording: {
          text: 'יחס סדר חלקי $R$ על קבוצה $A=\\{1,2,\\dots,100\\}$ מוגדר באופן הבא: $R=\\{(a,b)\\in A\\times A\\mid\\exists k\\in\\mathbb{N}\\cup\\{0\\}\\ b=2^ka\\}$. כמה איברים מינימליים יש ב-$A$?\n4  5  9  10  20  25  49  50  66  70  80  124  130  131  132  216  220  240  420  480  560  640  1280  2400',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'proof_short',
        topic: 'binomial',
        topics: ['combinatorial_proof'],
        points: 12,
        summary:
          'הוכיחו כי לכל $n\\in\\mathbb{N}$: $\\displaystyle\\sum_{k=0}^{n}(2k+1)\\binom{n}{k}=(n+1)2^{n}$.',
        wording: {
          text: 'הוכיחו כי לכל $n\\in\\mathbb{N}$ מתקיימת הזהות: $1\\cdot\\binom{n}{0}+3\\cdot\\binom{n}{1}+5\\cdot\\binom{n}{2}+\\dots+(2n+1)\\binom{n}{n}=(n+1)2^n$',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        closed: 'american',
        topic: 'counting_basic',
        points: 5,
        summary:
          'בכמה אופנים להכניס 5 כדורים שונים ל-5 תאים המסודרים בשורה כך שבתא הראשון יש בדיוק 2 כדורים? אין הגבלה על מספר הכדורים בשאר התאים.',
        wording: {
          text: 'בכמה אופנים ניתן להכניס 5 כדורים שונים ל-5 תאים המסודרים בשורה כך שבתא הראשון יש בדיוק 2 כדורים. אין הגבלה על מספר הכדורים בשאר התאים.\n4  5  9  10  20  25  49  50  66  70  80  124  130  131  132  216  220  240  420  480  560  640  1280  2400',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'proof_short',
        topic: 'pigeonhole',
        points: 12,
        summary:
          'נתונים 52 מספרים שלמים שונים בין 1 ל-101. הוכיחו שניתן לבחור מתוכם $a,b,c$ עם $a+b=c$. (רמז: התבוננו במספר הגדול ביותר מבין המספרים הנתונים.)',
        wording: {
          text: 'נתונים 52 מספרים שלמים שונים זה מזה בין 1 ל-101. הוכיחו כי ניתן לבחור מתוכם שלושה מספרים $a,b,c$ כך ש-$a+b=c$.\nרמז: התבוננו במספר הגדול ביותר מבין המספרים הנתונים.',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        closed: 'american',
        topic: 'fourth_problem',
        topics: ['inclusion_exclusion'],
        points: 5,
        summary: 'כמה מספרים בעלי 4 ספרות אינם מכילים את הספרה 0 וסכום ספרותיהם שווה ל-13?',
        wording: {
          text: 'כמה מספרים בעלי 4 ספרות אינם מכילים את הספרה 0 ומקיימים את התנאי שסכום ספרותיהן שווה ל-13?\n4  5  9  10  20  25  49  50  66  70  80  124  130  131  132  216  220  240  420  480  560  640  1280  2400',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'proof_short',
        topic: 'induction',
        topics: ['counting_basic'],
        points: 12,
        summary:
          '$A$ קבוצת מספרים טבעיים עם $|A|\\ge 2$. הוכיחו באינדוקציה כי $|\\{a+b\\mid a,b\\in A,\\ a\\ne b\\}|\\ge 2|A|-3$.',
        wording: {
          text: 'נתונה קבוצה $A$ של מספרים טבעיים כך ש-$|A|\\ge2$. הוכיחו באינדוקציה כי $|\\{a+b\\mid a,b\\in A,a\\ne b\\}|\\ge2|A|-3$.',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        closed: 'american',
        topic: 'catalan',
        points: 5,
        summary:
          'מהו מספר השילושים (טריאנגולציות) של מתומן קמור שבהם לכל קודקוד קיים משולש של השילוש שאינו מכיל אותו?',
        wording: {
          text: 'מהו מספר השילושים של מתומן קמור שבהם לכל קודקוד של המתומן קיים משולש של השילוש שלא מכיל אותו?\nתזכורת: שילוש של מצולע קמור הוא חלוקתו למשולשים ע"י אלכסוניו אשר לא נחתכים אלא בקודקודי המצולע.\n4  5  9  10  20  25  49  50  66  70  80  124  130  131  132  216  220  240  420  480  560  640  1280  2400',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'counterexample',
        topic: 'degree_sequence',
        points: 12,
        summary:
          'האם קיים גרף בעל עשרה קודקודים שבו דרגת שישה מהם היא 7 ודרגת ארבעת האחרים היא 3? הביאו דוגמה או הוכיחו שלא.',
        wording: {
          text: 'האם קיים גרף בעל עשרה קודקודים כך שלשישה מתוכם הדרגה היא 7 ולשאר ארבעת הקודקודים הדרגה היא 3?\nאם כן, הביאו דוגמא לגרף שכזה. אם לא - הוכיחו.',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'compute',
        closed: 'american',
        topic: 'trees',
        topics: ['connectivity'],
        points: 5,
        summary: 'גרף ללא מעגלים פשוטים עם 100 קודקודים ו-30 רכיבי קשירות — כמה צלעות יש בו?',
        wording: {
          text: 'נתון גרף ללא מעגלים פשוטים שבו יש 100 קודקודים ו-30 רכיבי קשירות. כמה צלעות יש בגרף זה?\n4  5  9  10  20  25  49  50  66  70  80  124  130  131  132  216  220  240  420  480  560  640  1280  2400',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'counterexample',
        topic: 'euler_path',
        topics: ['hamilton_path', 'bipartite'],
        points: 12,
        summary:
          '$U=\\{1,\\ldots,8\\}$, $V_1$ תת-הקבוצות בגודל 4, $V_2$ תת-הקבוצות בגודל 2, ו-$E=\\{\\{A,B\\}\\mid A\\subseteq B$ או $B\\subseteq A\\}$. האם ב-$G$ קיים מעגל אוילר? מעגל המילטון?',
        wording: {
          text: 'נסמן $U=\\{1,2,3,4,5,6,7,8\\}$. הגרף $G=(V,E)$ מוגדר באופן הבא: $V=V_1\\cup V_2$, $V_1=\\{S\\subseteq U\\mid|S|=4\\}$, $V_2=\\{S\\subseteq U\\mid|S|=2\\}$, $E=\\{\\{A,B\\}\\mid A,B\\in V,\\ A\\ne B,\\ A\\subseteq B\\}$\nהאם קיים ב-$G$ מעגל אוילר? האם קיים ב-$G$ מעגל המילטון?',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'compute',
        closed: 'american',
        topic: 'asymptotics',
        topics: ['counting_basic'],
        points: 5,
        summary:
          '$a_n$ = מספר הדרכים להכניס 10 כדורים זהים ל-$n$ תאים כך שאין שני תאים לא ריקים עם אותו מספר כדורים. מהו סדר קצב הגידול הפולינומיאלי?',
        wording: {
          text: 'מהו הסדר של קצב הגידול הפולינומיאלי עבור $(a_n)$ כאשר $a_n$ הוא מספר הדרכים להכניס 10 כדורים זהים ל-$n$ תאים כך שאין שני תאים לא ריקים עם אותו מספר כדורים?\n4  5  9  10  20  25  49  50  66  70  80  124  130  131  132  216  220  240  420  480  560  640  1280  2400',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'proof_short',
        topic: 'matching',
        points: 12,
        summary:
          '20 סוגי עוגיות, 20 עוגיות מכל סוג, מפוזרות באקראי ב-20 מגשים (20 עוגיות בכל מגש). הוכיחו שניתן לבחור עוגייה אחת מכל מגש כך שלא יהיו שתי עוגיות מאותו סוג.',
        wording: {
          text: 'במאפייה אחת הכינו 20 סוגים של עוגיות, מכל סוג - 20 עוגיות. עובד מאפייה פיזר באקראי את כל העוגיות האלה ב-20 מגשים, בכל מגש - 20 עוגיות. הוכיחו כי קונה יכול לבחור עוגיה אחת מכל מגש כך שלא יהיו לו שתי עוגיות מאותו סוג.',
        },
      },
    ],
  },
  // ════════════════════════════════════════════════════════════════
  //  2023 (תשפ"ג) — מועד א' סמסטר ב'.  (26/07/23).
  //  12 שאלות: 6 פתוחות ×12 נק' + 6 רבות-ברירה ×5 נק'.  2.5 שעות.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2023s_א_I',
    source: '80181_2023_2_1_1',
    year: 2023,
    moed: 'א',
    semester: 'spring',
    date: '26.07.23',
    lecturers: ['ד"ר נעה ניצן'],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'שאלות פתוחות',
        points: 72,
        choose: 6,
        from: ['2', '4', '6', '8', '10', '12'],
        note: "6 שאלות פתוחות — 12 נק' כל אחת",
      },
      {
        name: 'שאלות רבות ברירה',
        points: 30,
        choose: 6,
        from: ['1', '3', '5', '7', '9', '11'],
        note: "6 שאלות אמריקאיות — 5 נק' כל אחת, ללא נימוק",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'compute',
        closed: 'american',
        topic: 'partial_order',
        points: 5,
        summary:
          '$C=\\{(x,y)\\in[5]\\times[6]\\mid xy\\ge 7\\}$ עם הסדר החלקי $(x_1,y_1)\\preceq(x_2,y_2)\\iff x_1\\le x_2$ וגם $y_1\\le y_2$. כמה איברים מינימליים יש ב-$C$?',
        wording: {
          text: 'תהי $C=\\{(x,y)\\in[5]\\times[6]\\mid x\\cdot y\\ge7\\}$. נגדיר יחס סדר חלקי $\\preccurlyeq$ על הקבוצה $C$ באופן הבא: $(x_1,y_1)\\preccurlyeq(x_2,y_2)$ אם ורק אם $x_1\\le x_2$ וגם $y_1\\le y_2$.\nכמה איברים מינימליים יש ב-$C$?\n0  1  2  3  4  5  6  7  8  9  10  11  12  13  14  15',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'proof_short',
        topic: 'combinatorial_proof',
        topics: ['binomial', 'graph_basic'],
        points: 12,
        summary:
          'הוכיחו כי לכל $n\\ge 4$: $\\binom{\\binom{n}{2}}{2}=3\\binom{n}{4}+3\\binom{n}{3}$ (רמז: $\\binom{n}{2}$ = מספר הצלעות ב-$K_n$).',
        wording: {
          text: 'הוכיחו כי לכל $4\\le n\\in\\mathbb{N}$ מתקיימת הזהות $\\binom{\\binom{n}{2}}{2}=3\\cdot\\binom{n}{4}+3\\cdot\\binom{n}{3}$.\nרמז (אין חובה להשתמש בו): $\\binom{n}{2}$ הוא מספר הצלעות בגרף השלם $K_n$ על $n$ קודקודים.',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        closed: 'american',
        topic: 'permutations',
        points: 5,
        summary: 'מה מספר התמורות $\\sigma:[8]\\to[8]$ המקיימות $|\\sigma(1)-\\sigma(2)|=1$?',
        wording: {
          text: 'מה מספר התמורות $\\sigma:[8]\\to[8]$ המקיימות $|\\sigma(1)-\\sigma(2)|=1$?\n360  720  1080  1440  1620  1854  2160  2980  3600  4320  5040  7680  8630  8800  9720  10080  12360  13720  14833  16480  20160  32100  40320  80640',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'proof_short',
        topic: 'pigeonhole',
        points: 12,
        summary:
          'נתונים 14 מספרים זוגיים שונים $c_1,\\ldots,c_{14}\\in[92]$. הוכיחו שקיימים 4 אינדקסים שונים $i,j,k,l$ עם $c_i+c_j=c_k+c_l$.',
        wording: {
          text: 'נתונים 14 מספרים זוגיים שונים זה מזה: $c_1,c_2,\\dots,c_{14}\\in[92]$. הוכיחו כי קיימים 4 אינדקסים שונים זה מזה $i,j,k,l\\in[14]$ כך שמתקיים $c_i+c_j=c_k+c_l$.',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        closed: 'american',
        topic: 'fourth_problem',
        points: 5,
        summary:
          "במבחן 10 שאלות, כל אחת שווה 15 נק' ומנוקדת ב-$0,5,10$ או 15. בכמה דרכים שונות אפשר לקבל בדיוק 55 נקודות?",
        wording: {
          text: 'במבחן באנגלית, שבו הציון המקסימלי הוא 150, מופיעות 10 שאלות שונות, כל אחת בשווי זהה של 15 נקודות. יש ארבע אפשרויות לניקוד של כל שאלה: 0, 5, 10 או 15 נקודות. מה מספר הדרכים השונות לקבל בדיוק 55 במבחן?\n1230  8350  11,220  20,960  42,351  52,500  63,460  84,360  102,360  156,740  171,106  202,580  333,554  582,440  1,191,200',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'counterexample',
        topic: 'functions',
        topics: ['injection_surjection'],
        points: 12,
        summary:
          '$f:A\\to B$ על ו-$C_1,C_2\\subseteq B$. הוכיחו או הפריכו: אם $f^{-1}(C_1)=f^{-1}(C_2)$ אז $C_1=C_2$.',
        wording: {
          text: 'תהי $f:A\\to B$ פונקציה, ונתון ש-$f$ על. נתונות קבוצות $C_1,C_2\\subseteq B$. הוכיחו או הפריכו: אם $f^{-1}(C_1)=f^{-1}(C_2)$, אז $C_1=C_2$.',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        closed: 'american',
        topic: 'binomial',
        points: 5,
        summary:
          'מהו המקדם של $x^{5}$ בפיתוח $\\bigl(\\sqrt{x}+\\tfrac{1}{\\sqrt[3]{x}}\\bigr)^{15}$?',
        wording: {
          text: 'קבעו מהו המקדם של $x^5$ בביטוי הבא: $\\left(\\sqrt{x}+\\frac{1}{\\sqrt[3]{x}}\\right)^{15}$\n0  10  15  105  120  210  455  540  1365  3003  4004  5005  6435  32175',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'proof_short',
        topic: 'euler_path',
        topics: ['degree_sequence', 'connectivity'],
        points: 12,
        summary:
          '$G$ קשיר, רגולרי, עם מספר זוגי $n>1$ של קודקודים, וללא מעגל אוילר. בהינתן שהגרף המשלים $\\overline{G}$ קשיר, הוכיחו שב-$\\overline{G}$ יש מעגל אוילר.',
        wording: {
          text: 'נזכיר כי בהינתן גרף $G=(V,E)$, הגרף המשלים $\\overline{G}=(V,\\overline{E})$ הוא הגרף על אותה קבוצת קודקודים שצלעותיו הן בדיוק כל הצלעות שאינן מופיעות ב-$G$.\nיהי $G=(V,E)$ גרף קשיר, רגולרי ובעל מספר זוגי $|V|=n>1$ של קודקודים. נתון בנוסף כי ב-$G$ אין מעגל אוילר.\nבהינתן שהגרף המשלים $\\overline{G}$ קשיר, הוכיחו כי ב-$\\overline{G}$ יש מעגל אוילר.',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'compute',
        closed: 'american',
        topic: 'lattice_paths',
        points: 5,
        summary:
          'כמה הילוכים שריגיים מ-$(0,0)$ ל-$(7,5)$ עוברים דרך $(3,2)$ ואינם עולים מעל הישר $y=x$ ואף לא חותכים אותו (מלבד בנקודת ההתחלה)?',
        wording: {
          text: 'מהו מספר ההילוכים השריגיים מ-$(0,0)$ ל-$(7,5)$ העוברים דרך הנקודה $(3,2)$ וגם אינם עולים מעל או אפילו חותכים את הישר $y=x$ (מלבד בנקודת ההתחלה)?\n8  10  12  14  16  18  20  22  24  25  26  28  32  36  42  48  56  72  120  140  154  250  1485  3960',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'compute',
        topic: 'recurrence',
        points: 12,
        summary:
          '$c_n$ = מספר הדרכים לטפס סולם בן $n$ שלבים בצעדים של 1, 2 או 3 שלבים, כאשר אסור לעלות פעמיים ברציפות שלב אחד. מצאו נוסחת נסיגה כולל מקרי בסיס.',
        wording: {
          text: 'לכל $n$ טבעי נסמן ב-$c_n$ את מספר הדרכים לטפס לראש סולם בעל $n$ שלבים, כאשר בכל צעד מותר לטפס שלב אחד, שני שלבים או שלושה שלבים, וכמו כן, אסור לעלות פעמיים ברציפות שלב אחד בסולם. מצאו נוסחת נסיגה עבור $(c_n)_{n=1}^\\infty$, כולל מקרי הבסיס.',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'compute',
        closed: 'american',
        topic: 'asymptotics',
        topics: ['fourth_problem'],
        points: 5,
        summary:
          '$a_n$ = מספר הדרכים לחלק 20 כדורים זהים ל-$n$ תאים שונים כך שמספר הכדורים בתא הראשון גדול או שווה למספרם בתא השני. מהו סדר קצב הגידול הפולינומיאלי?',
        wording: {
          text: 'מהו הסדר של קצב הגדילה הפולינומיאלית של הסדרה $(a_n)_{n=1}^\\infty$, כאשר $a_n$ הוא מספר הדרכים לחלק 20 כדורים זהים ל-$n$ תאים שונים, כך שמספר הכדורים בתא הראשון גדול או שווה למספר הכדורים בתא השני?\n1  2  3  4  5  6  7  8  9  10  11  12  13  14  15  16  17  18  19  20',
        },
      },
      {
        id: '12',
        number: 12,
        type: 'proof_short',
        topic: 'matching',
        topics: ['bipartite'],
        points: 12,
        summary:
          'בחנות פרחים $n$ לקוחות ו-$n$ עציצים שונים; לכל לקוח רשימה של בדיוק 3 עציצים, וכל עציץ מופיע ברשימות של לכל היותר 3 לקוחות שונים. הוכיחו שניתן למכור לכל לקוח עציץ מרשימתו (אותו עציץ לא נמכר ליותר מלקוח אחד).',
        wording: {
          text: 'בחנות פרחים יש $n$ לקוחות ו-$n$ עציצים שונים. לכל לקוח יש רשימה של בדיוק 3 עציצים, שמתוכם מעוניין לרכוש עציץ אחד. כל עציץ מופיע ברשימות של לכל היותר 3 לקוחות שונים.\nהוכיחו כי ניתן למכור לכל לקוח עציץ המופיע ברשימה שלו. (לא ניתן למכור את אותו העציץ ליותר מלקוח אחד.)',
        },
      },
    ],
  },
  // ════════════════════════════════════════════════════════════════
  //  2023 (תשפ"ג) — מועד ב' סמסטר ב'.  (18/08/23).
  //  12 שאלות: 6 פתוחות ×12 נק' + 6 רבות-ברירה ×5 נק'.  2.5 שעות.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2023s_ב_I',
    source: '80181_2023_2_2_1',
    year: 2023,
    moed: 'ב',
    semester: 'spring',
    date: '18.08.23',
    lecturers: ['ד"ר נעה ניצן'],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'שאלות פתוחות',
        points: 72,
        choose: 6,
        from: ['2', '4', '6', '8', '10', '12'],
        note: "6 שאלות פתוחות — 12 נק' כל אחת",
      },
      {
        name: 'שאלות רבות ברירה',
        points: 30,
        choose: 6,
        from: ['1', '3', '5', '7', '9', '11'],
        note: "6 שאלות אמריקאיות — 5 נק' כל אחת, ללא נימוק",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'compute',
        closed: 'american',
        topic: 'propositional_logic',
        points: 5,
        summary:
          '$p,q$ פסוקים אטומיים. הקיפו את הפסוק היחיד מבין המוצעים ששקול לוגית ל-$p\\wedge(\\lnot q)$.',
        wording: {
          text: 'יהיו $p,q$ פסוקים אטומיים. הקיפו את הפסוק היחיד מבין הבאים ששקול לוגית לפסוק $p\\wedge(\\neg q)$.\n$p$  $\\neg(q\\to p)$  $\\neg(p\\vee q)$  $\\neg(p\\wedge q)$  $\\neg(p\\to q)$  $q\\leftrightarrow(\\neg p)$  $(\\neg p)\\to q$  $(\\neg p)\\vee p$  $p\\vee(p\\to q)$  $(\\neg p)\\to(\\neg q)$  $(\\neg q)\\wedge q$  $(\\neg q)\\to p$',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'proof_short',
        topic: 'binomial',
        topics: ['combinatorial_proof'],
        points: 12,
        summary:
          'הוכיחו כי לכל $m,n\\in\\mathbb{N}$: $\\displaystyle\\sum_{k=1}^{m}\\binom{m}{k}\\binom{n-1}{k-1}=\\binom{n+m-1}{n}$.',
        wording: {
          text: 'הוכיחו כי לכל $m,n\\in\\mathbb{N}$ מתקיימת הזהות הבאה: $\\sum_{k=1}^m\\binom{m}{k}\\cdot\\binom{n-1}{k-1}=\\binom{n+m-1}{n}$.',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        closed: 'american',
        topic: 'counting_basic',
        topics: ['sets'],
        points: 5,
        summary:
          'מהו מספר הזוגות הסדורים $(A,B)$ של קבוצות $A,B\\subseteq[8]$ המקיימות $A\\cup B=[8]$ ו-$|A\\cap B|=2$?',
        wording: {
          text: 'מהו מספר הזוגות הסדורים $(A,B)$ של קבוצות $A,B\\subseteq[8]$ המקיימות $A\\cup B=[8]$ וגם $|A\\cap B|=2$?\n0  12  16  24  32  35  56  64  120  256  784  1792  2268  3584  5376  6561  10206  16384  20412  32768  40824  49152  65536  131,072',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'proof_short',
        topic: 'pigeonhole',
        points: 12,
        summary:
          'באולימפיאדה השתתפו 221 מדינות; אף מדינה לא זכתה ביותר מ-9 מדליות. הוכיחו שיש שתי מדינות שזכו באותו הרכב מדליות (זהב/כסף/ארד).',
        wording: {
          text: 'באולימפיאדה השתתפו 221 מדינות. אף מדינה לא זכתה ביותר מ-9 מדליות. הוכיחו שיש שתי מדינות שזכו באותו הרכב מדליות, כלומר במספר זהה של מדליות זהב, של מדליות כסף ושל מדליות ארד.',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        closed: 'american',
        topic: 'inclusion_exclusion',
        topics: ['permutations_with_repetition'],
        points: 5,
        summary:
          'כמה מילים באורך 9 מעל $\\{A,B,C\\}$ שבהן כל אות מופיעה בדיוק 3 פעמים, $A$ אינה האות הראשונה, $B$ אינה השנייה ו-$C$ אינה השלישית?',
        wording: {
          text: 'מהו מספר המילים באורך 9 המורכבות מהאותיות $A,B,C$, שבהן כל אות מופיעה בדיוק 3 פעמים, וגם האות $A$ אינה האות הראשונה, האות $B$ אינה האות השנייה, וכן האות $C$ אינה האות השלישית?\n20  90  102  120  210  490  540  560  1120  1240  1330  1590  1620  1680  4080  5832  7440  13440  19683  21220  175,616  116,640  256,320  362,880',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'equivalence_relation',
        topics: ['power_set'],
        points: 12,
        summary:
          '$A=P([4])$, $B=[2]$ ו-$E=\\{(S,T)\\in A\\times A\\mid S\\setminus B=T\\setminus B\\}$ יחס שקילות. מצאו קבוצת נציגים הכוללת איבר אחד בדיוק מכל מחלקת שקילות ונמקו.',
        wording: {
          text: 'תהיינה $A=P([4])$ ו-$B=[2]$. נגדיר יחס שקילות $E$ על הקבוצה $A$ באופן הבא: $E=\\{(S,T)\\in A\\times A\\mid S\\setminus B=T\\setminus B\\}$. מצאו קבוצת נציגים ממחלקות השקילות המתקבלות, כלומר, מצאו קבוצה הכוללת איבר אחד בדיוק מכל מחלקת שקילות. נמקו את תשובתכם בקצרה. (אין צורך להוכיח ש-$E$ יחס שקילות.)',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        closed: 'american',
        topic: 'multinomial',
        topics: ['binomial'],
        points: 5,
        summary: 'מהו המקדם של $x^{5}$ בפיתוח $(1-x+2x^{3})^{8}$?',
        wording: {
          text: 'מהו המקדם של $x^5$ בביטוי $(1-x+2x^3)^8$?\n0  1  8  28  40  42  56  70  112  224  256  280  336  392  576  616  1120  1024  1345  1680  2688  3584  4256  5376',
        },
      },
      {
        id: '8',
        number: 8,
        topics: ['bipartite', 'graph_basic'],
        points: 12,
        summary:
          'נתון הגרף $G=([5],E)$ עם 5 קודקודים ו-8 צלעות: כל הזוגות מתוך $\\{1,2,3,4\\}$ (גרף $K_4$), ועוד $\\{3,5\\}$ ו-$\\{4,5\\}$.',
        subparts: [
          {
            id: 'א',
            points: 4,
            type: 'compute',
            topic: 'euler_path',
            summary: 'האם קיימת בגרף מסילת אוילר? הוכיחו.',
          },
          {
            id: 'ב',
            points: 8,
            type: 'counterexample',
            topic: 'bipartite',
            summary:
              'האם ניתן להסיר מ-$G$ שתי צלעות (בלי להסיר קודקודים) כך שיתקבל גרף דו-צדדי? הוכיחו.',
          },
        ],
        wording: {
          text: 'נתון הגרף $G=([5],E)$ הבא שבו יש 5 קודקודים ו-8 צלעות:\n@figure',
          figure: {
            width: 225,
            height: 140,
            label: 'גרף על הקודקודים 1 עד 5 עם הצלעות 12, 13, 14, 23, 24, 34, 35, 45.',
            marks: [
              { kind: 'node', id: '1', at: [40, 30], dot: true },
              { kind: 'node', id: '3', at: [120, 30], dot: true },
              { kind: 'node', id: '2', at: [40, 110], dot: true },
              { kind: 'node', id: '4', at: [120, 110], dot: true },
              { kind: 'node', id: '5', at: [195, 70], dot: true },
              { kind: 'edge', from: '1', to: '2' },
              { kind: 'edge', from: '1', to: '3' },
              { kind: 'edge', from: '1', to: '4' },
              { kind: 'edge', from: '2', to: '3' },
              { kind: 'edge', from: '2', to: '4' },
              { kind: 'edge', from: '3', to: '4' },
              { kind: 'edge', from: '3', to: '5' },
              { kind: 'edge', from: '4', to: '5' },
              { kind: 'text', at: [28, 14], text: '1' },
              { kind: 'text', at: [132, 14], text: '3' },
              { kind: 'text', at: [28, 126], text: '2' },
              { kind: 'text', at: [132, 126], text: '4' },
              { kind: 'text', at: [212, 70], text: '5' },
            ],
          },
          parts: [
            { id: 'א', text: 'האם קיימת בגרף מסילת אוילר? הוכיחו את תשובתכם.' },
            {
              id: 'ב',
              text: 'האם ניתן להסיר מ-$G$ שתי צלעות (בלי להסיר קודקודים) כך שיתקבל גרף דו-צדדי? הוכיחו את תשובתכם.',
            },
          ],
        },
      },
      {
        id: '9',
        number: 9,
        type: 'compute',
        closed: 'american',
        topic: 'lattice_paths',
        points: 5,
        summary:
          'מספר הסדרות $(a_i)_{i=1}^{12}$ עם $a_i^{2}=a_i$, $\\sum_{i=1}^{12}a_i=8$, ו-$\\sum_{i=1}^{k}a_i\\ge \\tfrac{k}{2}$ לכל $k\\in[12]$.',
        wording: {
          text: 'מהו מספר הסדרות $(a_i)_{i=1}^{12}$ המקיימות $a_i^2=a_i$ לכל $i\\in[12]$ וכן $\\sum_{i=1}^{12}a_i=8$, שעבורן לכל $k\\in[12]$ מתקיים $\\sum_{i=1}^k a_i\\ge\\frac{k}{2}$?\n12  20  25  28  32  36  42  75  110  120  132  150  165  175  200  245  272  275  297  305  429  495  550  575',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'compute',
        topic: 'recurrence',
        points: 12,
        summary:
          'מצאו נוסחה מפורשת (לא רקורסיבית) לסדרה $a_0=2$, $a_1=-1$, $a_n=6a_{n-2}-a_{n-1}$ לכל $n\\ge 2$.',
        wording: {
          text: 'מצאו נוסחה מפורשת (לא רקורסיבית) עבור הסדרה $(a_n)_{n=0}^\\infty$ המוגדרת ברקורסיה עלידי $a_0=2$, $a_1=-1$, וכן לכל $n\\ge2$, עלידי $a_n=6a_{n-2}-a_{n-1}$. אין צורך להוכיח את נכונות הנוסחה שמצאתם, אך יש להסביר בקצרה את דרך הפתרון.',
        },
      },
      {
        id: '11',
        number: 11,
        type: 'compute',
        closed: 'american',
        topic: 'trees',
        topics: ['degree_sequence'],
        points: 5,
        summary: '$T$ עץ עם 88 קודקודים שדרגת כל קודקוד בו היא 1 או 3. כמה עלים יש ב-$T$?',
        wording: {
          text: 'יהי $T=(V,E)$ עץ עם 88 קודקודים, ונתון כי דרגת כל קודקוד בו היא 1 או 3. כמה עלים יש ב-$T$?\n12  13  18  19  26  27  32  33  35  39  42  43  44  45  47  50  51  53  55  65  73  74  75  77',
        },
      },
      {
        id: '12',
        number: 12,
        topics: ['graph_coloring'],
        points: 12,
        summary: 'מספרי רמזי וצביעת צלעות $K_{30}$ בשלושה צבעים.',
        subparts: [
          {
            id: 'א',
            points: 3,
            type: 'proof_theorem',
            topic: 'ramsey',
            summary:
              'הגדירו מספר רמזי והיעזרו בחסם $R(m,n)\\le\\binom{m+n-2}{m-1}$ כדי להסיק $R(3,5)\\le 15$.',
          },
          {
            id: 'ב',
            points: 9,
            type: 'proof_short',
            topic: 'ramsey',
            summary:
              'צלעות $K_{30}$ צבועות ב-3 צבעים ולפחות 211 מהן אדומות. הוכיחו שקיים משולש אדום, או משולש כחול, או $K_5$ צהוב כולו. (רמז: הוכיחו שקיים קודקוד שממנו יוצאות לפחות 15 צלעות אדומות.)',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'הגדירו מהו מספר רמזי $R(3,5)$. היעזרו בחסם $R(m,n)\\le\\binom{m+n-2}{m-1}$ שהוכח בהרצאה על מנת להסיק ש-$R(3,5)\\le15$.',
            },
            {
              id: 'ב',
              text: 'צובעים את צלעותיו של $K_{30}$, הגרף השלם על 30 קודקודים, ב-3 צבעים: אדום, כחול וצהוב (כל צלע נצבעת בצבע אחד בדיוק). נתון שיש לפחות 211 צלעות הצבועות באדום. הוכיחו כי קיים בגרף משולש שכל צלעותיו אדומות, או משולש שכל צלעותיו כחולות, או $K_5$ שכל צלעותיו צהובות. רמז: הוכיחו כי קיים בגרף קודקוד שממנו יוצאות לפחות 15 צלעות אדומות.',
            },
          ],
        },
      },
    ],
  },
  // ════════════════════════════════════════════════════════════════
  //  2024 (תשפ"ד) — מועד א' סמסטר א'.  (03/04/24).
  //  10 שאלות: 5 פתוחות ×15 נק' + 5 רבות-ברירה ×6 נק' (מקס' 100).  2 שעות.
  //  ניתן לכתוב "אינני יודע/ת" ולקבל 3 נק' על שאלה (נקודה אחת על סעיף).
  // ════════════════════════════════════════════════════════════════
  {
    code: '2024w_א_I',
    source: '80181_2024_1_1_1',
    year: 2024,
    moed: 'א',
    semester: 'winter',
    date: '03.04.24',
    lecturers: ["פרופ' אלכסנדר גורביץ'", 'ד"ר נעה ניצן', "פרופ' אורית רז"],
    duration_hours: 2,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'שאלות פתוחות',
        points: 75,
        choose: 5,
        from: ['2', '4', '6', '8', '10'],
        note: "5 שאלות פתוחות — 15 נק' כל אחת",
      },
      {
        name: 'שאלות רבות ברירה',
        points: 30,
        choose: 5,
        from: ['1', '3', '5', '7', '9'],
        note: "5 שאלות אמריקאיות — 6 נק' כל אחת",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'compute',
        closed: 'american',
        topic: 'functions',
        topics: ['counting_basic'],
        points: 6,
        summary:
          '$f:[6]\\to[3]$ עם $f(1)=f(2)=f(3)=1$, $f(4)=f(5)=2$, $f(6)=3$. כמה פונקציות $g:[6]\\to[3]$ מקיימות $\\forall x\\ne y\\ (f(x)=f(y)\\Rightarrow g(x)\\ne g(y))$?',
        wording: {
          text: 'הפונקציה $f:[6]\\to[3]$ מוגדרת באופן הבא: $f(1)=f(2)=f(3)=1$, $f(4)=f(5)=2$, $f(6)=3$.\nכמה פונקציות $g:[6]\\to[3]$ מקיימות את התנאי הבא:\n$\\forall x,y\\in[6]\\ \\ (x\\ne y\\wedge f(x)=f(y))\\longrightarrow g(x)\\ne g(y)$\n51  54  56  61  67  81  108  216  312  496  564  622  784  840  1050  1120  1296  1400  3136  5184',
        },
      },
      {
        id: '2',
        number: 2,
        topics: ['function_composition'],
        points: 15,
        summary: '$f:A\\to A$ עם $f\\circ f=f$ ו-$f\\ne \\mathrm{id}_A$. אילו מהטענות נכונות?',
        subparts: [
          {
            id: 'א',
            type: 'counterexample',
            topic: 'injection_surjection',
            summary: 'האם $f$ בהכרח אינה חח"ע?',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'injection_surjection',
            summary: 'האם $f$ בהכרח אינה על?',
          },
        ],
        wording: {
          text: 'תהי $f:A\\to A$ פונקציה כך שמתקיים $f\\ne id_A$ וגם $f\\circ f=f$. אלו מהטענות הבאות נכונות? אם הטענה נכונה, הוכיחו אותה. אם לא, הביאו דוגמא נגדית.',
          parts: [
            { id: 'א', text: '$f$ בהכרח אינה חח"ע.' },
            { id: 'ב', text: '$f$ בהכרח אינה על.' },
          ],
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        closed: 'american',
        topic: 'fourth_problem',
        points: 6,
        summary:
          'בכמה דרכים להכניס 9 כדורים זהים ל-7 מגרות מסודרות זו מעל זו כך שב-3 המגרות העליונות יהיו בסך הכל בדיוק 4 כדורים?',
        wording: {
          text: 'בכמה דרכים ניתן להכניס 9 כדורים זהים ל-7 מגרות המסודרות זו מעל זו כך שב-3 המגרות העליונות יהיו בסך הכל בדיוק 4 כדורים?\n51  54  56  61  67  81  108  216  312  496  564  622  784  840  1050  1120  1296  1400  3136  5184',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'proof_short',
        topic: 'induction',
        points: 15,
        summary:
          'הוכיחו באינדוקציה כי לכל $n$ טבעי: $\\tfrac{1}{2!}+\\tfrac{2}{3!}+\\ldots+\\tfrac{n}{(n+1)!}=1-\\tfrac{1}{(n+1)!}$.',
        wording: {
          text: 'הוכיחו באינדוקציה כי לכל $n$ טבעי מתקיים $\\frac{1}{2!}+\\frac{2}{3!}+\\dots+\\frac{n}{(n+1)!}=1-\\frac{1}{(n+1)!}$.',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        closed: 'american',
        topic: 'inclusion_exclusion',
        points: 6,
        summary:
          'כמה מספרים תלת-ספרתיים מקיימים לפחות אחד מהתנאים: ספרת האחדות מתחלקת ב-3, ספרת העשרות מתחלקת ב-4, ספרת המאות מתחלקת ב-5? (0 מתחלק בכל מספר טבעי.)',
        wording: {
          text: 'כמה מספרים תלת-ספרתיים מקיימים לפחות אחד משלושת התנאים הבאים: ספרת האחדות של המספר מתחלקת ב-3, ספרת העשרות של המספר מתחלקת ב-4, ספרת המאות של המספר מתחלקת ב-5?\nהערה: 0 מתחלק בכל מספר טבעי, עם זאת במספר תלת-ספרתי ספרת המאות לא יכולה להיות 0.\n51  54  56  61  67  81  108  216  312  496  564  622  784  840  1050  1120  1296  1400  3136  5184',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'proof_short',
        topic: 'trees',
        topics: ['degree_sequence', 'pigeonhole'],
        points: 15,
        summary:
          'נתונים שני עצים $G_1=(V,E_1)$ ו-$G_2=(V,E_2)$ על אותה קבוצת קודקודים. הוכיחו שקיים $v\\in V$ עם $\\deg_{G_1}v+\\deg_{G_2}v\\le 3$.',
        wording: {
          text: 'נתונים שני עצים $G_1=(V,E_1)$, $G_2=(V,E_2)$ עם אותה קבוצת הקודקודים $V$. הוכיחו כי קיים $v\\in V$ כך ש-$\\deg_{G_1}v+\\deg_{G_2}v\\le3$.\nהבהרה: $\\deg_{G_1}v$ מסמן את הדרגה של $v$ בגרף $G_1$, ואילו $\\deg_{G_2}v$ מסמן את הדרגה שלו בגרף $G_2$.',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        closed: 'american',
        topic: 'counting_basic',
        points: 6,
        summary:
          'בלוח משבצות $8\\times 8$ — מהו מספר תת-הלוחות המלבניים (כולל הלוח עצמו) המורכבים ממשבצות שלמות?',
        wording: {
          text: 'נתון לוח משבצות $8\\times8$. מהו מספר התת-לוחות המלבניים של הלוח (כולל עצמו) שמורכבים ממשבצות שלמות?\nלדוגמה ללוח משבצות $2\\times2$ יש תשעה תת-לוחות מלבניים:\nארבעה שמכילים משבצת אחת, ארבעה נוספים שמכילים שתי משבצות ועוד אחד שמכיל ארבע משבצות.\n51  54  56  61  67  81  108  216  312  496  564  622  784  840  1050  1120  1296  1400  3136  5184',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'proof_short',
        topic: 'bipartite',
        topics: ['connectivity', 'graph_basic'],
        points: 15,
        summary:
          '$G=(V,E)$ דו-צדדי עם צדדים $V_1,V_2$ שהגרף המשלים שלו אינו קשיר. הוכיחו כי $G$ דו-צדדי שלם.',
        wording: {
          text: 'הגרף המשלים של הגרף $G=(V,E)$ מוגדר כגרף $\\bar G=(V,\\bar E)$, כאשר $\\bar E=\\{\\{u,w\\}\\mid u,w\\in V,u\\ne w,\\{u,w\\}\\notin E\\}$.\nנתון גרף דו-צדדי $G=(V,E)$ כך שהגרף המשלים שלו אינו קשיר.\nהוכיחו כי $G$ הוא גרף דו-צדדי שלם, כלומר לכל $v_1\\in V_1$ ולכל $v_2\\in V_2$ מתקיים $\\{v_1,v_2\\}\\in E$, כאשר $V_1,V_2$ הם הצדדים של הגרף $G$.',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'compute',
        closed: 'american',
        topic: 'erdos_szekeres',
        points: 6,
        summary:
          'בסדרת $N$ מספרים ממשיים שונים ללא תת-סדרה יורדת באורך 6 — מהו ה-$N$ המינימלי המבטיח תת-סדרה עולה באורך 11?',
        wording: {
          text: 'נתונה סדרת מספרים ממשיים שונים באורך $N$ כך שבה אין תת-סדרה יורדת באורך 6.\nמהו הערך של $N$ המינימלי המבטיח שבסדרה זו תהיה תת-סדרה עולה באורך 11?\n51  54  56  61  67  81  108  216  312  496  564  622  784  840  1050  1120  1296  1400  3136  5184',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'counterexample',
        topic: 'ramsey',
        topics: ['graph_coloring'],
        points: 15,
        summary:
          'צלעות $K_6$ צבועות באדום/כחול ויש קודקוד שכל הצלעות שמכילות אותו אדומות. האם בהכרח קיים $K_4$ אדום או $K_3$ כחול? הוכיחו או הביאו דוגמה נגדית.',
        wording: {
          text: 'צלעותיו של הגרף $K_6$ צבועות בשני צבעים - אדום וכחול. נתון כי בגרף זה יש קודקוד כך שכל הצלעות שמכילות אותו צבועות באדום. האם בהכרח קיים בתוכו תת-גרף $K_4$ שצלעותיו אדומות או תת-גרף $K_3$ שצלעותיו כחולות? אם כן - הוכיחו, אם לא - הביאו דוגמה נגדית.',
        },
      },
    ],
  },
  // ════════════════════════════════════════════════════════════════
  //  2024 (תשפ"ד) — מועד ב' סמסטר א'.  (10/05/24).
  //  10 שאלות: 5 פתוחות ×15 נק' + 5 רבות-ברירה ×6 נק' (מקס' 100).  2 שעות.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2024w_ב_I',
    source: '80181_2024_1_2_1',
    year: 2024,
    moed: 'ב',
    semester: 'winter',
    date: '10.05.24',
    lecturers: ["פרופ' אלכסנדר גורביץ'", 'ד"ר נעה ניצן', "פרופ' אורית רז"],
    duration_hours: 2,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'שאלות פתוחות',
        points: 75,
        choose: 5,
        from: ['2', '4', '6', '8', '10'],
        note: "5 שאלות פתוחות — 15 נק' כל אחת",
      },
      {
        name: 'שאלות רבות ברירה',
        points: 30,
        choose: 5,
        from: ['1', '3', '5', '7', '9'],
        note: "5 שאלות אמריקאיות — 6 נק' כל אחת",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'compute',
        closed: 'american',
        topic: 'permutations',
        topics: ['injection_surjection'],
        points: 6,
        summary: 'כמה פונקציות חח"ע $f:[5]\\to[5]$ מקיימות $f(f(i))=i$ לכל $1\\le i\\le 5$?',
        wording: {
          text: 'כמה פונקציות חח"ע $f:[5]\\to[5]$ מקיימות את התנאי ש-$f(f(i))=i$ לכל $1\\le i\\le5$?\n25  26  40  41  56  63  64  70  112  126  140  252  504  600  720  729  752  1200  1440  3367',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'counterexample',
        topic: 'function_composition',
        topics: ['injection_surjection'],
        points: 15,
        summary:
          'נתונה $h:A\\to C$. האם בהכרח קיימות קבוצה $B$, פונקציה על $f:A\\to B$ ופונקציה חח"ע $g:B\\to C$ עם $h=g\\circ f$? הוכיחו או הביאו דוגמה נגדית.',
        wording: {
          text: 'תהי $h:A\\to C$ פונקציה.\nהאם בהכרח קיימת קבוצה $B$, פונקציה על $f:A\\to B$ ופונקציה חח"ע $g:B\\to C$ כך שמתקיים $g\\circ f=h$?\nאם כן, הוכיחו. אם לא, הביאו דוגמא נגדית.',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        closed: 'american',
        topic: 'fourth_problem',
        points: 6,
        summary:
          'מהו מספר הפתרונות בטבעיים של $x_1+x_2+x_3+x_4+x_5=13$ שבהם המכפלה $x_1x_2x_3x_4x_5$ אי-זוגית?',
        wording: {
          text: 'מהו מספר הפתרונות בטבעיים של המשוואה $x_1+x_2+x_3+x_4+x_5=13$ כך שהמכפלה $x_1x_2x_3x_4x_5$ היא מספר אי-זוגי?\n25  26  40  41  56  63  64  70  112  126  140  252  504  600  720  729  752  1200  1440  3367',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'recurrence',
        points: 15,
        summary:
          'מצאו נוסחת נסיגה ותנאי התחלה ל-$a_n$ = מספר המספרים בעלי $n$ ספרות מהספרות $1,\\ldots,6$ שבהם סכום כל שתי ספרות סמוכות אי-זוגי.',
        wording: {
          text: 'מצאו נוסחת נסיגה ואת תנאי ההתחלה עבור הסדרה $a_n$ ($n=1,2,3,\\dots$) כאשר $a_n$ מסמן את כמות המספרים בעלי $n$ ספרות שניתן להרכיב מהספרות $1,2,3,4,5,6$ כך שהסכום של כל שתי ספרות סמוכות יהיה אי-זוגי.',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        closed: 'american',
        topic: 'counting_basic',
        topics: ['sets'],
        points: 6,
        summary:
          'מצאו את מספר תת-הקבוצות $S\\subseteq[12]$ שעבורן $S\\cap\\{2i-1,2i\\}\\ne\\emptyset$ לכל $1\\le i\\le 6$.',
        wording: {
          text: 'מצאו את מספר התתי-קבוצות $S\\subseteq[12]$ שעבורן מתקיים $S\\cap\\{2i-1,2i\\}\\ne\\emptyset$ לכל $1\\le i\\le6$.\n25  26  40  41  56  63  64  70  112  126  140  252  504  600  720  729  752  1200  1440  3367',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'counterexample',
        topic: 'connectivity',
        topics: ['graph_basic'],
        points: 15,
        summary:
          'הביאו דוגמה לגרף קשיר $G=(V,E)$ ושלושה קודקודים $v_0,v_1,v_2$ עם $\\{v_0,v_1\\},\\{v_1,v_2\\}\\in E$, שאין בו מעגל פשוט המכיל את $v_0,v_1,v_2$ ברצף, וכך שלכל $e\\in E$ הגרף $(V,E\\setminus\\{e\\})$ עדיין קשיר.',
        wording: {
          text: "הביאו דוגמא לגרף קשיר $G=(V,E)$ ושלושה קודקודים שונים $v_0,v_1,v_2\\in V$ כך ש-$\\{v_0,v_1\\},\\{v_1,v_2\\}\\in E$, אין מעגל פשוט ב-$V$ שמכיל את $v_0,v_1,v_2$ ברצף וגם לכל $e\\in E$ מתקיים כי הגרף $G'=(V,E\\setminus\\{e\\})$ הוא גם קשיר.",
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        closed: 'american',
        topic: 'counting_basic',
        topics: ['permutations_combinations'],
        points: 6,
        summary:
          '9 נקודות על מעגל; דרך כל זוג מעבירים ישר, ונקודות החיתוך שבתוך המעגל מסומנות באדום (אין 3 ישרים נחתכים בנקודה). מהו מספר הנקודות האדומות?',
        wording: {
          text: 'נתונות 9 נקודות על מעגל. דרך כל זוג נקודות מעבירים ישר. נקודות החיתוך של הישרים הללו אשר נמצאות בתוך המעגל סומנו באדום. הסתבר שאין אף נקודה אדומה שדרכה עוברים יותר משני ישרים. מהו מספר הנקודות האדומות?\nאילו היו נתונות 5 נקודות על מעגל, אז היו 5 נקודות אדומות (שימו לב לכך שהנקודות שבהיקף המעגל אינן נמצאות בתוך המעגל!)\n25  26  40  41  56  63  64  70  112  126  140  252  504  600  720  729  752  1200  1440  3367',
        },
      },
      {
        id: '8',
        number: 8,
        topics: ['hamilton_path', 'degree_sequence'],
        points: 15,
        summary:
          '$G$ דו-צדדי עם צדדים $V_1,V_2$, $\\deg u=3$ לכל $u\\in V_1$ ו-$\\deg w=4$ לכל $w\\in V_2$.',
        subparts: [
          {
            id: 'א',
            type: 'counterexample',
            topic: 'hamilton_path',
            summary: 'האם ייתכן שב-$G$ יש מעגל המילטון?',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'hamilton_path',
            summary: 'האם ייתכן שב-$G$ יש מסילת המילטון?',
          },
          { id: 'ג', type: 'counterexample', topic: 'bipartite', summary: 'האם ייתכן ש-$|V|=12$?' },
        ],
        wording: {
          text: 'נתון גרף דו-צדדי $G=(V,E)$ כאשר $V=V_1\\cup V_2$ ($V_1,V_2$ הם שני צדי הגרף), כך שמתקיים $\\deg u=3$ לכל $u\\in V_1$, $\\deg w=4$ לכל $w\\in V_2$.',
          parts: [
            { id: 'א', text: 'האם יתכן כי ב-$G$ יש מעגל המילטון?' },
            { id: 'ב', text: 'האם יתכן כי ב-$G$ יש מסילת המילטון?' },
            { id: 'ג', text: 'האם יתכן כי $|V|=12$?' },
          ],
        },
      },
      {
        id: '9',
        number: 9,
        type: 'compute',
        closed: 'american',
        topic: 'permutations_combinations',
        points: 6,
        summary:
          'בכמה דרכים לסדר בשורה 7 אנשים, וביניהם אב ובנו, כך שבין האב לבנו יושב בדיוק אדם אחד?',
        wording: {
          text: 'בכמה דרכים ניתן לסדר בשורה 7 אנשים, ביניהם אבי ובני, כך שיש בדיוק בן אדם אחד שיושב בין אבי לבין בני.\n25  26  40  41  56  63  64  70  112  126  140  252  504  600  720  729  752  1200  1440  3367',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'proof_short',
        topic: 'ramsey',
        topics: ['graph_coloring'],
        points: 15,
        summary:
          'צלעות $K_{70}$ צבועות בשלושה צבעים (אדום, כחול, צהוב). הוכיחו שקיים $K_2$ אדום, או $K_5$ כחול כולו, או $K_5$ צהוב כולו.',
        wording: {
          text: 'צלעותיו של הגרף $K_{70}$ צבועות בשלושה צבעים - אדום, כחול וצהוב.\nהוכיחו כי ניתן למצוא בגרף זה $K_2$ שצלעותיו אדומות, או $K_5$ שצלעותיו כחולות, או $K_5$ שצלעותיו צהובות.',
        },
      },
    ],
  },
  // ════════════════════════════════════════════════════════════════
  //  2024 (תשפ"ד) — מועד א' סמסטר ב'.  (21/08/24).
  //  10 שאלות, עונים על 9; 11 נק' לשאלה + נקודת מתנה = 100.  3 שעות.
  //  מבנה: "תשובה קצרה" (נכון/לא נכון או מספר) + מסגרת נימוק.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2024s_א_I',
    source: '80181_2024_2_1_1',
    year: 2024,
    moed: 'א',
    semester: 'spring',
    date: '21.08.24',
    lecturers: ["פרופ' ערן נבו"],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל השאלות',
        points: 99,
        choose: 9,
        from: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
        note: "ענו על 9 מתוך 10 — 11 נק' לשאלה, ועוד נקודת מתנה",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        points: 11,
        summary: '$f:A\\to B$ פונקציה לא הפיכה ו-$C\\subseteq A$.',
        subparts: [
          {
            id: 'א',
            type: 'counterexample',
            topic: 'functions',
            summary: 'האם מתקיים $C\\subseteq f^{-1}(f(C))$?',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'functions',
            summary: 'האם מתקיים $f^{-1}(f(C))\\subseteq C$?',
          },
        ],
        wording: {
          text: 'נכון / לא נכון: תהי $f:A\\to B$ פונקציה לא הפיכה ותהי $C\\subseteq A$.',
          parts: [
            { id: 'א', text: 'האם מתקיים $C\\subseteq f^{-1}(f(C))$?' },
            { id: 'ב', text: 'האם מתקיים $f^{-1}(f(C))\\subseteq C$?' },
          ],
        },
      },
      {
        id: '2',
        number: 2,
        type: 'counterexample',
        topic: 'partial_order',
        topics: ['relations'],
        points: 11,
        summary:
          '$(A,R)$ ו-$(B,S)$ קבוצות סדורות חלקית כאשר $A,B$ זרות. האם $(A\\cup B,\\ R\\cup S)$ בהכרח קבוצה סדורה חלקית?',
        wording: {
          text: 'נכון / לא נכון: תהיינה $(A,R),(B,S)$ קבוצות סדורות חלקית כאשר $A,B$ זרות.\nהאם בהכרח $(A\\cup B,R\\cup S)$ היא קבוצה סדורה חלקית?',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'counting_basic',
        topics: ['permutations_combinations'],
        points: 11,
        summary:
          'על כל אחת מצלעות ריבוע מסומנות 5 נקודות כחולות (לא בקודקודים). כמה משולשים שונים ניתן להרכיב שקודקודיהם בנקודות המסומנות? (משולש הוא 3 קודקודים שאינם על אותו ישר.)',
        wording: {
          text: 'נתון ריבוע במישור. על כל אחת מצלעותיו מסומנות 5 נקודות כחולות שאינן בקודקודי הריבוע.\nכמה משולשים שונים ניתן להרכיב שקודקודיהם בנקודות הכחולות המסומנות?\nהערה: משולש הוא 3 קודקודים שאינם נמצאים על אותו ישר.',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'permutations',
        points: 11,
        summary: '$A=[2k]$. כמה תמורות $f:A\\to A$ קיימות כך שלכל $n\\in A$ זוגי גם $f(n)$ זוגי?',
        wording: {
          text: 'נתבונן בקבוצה $A=[2k]$. כמה תמורות (פונקציות חח"ע ועל) $f:A\\to A$ קיימות כך שלכל $n\\in A$ זוגי גם $f(n)$ זוגי?\nתזכורת: $[2k]=\\{1,2,\\dots,2k\\}$.',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'recurrence',
        points: 11,
        summary:
          '$a_n$ = מספר המילים באורך $n$ מעל $\\{1,2,3,4,5,6,x,y,z\\}$ שאין בהן 2 ספרות צמודות ($x,y,z$ אינן ספרות). מצאו נוסחת נסיגה ותנאי התחלה וחשבו את $a_4$.',
        wording: {
          text: 'נסמן ב-$a_n$ את מספר המילים מאורך $n$ מהאותיות והמספרים $\\{1,2,3,4,5,6,x,y,z\\}$ כך שאין במילה 2 ספרות צמודות?\nהערה: $x,y,z$ אינן ספרות.\nמצאו נוסחת נסיגה ותנאי התחלה לבעיה, וחשבו את $a_4$.',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'permutations_with_repetition',
        topics: ['inclusion_exclusion'],
        points: 11,
        summary:
          'בכמה אופנים לסדר בשורה 7 כדורים — 2 אדומים, 2 כחולים, 2 ורודים וכדור לבן — כך שאין שני כדורים סמוכים באותו צבע? כדורים באותו צבע נחשבים זהים.',
        wording: {
          text: 'בכמה אופנים ניתן לסדר בשורה 7 כדורים, בהם 2 כדורים אדומים, 2 כדורים כחולים, 2 כדורים ורודים וכדור אחד לבן, כך שלא יהיו שני כדורים סמוכים באותו הצבע?\nכדורים באותו הצבע נחשבים זהים.',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'counterexample',
        topic: 'degree_sequence',
        topics: ['pigeonhole'],
        points: 11,
        summary: '$G=(V,E)$ גרף עם $|V|=n\\ge 2$. האם בהכרח יש ב-$G$ שני קודקודים בעלי אותה דרגה?',
        wording: {
          text: 'נכון / לא נכון: יהי $G=(V,E)$ גרף כאשר $|V|=n\\ge2$.\nהאם בהכרח יש ב-$G$ שני קודקודים בעלי אותה דרגה?',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'counterexample',
        topic: 'euler_path',
        topics: ['graph_basic', 'power_set'],
        points: 11,
        summary:
          '$S=[7]$, $V=P(S)$ ו-$E=\\{\\{u,w\\}\\mid u\\cap w=\\emptyset\\}$ (הגרף קשיר: $\\{\\emptyset,v\\}\\in E$ לכל $v$). האם קיימת ב-$G$ מסילת אוילר?',
        wording: {
          text: 'נתונה הקבוצה $S=[7]$, הגרף $G=(V,E)$ מוגדר באופן הבא: $V=\\mathcal{P}(S)$ ו-$E=\\{\\{u,w\\}\\mid u\\cap w=\\emptyset\\}$. שימו לב כי $G$ קשיר כי $\\{\\emptyset,v\\}\\in E$ לכל $v\\in V$.\nהאם קיימת ב-$G$ מסילת אוילר?\nתזכורת: $[7]=\\{1,2,3,4,5,6,7\\}$.',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'counterexample',
        topic: 'matching',
        topics: ['trees'],
        points: 11,
        summary: 'האם בכל עץ עם 10 קודקודים קיים זיווג מושלם?',
        wording: { text: 'נכון / לא נכון: האם בכל עץ עם 10 קודקודים קיים זיווג מושלם?' },
      },
      {
        id: '10',
        number: 10,
        type: 'counterexample',
        topic: 'ramsey',
        topics: ['graph_basic'],
        points: 11,
        summary:
          '$G$ גרף בעל 10 קודקודים ללא משולשים. האם בהכרח בגרף המשלים $\\overline{G}$ יש משולש?',
        wording: {
          text: 'נכון / לא נכון: יהי $G$ גרף בעל 10 קודקודים, שאין בו משולשים (כלומר אין בו $\\triangle$).\nהאם בהכרח בגרף המשלים $\\overline{G}$ יש משולש?',
        },
      },
    ],
  },
  // ════════════════════════════════════════════════════════════════
  //  2024 (תשפ"ד) — מועד ב' סמסטר ב'.  (18/09/24).
  //  10 שאלות, עונים על 9; 11 נק' לשאלה + נקודת מתנה = 100.  3 שעות.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2024s_ב_I',
    source: '80181_2024_2_2_1',
    year: 2024,
    moed: 'ב',
    semester: 'spring',
    date: '18.09.24',
    lecturers: ["פרופ' ערן נבו"],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל השאלות',
        points: 99,
        choose: 9,
        from: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
        note: "ענו על 9 מתוך 10 — 11 נק' לשאלה, ועוד נקודת מתנה",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'counterexample',
        topic: 'functions',
        topics: ['sets'],
        points: 11,
        summary:
          '$f:A\\to B$ פונקציה לא הפיכה ו-$D\\subseteq B$. האם מתקיים $A\\setminus f^{-1}(D)=f^{-1}(B\\setminus D)$?',
        wording: {
          text: 'נכון / לא נכון: תהי $f:A\\to B$ פונקציה לא הפיכה ותהי $D\\subseteq B$.\nהאם מתקיים $A\\setminus f^{-1}(D)=f^{-1}(B\\setminus D)$?',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'counterexample',
        topic: 'partial_order',
        topics: ['relations'],
        points: 11,
        summary:
          '$(A,R)$ ו-$(B,S)$ קבוצות סדורות חלקית כאשר $A,B$ אינן בהכרח זרות. האם $(A\\cup B,\\ R\\cup S)$ בהכרח קבוצה סדורה חלקית?',
        wording: {
          text: 'נכון / לא נכון: תהיינה $(A,R),(B,S)$ קבוצות סדורות חלקית כאשר $A,B$ לא בהכרח זרות.\nהאם בהכרח $(A\\cup B,R\\cup S)$ היא קבוצה סדורה חלקית?',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'multinomial',
        topics: ['binomial'],
        points: 11,
        summary: 'מהו המקדם של $x^{3}$ ב-$(1+x-x^{2})^{7}$?',
        wording: { text: 'מהו המקדם של $x^3$ ב-$(1+x-x^2)^7$?' },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'permutations_combinations',
        points: 11,
        summary:
          'סביב שולחן עגול מסדרים $n$ משלחות שבכל אחת $k$ בובות. בכמה דרכים ניתן לסדר את $nk$ הבובות כך שכל בובות אותה משלחת יושבות ברצף?',
        wording: {
          text: 'בגן של אליס מסדרים סביב שלחן עגול $n$ משלחות שבכל אחת $k$ בובות.\nכמה דרכים יש לסדר את $nk$ הבובות סביב השלחן כך שכל הבובות מאותה משלחת ישבו ברצף?',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'inclusion_exclusion',
        topics: ['counting_basic'],
        points: 11,
        summary:
          '5 קורסים במתמטיקה, 4 במדעי המחשב ו-3 בפיזיקה. בכמה דרכים לבחור 4 קורסים כך שנבחר לפחות קורס אחד מכל מקצוע?',
        wording: {
          text: 'באוניברסיטה מתקיימים 5 קורסים שונים במתמטיקה, 4 קורסים שונים במדעי המחשב ו-3 קורסים שונים בפיזיקה.\nבכמה דרכים ניתן לבחור 4 קורסים מבין המקצועות השונים כך שנבחר לפחות קורס אחד מכל מקצוע?',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'sets',
        topics: ['counting_basic', 'power_set'],
        points: 11,
        summary: 'מה מספר תת-הקבוצות המקסימלי של $[n]$ שאין ביניהן 2 קבוצות זרות?',
        wording: {
          text: 'מה מספר תתי הקבוצות המקסימלי של $[n]$ שאין ביניהן 2 קבוצות זרות?\nתזכורת: $[n]=\\{1,2,\\dots,n\\}$.',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'counterexample',
        topic: 'induction',
        points: 11,
        summary: 'האם לכל $x>0$ ממשי ולכל $n\\in\\mathbb{N}$ מתקיים $(1+x)^{n}\\ge 1+xn$?',
        wording: {
          text: 'נכון/לא נכון: האם לכל $\\mathbb{R}\\ni x>0$ ולכל $n\\in\\mathbb{N}$ מתקיים $(1+x)^n\\ge1+xn$?',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'counterexample',
        topic: 'euler_path',
        topics: ['graph_basic', 'power_set'],
        points: 11,
        summary:
          '$S=[7]$, $V=P(S)$ ו-$E=\\{\\{u,w\\}\\mid u\\cap w=\\emptyset\\}$ (הגרף קשיר: $\\{\\emptyset,v\\}\\in E$ לכל $v$). האם קיים ב-$G$ מעגל אוילר?',
        wording: {
          text: 'נתונה הקבוצה $S=[7]$, הגרף $G=(V,E)$ מוגדר באופן הבא: $V=\\mathcal{P}(S)$ ו-$E=\\{\\{u,w\\}\\mid u\\cap w=\\emptyset\\}$. שימו לב כי $G$ קשיר כי $\\{\\emptyset,v\\}\\in E$ לכל $v\\in V$.\nהאם קיים ב-$G$ מעגל אוילר?\nתזכורת: $[7]=\\{1,2,3,4,5,6,7\\}$.',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'counterexample',
        topic: 'matching',
        topics: ['bipartite'],
        points: 11,
        summary:
          '$G$ דו-צדדי 3-רגולרי עם 100 קודקודים בכל צד. האם קיימת צלע $e$ כך של-$G\\setminus\\{e\\}$ יש שידוך עם 99 צלעות?',
        wording: {
          text: 'נכון / לא נכון: יהי $G$ גרף דו צדדי 3-רגולרי עם 100 קודקודים בכל צד.\nהאם קיימת צלע $e$ ב-$G$ כך שיש ב-$G\\setminus\\{e\\}$ שידוך עם 99 צלעות?',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'counterexample',
        topic: 'ramsey',
        topics: ['graph_coloring'],
        points: 11,
        summary:
          'צלעות $K_{21}$ צבועות באדום, כחול ולבן. האם בהכרח קיים $K_3$ שכל צלעותיו באותו צבע? (כיוון אפשרי: לחשוב תחילה על כחול ולבן כעל צבע אחד.)',
        wording: {
          text: 'נכון / לא נכון: צלעותיו של $K_{21}$ צבועות באדום, כחול ולבן.\nהאם בהכרח קיים תת גרף $K_3$ כך שכל צלעותיו צבועות באותו צבע?\nכיוון אפשרי: ניתן כשלב בראשון לחשוב על כחול ולבן כעל צבע אחד.',
        },
      },
    ],
  },
  // ════════════════════════════════════════════════════════════════
  //  2025 (תשפ"ה) — מועד ב' סמסטר א'.  (13/03/25).
  //  10 שאלות ×10 נק'.  3 שעות.  ניתן לכתוב "אינני יודע/ת" ולקבל נקודות חלקיות.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2025w_ב_I',
    source: '80181_2025_1_2_1',
    year: 2025,
    moed: 'ב',
    semester: 'winter',
    date: '13.03.25',
    lecturers: ['ד"ר נעה ניצן', "פרופ' ערן נבו", "פרופ' אלכסנדר גורביץ'"],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל השאלות',
        points: 100,
        choose: 10,
        from: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
        note: "10 שאלות ×10 נק' — תשובה קצרה + הסבר",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'counterexample',
        topic: 'functions',
        points: 10,
        summary:
          '$f:A\\to A$ ו-$C\\subseteq A$ עם $C\\cap f(C)=\\emptyset$. האם בהכרח $C\\cap f^{-1}(C)=\\emptyset$? הוכיחו או הביאו דוגמה.',
        wording: {
          text: 'תהי $f:A\\to A$ פונקציה, $C\\subseteq A$ כך ש-$C\\cap f(C)=\\emptyset$. האם בהכרח מתקיים $C\\cap f^{-1}(C)=\\emptyset$? אם כן, הוכיחו. אם לא, הביאו דוגמא של $f$ ו-$C$ מתאימות.',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'compute',
        topic: 'functions',
        topics: ['counting_basic'],
        points: 10,
        summary:
          'כמה פונקציות $f:[6]\\to[6]$ מקיימות ש-$f(i)-i$ הוא מספר זוגי לכל $1\\le i\\le 6$?',
        wording: {
          text: 'כמה פונקציות $f:[6]\\to[6]$ מקיימות את התנאי הבא: $f(i)-i$ הוא מספר זוגי לכל $1\\le i\\le6$?',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'proof_short',
        topic: 'planar_graph',
        points: 10,
        summary:
          "$G$ מישורי בעל שיכון שבו כל פאה (כולל החיצונית) היא משולש, ו-$\\{u,w\\}\\notin E$. הוכיחו כי $G'=(V,E\\cup\\{\\{u,w\\}\\})$ אינו מישורי.",
        wording: {
          text: 'יהי $G=(V,E)$ גרף מישורי.\nנתון כי ל-$G$ קיים יצוג מישורי ע"י נקודות וקווים כך שכל אחת מפאותיו (כולל הפאה החיצונית) היא משולש.\nיהיו $u,w\\in V$ כך ש-$\\{u,w\\}\\notin E$. הוכיחו כי הגרף $G\'=(V,E\\cup\\{\\{u,w\\}\\})$ אינו מישורי.',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'recurrence',
        topics: ['counting_basic'],
        points: 10,
        summary:
          'כמה מילים באורך 9 ניתן להרכיב מהאותיות $A,B,C$ כך שלא מופיעים בהן הצירופים $AB,AC,BC$?',
        wording: {
          text: 'כמה מילים באורך 9 ניתן להרכיב מהאותיות $A,B,C$ כך שלא מופיעים בהן הצירופים הבאים: $AB$, $AC$, $BC$.',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'proof_short',
        topic: 'pigeonhole',
        points: 10,
        summary:
          'נתונים 52 מספרים שלמים שונים בין 1 ל-100. הוכיחו שניתן לבחור מתוכם ארבעה מספרים שונים שסכומם 202.',
        wording: {
          text: 'נתונים 52 מספרים שלמים שונים זה מזה בין 1 ל-100.\nהוכיחו כי ניתן לבחור מתוכם ארבעה מספרים שונים שסכומם יהיה שווה ל-202.',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'lattice_paths',
        topics: ['catalan'],
        points: 10,
        summary:
          'מספר הסדרות $a_1,\\ldots,a_{16}$ עם $a_i\\in\\{0,1\\}$, $\\sum_{i=1}^{16}a_i=9$, $\\sum_{i=1}^{8}a_i=4$, ו-$\\sum_{i=1}^{k}a_i\\ge k/2$ לכל $1\\le k\\le 16$.',
        wording: {
          text: 'מצאו את מספר הסדרות $a_1,a_2,\\dots,a_{16}$ אשר מקיימות את כל התנאים הבאים:\n$a_i\\in\\{0,1\\}$ לכל $1\\le i\\le16$, $\\sum_{i=1}^{16}a_i=9$, $\\sum_{i=1}^8a_i=4$, $\\sum_{i=1}^ka_i\\ge k/2$ לכל $1\\le k\\le16$.',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'proof_short',
        topic: 'euler_path',
        topics: ['degree_sequence'],
        points: 10,
        summary:
          '$G=(V,E)$ גרף $d$-רגולרי עם $|V|$ אי-זוגי. הוכיחו שלפחות באחד מהגרפים $G$ ו-$\\overline{G}$ קיים מעגל אוילר.',
        wording: {
          text: 'הגרף המשלים של הגרף $G=(V,E)$ מוגדר כגרף $\\bar G=(V,\\bar E)$, כאשר $\\bar E=\\{\\{u,w\\}\\mid u,w\\in V,u\\ne w,\\{u,w\\}\\notin E\\}$.\nנתון גרף $d$-רגולרי $G=(V,E)$ כך ש-$|V|$ הנו אי-זוגי. הוכיחו כי בלפחות אחד מתוך הגרפים $G$ ו-$\\bar G$ קיים מעגל אוילר.',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'counting_basic',
        topics: ['inclusion_exclusion'],
        points: 10,
        summary:
          'כמה מספרים בעלי 3 ספרות שונות ניתן להרכיב מהספרות $1,\\ldots,7$ כך שמכפלת ספרותיהן זוגית?',
        wording: {
          text: 'כמה מספרים בעלי 3 ספרות שונות ניתן להרכיב מהספרות $1,2,3,4,5,6,7$ כך שמכפלת ספרותיהן תהיה זוגית?',
        },
      },
      {
        id: '9',
        number: 9,
        type: 'compute',
        topic: 'recurrence',
        points: 10,
        summary:
          'מצאו נוסחת נסיגה ותנאי התחלה ל-$a_n$ = מספר הריצופים של מלבן $2\\times n$ במרצפות $1\\times 2$ (במאונך או במאוזן, ללא חפיפה).',
        wording: {
          text: 'מצאו נוסחת נסיגה ותנאי ההתחלה עבור הסדרה $a_n$ כאשר $a_n$ מסמן את מספר הריצופים של המלבן בגודל $2\\times n$ על ידי מרצפות בצורת מלבן בגודל $2\\times1$. המרצפות אמורות לכסות את כל המלבן ללא חפיפה. ניתן לשים כל מרצפת במאונך או במאוזן.',
        },
      },
      {
        id: '10',
        number: 10,
        type: 'counterexample',
        topic: 'matching',
        topics: ['bipartite', 'degree_sequence'],
        points: 10,
        summary:
          '$G$ דו-צדדי קשיר עם $|V_1|=|V_2|$ וכל שני קודקודים שונים ב-$V_1$ בעלי דרגות שונות. האם בהכרח קיים ב-$G$ זיווג מושלם?',
        wording: {
          text: 'יהי $G=(V,E)$ גרף דו-צדדי קשיר כאשר $V_1,V_2$ הם שני צדי הגרף.\nנתון כי $|V_1|=|V_2|$ וגם לכל $u,w\\in V_1$, $u\\ne w$, מתקיים $\\deg u\\ne\\deg w$.\nהאם בהכרח ב-$G$ קיים זיווג מושלם? אם כן, הוכיחו. אם לא, הביאו דוגמא של $G$ מתאים.',
        },
      },
    ],
  },
  // ════════════════════════════════════════════════════════════════
  //  2025 (תשפ"ה) — מועד א' סמסטר ב'.  (29/07/25).
  //  9 שאלות, עונים על 8; 13 נק' לשאלה (מקס' 100).  3 שעות.
  //  מבנה: מסגרת "תשובה קצרה" + מסגרת הסבר.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2025s_א_I',
    source: '80181_2025_2_1_1',
    year: 2025,
    moed: 'א',
    semester: 'spring',
    date: '29.07.25',
    lecturers: ['ד"ר יובל פלד'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל השאלות',
        points: 104,
        choose: 8,
        from: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
        note: "ענו על 8 מתוך 9 — 13 נק' לשאלה, מקסימום 100",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        type: 'counterexample',
        topic: 'functions',
        topics: ['sets'],
        points: 13,
        summary:
          '$f:A\\to B$ ו-$C,D\\subseteq B$. נכון/לא נכון: $f^{-1}(D\\setminus C)=f^{-1}(D)\\setminus f^{-1}(C)$.',
        wording: {
          text: 'תהי $f:A\\to B$ פונקציה ו-$C,D\\subseteq B$. נכון / לא נכון: $f^{-1}(D\\setminus C)=f^{-1}(D)\\setminus f^{-1}(C)$.',
        },
      },
      {
        id: '2',
        number: 2,
        type: 'compute',
        topic: 'partial_order',
        topics: ['relations'],
        points: 13,
        summary:
          "$R=\\{((a,b),(a',b'))\\mid a\\le a'\\ \\wedge\\ b\\le 2b'\\}$ יחס על $A=\\mathbb{N}^2$. האם $R$ יחס סדר חלקי?",
        wording: {
          text: "יהי $R=\\{((a,b),(a',b'))\\mid a\\le a'\\wedge b\\le2b'\\}$ יחס על הקבוצה $A=\\mathbb{N}^2$.\nהאם $R$ יחס סדר חלקי?",
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'permutations',
        topics: ['injection_surjection'],
        points: 13,
        summary:
          'יהי $1\\le k<n$. כמה פונקציות חד-חד-ערכיות $f:[n]\\to[n]$ מקיימות $f^{-1}([k])=[k]$?',
        wording: {
          text: 'יהיו $1\\le k<n$. כמה פונקציות חד-חד ערכיות $f:[n]\\to[n]$ מקיימות $f^{-1}([k])=[k]$?',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'binomial',
        topics: ['counting_basic', 'functions'],
        points: 13,
        summary:
          '$a$ = מספר הפונקציות $f:[n]\\to[3]$ שבהן $|f^{-1}(\\{1\\})|$ זוגי, $b$ = אותו דבר עבור אי-זוגי. חשבו את $a-b$.',
        wording: {
          text: 'נסמן ב-$a$ את מספר הפונקציות $f:[n]\\to[3]$ בהן הקבוצה $f^{-1}(\\{1\\})$ היא בגודל זוגי, ונסמן ב-$b$ את מספר הפונקציות $f:[n]\\to[3]$ בהן הקבוצה $f^{-1}(\\{1\\})$ היא בגודל אי-זוגי.\nחשבו את $a-b$.',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'inclusion_exclusion',
        topics: ['fourth_problem'],
        points: 13,
        summary: 'כמה פתרונות בשלמים אי-שליליים יש ל-$x_1+x_2+x_3+x_4=8$ שבהם $x_1>3$ או $x_2>3$?',
        wording: {
          text: 'כמה פתרונות בשלמים אי-שליליים יש למשוואה $x_1+x_2+x_3+x_4=8$ בהם $x_1>3$ או $x_2>3$?',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'recurrence',
        points: 13,
        summary:
          '$a_n$ = מספר הסדרות באורך $n$ מהמספרים $1,\\ldots,5$ ללא שני מספרים זוגיים צמודים. מצאו נוסחת נסיגה ותנאי התחלה.',
        wording: {
          text: 'יהי $a_n$ מספר הסדרות באורך $n$ המורכבות מהמספרים $1,2,3,4,5$ ללא שני מספרים זוגיים צמודים. מצאו נוסחת נסיגה ותנאי התחלה לסדרה $a_n$.',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'compute',
        topic: 'lattice_paths',
        topics: ['catalan'],
        points: 13,
        summary:
          'כמה סדרות $(a_1,\\ldots,a_{10})$ מעל $\\{-1,1\\}$ מקיימות $a_1+\\ldots+a_i\\ge 0$ לכל $i\\in[10]$ וגם $a_1+\\ldots+a_{10}=2$?',
        wording: {
          text: 'כמה סדרות $(a_1,\\dots,a_{10})$ המורכבות מהמספרים $-1,1$ מקיימות את כל התנאים הבאים:\n(א) $a_1+\\dots+a_i\\ge0$ לכל $i\\in[10]$,\n(ב) $a_1+\\dots+a_{10}=2$.',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'cardinality',
        points: 13,
        summary: 'האם הקבוצה $\\mathbb{Z}\\times\\{0,1\\}$ בת-מנייה?',
        wording: { text: 'האם הקבוצה $\\mathbb{Z}\\times\\{0,1\\}$ בת-מניה?' },
      },
      {
        id: '9',
        number: 9,
        type: 'counterexample',
        topic: 'planar_graph',
        topics: ['degree_sequence'],
        points: 13,
        summary: 'האם קיים גרף סופי מישורי שבו כל קודקוד הוא בדרגה 4 וכל פאה היא מרובע?',
        wording: { text: 'האם קיים גרף סופי מישורי שבו כל קודקוד הוא בדרגה 4 וכל פאה היא מרובע?' },
      },
    ],
  },
  // ════════════════════════════════════════════════════════════════
  //  2025 (תשפ"ה) — מועד ב' סמסטר ב'.  (20/08/25).
  //  9 שאלות, עונים על 8; 13 נק' לשאלה (מקס' 100).  3 שעות.
  //  זהו המועד האחרון במאגר — הפורמט שלו הוא EXAM_FORMAT בקובץ config.ts.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2025s_ב_I',
    source: '80181_2025_2_2_1',
    year: 2025,
    moed: 'ב',
    semester: 'spring',
    date: '20.08.25',
    lecturers: ['ד"ר יובל פלד'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל השאלות',
        points: 104,
        choose: 8,
        from: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
        note: "ענו על 8 מתוך 9 — 13 נק' לשאלה, מקסימום 100",
      },
    ],
    questions: [
      {
        id: '1',
        number: 1,
        topics: ['function_composition'],
        points: 13,
        summary: '$f:A\\to B$ ו-$g:B\\to A$ מקיימות $f\\circ g=I_B$.',
        subparts: [
          {
            id: 'א',
            type: 'counterexample',
            topic: 'injection_surjection',
            summary: 'האם $f$ על?',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'injection_surjection',
            summary: 'האם $g$ על?',
          },
        ],
        wording: {
          text: 'יהיו $f:A\\to B$ ו-$g:B\\to A$ פונקציות המקיימות $f\\circ g=I_B$. נכון / לא נכון: (ענו על שני הסעיפים)',
          parts: [
            { id: 'א', text: '$f$ היא על.' },
            { id: 'ב', text: '$g$ היא על.' },
          ],
        },
      },
      {
        id: '2',
        number: 2,
        type: 'compute',
        topic: 'partial_order',
        topics: ['power_set'],
        points: 13,
        summary:
          '$R$ יחס סדר חלקי על $A=P([7])$: $(B,C)\\in R$ אם $B=C$ או שלכל $x\\in B$ קיים $y\\in C$ עם $x<y$. כמה איברים מקסימליים יש ב-$(A,R)$?',
        wording: {
          text: 'יהי $R$ יחס סדר חלקי על הקבוצה $A=P([7])$ המוגדר על ידי $(B,C)\\in R$ אם $B=C$ או שלכל $x\\in B$ קיים $y\\in C$ כך ש: $x<y$.\nכמה איברים מקסימליים יש בקס"ח $(A,R)$? (אין צורך להוכיח שזה אכן קס"ח).',
        },
      },
      {
        id: '3',
        number: 3,
        type: 'compute',
        topic: 'inclusion_exclusion',
        topics: ['functions', 'counting_basic'],
        points: 13,
        summary:
          'יהי $n\\in\\mathbb{N}$. כמה פונקציות $f:[n]\\to[5]$ מקיימות שגודל התמונה של $f$ הוא 3?',
        wording: {
          text: 'יהי $n\\in\\mathbb{N}$. כמה פונקציות $f:[n]\\to[5]$ מקיימות שגודל התמונה של $f$ הוא 3?',
        },
      },
      {
        id: '4',
        number: 4,
        type: 'compute',
        topic: 'multinomial',
        topics: ['counting_basic'],
        points: 13,
        summary:
          '30 כדורים ממוספרים $1,\\ldots,30$. בכמה דרכים לשים אותם ב-6 מגירות כך שבכל מגירה 5 כדורים, אך לא יותר מ-2 כדורים בעלי מספר חד-ספרתי?',
        wording: {
          text: 'בסל יש 30 כדורים הממוספרים $1,\\dots,30$. בכמה דרכים ניתן לשים אותם ב-6 מגירות כך שבכל מגירה יהיו 5 כדורים, אך לא יותר מ-2 כדורים בעלי מספר חד ספרתי?',
        },
      },
      {
        id: '5',
        number: 5,
        type: 'compute',
        topic: 'binomial',
        topics: ['combinatorial_proof'],
        points: 13,
        summary:
          'יהי $n\\ge 0$ טבעי. חשבו את $\\displaystyle\\sum_{k=0}^{n}\\binom{n}{k}^{2}$ ובטאו את התשובה כמקדם בינומי יחיד.',
        wording: {
          text: 'יהי $n\\ge0$ מספר טבעי. חשבו את הסכום $\\sum_{k=0}^n\\binom{n}{k}^2$. בטאו את תשובתכם על ידי מקדם בינומי יחיד.',
        },
      },
      {
        id: '6',
        number: 6,
        type: 'compute',
        topic: 'lattice_paths',
        topics: ['catalan'],
        points: 13,
        summary:
          'כמה מסלולים מ-$(0,0)$ ל-$(12,11)$ בצעדי ימינה/מעלה נחתכים עם האלכסון $y=x$ בשתי הנקודות $(0,0)$ ו-$(5,5)$ בלבד?',
        wording: {
          text: 'כמה מסלולים מהנקודה $(0,0)$ לנקודה $(12,11)$ ישנם המקיימים את כל התנאים הבאים:\n(א) כל צעד הוא ימינה או למעלה, כלומר מ-$(a,b)$ ניתן להתקדם אל $(a+1,b)$ או אל $(a,b+1)$.\n(ב) המסלול נחתך עם האלכסון $y=x$ בשתי הנקודות $(0,0)$ ו-$(5,5)$ בלבד.',
        },
      },
      {
        id: '7',
        number: 7,
        type: 'counterexample',
        topic: 'erdos_szekeres',
        points: 13,
        summary:
          'נכון/לא נכון: בכל סידור של המספרים $1,\\ldots,66$ במעגל ניתן לחתוך את המעגל במקום כלשהו כך שבסדרה המתקבלת (עם כיוון השעון) תהיה תת-סדרה עולה או יורדת באורך 10.',
        wording: {
          text: 'נכון / לא נכון: בכל סידור של המספרים $1,\\dots,66$ במעגל ניתן לחתוך את המעגל במקום כלשהו כך שלסדרת המספרים באורך 66 (עם כיוון השעון) שתיווצר תהיה תת סדרה עולה או תת סדרה יורדת באורך 10.',
        },
      },
      {
        id: '8',
        number: 8,
        type: 'compute',
        topic: 'cardinality',
        points: 13,
        summary: 'האם הקבוצה $[0,1]\\setminus\\mathbb{Q}$ בת-מנייה?',
        wording: { text: 'האם הקבוצה $[0,1]\\setminus\\mathbb{Q}$ בת-מניה?' },
      },
      {
        id: '9',
        number: 9,
        type: 'compute',
        topic: 'trees',
        topics: ['connectivity'],
        points: 13,
        summary:
          '$G$ גרף בעל 20 קודקודים, 25 צלעות ו-2 רכיבי קשירות. מהו המספר המינימלי של צלעות שיש להסיר כדי להפוך אותו לחסר-מעגלים?',
        wording: {
          text: 'יהי $G$ גרף בעל 20 קודקודים, 25 צלעות ו-2 רכיבי קשירות. מהו המספר המינימלי של צלעות שניתן להסיר מהגרף כדי להפוך אותו לחסר-מעגלים?',
        },
      },
    ],
  },
];
