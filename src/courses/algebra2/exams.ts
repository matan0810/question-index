import type { ExamEntry } from '../types';

// The exams, oldest first; the shape is Exam in ../types.ts.

export const EXAMS: ExamEntry[] = [
  // ════════════════════════════════════════════════════════════════
  //  2006 (תשס"ו) — Moed A.  Source: full PDF pp. 1–3.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2006s_א_I',
    source: '80135_2006_2_1_1',
    year: 2006,
    moed: 'א',
    semester: 'spring',
    date: '19.07.06',
    lecturers: ['מר שמואל ברגר', "פרופ' אהוד פרידגוט"],
    duration_hours: 3,
    total_points: 105,
    verified: true,
    parts: [
      {
        name: 'חלק I',
        points: 50,
        choose: 2,
        from: ['Q1', 'Q2', 'Q3'],
        note: "ענו על 2 מתוך 3 — 25 נק' כל אחת",
      },
      {
        name: 'חלק II',
        points: 20,
        choose: 2,
        from: ['Q4', 'Q5'],
        note: "ענו על שתי השאלות — 10 נק' כל אחת",
      },
      {
        name: 'חלק III',
        points: 35,
        choose: 7,
        from: ['Q6', 'Q7', 'Q8', 'Q9', 'Q10', 'Q11', 'Q12'],
        note: "ענו על כל 7 השאלות — 5 נק' כל אחת",
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        points: 25,
        summary:
          'פונקציית נפח $\\Delta$: (א) $\\Delta(\\alpha_1,\\ldots,\\alpha_n)=t\\,\\Delta(\\varepsilon_1,\\ldots,\\varepsilon_n)$ עם $t$ תלוי רק ב-$a_{ij}$; (ב) מתאפסת על בסיס ⟹ זהותית אפס; (ג) $\\alpha_i$ בת"ל ⟺ $\\Delta\\neq0$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'volume_function',
            summary:
              '$\\Delta(\\alpha_1,\\ldots,\\alpha_n)=t\\,\\Delta(\\varepsilon_1,\\ldots,\\varepsilon_n)$, $t$ תלוי רק ב-$a_{ij}$ ולא ב-$\\Delta$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'volume_function',
            summary: 'פונקציית נפח המתאפסת על בסיס כלשהו היא זהותית אפס',
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'volume_function',
            summary:
              '$\\Delta\\not\\equiv0$: $\\alpha_1,\\ldots,\\alpha_n$ בת"ל ⟺ $\\Delta(\\alpha_1,\\ldots,\\alpha_n)\\neq0$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $\\{\\varepsilon_1,\\varepsilon_2,\\dots,\\varepsilon_n\\}$ בסיס של מרחב וקטורי $V$, ויהיו נתונים $n$ וקטורים $\\alpha_i=\\sum_{j=1}^na_{ij}\\varepsilon_j$. אם $\\Delta$ היא פונקצית נפח על $r$ אזי הוכיחו כי $\\Delta(\\alpha_1,\\alpha_2,\\dots,\\alpha_n)=t\\Delta(\\varepsilon_1,\\varepsilon_2,\\dots,\\varepsilon_n)$ כאשר $t$ תלויה רק ב-$n^2$ הסקלרים $a_{ij}$ $1\\le i,j\\le n$, אבל לא ב-$\\Delta$.',
            },
            {
              id: 'ב',
              text: 'הוכיחו: אם $\\Delta$ פונקצית נפח המתאפסת על בסיס כלשהו אז $\\Delta$ היא זהותית אפס.',
            },
            {
              id: 'ג',
              text: 'הראו שאם $\\Delta$ פונקצית נפח שאינה זהותית אפס ו-$\\alpha_1,\\dots,\\alpha_n$ ב-$V$ אז $0\\ne\\Delta(\\alpha_1,\\alpha_2,\\dots,\\alpha_n)$ אם ורק אם $\\alpha_1,\\alpha_2,\\dots,\\alpha_n$ בלתי תלויים ליניארית.',
            },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        type: 'proof_theorem',
        topic: 'spectral_theorem_complex',
        points: 25,
        summary: '$V$ ממ"פ מעל $\\mathbb{C}$, $T$ נורמלית ⟹ קיים בסיס אורתונורמלי של ו"ע של $T$',
        wording: {
          text: 'הוכיחו: יהי $V$ מרחב מכפלה פנימית ממימד סופי מעל $\\mathbb{C}$, ותהי $T:V\\to V$ טרנספורמציה ליניארית נורמלית. אזי קיים ל-$V$ בסיס אורתונורמלי המורכב מוקטורים עצמיים של $T$.',
        },
      },
      {
        id: 'Q3',
        number: 3,
        type: 'proof_theorem',
        topic: 'diagonalization',
        points: 25,
        summary:
          '$T$ לכסינה ⟺ הפולינום האופייני מתפרק לגורמים ליניאריים והריבוי הגאומטרי = האלגברי לכל ע"ע',
        wording: {
          text: 'הוכיחו: יהי $V$ מרחב וקטורי ממימד סופי מעל שדה $F$ ותהי $T$ טרנספורמציה ליניארית מ-$V$ ל-$V$. אזי $T$ לכסינה אם ורק אם הפולינום האופייני שלה מתפרק לגורמים ליניארים מעל $F$, ולכל ערך עצמי של $T$ הרבוי הגאומטרי שווה לרבוי האלגברי.',
        },
      },
      {
        id: 'Q4',
        number: 4,
        type: 'compute',
        topic: 'spectral_theorem_real',
        points: 10,
        summary:
          '$A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$; מצאו $P$ אורתוגונלית כך ש-$P^{-1}AP$ אלכסונית',
        wording: {
          text: 'תהי $A\\in M_2(\\mathbb{R})$ $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$.\nמצאו $P\\in M_2(\\mathbb{R})$ אורתוגונלית כך ש-$P^{-1}AP$ אלכסונית. הסבירו את תהליך הפתרון.',
        },
      },
      {
        id: 'Q5',
        number: 5,
        type: 'compute',
        topic: 'orthogonal_projection',
        points: 10,
        summary: 'הוקטור ב-$U=\\mathrm{Span}((1,1,0),(1,-1,0))$ הקרוב ביותר ל-$(1,1,1)$',
        wording: {
          text: 'ב-$\\mathbb{R}^3$ עם המכפלה הפנימית הסטנדרטית מצאו את הוקטור הקרוב ביותר ל-$(1,1,1)$ ב-$U$, כאשר $U=\\mathrm{Span}((1,1,0),(1,-1,0))$. הסבירו את פתרונכם.',
        },
      },
      {
        id: 'Q6',
        number: 6,
        type: 'compute',
        topic: 'diagonalization',
        points: 5,
        summary: '$B=\\begin{pmatrix}1&5&7\\\\0&2&6\\\\0&0&3\\end{pmatrix}$ — האם לכסינה?',
        wording: {
          text: 'תהי $B\\in M_3(\\mathbb{R})$ $B=\\begin{pmatrix}1&5&7\\\\0&2&6\\\\0&0&3\\end{pmatrix}$. האם $B$ לכסינה? נמקו בקצרה.',
        },
      },
      {
        id: 'Q7',
        number: 7,
        type: 'compute',
        topic: 'minimal_polynomial',
        points: 5,
        summary: 'הפולינום המינימלי של $B^{100}$',
        wording: {
          text: 'תהי $B\\in M_3(\\mathbb{R})$ $B=\\begin{pmatrix}1&5&7\\\\0&2&6\\\\0&0&3\\end{pmatrix}$. מהו הפולינום המינימלי של $B^{100}$? נמקו בקצרה.',
        },
      },
      {
        id: 'Q8',
        number: 8,
        type: 'compute',
        topic: 'char_polynomial',
        topics: ['trace_basics', 'determinant_basics'],
        points: 5,
        summary:
          '$A=\\begin{pmatrix}1&2&3&4\\\\1&2&3&4\\\\i&0&17&15\\\\2&i&i&i\\end{pmatrix}\\in M_4(\\mathbb{C})$; מצאו $\\lambda_1\\lambda_2\\lambda_3\\lambda_4$ ו-$\\lambda_1+\\lambda_2+\\lambda_3+\\lambda_4$ (הערכים העצמיים, כולל ריבוי)',
        wording: {
          text: 'תהי $A\\in M_4(\\mathbb{C})$ $A=\\begin{pmatrix}1&2&3&4\\\\1&2&3&4\\\\i&0&17&15\\\\2&i&i&i\\end{pmatrix}$\nו-$\\lambda_1,\\lambda_2,\\lambda_3,\\lambda_4$ הערכים העצמיים של $A$ (כולל רבוי). מצאו את $\\lambda_1\\cdot\\lambda_2\\cdot\\lambda_3\\cdot\\lambda_4$ ואת $\\lambda_1+\\lambda_2+\\lambda_3+\\lambda_4$.\nרמז: חישבו לפני שתחשבו, ניתן לפתור את השאלה בעל פה.',
        },
      },
      {
        id: 'Q9',
        number: 9,
        type: 'compute',
        topic: 'spectral_theorem_real',
        points: 5,
        summary:
          'האם $\\begin{pmatrix}1&2&3&4&5\\\\2&1&0&1&7\\\\3&0&2&3&9\\\\4&1&3&3&0\\\\5&7&9&0&0\\end{pmatrix}$ דומה למטריצה אלכסונית ב-$M_5(\\mathbb{R})$?',
        wording: {
          text: 'האם המטריצה $\\begin{pmatrix}1&2&3&4&5\\\\2&1&0&1&7\\\\3&0&2&3&9\\\\4&1&3&3&0\\\\5&7&9&0&0\\end{pmatrix}$ דומה למטריצה אלכסונית ב-$M_5(\\mathbb{R})$? נמקו! רמז: עיינו היטב במטריצה.',
        },
      },
      {
        id: 'Q10',
        number: 10,
        type: 'counterexample',
        topic: 'bilinear_form',
        points: 5,
        summary:
          '$(\\alpha_1,\\ldots,\\alpha_n)$ בסיס, $f$ תבנית בילינארית: אם $f(\\alpha_j,\\alpha_i)=f(\\alpha_i,\\alpha_j)$ לכל $i,j$, האם $f(\\beta,\\alpha)=f(\\alpha,\\beta)$ לכל $\\alpha,\\beta$?',
        wording: {
          text: 'יהי $(\\alpha_1,\\alpha_2,\\dots,\\alpha_n)$ בסיס למרחב וקטורי $V$ מעל שדה $F$, ותהי $f:V\\times V\\to F$ תבנית ביליניארית. הוכיחו או הפריכו: אם $f(\\alpha_i,\\alpha_j)=f(\\alpha_j,\\alpha_i)$ לכל $i,j$ אזי $f(\\alpha,\\beta)=f(\\beta,\\alpha)$ לכל $\\alpha,\\beta\\in V$.',
        },
      },
      {
        id: 'Q11',
        number: 11,
        type: 'counterexample',
        topic: 'self_adjoint',
        points: 5,
        summary: '$T$ צמוד לעצמו, $\\langle Tv,v\\rangle=0\\,\\forall v$ ⟹ $T=0$?',
        wording: {
          text: 'יהי $V$ מרחב מכפלה פנימית ו-$T:V\\to V$ טרנספורמציה ליניארית צמודה לעצמה. האם $\\langle T\\alpha,\\alpha\\rangle=0$ לכל $\\alpha$ גורר $T=0$? הוכיחו את תשובתכם.',
        },
      },
      {
        id: 'Q12',
        number: 12,
        type: 'compute',
        topic: 'orthogonal_operator',
        points: 5,
        summary:
          '$T:\\mathbb{R}^2\\to\\mathbb{R}^2$ אורתוגונלי המיוצג ע"י מטריצה אלכסונית — אילו מטריצות אפשריות?',
        wording: {
          text: '$T:\\mathbb{R}^2\\to\\mathbb{R}^2$ טרנספורמציה ליניארית אורתוגונלית. $A$ היא מטריצה אלכסונית המייצגת את $T$ ביחס לבסיס מסוים. מהן המטריצות $A$ האפשריות? נמקו!',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2006 (תשס"ו) — Moed B.  Source: full PDF pp. 4–5.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2006s_ב_I',
    source: '80135_2006_2_2_1',
    year: 2006,
    moed: 'ב',
    semester: 'spring',
    date: '',
    lecturers: ['מר שמואל ברגר', "פרופ' אהוד פרידגוט"],
    duration_hours: 3,
    total_points: 105,
    verified: true,
    parts: [
      {
        name: 'חלק I',
        points: 50,
        choose: 2,
        from: ['Q1', 'Q2', 'Q3'],
        note: "ענו על 2 מתוך 3 — 25 נק' כל אחת",
      },
      {
        name: 'חלק II',
        points: 20,
        choose: 2,
        from: ['Q4', 'Q5'],
        note: "ענו על שתי השאלות — 10 נק' כל אחת",
      },
      {
        name: 'חלק III',
        points: 35,
        choose: 7,
        from: ['Q6', 'Q7', 'Q8', 'Q9', 'Q10', 'Q11', 'Q12'],
        note: "ענו על כל 7 השאלות — 5 נק' כל אחת",
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        type: 'proof_short',
        topic: 'volume_function',
        points: 25,
        summary:
          '$\\Delta$ פונקציית נפח, $A$ מייצגת את $T$ ⟹ $\\Delta(T\\alpha_1,\\ldots,T\\alpha_n)=|A|\\,\\Delta(\\alpha_1,\\ldots,\\alpha_n)$',
        wording: {
          text: 'יהי $V$ מרחב וקטורי $n$ מימדי, $T:V\\to V$ טרנספורמציה ליניארית ו-$\\Delta$ פונקצית נפח על $V$. תהי $A$ המטריצה המייצגת את $T$ ביחס לבסיס כלשהו. יהיו $\\alpha_1,\\dots,\\alpha_n\\in V$ וקטורים כלשהם. הוכיחו $\\Delta(T\\alpha_1,T\\alpha_2,\\dots,T\\alpha_n)=|A|\\Delta(\\alpha_1,\\alpha_2,\\dots,\\alpha_n)$.',
        },
      },
      {
        id: 'Q2',
        number: 2,
        type: 'proof_theorem',
        topic: 'spectral_theorem_complex',
        points: 25,
        summary: '$V$ ממ"פ מעל $\\mathbb{C}$, $T$ נורמלית ⟹ קיים בסיס אורתונורמלי של ו"ע',
        wording: {
          text: 'הוכיחו: יהי $V$ מרחב מכפלה פנימית ממימד סופי מעל $\\mathbb{C}$, ותהי $T:V\\to V$ טרנספורמציה ליניארית נורמלית. אזי קיים ל-$V$ בסיס אורתונורמלי המורכב מוקטורים עצמיים של $T$.',
        },
      },
      {
        id: 'Q3',
        number: 3,
        type: 'proof_theorem',
        topic: 'sylvester_inertia',
        points: 25,
        summary: 'נסחו והוכיחו את משפט ההתמדה של סילבסטר',
        wording: { text: 'נסחו והוכיחו את משפט ההתמדה של סילבסטר.' },
      },
      {
        id: 'Q4',
        number: 4,
        topics: ['orthogonal_projection'],
        points: 10,
        summary:
          '$U=\\mathrm{Span}((1,0,3),(3,0,1))$: (א) מצאו $U^\\perp$; (ב) הוקטור ב-$U$ הקרוב ל-$\\alpha\\in U^\\perp$',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'orthogonal_complement',
            summary: 'מצאו את $U^\\perp$ ביחס למכפלה הסטנדרטית',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'orthogonal_projection',
            summary: 'הוקטור ב-$U$ הקרוב ביותר ל-$\\alpha$, כאשר $\\alpha\\in U^\\perp$',
          },
        ],
        wording: {
          text: 'יהי $\\mathrm{Span}((1,0,3)(3,0,1))=U\\subseteq\\mathbb{R}^3$',
          parts: [
            {
              id: 'א',
              text: 'מצאו את $U^\\perp$ ביחס למכפלה הפנימית הסטנדרטית. הוכיחו את תשובתכם.',
            },
            {
              id: 'ב',
              text: 'מצאו את הוקטור ב-$U$ הקרוב ביותר ל-$\\alpha$ כאשר $\\alpha\\in U^\\perp$. הוכיחו את תשובתכם.',
            },
          ],
        },
      },
      {
        id: 'Q5',
        number: 5,
        type: 'compute',
        topic: 'minimal_polynomial',
        topics: ['char_polynomial', 'diagonalization'],
        points: 10,
        summary:
          '$A=\\begin{pmatrix}1&0&0&0\\\\1&2&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{pmatrix}$; פולינום אופייני ומינימלי; האם לכסינה',
        wording: {
          text: '$A=\\begin{pmatrix}1&0&0&0\\\\1&2&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{pmatrix}$\nמצאו את הפולינום האופייני של $A$ ואת הפולינום המינימלי של $A$. אם $A$ לכסינה, לכסנו אותה, ואם לאו, הוכיחו שאינה לכסינה.',
        },
      },
      {
        id: 'Q6',
        number: 6,
        type: 'compute',
        topic: 'eigenvalue_definition',
        topics: ['char_polynomial'],
        points: 5,
        summary:
          '$A=\\begin{pmatrix}1&4&17\\\\0&2&15\\\\0&0&3\\end{pmatrix}$, $B=A^{100}+A^{80}$; ע"ע של $B$',
        wording: {
          text: 'תהי $A\\in M_3(\\mathbb{R})$ $A=\\begin{pmatrix}1&4&17\\\\0&2&15\\\\0&0&3\\end{pmatrix}$ ותהי $B=A^{100}+A^{80}$.\nמהם הערכים העצמיים של $B$? נמקו בקצרה.',
        },
      },
      {
        id: 'Q7',
        number: 7,
        type: 'compute',
        topic: 'diagonalization',
        points: 5,
        summary: '$A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ — האם לכסינה?',
        wording: {
          text: 'תהי $A\\in M_2(\\mathbb{R})$ $A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$. האם $A$ לכסינה? נמקו בקצרה.',
        },
      },
      {
        id: 'Q8',
        number: 8,
        type: 'compute',
        topic: 'diagonalization',
        points: 5,
        summary:
          '$A=\\begin{pmatrix}0&1\\\\1&1\\end{pmatrix}$ — לכסינה ב-$M_2(\\mathbb{R})$? וב-$M_2(\\mathbb{F}_2)$?',
        wording: {
          text: 'תהי $A=\\begin{pmatrix}0&1\\\\1&1\\end{pmatrix}$. האם $A$ לכסינה כמטריצה ב-$M_2(\\mathbb{R})$? האם $A$ לכסינה ב-$M_2(\\mathbb{F}_2)$? ($\\mathbb{F}_2$ הוא שדה בן שני איברים). נמקו את תשובתכם.',
        },
      },
      {
        id: 'Q9',
        number: 9,
        type: 'compute',
        topic: 'bilinear_form',
        points: 5,
        summary:
          'האם $A=\\begin{pmatrix}1&1\\\\0&2\\end{pmatrix}$, $B=\\begin{pmatrix}1&1\\\\0&0\\end{pmatrix}$ חופפות?',
        wording: {
          text: 'האם המטריצות $A=\\begin{pmatrix}1&1\\\\0&2\\end{pmatrix}$ $B=\\begin{pmatrix}1&1\\\\0&0\\end{pmatrix}$ חופפות? נמקו.',
        },
      },
      {
        id: 'Q10',
        number: 10,
        type: 'counterexample',
        topic: 'normal_operator',
        points: 5,
        summary:
          'האם קיימת $T:\\mathbb{C}^n\\to\\mathbb{C}^n$ נורמלית שאינה אוניטרית ואינה הרמיטית?',
        wording: {
          text: 'האם קיימת $T:\\mathbb{C}^n\\to\\mathbb{C}^n$ טרנספורמציה ליניארית נורמלית שאינה אוניטרית ואינה הרמיטית? נמקו.',
        },
      },
      {
        id: 'Q11',
        number: 11,
        type: 'compute',
        topic: 'bilinear_form',
        points: 5,
        summary:
          '$f((x,y),(z,w))=xz+2xw+3yz+4yw$: מטריצה מייצגת; בסיס שבו ייצוג סימטרי או נמקו מדוע אין',
        wording: {
          text: 'תהי $f$ התבנית הביליניארית המוגדרת על $\\mathbb{R}^2$ ע"י $f((x,y),(z,w))=xz+2xw+3yz+4yw$\nמהי המטריצה המייצגת את $f$ ביחס לבסיס הסטנדרטי? מצאו בסיס שביחס אליו המטריצה המייצגת את $f$ היא סימטרית, או נמקו מדוע אין בסיס כזה.',
        },
      },
      {
        id: 'Q12',
        number: 12,
        type: 'counterexample',
        topic: 'dual_space',
        points: 5,
        summary:
          '$\\dim V=17$, $\\varphi_i(\\alpha_j)=\\delta_{ij}$ ⟹ האם $\\varphi_1,\\varphi_2,\\varphi_3$ בת"ל?',
        wording: {
          text: 'יהי $V$ מרחב וקטורי ממימד 17. יהיו $\\alpha_1,\\alpha_2,\\alpha_3\\in V$ $\\varphi_1,\\varphi_2,\\varphi_3\\in V^*$ כך ש-$\\varphi_i(\\alpha_j)=\\delta_{ij}$\nהאם נובע בהכרח ש-$\\varphi_1,\\varphi_2,\\varphi_3$ בלתי תלויים ליניארית? הוכיחו!',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2007 (תשס"ז) — Moed A.  Source: full PDF pp. 6–7.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2007s_א_I',
    source: '80135_2007_2_1_1',
    year: 2007,
    moed: 'א',
    semester: 'spring',
    date: '02.08.07',
    lecturers: ["פרופ' אלכס לובוצקי", 'מר שמואל ברגר'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: "חלק א'",
        points: 40,
        choose: 2,
        from: ['Q1', 'Q2', 'Q3'],
        note: "ענו על 2 מתוך 3 — 20 נק' כל אחת",
      },
      {
        name: "חלק ב'",
        points: 30,
        choose: 2,
        from: ['Q4', 'Q5', 'Q6'],
        note: "ענו על 2 מתוך 3 — 15 נק' כל אחת",
      },
      {
        name: "חלק ג'",
        points: 30,
        choose: 3,
        from: ['Q7', 'Q8', 'Q9', 'Q10'],
        note: "ענו על 3 מתוך 4 — 10 נק' כל אחת",
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        type: 'proof_theorem',
        topic: 'determinant_basics',
        points: 20,
        summary: 'נסחו והוכיחו את נוסחת קרמר לפתרון מערכת משוואות',
        wording: { text: 'נסחו והוכיחו את נוסחת קרמר לפתרון מערכת משוואות.' },
      },
      {
        id: 'Q2',
        number: 2,
        points: 20,
        summary:
          '(א) $T$ מעל $\\mathbb{C}$, $\\langle Tv,v\\rangle=0\\,\\forall v$ ⟹ $T=0$; (ב) האם נכון גם מעל $\\mathbb{R}$?',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'self_adjoint',
            summary:
              '$V$ ממ"פ מעל $\\mathbb{C}$, $\\langle T\\alpha,\\alpha\\rangle=0$ לכל $\\alpha$ ⟹ $T=0$',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'self_adjoint',
            summary: 'האם הטענה נכונה גם מעל $\\mathbb{R}$?',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $V$ מרחב מכפלה פנימית מעל $\\mathbb{C}$ ותהי $T:V\\to V$ העתקה לינארית המקיימת $\\langle T\\alpha,\\alpha\\rangle=0$ לכל $\\alpha\\in V$. הוכיחו כי $T=0$.',
            },
            {
              id: 'ב',
              text: 'האם טענה זו נכונה גם עבור מרחב מכפלה פנימית מעל $\\mathbb{R}$? הוכיחו תשובותיכם.',
            },
          ],
        },
      },
      {
        id: 'Q3',
        number: 3,
        type: 'proof_theorem',
        topic: 'diagonalization',
        points: 20,
        summary: 'פולינום אופייני מתפרק לינארית + ריבוי אלגברי=גאומטרי לכל ע"ע ⟹ $A$ לכסינה',
        wording: {
          text: 'נתונה $A\\in M_n(F)$ ($F$ שדה) ונתון כי הפולינום האופייני של $A$ מתפרק למכפלת גורמים לינאריים, ושלכל ערך עצמי $\\lambda$, הריבוי האלגברי שווה לריבוי הגאומטרי. הוכיחו $A$ לכסינה.',
        },
      },
      {
        id: 'Q4',
        number: 4,
        type: 'proof_short',
        topic: 'dual_space',
        points: 15,
        summary:
          '$f$ פונקציונל $\\neq0$, $N=\\ker f$, $\\alpha_0\\notin N$ ⟹ לכל $\\alpha$ קיימים יחידים $c,\\beta\\in N$: $\\alpha=c\\alpha_0+\\beta$',
        wording: {
          text: 'יהי $V$ מרחב וקטורי ממימד סופי מעל שדה $F$. יהי $f$ פונקציונל לינארי על $V$ שאינו פונקציונל האפס. יהי $N$ המאפס של $f$ ב-$V$ ויהי $\\alpha_0$ וקטור ב-$V$ שאינו ב-$N$. הוכיחו שלכל $\\alpha\\in V$ קיים סקלר $c$ וקיים וקטור $\\beta\\in N$ כך ש-$\\alpha=c\\alpha_0+\\beta$. הוכיחו ש-$c$ ו-$\\beta$ הללו נקבעים באופן יחיד ע"י $\\alpha$.',
        },
      },
      {
        id: 'Q5',
        number: 5,
        type: 'compute',
        topic: 'diagonalization',
        points: 15,
        summary: '$V=\\mathbb{R}_{\\leq2}[x]$, $(Tp)(x)=p(x+1)$ ⟹ $T$ אינה לכסינה',
        wording: {
          text: 'יהי $V$ מרחב הפולינומים הממשיים במשתנה אחד ממעלה $\\le2$ (כולל פולינום האפס). נגדיר $T:V\\to V$ ע"י $(Tp)(x)=p(x+1)$. הראו כי $T$ אינה לכסינה.',
        },
      },
      {
        id: 'Q6',
        number: 6,
        type: 'proof_short',
        topic: 'orthogonal_operator',
        points: 15,
        summary: '$0\\neq v_1,v_2\\in\\mathbb{R}^n$ מאורך זהה ⟹ קיימת $T$ אוניטרית: $Tv_1=v_2$',
        wording: {
          text: 'יהיו $o\\ne v_1,v_2\\in\\mathbb{R}^n$ שני וקטורים מאורך זהה. הוכיחו כי קיימת העתקה לינארית אוניטרית $T:\\mathbb{R}^n\\to\\mathbb{R}^n$ כך ש-$Tv_1=v_2$.',
        },
      },
      {
        id: 'Q7',
        number: 7,
        type: 'proof_short',
        topic: 'char_polynomial',
        topics: ['matrix_similarity'],
        points: 10,
        summary: '$A,B\\in M_n(\\mathbb{C})$ רגולריות ⟹ ל-$AB$ ו-$BA$ אותם ע"ע',
        wording: {
          text: 'תהינה $A,B\\in M_n(\\mathbb{C})$ מטריצות רגולריות. הוכיחו כי ל-$AB$ ו-$BA$ אותם ערכים עצמיים.',
        },
      },
      {
        id: 'Q8',
        number: 8,
        type: 'compute',
        topic: 'determinant_basics',
        points: 10,
        summary: 'מטריצת תמורה $a_{ij}=1$ אם $j=\\sigma(i)$; דטרמיננטה; $A$ הפיכה',
        wording: {
          text: 'תהי $\\sigma$ תמורה על $\\{1,\\dots,n\\}$. נגדיר $A=(a_{ij})\\in M_n(\\mathbb{C})$ ע"י $a_{ij}=\\begin{cases}i&j=\\sigma(i)\\\\0&j\\ne\\sigma(i)\\end{cases}$. מהי הדטרמיננטה של $A$? הוכיחו ש-$A$ הפיכה.',
        },
      },
      {
        id: 'Q9',
        number: 9,
        type: 'proof_short',
        topic: 'orthogonal_complement',
        points: 10,
        summary: '$0\\neq v_1,v_2$, $v_1\\neq v_2$ ⟹ $v_1^\\perp=v_2^\\perp$ ⟺ $v_1,v_2$ ת"ל',
        wording: {
          text: 'יהי $V$ מרחב מכפלה פנימית ממימד סופי מעל $\\mathbb{R}$. יהיו $o\\ne v_1,v_2\\in V$ כך ש-$v_1\\ne v_2$. הוכיחו שהמרחב הניצב ל-$v_1$ שווה למרחב הניצב ל-$v_2$ אם ורק אם $v_1,v_2$ תלויים לינארית.',
        },
      },
      {
        id: 'Q10',
        number: 10,
        type: 'compute',
        topic: 'dual_space',
        points: 10,
        summary:
          '$\\alpha_1=(2,1,3)$, $\\alpha_2=(0,1,2)$, $\\alpha_3=(2,2,6)$, $\\varphi_i(\\alpha_j)=\\delta_{ij}$; חשבו $\\varphi_2((12,14,16))$',
        wording: {
          text: 'יהיו $\\alpha_1,\\alpha_2,\\alpha_3\\in\\mathbb{R}^3$ הנתונים ע"י $\\alpha_1=\\begin{pmatrix}2\\\\1\\\\3\\end{pmatrix},\\ \\alpha_2=\\begin{pmatrix}0\\\\1\\\\2\\end{pmatrix},\\ \\alpha_3=\\begin{pmatrix}2\\\\2\\\\6\\end{pmatrix}$.\nיהיו $\\varphi_1,\\varphi_2,\\varphi_3\\in(\\mathbb{R}^3)^*$ המקיימים $\\varphi_i(\\alpha_j)=\\delta_{ij}$. חשבו את $\\varphi_2\\begin{pmatrix}12\\\\14\\\\16\\end{pmatrix}$. הסבירו תשובתכם.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2007 (תשס"ז) — Moed B.  Source: full PDF pp. 8–9.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2007s_ב_I',
    source: '80135_2007_2_2_1',
    year: 2007,
    moed: 'ב',
    semester: 'spring',
    date: '23.08.07',
    lecturers: ["פרופ' אלכס לובוצקי", 'מר שמואל ברגר'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: "חלק א'",
        points: 40,
        choose: 2,
        from: ['Q1', 'Q2', 'Q3'],
        note: "ענו על 2 מתוך 3 — 20 נק' כל אחת",
      },
      {
        name: "חלק ב'",
        points: 30,
        choose: 2,
        from: ['Q4', 'Q5', 'Q6'],
        note: "ענו על 2 מתוך 3 — 15 נק' כל אחת",
      },
      {
        name: "חלק ג'",
        points: 30,
        choose: 3,
        from: ['Q7', 'Q8', 'Q9', 'Q10'],
        note: "ענו על 3 מתוך 4 — 10 נק' כל אחת",
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        type: 'proof_theorem',
        topic: 'eigenvectors_independent',
        topics: ['diagonalization'],
        points: 20,
        summary: '$A\\in M_n(F)$ עם $n$ ע"ע שונים ⟹ הוכיחו ישירות ש-$A$ לכסינה',
        wording: {
          text: 'תהי $A\\in M_n(F)$ ($F$ שדה) ונתון כי ל-$A$ $n$ ערכים עצמיים שונים. הוכיחו ישירות כי $A$ לכסינה.',
        },
      },
      {
        id: 'Q2',
        number: 2,
        type: 'proof_theorem',
        topic: 'unitary_operator',
        points: 20,
        summary:
          'שקילות: (א) $T$ אוניטרית; (ב) $TT^*=Id$; (ג) $T$ מעבירה בסיס אורתונורמלי לאורתונורמלי',
        wording: {
          text: 'יהי $V$ מרחב מכפלה פנימית ותהי $T:V\\to V$ העתקה לינארית. הוכיחו כי שלושת התנאים הבאים שקולים:\nא. $T$ שומרת על המכפלה הפנימית ($T$ אוניטרית).\nב. $TT^*=Id$ כאשר $Id$ היא העתקת הזהות על $V$.\nג. $T$ מעבירה בסיס אורתונורמלי מסויים לבסיס אורתונורמלי.',
        },
      },
      {
        id: 'Q3',
        number: 3,
        type: 'proof_theorem',
        topic: 'dual_space',
        points: 20,
        summary: '$U\\leq V$, $U^0=\\{\\ell\\in V^*:\\ell|_U=0\\}$ ⟹ $\\dim U+\\dim U^0=n$',
        wording: {
          text: 'יהי $V$ מרחב וקטורי ממימד $n$ מעל שדה $F$ ויהי $U\\le V$ תת-מרחב. נגדיר $U^o=\\{\\ell\\in V^*:\\ \\ell(u)=0\\ \\forall u\\in U\\}$. הוכיחו: $\\dim U+\\dim U^o=n$.',
        },
      },
      {
        id: 'Q4',
        number: 4,
        type: 'compute',
        topic: 'determinant_basics',
        points: 15,
        summary:
          '$F=\\mathbb{Z}_p$, $a_{ij}=i\\bmod p$ אם $j=\\sigma(i)$; דטרמיננטה; $A$ הפיכה ⟺ $p>n$',
        wording: {
          text: 'תהי $\\sigma$ תמורה על $\\{1,\\dots,n\\}$. ויהי $F=\\mathbb{Z}_p$ שדה השאריות מודול $p$. נגדיר $A=(a_{ij})\\in M_n(F)$ ע"י $a_{ij}=\\begin{cases}i\\bmod p&j=\\sigma(i)\\\\0&j\\ne\\sigma(i)\\end{cases}$. מהי הדטרמיננטה של $A$? הוכיחו ש-$A$ הפיכה אם ורק אם $p>n$.',
        },
      },
      {
        id: 'Q5',
        number: 5,
        type: 'proof_short',
        topic: 'minimal_polynomial',
        points: 15,
        summary: '$\\dim\\mathrm{sp}\\{I,A,A^2,\\ldots\\}$ = מעלת הפולינום המינימלי של $A$',
        wording: {
          text: 'תהי $A$ מטריצה ריבועית מעל שדה $F$. הוכיחו כי מימד המרחב $sp\\{I,A,A^2,\\dots\\}$ שווה למעלת הפולינום המינימלי של $A$.',
        },
      },
      {
        id: 'Q6',
        number: 6,
        type: 'proof_short',
        topic: 'commuting_operators',
        topics: ['invariant_subspace'],
        points: 15,
        summary: '$A,B\\in M_n(\\mathbb{C})$ מתחלפות ($AB=BA$) ⟹ יש ו"ע משותף',
        wording: {
          text: 'נתונות $A,B\\in M_n(\\mathbb{C})$ מתחלפות ($AB=BA$). הוכיחו כי ל-$A$ ו-$B$ יש וקטור עצמי משותף.',
        },
      },
      {
        id: 'Q7',
        number: 7,
        type: 'compute',
        topic: 'determinant_basics',
        points: 10,
        summary:
          '$A=\\begin{pmatrix}x&1&1&1\\\\0&2&y&1\\\\1&0&2&z\\\\1&2&2&2\\end{pmatrix}$, $|A|=8$; חשבו את $|B|$ עבור $B=\\begin{pmatrix}2x&2&2&2\\\\1&0&2&z\\\\0&2&y&1\\\\1+x&3&3&3\\end{pmatrix}$',
        wording: {
          text: 'נתונה המטריצה $A=\\begin{pmatrix}x&1&1&1\\\\0&2&y&1\\\\1&0&2&z\\\\1&2&2&2\\end{pmatrix}\\in M_4(\\mathbb{C})$ ונתון כי $|A|=8$.\nמהי הדטרמיננטה של המטריצה הבאה? $B=\\begin{pmatrix}2x&2&2&2\\\\1&0&2&z\\\\0&2&y&1\\\\1+x&3&3&3\\end{pmatrix}\\in M_4(\\mathbb{C})$',
        },
      },
      {
        id: 'Q8',
        number: 8,
        type: 'compute',
        topic: 'minimal_polynomial',
        topics: ['unitary_operator'],
        points: 10,
        summary: '$A$ אוניטרית לא סקלרית, $A^5(A^4-I)=0$, $\\pm1$ אינם ע"ע; הפולינום המינימלי',
        wording: {
          text: 'תהא $A\\in M_n(\\mathbb{C})$ מטריצה אוניטרית לא סקלרית המקיימת $A^5(A^4-I)=0$ וידוע כי $1,-1$ אינם ערכים עצמיים של $A$. מהו הפולינום המינימלי של $A$?',
        },
      },
      {
        id: 'Q9',
        number: 9,
        topics: ['unitary_operator'],
        points: 10,
        summary:
          '$A=\\begin{pmatrix}1&2&3\\\\2&3&5\\\\3&5&8\\end{pmatrix}$: (א) דומה לאלכסונית; (ב) אינה דומה לאוניטרית',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'spectral_theorem_real',
            summary: '$A$ דומה למטריצה אלכסונית',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'unitary_operator',
            summary: '$A$ אינה דומה למטריצה אוניטרית',
          },
        ],
        wording: {
          text: 'נתונה $A=\\begin{pmatrix}1&2&3\\\\2&3&5\\\\3&5&8\\end{pmatrix}\\in M_3(\\mathbb{C})$. הוכיחו:',
          parts: [
            { id: 'א', text: '$A$ דומה למטריצה אלכסונית.' },
            { id: 'ב', text: '$A$ אינה דומה למטריצה אוניטרית.' },
          ],
        },
      },
      {
        id: 'Q10',
        number: 10,
        type: 'compute',
        topic: 'diagonalization',
        topics: ['matrix_similarity'],
        points: 10,
        summary:
          'האם $\\begin{pmatrix}1&2&3\\\\0&4&5\\\\0&0&6\\end{pmatrix}$ ו-$\\begin{pmatrix}6&5&3\\\\0&4&2\\\\0&0&1\\end{pmatrix}$ דומות מעל $\\mathbb{Z}_{11}$?',
        wording: {
          text: 'האם המטריצות הבאות מעל $\\mathbb{Z}_{11}$ דומות? ($\\mathbb{Z}_{11}=$ שדה השאריות מודולו 11).\n$\\begin{pmatrix}6&5&3\\\\0&4&2\\\\0&0&1\\end{pmatrix}\\quad\\begin{pmatrix}1&2&3\\\\0&4&5\\\\0&0&6\\end{pmatrix}$\nהוכיחו תשובתכם.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2008 (תשס"ח) — Moed B.  Source: full PDF p. 10.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2008s_ב_I',
    source: '80135_2008_2_2_1',
    year: 2008,
    moed: 'ב',
    semester: 'spring',
    date: '18.09.08',
    lecturers: ["פרופ' ענר שלו", 'מר שמואל ברגר'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 4,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'],
        note: "ענו על 4 מתוך 5 — 25 נק' כל אחת",
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        type: 'proof_theorem',
        topic: 'determinant_basics',
        points: 25,
        summary: '$\\det A\\neq0$ ⟺ שורות $A$ בת"ל',
        wording: {
          text: 'תהי $A$ מטריצה ריבועית מעל שדה $F$. הוכיחו כי הדטרמיננטה של $A$ אינה אפס אם ורק אם השורות של $A$ בלתי תלויות לינארית.',
        },
      },
      {
        id: 'Q2',
        number: 2,
        type: 'proof_theorem',
        topic: 'spectral_theorem_complex',
        points: 25,
        summary: '$V$ ממ"פ מעל $\\mathbb{C}$, $T$ נורמלית ⟹ קיים בסיס אורתונורמלי של ו"ע',
        wording: {
          text: 'יהי $V$ מרחב מכפלה פנימית ממימד סופי מעל $\\mathbb{C}$, ותהי $T:V\\to V$ העתקה נורמלית. הוכיחו כי קיים בסיס אורתונורמלי ל-$V$ המורכב מוקטורים עצמיים של $T$.',
        },
      },
      {
        id: 'Q3',
        number: 3,
        points: 25,
        summary:
          '(א) $A$ עם $x$ באלכסון ו-$c$ אחרת: נוסחה ל-$\\det$, פתרו $\\det(A)=0$; (ב) $\\det B=0$ ⟺ $n>2$',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'determinant_basics',
            summary:
              '$A\\in M_4$ עם $x$ באלכסון ו-$c$ בשאר: נוסחה מפורשת ל-$\\det A$ ופתרון $\\det A=0$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'determinant_basics',
            summary: '$B=(i+j-1)_{i,j=1}^n$: $\\det B=0$ ⟺ $n>2$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'נתונה $A=\\begin{pmatrix}x&c&c&c\\\\c&x&c&c\\\\c&c&x&c\\\\c&c&c&x\\end{pmatrix}$ כאשר $c$ קבוע. תנו נוסחא מפורשת לדטרמיננטה של $A$, ופתרו את המשוואה $\\det(A)=0$.',
            },
            {
              id: 'ב',
              text: 'נתונה המטריצה $B=\\begin{pmatrix}1&2&\\cdots&n-1&n\\\\2&3&\\dots&n&n+1\\\\3&4&\\cdots&n+1&n+2\\\\\\vdots&\\vdots&\\cdots&\\vdots&\\vdots\\\\n&n+1&\\cdots&2n-2&2n-1\\end{pmatrix}$. הוכיחו שהדטרמיננטה של $B$ שווה ל-0 אם ורק אם $n>2$.',
            },
          ],
        },
      },
      {
        id: 'Q4',
        number: 4,
        type: 'proof_short',
        topic: 'determinant_basics',
        points: 25,
        summary:
          '$\\mathrm{rank}(\\mathrm{adj}(A))=n,1,0$ לפי $\\mathrm{rank}(A)=n,\\,n-1,\\,\\leq n-2$',
        wording: {
          text: 'תהי $A$ מטריצה ריבועית מסדר $n$. הוכיחו: $rank(adj(A))=\\begin{cases}n&rank(A)=n\\\\1&rank(A)=n-1\\\\0&rank(A)\\le n-2\\end{cases}$.',
        },
      },
      {
        id: 'Q5',
        number: 5,
        type: 'compute',
        topic: 'diagonalization',
        topics: ['matrix_similarity'],
        points: 25,
        summary:
          'אילו מבין $\\begin{pmatrix}2&8\\\\2&2\\end{pmatrix},\\begin{pmatrix}2&0\\\\2&2\\end{pmatrix},\\begin{pmatrix}2&4\\\\4&2\\end{pmatrix},\\begin{pmatrix}6&0\\\\0&-2\\end{pmatrix}$ דומות?',
        wording: {
          text: 'אלו מבין המטריצות הבאות דומות? נמקו והסבירו את תשובתכם.\n$A=\\begin{pmatrix}2&8\\\\2&2\\end{pmatrix},\\ B=\\begin{pmatrix}2&0\\\\2&2\\end{pmatrix},\\ C=\\begin{pmatrix}2&4\\\\4&2\\end{pmatrix},\\ D=\\begin{pmatrix}6&0\\\\0&-2\\end{pmatrix}$',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2009 (תשס"ט) — Moed A.  Source: full PDF pp. 11–14.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2009s_א_I',
    source: '80135_2009_2_1_1',
    year: 2009,
    moed: 'א',
    semester: 'spring',
    date: '16.07.09',
    lecturers: ["פרופ' יעקב ורשבסקי", 'ד"ר דן רומיק'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: "חלק א'",
        points: 40,
        choose: 2,
        from: ['Q1', 'Q2', 'Q3'],
        note: "ענו על 2 מתוך 3 — 20 נק' כל אחת",
      },
      {
        name: "חלק ב'",
        points: 30,
        choose: 2,
        from: ['Q4', 'Q5', 'Q6'],
        note: "ענו על 2 מתוך 3 — 15 נק' כל אחת",
      },
      {
        name: "חלק ג'",
        points: 30,
        choose: 5,
        from: ['Q7', 'Q8', 'Q9', 'Q10', 'Q11'],
        note: "ענו על כל 5 — 6 נק' כל אחת (נכון/לא נכון + נימוק)",
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        type: 'proof_theorem',
        topic: 'orthogonal_complement',
        points: 20,
        summary:
          '(א) הגדירו משלים אורתוגונלי וסכום ישר; (ב) $V=U\\oplus U^\\perp$; (ג) $(U^\\perp)^\\perp=U$',
        wording: {
          text: "יהי $V$ מרחב מכפלה פנימית ממימד סופי ויהיו $U,U'\\subseteq V$ תתי-מרחבים.\nא. הגדר את המשלים האורתוגונלי של $U$ ואת המושג סכום ישר של $U$ ושל $U'$.\nב. הוכח ש-$U\\oplus U^\\perp=V$.\nג. הוכח ש-$(U^\\perp)^\\perp=U$.",
        },
      },
      {
        id: 'Q2',
        number: 2,
        type: 'proof_theorem',
        topic: 'unitary_operator',
        points: 20,
        summary:
          'שקילות (מ"פ מרוכב): (א) $T$ אוניטרית; (ב) $T^{-1}=T^*$; (ג) שומרת בסיס אורתונורמלי',
        wording: {
          text: 'תהי $T:V\\to V$ העתקה לינארית במרחב מכפלה פנימית מרוכב. הוכח שהתנאים הבאים שקולים:\nא. $T$ אוניטארית (הגדר מושג זה).\nב. $T$ הפיכה ו-$T^{-1}=T^*$.\nג. $T$ מעבירה כל בסיס אורתונורמלי לבסיס אורתונורמלי.',
        },
      },
      {
        id: 'Q3',
        number: 3,
        topics: ['minimal_polynomial'],
        points: 20,
        summary:
          '(א) נסחו והוכיחו קיילי-המילטון ל-$M_n(\\mathbb{C})$; (ב) הגדירו פולינום מינימלי והוכיחו שהוא מחלק את האופייני',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'cayley_hamilton',
            summary: 'נסחו והוכיחו את משפט קיילי-המילטון ל-$A\\in M_n(\\mathbb{C})$',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'minimal_polynomial',
            summary: 'הגדירו פולינום מינימלי והוכיחו שהוא מחלק את הפולינום האופייני',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'נסח והוכח את משפט קיילי-המילטון במקרה של מטריצות $A\\in M_n(\\mathbb{C})$.',
            },
            {
              id: 'ב',
              text: 'הגדר את הפולינום המינימלי של מטריצה $A\\in M_n(\\mathbb{C})$ והוכח שהוא מחלק את הפולינום האופייני.',
            },
          ],
        },
      },
      {
        id: 'Q4',
        number: 4,
        type: 'compute',
        topic: 'jordan_form',
        points: 15,
        summary:
          "$A=\\begin{pmatrix}5&0&0&0\\\\1&4&0&0\\\\2&3&3&0\\\\4&5&6&3\\end{pmatrix}$: (א) צורת ז'ורדן של $A$; (ב) $P$ הפיכה כך ש-$P^{-1}AP$ היא צורת ז'ורדן",
        wording: {
          text: "נתונה המטריצה $A=\\begin{pmatrix}5&0&0&0\\\\1&4&0&0\\\\2&3&3&0\\\\4&5&6&3\\end{pmatrix}$\nא. מצא את צורת ז'ורדן של $A$.\nב. מצא מטריצה הפיכה $P$ כך ש-$P^{-1}AP$ היא צורת ז'ורדן של $A$.",
        },
      },
      {
        id: 'Q5',
        number: 5,
        type: 'compute',
        topic: 'gram_schmidt',
        points: 15,
        summary:
          'מ"פ לא סטנדרטית $\\langle u,v\\rangle=v^tAu$, $A=\\begin{pmatrix}2&-1&0\\\\-1&2&0\\\\0&0&3\\end{pmatrix}$; בסיס אורתונורמלי',
        wording: {
          text: 'ב-$\\mathbb{R}^3$ נגדיר מכפלה פנימית לא סטנדרטית על ידי $\\langle v,u\\rangle=v^tAu$ כאשר $A=\\begin{pmatrix}2&-1&0\\\\-1&2&0\\\\0&0&3\\end{pmatrix}$\nמצא בסיס אורתונורמלי למרחב מכפלה פנימית זה (אין צורך להוכיח שזו אכן מכפלה פנימית).',
        },
      },
      {
        id: 'Q6',
        number: 6,
        type: 'compute',
        topic: 'spectral_theorem_real',
        points: 15,
        summary:
          '$A=\\begin{pmatrix}2&-1&-1\\\\-1&2&-1\\\\-1&-1&2\\end{pmatrix}$; מצאו $P$ אורתוגונלית ו-$D$ אלכסונית: $A=PDP^{-1}$',
        wording: {
          text: 'נתונה המטריצה $A=\\begin{pmatrix}2&-1&-1\\\\-1&2&-1\\\\-1&-1&2\\end{pmatrix}$\nמצא מטריצה אורתוגונלית $P$ ומטריצה אלכסונית $D$ כך ש-$A=PDP^{-1}$.',
        },
      },
      {
        id: 'Q7',
        number: 7,
        type: 'counterexample',
        topic: 'normal_operator',
        points: 6,
        summary: '$A$ נורמלית, $p\\in\\mathbb{C}[t]$ ⟹ $p(A)$ נורמלית?',
        wording: {
          text: 'נכון או לא נכון: אם $A\\in M_n(\\mathbb{C})$ מטריצה נורמלית, $p\\in\\mathbb{C}[t]$ פולינום, אז $p(A)$ נורמלית.',
        },
      },
      {
        id: 'Q8',
        number: 8,
        type: 'counterexample',
        topic: 'diagonalization',
        topics: ['matrix_similarity'],
        points: 6,
        summary: 'ל-$A$ יש $n$ ע"ע שונים, $A,B$ אותו פולינום אופייני ⟹ דומות?',
        wording: {
          text: 'נכון או לא נכון: תהיינה $A,B\\in M_n(F)$ כך של-$A$ יש $n$ ערכים עצמיים שונים. אם ל-$A$ ול-$B$ יש אותו פולינום אופייני אז הן דומות.',
        },
      },
      {
        id: 'Q9',
        number: 9,
        type: 'counterexample',
        topic: 'nilpotent_basic',
        points: 6,
        summary: 'לכל $v$ קיים $k$: $T^kv=0$ ⟹ $T$ נילפוטנטי?',
        wording: {
          text: 'נכון או לא נכון: יהי $V$ מרחב ווקטורי ממימד $n$. אם $T:V\\to V$ העתקה לינארית כך שלכל $v\\in V$ קיים $k$ כך ש-$T^kv=0$ אז $T$ נילפוטנטית.',
        },
      },
      {
        id: 'Q10',
        number: 10,
        type: 'counterexample',
        topic: 'jordan_form',
        topics: ['matrix_similarity'],
        points: 6,
        summary:
          '$A,B\\in M_n(\\mathbb{C})$ עם $f_A=f_B=(t-1)^3(t-2)^2(t-3)$ ו-$m_A=m_B=(t-1)^2(t-2)(t-3)$ ⟹ דומות?',
        wording: {
          text: 'נכון או לא נכון: כל שתי מטריצות $A,B\\in M_n(\\mathbb{C})$ שמקיימות $f_A(t)=f_B(t)=(t-1)^3(t-2)^2(t-3)$, $m_A(t)=m_B(t)=(t-1)^2(t-2)(t-3)$. הן דומות.',
        },
      },
      {
        id: 'Q11',
        number: 11,
        type: 'counterexample',
        topic: 'diagonalization',
        points: 6,
        summary: '(א) $T$ לכסינה ⟹ $T^2$ לכסינה? (ב) $T^2$ לכסינה ⟹ $T$ לכסינה?',
        wording: {
          text: 'נכון או לא נכון: תהי $T$ העתקה לינארית.\nא. אם $T$ ניתנת לליכסון אז גם $T^2$ ניתנת לליכסון.\nב. אם $T^2$ ניתנת לליכסון אז גם $T$ ניתנת לליכסון.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2009 (תשס"ט) — Moed B.  Source: full PDF pp. 15–18.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2009s_ב_I',
    source: '80135_2009_2_2_1',
    year: 2009,
    moed: 'ב',
    semester: 'spring',
    date: '06.08.09',
    lecturers: ["פרופ' יעקב ורשבסקי", 'ד"ר דן רומיק'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: "חלק א'",
        points: 40,
        choose: 2,
        from: ['Q1', 'Q2', 'Q3'],
        note: "ענו על 2 מתוך 3 — 20 נק' כל אחת",
      },
      {
        name: "חלק ב'",
        points: 30,
        choose: 2,
        from: ['Q4', 'Q5', 'Q6'],
        note: "ענו על 2 מתוך 3 — 15 נק' כל אחת",
      },
      {
        name: "חלק ג'",
        points: 30,
        choose: 5,
        from: ['Q7', 'Q8', 'Q9', 'Q10', 'Q11'],
        note: "ענו על כל 5 (7–11) — 6 נק' כל אחת",
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        topics: ['orthonormal_basis'],
        points: 20,
        summary:
          '(א) נסחו והוכיחו אי-שוויון קושי-שוורץ, ציינו מתי שוויון; (ב) קבוצה אורתונורמלית ⟹ בת"ל',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'cauchy_schwarz',
            summary: 'נסחו והוכיחו את אי-שוויון קושי-שוורץ, וציינו מתי מתקיים שוויון',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'orthonormal_basis',
            summary: 'קבוצה אורתונורמלית היא בלתי תלויה לינארית',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'נסח והוכח את אי-שיוויון קושי-שוורץ במרחב מכפלה פנימית. ציין במפורש מתי מתקיים שיוויון. (למי שמעדיף, מותר להניח שמרחב המכפלה הפנימית הוא מעל המספרים הממשיים).',
            },
            {
              id: 'ב',
              text: 'הוכח שקבוצה אורתונורמלית של וקטורים במרחב מכפלה פנימית היא בלתי תלויה לינארית.',
            },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        type: 'proof_theorem',
        topic: 'bilinear_form',
        points: 20,
        summary:
          '$\\mathrm{char}\\,F\\neq2$: (א) לכל תבנית בילינארית קיים בסיס שבו $[f]_B$ אלכסונית; (ב) $F=\\mathbb{C}$ ⟹ ייצוג $I_r$, מספר ה-1-ים יחיד',
        wording: {
          text: 'יהי $V$ מרחב וקטורי ממימד סופי מעל שדה $F$ עם מציין שונה מ-2.\nא. הוכח שלכל תבנית בילינארית $f:V\\times V\\to F$ קיים בסיס $B$ של $V$ כך שמטריצת הייצוג $[f]_B$ היא אלכסונית.\nב. אם $F=\\mathbb{C}$, הוכח שניתן לבחור את הבסיס $B$ כך שמתקיים $[f]_B=\\left(\\begin{array}{c|c}\\begin{matrix}1&&\\\\&\\ddots&\\\\&&1\\end{matrix}&0\\\\\\hline0&0\\end{array}\\right)$ ומספר ה-1-ים נקבע ביחידות.',
        },
      },
      {
        id: 'Q3',
        number: 3,
        type: 'proof_short',
        topic: 'normal_operator',
        topics: ['commuting_operators', 'self_adjoint', 'unitary_operator'],
        points: 20,
        summary:
          'שקילות: (א) $T$ נורמלית; (ב) $T=R+iS$ הרמיטיות מתחלפות; (ג) $T=HU=UH$, $H$ הרמיטית $U$ אוניטרית',
        wording: {
          text: "תהי $T:V\\to V$ העתקה לינארית במרחב מכפלה פנימית מרוכב ממימד סופי. הוכח שהתנאים הבאים שקולים:\nא. $T$ נורמלית.\nב. קיימות העתקות הרמיטיות $R,S:V\\to V$ כך ש-$T=R+iS$ וכך ש-$R\\circ S=S\\circ R$.\nג. קיימות העתקות $H,U:V\\to V$ כך ש-$H$ הרמיטית, $U$ אוניטארית ו-$T=H\\circ U=U\\circ H$.\n(רמז: מומלץ להוכיח בנפרד את השקילויות בין א' ל-ב' ובין א' ל-ג'.)",
        },
      },
      {
        id: 'Q4',
        number: 4,
        type: 'compute',
        topic: 'jordan_form',
        topics: ['matrix_similarity'],
        points: 15,
        summary:
          "האם $A=\\begin{pmatrix}1&1&0&0\\\\0&-1&1&0\\\\0&0&1&1\\\\0&0&0&-1\\end{pmatrix}$ ו-$B=\\begin{pmatrix}0&1&0&1\\\\1&0&0&0\\\\0&0&0&1\\\\0&0&1&0\\end{pmatrix}$ דומות? (רמז: צורות ז'ורדן)",
        wording: {
          text: "נתונות המטריצות $A=\\begin{pmatrix}1&1&0&0\\\\0&-1&1&0\\\\0&0&1&1\\\\0&0&0&-1\\end{pmatrix},\\quad B=\\begin{pmatrix}0&1&0&1\\\\1&0&0&0\\\\0&0&0&1\\\\0&0&1&0\\end{pmatrix}$\nהאם הן דומות? הוכח טענתך. (רמז: מצא צורות ז'ורדן...)",
        },
      },
      {
        id: 'Q5',
        number: 5,
        type: 'compute',
        topic: 'adjoint_operator',
        points: 15,
        summary:
          'מ"פ $\\langle v,u\\rangle=v^tAu$, $A=\\mathrm{diag}(1,2,3)$, $T=\\begin{pmatrix}1&2&3\\\\4&5&6\\\\7&8&9\\end{pmatrix}$; חשבו $T^*$',
        wording: {
          text: 'ב-$\\mathbb{R}^3$, נגדיר מכפלה פנימית לא סטנדרטית על ידי $\\langle v,u\\rangle=v^tAu$ כאשר $A=\\begin{pmatrix}1&0&0\\\\0&2&0\\\\0&0&3\\end{pmatrix}$\n(אין צורך להוכיח שזו אכן מכפלה פנימית). נתונה ההעתקה הלינארית $T\\begin{pmatrix}x\\\\y\\\\z\\end{pmatrix}=\\begin{pmatrix}1&2&3\\\\4&5&6\\\\7&8&9\\end{pmatrix}\\begin{pmatrix}x\\\\y\\\\z\\end{pmatrix}$\nחשב את ההעתקה הצמודה $T^*$.',
        },
      },
      {
        id: 'Q6',
        number: 6,
        type: 'compute',
        topic: 'spectral_theorem_complex',
        points: 15,
        summary:
          '$A=\\begin{pmatrix}1&0&i\\\\0&1&0\\\\-i&0&1\\end{pmatrix}$; מצאו $U$ אוניטרית ו-$D$ אלכסונית: $A=UDU^{-1}$',
        wording: {
          text: 'נתונה המטריצה $A=\\begin{pmatrix}1&0&i\\\\0&1&0\\\\-i&0&1\\end{pmatrix}$. מצא מטריצה אוניטארית $U$ ומטריצה אלכסונית $D$ כך ש-$A=UDU^{-1}$.',
        },
      },
      {
        id: 'Q7',
        number: 7,
        type: 'compute',
        topic: 'char_polynomial',
        topics: ['trace_basics', 'determinant_basics'],
        points: 6,
        summary:
          '$A=\\begin{pmatrix}1&2&i&i\\\\3&4&i&i\\\\0&0&5&1\\\\0&0&1&0\\end{pmatrix}\\in M_4(\\mathbb{C})$; חשבו $\\lambda_1\\lambda_2\\lambda_3\\lambda_4$ ו-$\\lambda_1+\\lambda_2+\\lambda_3+\\lambda_4$',
        wording: {
          text: 'תהי $A\\in M_4(\\mathbb{C})$ המוגדרת על ידי $A=\\begin{pmatrix}1&2&i&i\\\\3&4&i&i\\\\0&0&5&1\\\\0&0&1&0\\end{pmatrix}$\n(כאן $i=\\sqrt{-1}$). יהיו $\\lambda_1,\\lambda_2,\\lambda_3,\\lambda_4$ הערכים העצמיים של $A$ כולל ריבוי. חשב את $\\lambda_1\\lambda_2\\lambda_3\\lambda_4$ ואת $\\lambda_1+\\lambda_2+\\lambda_3+\\lambda_4$\n(רמז: ניתן לפתור כמעט בלי חישובים.)',
        },
      },
      {
        id: 'Q8',
        number: 8,
        type: 'counterexample',
        topic: 'jordan_form',
        topics: ['matrix_similarity'],
        points: 6,
        summary: '$A,B\\in M_4(\\mathbb{C})$ אותו פולינום אופייני ומינימלי ⟹ דומות?',
        wording: {
          text: 'נכון או לא נכון: אם $A,B$ שתי מטריצות ב-$M_4(\\mathbb{C})$ עם אותו פולינום אופייני ואותו פולינום מינימלי אז הן דומות.',
        },
      },
      {
        id: 'Q9',
        number: 9,
        type: 'counterexample',
        topic: 'unitary_operator',
        points: 6,
        summary: '$A$ אוניטרית וצמודה לעצמה ⟹ $A^2=I$?',
        wording: {
          text: 'נכון או לא נכון: אם $A\\in M_n(\\mathbb{C})$ אוניטארית וצמודה לעצמה אז $A^2=I$.',
        },
      },
      {
        id: 'Q10',
        number: 10,
        type: 'counterexample',
        topic: 'nilpotent_basic',
        points: 6,
        summary: '(א) מכפלת נילפוטנטיות נילפוטנטית? (ב) סכום נילפוטנטיות נילפוטנטי?',
        wording: {
          text: 'נכון או לא נכון:\nא. מכפלה של שתי מטריצות נילפוטנטיות היא מטריצה נילפוטנטית.\nב. סכום של שתי מטריצות נילפוטנטיות היא מטריצה נילפוטנטית.',
        },
      },
      {
        id: 'Q11',
        number: 11,
        type: 'counterexample',
        topic: 'unitary_operator',
        points: 6,
        summary:
          '$T$ אוניטרית: (א) קיים $\\lambda$: $T-\\lambda I$ לא הפיכה; (ב) הפיכה ל-$|\\lambda|\\neq1$; (ג) ל-$|\\lambda|=1$',
        wording: {
          text: 'נכון או לא נכון: תהי $T$ העתקה לינארית אוניטארית במרחב מכפלה פנימית מרוכב ממימד סופי.\nא. קיים $\\lambda\\in\\mathbb{C}$ כך ש-$T-\\lambda I$ אינה הפיכה.\nב. $T-\\lambda I$ הפיכה לכל $\\lambda$ כך ש-$|\\lambda|\\ne1$.\nג. $T-\\lambda I$ הפיכה לכל $\\lambda$ כך ש-$|\\lambda|=1$.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2010 (תש"ע)
  // ════════════════════════════════════════════════════════════════
  {
    code: '2010s_א_I',
    source: '80135_2010_2_1_1',
    year: 2010,
    moed: 'א',
    semester: 'spring',
    date: '07.07.10',
    lecturers: ["פרופ' צ. גלנדר", "פרופ' צליל סלע"],
    duration_hours: 3,
    total_points: 101,
    verified: true,
    parts: [
      {
        name: 'חלק I',
        points: 35,
        choose: 5,
        from: ['א1', 'א2', 'א3', 'ג1', 'ב1', 'ג2'],
        note: 'אמת/שקר עם נימוק קצר',
      },
      { name: 'חלק II', points: 32, choose: 2, from: ['ג3', 'ג4', 'ג5'] },
      { name: 'חלק III', points: 34, choose: 2, from: ['א4', 'ג6', 'ב2'] },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        type: 'counterexample',
        topic: 'cayley_hamilton',
        points: 7,
        summary: 'תהי $A$ מטריצה רגולרית. אזי $A^{-1}$ צירוף לינארי של $I, A, \\ldots, A^{n-1}$',
        wording: {
          text: 'הוכיחו או הפריכו: תהי $A$ מטריצה רגולרית. אזי $A^{-1}$ היא צירוף ליניארי של $I,A,\\dots,A^{n-1}$.',
        },
      },
      {
        id: 'א2',
        number: 2,
        type: 'counterexample',
        topic: 'primary_decomposition',
        points: 7,
        summary:
          '$V_1, V_2, V_3$ ת"מ של $V$. אם $V_1+V_2+V_3=V$ וגם $\\sum\\dim V_i=\\dim V$ אז $V=V_1\\oplus V_2\\oplus V_3$',
        wording: {
          text: 'הוכיחו או הפריכו: יהיו $V_1,V_2,V_3$ תתי-מרחבים של מרחב וקטורי $V$. אם $V_1+V_2+V_3=V$ ו-$\\sum_{i=1}^3\\dim(V_i)=\\dim(V)$ אזי: $V=V_1\\oplus V_2\\oplus V_3$.',
        },
      },
      {
        id: 'א3',
        number: 3,
        type: 'counterexample',
        topic: 'trace_basics',
        points: 7,
        summary: '$A,B\\in M_n(\\mathbb{C})$ ⟹ סכום הע"ע של $AB$ שווה לסכום הע"ע של $BA$',
        wording: {
          text: 'הוכיחו או הפריכו: תהיינה $A,B\\in M_n(\\mathbb{C})$. אזי סכום הע"ע של $AB$ שווה לסכום הע"ע של $BA$.',
        },
      },
      {
        id: 'ג1',
        number: 4,
        type: 'counterexample',
        topic: 'nilpotent_classify',
        points: 7,
        summary:
          '$A,B\\in M_5(\\mathbb{C})$ נילפוטנטיות ⟹ $A\\sim B$ אמ"מ הן מאותו סדר נילפוטנטיות',
        wording: {
          text: 'הוכיחו או הפריכו: תהיינה $A,B\\in M_5(\\mathbb{C})$ מטריצות נילפוטנטיות. אזי $A$ ו-$B$ דומות אם ורק אם הן מאותו סדר נילפוטנטיות.',
        },
      },
      {
        id: 'ב1',
        number: 5,
        type: 'counterexample',
        topic: 'unitary_operator',
        points: 7,
        summary: '$T:V\\to V$ אוניטרי בעל ע"ע יחיד $\\lambda$ על מעגל היחידה ⟹ $\\lambda$ ממשי',
        wording: {
          text: 'הוכיחו או הפריכו: יהי $V$ מרחב אוניטרי ותהיה $T:V\\to V$ טרנספורמציה אוניטרית בעלת ע"ע יחיד $\\lambda$ על מעגל היחידה (במישור המרוכב). אזי $\\lambda$ ממשי.',
        },
      },
      {
        id: 'ג2',
        number: 6,
        type: 'counterexample',
        topic: 'nilpotent_basic',
        topics: ['commuting_operators'],
        points: 7,
        summary: '$T,S$ נילפוטנטיות מתחלפות ⟹ $T+S$ נילפוטנטית',
        wording: {
          text: 'הוכיחו או הפריכו: יהי $V$ מ"ו ותהיינה $T,S$ טרנספורמציות נילפוטנטיות מתחלפות מ-$V$ לעצמו. אזי $R=T+T+S$ היא טרנספורמציה נילפוטנטית.',
        },
      },
      {
        id: 'ג3',
        number: 7,
        type: 'proof_theorem',
        topic: 'cauchy_schwarz',
        points: 16,
        summary: 'נסחו והוכיחו את אי-שוויון קושי-שוורץ',
        wording: { text: 'נסחו והוכיחו את אי-שוויון קושי-שוורץ.' },
      },
      {
        id: 'ג4',
        number: 8,
        type: 'proof_theorem',
        topic: 'sylvester_inertia',
        points: 16,
        summary: 'נסחו והוכיחו את משפט ההתמדה של סילבסטר (לתבניות ביליניאריות סימטריות ממשיות)',
        wording: {
          text: 'נסחו והוכיחו את משפט ההתמדה של Sylvester (לתבניות בליניאריות סימטריות ממשיות).',
        },
      },
      {
        id: 'ג5',
        number: 9,
        type: 'proof_theorem',
        topic: 'spectral_theorem_complex',
        points: 16,
        summary:
          '$T:V\\to V$ נורמלי על מ"מ פנימית מרוכבת ממ"ס ⟹ קיים בסיס אורתונורמלי שמלכסן את $T$',
        wording: {
          text: 'הוכיחו: יהי $V$ מרחב אוניטרי ממימד סופי, ותהי $T:V\\to V$ טרנספורמציה נורמלית. אזי קיים ל-$V$ בסיס אורתונורמלי שביחס אליו $T$ מיוצגת על-ידי מטריצה אלכסונית.',
        },
      },
      {
        id: 'א4',
        number: 10,
        type: 'proof_theorem',
        topic: 'triangulation',
        points: 17,
        summary:
          '$A\\in M_n(\\mathbb{F})$ דומה למשולשת עליונה אמ"מ הפולינום האופייני שלה מתפרק לגורמים לינאריים',
        wording: {
          text: 'הראו כי מטריצה $A\\in M_n(F)$ דומה למטריצה משולשית עליונה אם ורק אם הפולינום האופייני שלה מתפרק לגורמים ליניאריים.',
        },
      },
      {
        id: 'ג6',
        number: 11,
        topics: ['spectral_theorem_complex'],
        points: 17,
        summary:
          '$T$ הרמיטית: (א) קיימים ע"ע $\\lambda,\\mu$ של $T$ כך ש-$\\lambda\\leq\\frac{\\langle Tv,v\\rangle}{\\langle v,v\\rangle}\\leq\\mu$ לכל $v\\neq0$; (ב) $T,S$ הרמיטיות עם ע"ע ב-$[a,b]$ ו-$[c,d]$ ⟹ ע"ע של $T+S$ ב-$[a+c,b+d]$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'self_adjoint',
            summary:
              'קיימים ע"ע $\\lambda,\\mu$ של $T$ כך ש-$\\lambda\\leq\\frac{\\langle Tv,v\\rangle}{\\langle v,v\\rangle}\\leq\\mu$ לכל $v\\neq0$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'self_adjoint',
            summary: 'ע"ע של $T,S$ ב-$[a,b]$ ו-$[c,d]$ ⟹ ע"ע של $T+S$ ב-$[a+c,b+d]$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהא $T$ העתקה הרמיטית על מרחב אוניטרי $V$. אזי קיימים ע"ע $\\lambda,\\mu$ של $T$ כך ש: $\\lambda\\le\\frac{(Tv,v)}{(v,v)}\\le\\mu\\quad\\forall v\\ne0$',
            },
            {
              id: 'ב',
              text: '$S,T$ הרמיטיות כך שהע"ע של $T$ נמצאים בקטע $[a,b]$ ושל $S$ בקטע $[c,d]$. אזי $T+S$ הרמיטית וערכיה העצמיים בקטע $[a+c,b+d]$.',
            },
          ],
        },
      },
      {
        id: 'ב2',
        number: 12,
        type: 'proof_short',
        topic: 'inner_product_axioms',
        topics: ['bilinear_form'],
        points: 17,
        summary:
          '$V$ אוקלידי עם בסיס $v_1,\\ldots,v_n$, $a_{ij}=\\langle v_i,v_j\\rangle$: הראו ש-$A=(a_{ij})$ מייצגת תבנית בילינארית סימטרית מוגדרת חיובית',
        wording: {
          text: 'יהי $V$ מרחב אוקלידי עם בסיס $v_1,\\dots,v_n$. נגדיר מטריצה $A=(a_{ij})$ על-ידי $a_{ij}=(v_i,v_j)$. הראו כי המטריצה $A$ מייצגת תבנית בילינארית סימטרית מוגדרת חיובית.',
        },
      },
    ],
  },
  {
    code: '2010s_ב_I',
    source: '80135_2010_2_2_1',
    year: 2010,
    moed: 'ב',
    semester: 'spring',
    date: '12.08.10',
    lecturers: ["פרופ' צ. גלנדר", "פרופ' צליל סלע"],
    duration_hours: 3,
    total_points: 101,
    verified: true,
    parts: [
      {
        name: 'חלק I',
        points: 35,
        choose: 5,
        from: ['א1', 'ג1', 'ג2', 'ב1', 'ג3', 'ב2'],
        note: 'אמת/שקר עם נימוק',
      },
      { name: 'חלק II', points: 32, choose: 2, from: ['ג4', 'ב3', 'א2'] },
      { name: 'חלק III', points: 34, choose: 2, from: ['ג5', 'ג6', 'א3'] },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        type: 'counterexample',
        topic: 'projection_reflection',
        points: 7,
        summary: '$P:V\\to V$ ל"ל המקיים $P^2=P$ ⟹ $V=\\ker P\\oplus \\mathrm{Im}\\, P$',
        wording: {
          text: 'הוכיחו או הפריכו: יהי $V$ מרחב וקטורי ותהי $P:V\\to V$ טרנספורמציה המקיימת $P^2=P$. אזי: $V=\\ker P\\oplus\\mathrm{Im}\\,P$.',
        },
      },
      {
        id: 'ג1',
        number: 2,
        type: 'counterexample',
        topic: 'self_adjoint',
        points: 7,
        summary: 'לא קיימת $A\\in M_n(\\mathbb{C})$ כך ש-$AA^*+I=\\frac{3}{2}A$',
        wording: {
          text: 'הוכיחו או הפריכו: לא קיימת מטריצה $A\\in M_n(\\mathbb{C})$ כך ש: $AA^*+I=\\frac{3}{2}A$.',
        },
      },
      {
        id: 'ג2',
        number: 3,
        type: 'counterexample',
        topic: 'normal_operator',
        topics: ['commuting_operators'],
        points: 7,
        summary: '$T,S$ נורמליות מתחלפות ⟹ $TS$ נורמלית',
        wording: {
          text: 'הוכיחו או הפריכו: תהיינה $T,S$ טרנספורמציות נורמליות ממרחב $V$ לעצמו. אזי $TS$ היא טרנספורמציה נורמלית.',
        },
      },
      {
        id: 'ב1',
        number: 4,
        type: 'counterexample',
        topic: 'nilpotent_classify',
        points: 7,
        summary:
          '$A\\in M_n(\\mathbb{C})$ נילפוטנטית מסדר $r>\\frac{n}{4}$ ⟹ לא קיימת $B\\in M_n(\\mathbb{C})$ עם $B^3=A$',
        wording: {
          text: 'הוכיחו או הפריכו: תהי $A\\in M_n(\\mathbb{C})$ נילפוטנטית מסדר $\\frac{n}{4}<r$. אזי לא קיימת מטריצה $B\\in M_n(\\mathbb{C})$ כך ש: $B^3=A$.',
        },
      },
      {
        id: 'ג3',
        number: 5,
        type: 'counterexample',
        topic: 'adjoint_operator',
        points: 7,
        summary: '$V$ מרחב אוניטרי, $T:V\\to V$ ⟹ $(\\mathrm{Im}\\,T)^\\perp=\\ker T^*$',
        wording: {
          text: 'הוכיחו או הפריכו: יהי $V$ מרחב אוניטרי, $T:V\\to V$. אזי: $(\\mathrm{Im}\\,T)^\\perp=\\ker T^*$.',
        },
      },
      {
        id: 'ב2',
        number: 6,
        type: 'counterexample',
        topic: 'nilpotent_classify',
        topics: ['matrix_similarity'],
        points: 7,
        summary: '$A$ נילפוטנטית ⟹ $A$ דומה ל-$A^t$',
        wording: {
          text: 'הוכיחו או הפריכו: תהי $A\\in M_n(\\mathbb{C})$ מטריצה נילפוטנטית. אזי $A$ דומה ל-$A^t$.',
        },
      },
      {
        id: 'ג4',
        number: 7,
        type: 'proof_theorem',
        topic: 'adjoint_operator',
        points: 16,
        summary:
          '$\\varphi\\in V^*$ פונקציונל לינארי על מ"מ פנימית ממ"ס ⟹ קיים $u\\in V$ יחיד עם $\\varphi(v)=\\langle u,v\\rangle$',
        wording: {
          text: 'הוכיחו: יהי $V$ מרחב אוניטרי ממימד סופי, ויהיה $\\varphi\\in V^*$ פונקציונל ליניארי. אזי קיים וקטור $u\\in V$ יחיד כך שלכל $v\\in V$: $\\varphi(v)=(u,v)$',
        },
      },
      {
        id: 'ב3',
        number: 8,
        type: 'proof_theorem',
        topic: 'bilinear_form',
        points: 16,
        summary:
          'כל תבנית בילינארית מרוכבת מיוצגת על-ידי מטריצה $D_r\\in M_{m\\times n}(\\mathbb{C})$ שבפינה השמאלית העליונה שלה $I_r$ ואפסים בשאר',
        wording: {
          text: 'הראו כי כל תבנית בילינארית מרוכבת מיוצגת על-ידי מטריצה מהצורה $D_r$. $D_r\\in M_{m\\times n}(\\mathbb{C})$ שבפינה השמאלית העליונה שלה מטריצת יחידה $I_r$.',
        },
      },
      {
        id: 'א2',
        number: 9,
        type: 'proof_theorem',
        topic: 'primary_decomposition',
        points: 16,
        summary:
          '$\\lambda_1\\neq\\lambda_2$ ע"ע שונים של $T$ ⟹ $V_{\\lambda_1}+V_{\\lambda_2}=V_{\\lambda_1}\\oplus V_{\\lambda_2}$ (מרחבים מוכללים)',
        wording: {
          text: 'הוכיחו: יהיו $\\lambda_1,\\lambda_2$ ע"ע שונים של טרנספורמציה ליניארית $T:V\\to V$. יהי $V_{\\lambda_i}=\\{v\\in V\\mid\\exists m\\ (T-\\lambda_iI)^mv=0\\}$. אזי: $V_{\\lambda_1}+V_{\\lambda_2}=V_{\\lambda_1}\\oplus V_{\\lambda_2}$.',
        },
      },
      {
        id: 'ג5',
        number: 10,
        type: 'proof_short',
        topic: 'orthogonal_operator',
        points: 17,
        summary: '$A\\in M_3(\\mathbb{R})$ אורתוגונלית, $\\det A=-1$ ⟹ $-1$ הוא ע"ע של $A$',
        wording: {
          text: 'תהא $A\\in M_3(\\mathbb{R})$ מטריצה אורתוגונלית. הראו כי אם $det(A)=-1$ אזי $-1$ הוא ע"ע של $A$.',
        },
      },
      {
        id: 'ג6',
        number: 11,
        topics: ['invariant_subspace'],
        points: 17,
        summary:
          '$V$ אוניטרי, $U\\leq V$: (א) $U$ הוא $T$-אינווריאנטי ⟺ $U^\\perp$ הוא $T^*$-אינווריאנטי; (ב) דוגמה ל-$U$ שהוא $T$-אינווריאנטי ולא $T^*$-אינווריאנטי',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'adjoint_operator',
            summary: '$U$ הוא $T$-אינווריאנטי ⟺ $U^\\perp$ הוא $T^*$-אינווריאנטי',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'adjoint_operator',
            summary: 'מצאו $T,U,V$ כך ש-$U$ הוא $T$-אינווריאנטי אך לא $T^*$-אינווריאנטי',
          },
        ],
        wording: {
          text: 'יהי $V$ מרחב אוניטרי. $T:V\\to V$.',
          parts: [
            {
              id: 'א',
              text: '$U\\le V$ הוא $T$ אינוריאנטי אם ורק אם $U^\\perp$ הוא $T^*$ אינוריאנטי.',
            },
            {
              id: 'ב',
              text: 'מצאו דוגמה ל-$T,U,V$ כנ"ל כך ש-$U$ הוא $T$ אינוריאנטי אך לא $T^*$ אינוריאנטי.',
            },
          ],
        },
      },
      {
        id: 'א3',
        number: 12,
        type: 'compute',
        topic: 'cyclic_subspace',
        points: 17,
        summary:
          '$T:V\\to V$ דו-מימדי, לא סקלרי, $\\mathrm{tr}\\,T=b$, $\\det T=a$ ⟹ קיים $\\alpha$: $\\{\\alpha, T\\alpha\\}$ בסיס; כתבו את המטריצה ב-$\\{\\alpha, T\\alpha\\}$',
        wording: {
          text: 'יהי $V$ מ"ו דו-מימדי ו: $T:V\\to V$ טרנספורמציה לינארית לא סקלרית שעבורה $det(T)=a$, $tr(T)=b$. הראו כי קיים וקטור $\\alpha\\in V$ כך ש: $\\{\\alpha,T\\alpha\\}$ מהווים בסיס. רשמו את המטריצה המתאימה ל-$T$ לפי בסיס זה.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2011 (תשע"א)
  // ════════════════════════════════════════════════════════════════
  {
    code: '2011s_א_I',
    source: '80135_2011_2_1_1',
    year: 2011,
    moed: 'א',
    semester: 'spring',
    date: '16.06.11',
    lecturers: ["פרופ' יעקב ורשבסקי", 'ד"ר יבגני סטרחוב'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      { name: "חלק א'", points: 40, choose: 2, from: ['א1', 'ג1', 'ג2'] },
      { name: "חלק ב'", points: 30, choose: 2, from: ['ג3', 'ב1', 'ג4'] },
      {
        name: "חלק ג'",
        points: 30,
        choose: 5,
        from: ['ג5', 'ב2', 'ב3', 'ג6', 'א2', 'א3'],
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        type: 'proof_theorem',
        topic: 'cayley_hamilton',
        points: 20,
        summary: 'הוכיחו את משפט קיילי-המילטון: $f_T(T)=0$',
        wording: {
          text: 'הוכיחו את משפט קיילי המילטון: נניח ש-$V$ הוא מרחב וקטורי ממימד סופי מעל $\\mathbb{C}$ ו-$T:V\\to V$ העתקה לינארית. נסמן ב-$f_T$ את הפולינום האופייני של $T$. אזי $f_T(T)=0$.',
        },
      },
      {
        id: 'ג1',
        number: 2,
        points: 20,
        summary: 'א) משפט גרם-שמידט; ב) כל מ"מ פנימית סוף-מימדית יש לה בסיס אורתונורמלי',
        subparts: [
          {
            id: 'א',
            points: 15,
            type: 'proof_theorem',
            topic: 'gram_schmidt',
            summary: 'הוכיחו את משפט גרם-שמידט',
          },
          {
            id: 'ב',
            points: 5,
            type: 'proof_theorem',
            topic: 'orthonormal_basis',
            summary: 'כל מ"מ פנימית ממ"ס יש לה בסיס אורתונורמלי',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'הוכיחו את משפט גרם-שמידט: יהי $V$ מרחב מכפלה פנימית. תהי $(v_1,\\dots,v_m)$ קבוצה בלתי תלויה לינארית של וקטורים ב-$V$. אזי קיימת קבוצה אורתונורמלית $(e_1,\\dots,e_m)$ של וקטורים ב-$V$ כך ש-$\\mathrm{span}(v_1,\\dots,v_j)=\\mathrm{span}(e_1,\\dots,e_j)$ עבור $j=1,\\dots,m$.',
            },
            { id: 'ב', text: 'הוכיחו שלכל מרחב מכפלה פנימית סוף מימדי יש בסיס אורתונורמלי.' },
          ],
        },
      },
      {
        id: 'ג2',
        number: 3,
        type: 'proof_theorem',
        topic: 'spectral_theorem_complex',
        points: 20,
        summary: '$V$ מ"פ מרוכב ממ"ס: $T$ נורמלית ⟺ $T$ לכסינה בבסיס אורתונורמלי',
        wording: {
          text: 'נניח ש-$V$ הוא מרחב מכפלה פנימית ממימד סופי מעל $\\mathbb{C}$ ו-$T:V\\to V$ העתקה לינארית. הוכיחו כי $T$ העתקה נורמלית אם ורק אם $T$ לכסינה בבסיס אורתונורמלי.',
        },
      },
      {
        id: 'ג3',
        number: 4,
        points: 15,
        summary:
          '$A=\\begin{pmatrix}2&0&0&1\\\\0&1&0&0\\\\0&0&1&0\\\\1&0&0&2\\end{pmatrix}$: לכסון אורתוגונלי + חישוב $\\mathrm{tr}(A^{2011})$',
        subparts: [
          {
            id: 'א',
            points: 10,
            type: 'compute',
            topic: 'spectral_theorem_real',
            summary: 'מצאו $O$ אורתוגונלית ו-$D$ אלכסונית: $O^{-1}AO=D$',
          },
          {
            id: 'ב',
            points: 5,
            type: 'compute',
            topic: 'trace_basics',
            summary: 'חשבו $\\mathrm{tr}(A^{2011})$',
          },
        ],
        wording: {
          text: 'תהי $A\\in M_4(\\mathbb{R})$ נתונה על-ידי: $A=\\begin{pmatrix}2&0&0&1\\\\0&1&0&0\\\\0&0&1&0\\\\1&0&0&2\\end{pmatrix}$.',
          parts: [
            {
              id: 'א',
              text: 'לכסנו אורתוגונלית את $A$. כלומר, מצאו מטריצה אורתוגונלית $O\\in M_4(\\mathbb{R})$ ומטריצה אלכסונית $D\\in M_4(\\mathbb{R})$ כך ש-$O^{-1}\\cdot A\\cdot O=D$.',
            },
            { id: 'ב', text: 'חשבו את $\\mathrm{trace}(A^{2011})$.' },
          ],
        },
      },
      {
        id: 'ב1',
        number: 5,
        points: 15,
        summary: "$T(p(x))=p'(x)+p(x+1)$ על $\\mathbb{C}_2[x]$: פולינום אופייני, ע\"ע, צורת ז'ורדן",
        subparts: [
          {
            id: 'א',
            points: 5,
            type: 'compute',
            topic: 'char_polynomial',
            summary: 'מצאו את הפולינום האופייני',
          },
          {
            id: 'ב',
            points: 5,
            type: 'compute',
            topic: 'diagonalization',
            summary: 'מצאו ע"ע, בסיסים, האם $T$ לכסין?',
          },
          {
            id: 'ג',
            points: 5,
            type: 'compute',
            topic: 'jordan_form',
            summary: "מצאו את צורת ז'ורדן של $T$ (ללא בסיס מז'רדן)",
          },
        ],
        wording: {
          text: "נגדיר העתקה $T:\\mathbb{C}_2[x]\\to\\mathbb{C}_2[x]$ על-ידי: $T(p(x))=p'(x)+p(x+1)$ (אם $p(x)=a_2x^2+a_1x+a_0$ אז $p'(x)=2a_2x+a_1$).",
          parts: [
            { id: 'א', text: 'מצאו את הפולינום האופייני $f_T(x)$ של $T$.' },
            {
              id: 'ב',
              text: 'מצאו את הערכים העצמיים של $T$. עבור כל אחד מהערכים העצמיים מצאו בסיס למרחב הנפרש על ידי הוקטורים העצמיים של $T$. האם $T$ לכסינה?',
            },
            {
              id: 'ג',
              text: "מצאו את צורת ג'ורדן של $T$. נמקו. (אין צורך למצוא בסיס בו $T$ מיוצגת על-ידי מטריצת ג'ורדן אלא רק את הצורה עצמה.)",
            },
          ],
        },
      },
      {
        id: 'ג4',
        number: 6,
        points: 15,
        summary:
          'ההטלה האורתוגונלית $P_U$ על $U=\\{x-2z=0\\}\\subset\\mathbb{R}^3$: מטריצה בבסיס סטנ\', ע"ע, נקודה הקרובה ל-$(1,2,3)$',
        subparts: [
          {
            id: 'א',
            points: 7,
            type: 'compute',
            topic: 'orthogonal_projection',
            summary: 'מצאו את המטריצה של $P_U$ בבסיס הסטנדרטי',
          },
          {
            id: 'ב',
            points: 4,
            type: 'compute',
            topic: 'orthogonal_projection',
            summary: 'ע"ע, בסיס למרחבים העצמיים, האם $P_U$ לכסינה?',
          },
          {
            id: 'ג',
            points: 4,
            type: 'compute',
            topic: 'orthogonal_projection',
            summary: 'נקודה ב-$U$ הקרובה ל-$(1,2,3)$ ומרחק',
          },
        ],
        wording: {
          text: 'יהי $V=\\mathbb{R}^3$ עם המכפלה הפנימית הסטנדרטית. נגדיר מישור ב-$V$ על-ידי $U=\\left\\{\\begin{pmatrix}x\\\\y\\\\z\\end{pmatrix}\\in\\mathbb{R}^3\\mid x-2z=0\\right\\}$. $U$ תת-מרחב של $V$. תהי $P_U:V\\to V$ ההטלה האורתוגונלית על $U$.',
          parts: [
            { id: 'א', text: 'מצאו את המטריצה שמייצגת את $P_U$ לפי הבסיס הסטנדרטי של $V$.' },
            {
              id: 'ב',
              text: 'מצאו את הערכים העצמיים של $P_U$. עבור כל אחד מהערכים העצמיים מצאו בסיס למרחב הנפרש על ידי הוקטורים העצמיים של $P_U$. האם $P_U$ לכסינה?',
            },
            {
              id: 'ג',
              text: 'מה היא הנקודה הקרובה ביותר לנקודה $p=\\begin{pmatrix}1\\\\2\\\\3\\end{pmatrix}$ שנמצאת על המישור $U$? מה המרחק בין $p$ ל-$U$?',
            },
          ],
        },
      },
      {
        id: 'ג5',
        number: 7,
        type: 'proof_short',
        topic: 'spectral_theorem_real',
        points: 6,
        summary: '$A\\in M_n(\\mathbb{R})$ סימטרית, $A^{10}=I$ ⟹ $A^2=I$',
        wording: {
          text: 'תהי $A\\in M_n(\\mathbb{R})$ מטריצה סימטרית. נניח כי $A^{10}=I$. הוכיחו כי $A^2=I$.',
        },
      },
      {
        id: 'ב2',
        number: 8,
        type: 'proof_theorem',
        topic: 'projection_reflection',
        points: 6,
        summary: '$P:V\\to V$ עם $P^2=P$ ⟹ $V=\\ker P\\oplus\\mathrm{Im}\\,P$',
        wording: {
          text: 'יהי $V$ מרחב וקטורי ממימד סופי. תהי $P:V\\to V$ העתקה לינארית המקיימת $P^2=P$. הוכיחו: $V=\\ker P\\oplus\\mathrm{Im}P$.',
        },
      },
      {
        id: 'ב3',
        number: 9,
        type: 'compute',
        topic: 'nilpotent_classify',
        points: 6,
        summary:
          'מספר מקסימלי של מטריצות נילפוטנטיות $3\\times3$ מעל $\\mathbb{C}$ שאף שתיים לא דומות',
        wording: {
          text: 'מהו המספר המקסימלי של מטריצות נילפוטנטיות $3\\times3$ מעל $\\mathbb{C}$ שאף שתיים מהן אינן דומות? נמקו.',
        },
      },
      {
        id: 'ג6',
        number: 10,
        type: 'proof_short',
        topic: 'unitary_operator',
        topics: ['cauchy_schwarz'],
        points: 6,
        summary: '$T:V\\to V$ אוניטרי ⟹ $|\\langle Tv,v\\rangle|\\leq\\|v\\|^2$',
        wording: {
          text: 'יהי $V$ מרחב מכפלה פנימית ממימד סופי מעל $\\mathbb{C}$. תהי $T:V\\to V$ העתקה לינארית אוניטרית. הוכיחו ש-$|\\langle Tv,v\\rangle|\\le\\|v\\|^2$ לכל $v\\in V$.',
        },
      },
      {
        id: 'א2',
        number: 11,
        type: 'counterexample',
        topic: 'invariant_subspace',
        points: 6,
        summary: '$W$ $T$-אינווריאנטי ⟹ קיים $U$ $T$-אינווריאנטי עם $V=W\\oplus U$?',
        wording: {
          text: 'הוכיחו או תנו דוגמא נגדית: יהי $V$ מרחב וקטורי ממימד סופי מעל השדה $\\mathbb{F}$. תהי $T:V\\to V$ העתקה לינארית ויהי $W\\subseteq V$ תת-מרחב $T$-אינווריאנטי. אזי קיים תת-מרחב $U\\subseteq V$ גם כן $T$-אינווריאנטי כך ש-$V=W\\oplus U$.',
        },
      },
      {
        id: 'א3',
        number: 12,
        type: 'counterexample',
        topic: 'self_adjoint',
        points: 6,
        summary: 'כל ע"ע של $T:V\\to V$ ממשיים (מעל $\\mathbb{C}$) ⟹ $T=T^*$?',
        wording: {
          text: 'הוכיחו או תנו דוגמא נגדית: יהי $V$ מרחב מכפלה פנימית ממימד סופי מעל $\\mathbb{C}$. תהי $T:V\\to V$ העתקה לינארית. אם כל הערכים העצמיים של $T$ הם ממשיים, אז $T=T^*$.',
        },
      },
    ],
  },
  {
    code: '2011s_ב_I',
    source: '80135_2011_2_2_1',
    year: 2011,
    moed: 'ב',
    semester: 'spring',
    date: '19.07.11',
    lecturers: ["פרופ' יעקב ורשבסקי", 'ד"ר יבגני סטרחוב'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      { name: "חלק א'", points: 40, choose: 2, from: ['א1', 'ג1', 'ב1'] },
      { name: "חלק ב'", points: 30, choose: 2, from: ['ג2', 'ב2', 'ב3'] },
      {
        name: "חלק ג'",
        points: 30,
        choose: 5,
        from: ['ג3', 'ג4', 'ב4', 'ג5', 'ג6', 'ב5'],
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        points: 20,
        summary:
          'א) $v_1,\\ldots,v_n$ ו"ע לע"ע שונים ⟹ בת"ל; ב) $T:V\\to V$ עם $\\dim V$ ע"ע שונים ⟹ $T$ לכסין',
        subparts: [
          {
            id: 'א',
            points: 15,
            type: 'proof_theorem',
            topic: 'eigenvectors_independent',
            summary: 'ו"ע השייכים לע"ע שונים בת"ל',
          },
          {
            id: 'ב',
            points: 5,
            type: 'proof_theorem',
            topic: 'diagonalization',
            summary: '$\\dim V$ ע"ע שונים ⟹ $T$ לכסין',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $T:V\\to V$ העתקה לינארית, $v_1,\\dots,v_n$ וקטורים עצמיים של $T$ השייכים לערכים עצמיים שונים $\\lambda_1,\\dots,\\lambda_n$. הוכיחו ש-$(v_1,\\dots,v_n)$ בלתי תלויים לינארית.',
            },
            {
              id: 'ב',
              text: 'יהי $V$ מרחב וקטורי ממימד סופי. הוכיחו שאם להעתקה לינארית $T:V\\to V$ יש $\\dim V$ ערכים עצמיים שונים אזי $T$ לכסינה.',
            },
          ],
        },
      },
      {
        id: 'ג1',
        number: 2,
        points: 20,
        summary:
          'א) משפט רייס: $\\varphi(u)=\\langle u, v\\rangle$ עם $v$ יחיד; ב) $(T^*)^*=T$ ו-$(TS)^* = S^*T^*$',
        subparts: [
          {
            id: 'א',
            points: 12,
            type: 'proof_theorem',
            topic: 'adjoint_operator',
            summary:
              '$\\varphi\\in V^*$ ⟹ קיים $v\\in V$ יחיד עם $\\varphi(u)=\\langle u,v\\rangle$',
          },
          {
            id: 'ב',
            points: 8,
            type: 'proof_theorem',
            topic: 'adjoint_operator',
            summary: 'הוכיחו $(T^*)^*=T$ ו-$(TS)^*=S^*T^*$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $\\varphi$ פונקציונל לינארי על מרחב מכפלה פנימית ממימד סופי $V$. הוכיחו כי קיים $v\\in V$ יחיד כך ש-$\\varphi(u)=\\langle u,v\\rangle$ לכל $u\\in V$. שימו לב: יש להוכיח קיום ויחידות.',
            },
            {
              id: 'ב',
              text: 'יהיו $V,U,W$ מרחבי מכפלה פנימית ממימד סופי. יהיו $T:V\\to W$ ו-$S:U\\to V$ העתקות לינארית. הוכיחו ש-$(T^*)^*=T$ וכן ש-$(TS)^*=S^*T^*$.',
            },
          ],
        },
      },
      {
        id: 'ב1',
        number: 3,
        points: 20,
        summary:
          'א) $N$ נילפוטנטי ⟹ $I+N$ יש שורש ריבועי; ב) $T$ הפיכה (מעל $\\mathbb{C}$) ⟹ $T$ יש שורש ריבועי',
        subparts: [
          {
            id: 'א',
            points: 6,
            type: 'proof_short',
            topic: 'nilpotent_basic',
            summary: '$N$ נילפוטנטי ⟹ ל-$I+N$ יש שורש ריבועי',
          },
          {
            id: 'ב',
            points: 14,
            type: 'proof_short',
            topic: 'primary_decomposition',
            summary: '$T$ הפיכה מעל $\\mathbb{C}$ ⟹ ל-$T$ יש שורש ריבועי',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $N:V\\to V$ העתקה לינארית נילפוטנטית. הוכיחו של-$I+N$ יש שורש ריבועי.',
            },
            {
              id: 'ב',
              text: 'יהי $V$ מרחב וקטורי ממימד סופי מעל $\\mathbb{C}$. תהי $T:V\\to V$ העתקה לינארית הפיכה. הוכיחו של-$T$ יש שורש ריבועי.',
            },
          ],
        },
      },
      {
        id: 'ג2',
        number: 4,
        points: 15,
        summary:
          '$A=\\begin{pmatrix}2&-1&-1\\\\-1&2&-1\\\\-1&-1&2\\end{pmatrix}$: לכסון אורתוגונלי, חישוב הפולינום האופייני של $A^{23}$',
        subparts: [
          {
            id: 'א',
            points: 10,
            type: 'compute',
            topic: 'spectral_theorem_real',
            summary: 'מצאו $O$ אורתוגונלית ו-$D$ אלכסונית: $O^{-1}AO=D$',
          },
          {
            id: 'ב',
            points: 5,
            type: 'compute',
            topic: 'char_polynomial',
            summary: 'חשבו את הפולינום האופייני של $A^{23}$',
          },
        ],
        wording: {
          text: 'תהי $A\\in M_3(\\mathbb{R})$ נתונה על-ידי $\\begin{pmatrix}2&-1&-1\\\\-1&2&-1\\\\-1&-1&2\\end{pmatrix}$.',
          parts: [
            {
              id: 'א',
              text: 'לכסנו אורתוגונלית את $A$. כלומר, מצאו מטריצה אורתוגונלית $O\\in M_3(\\mathbb{R})$ ומטריצה אלכסונית $D\\in M_3(\\mathbb{R})$ כך ש-$O^{-1}\\cdot A\\cdot O=D$.',
            },
            { id: 'ב', text: 'חשבו את הפולינום האופייני של $A^{23}$.' },
          ],
        },
      },
      {
        id: 'ב2',
        number: 5,
        topics: ['char_polynomial'],
        points: 15,
        summary: '$T(A)=A^t$ על $M_2(\\mathbb{R})$: פולינום אופייני, ע"ע, לכסינות',
        subparts: [
          {
            id: 'א',
            points: 7,
            type: 'compute',
            topic: 'char_polynomial',
            summary: 'פולינום אופייני של $T$',
          },
          {
            id: 'ב',
            points: 8,
            type: 'compute',
            topic: 'diagonalization',
            summary: 'ע"ע, בסיסים למ"ע, האם $T$ לכסינה?',
          },
        ],
        wording: {
          text: 'יהי $V=M_2(\\mathbb{R})$ מרחב וקטורי מעל $\\mathbb{R}$. תהי $T:V\\to V$ העתקה לינארית המוגדרת על-ידי $T(A)=A^t$.',
          parts: [
            { id: 'א', text: 'מצאו את הפולינום האופייני של $T$.' },
            {
              id: 'ב',
              text: 'מצאו את הערכים העצמיים של $T$. עבור כל אחד מהערכים העצמיים מצאו בסיס למרחב הנפרש על ידי הוקטורים העצמיים של $T$. האם $T$ לכסינה?',
            },
          ],
        },
      },
      {
        id: 'ב3',
        number: 6,
        type: 'compute',
        topic: 'jordan_form',
        points: 15,
        summary:
          "$A=\\begin{pmatrix}0&1&1&1&0\\\\0&0&1&1&1\\\\0&0&0&0&0\\\\0&0&0&0&0\\\\0&0&0&0&0\\end{pmatrix}$: מצאו $J$ בצורת ז'ורדן ו-$P$ הפיכה כך ש-$P^{-1}AP=J$",
        wording: {
          text: "נתונה המטריצה\n$A=\\begin{pmatrix}0&1&1&1&0\\\\0&0&1&1&1\\\\0&0&0&0&0\\\\0&0&0&0&0\\\\0&0&0&0&0\\end{pmatrix}.$\nמצאו מטריצה $J$ בצורת ז'ורדן ומטריצה הפיכה $P$ כך ש-$P^{-1}AP=J$.\n(מציאת צורת ז'ורדן $J$ ללא המטריצה המז'רדנת $P$ תזכה ב-5 נקודות).",
        },
      },
      {
        id: 'ג3',
        number: 7,
        type: 'proof_short',
        topic: 'normal_operator',
        points: 6,
        summary: '$T:V\\to V$ נורמלי, $T^{2011}=0$ ⟹ $T=0$',
        wording: {
          text: 'יהי $V$ מרחב מכפלה פנימית ממימד סופי מעל $\\mathbb{C}$ ותהי $T:V\\to V$ העתקה לינארית נורמלית. נניח ש-$T^{2011}=0$. הוכיחו כי $T=0$.',
        },
      },
      {
        id: 'ג4',
        number: 8,
        type: 'proof_theorem',
        topic: 'adjoint_operator',
        points: 6,
        summary: 'הוכיחו $(\\mathrm{Im}\\,T)^\\perp=\\ker(T^*)$',
        wording: {
          text: 'יהי $V$ מרחב מכפלה פנימית סוף מימדי. תהי $T:V\\to V$ העתקה לינארית. הוכיחו ש-$(\\mathrm{Im}T)^\\perp=\\ker(T^*)$.',
        },
      },
      {
        id: 'ב4',
        number: 9,
        type: 'compute',
        topic: 'char_polynomial',
        topics: ['trace_basics', 'determinant_basics'],
        points: 6,
        summary:
          '$A=\\begin{pmatrix}2&3&\\sqrt{2}i&\\sqrt{2}i\\\\4&5&\\sqrt{2}i&\\sqrt{2}i\\\\0&0&1&1\\\\0&0&4&1\\end{pmatrix}$: ע"ע $\\lambda_1,\\ldots,\\lambda_4$. חשבו $\\sum\\lambda_i$ ו-$\\prod\\lambda_i$',
        wording: {
          text: 'תהי $A\\in M_4(\\mathbb{C})$ המטריצה הבאה:\n$A=\\begin{pmatrix}2&3&\\sqrt2i&\\sqrt2i\\\\4&5&\\sqrt2i&\\sqrt2i\\\\0&0&1&1\\\\0&0&4&1\\end{pmatrix}.$\nיהיו $\\lambda_1,\\lambda_2,\\lambda_3,\\lambda_4$ הערכים העצמיים של $A$ כולל ריבוי. חשבו את $\\lambda_1+\\lambda_2+\\lambda_3+\\lambda_4$ ואת $\\lambda_1\\lambda_2\\lambda_3\\lambda_4$.\n(רמז: ניתן לפתור כמעט בלי חישובים.)',
        },
      },
      {
        id: 'ג5',
        number: 10,
        type: 'counterexample',
        topic: 'self_adjoint',
        points: 6,
        summary:
          '$T$ צמוד לעצמו: א) $T-\\lambda I$ אינה הפיכה לאיזה $\\lambda$? ב) $T-\\lambda I$ הפיכה לכל $|\\lambda|\\neq1$? ג) $T-\\lambda I$ הפיכה לכל $\\lambda\\notin\\mathbb{R}$?',
        wording: {
          text: 'יהי $V$ מרחב מכפלה פנימית ממימד סופי מעל $\\mathbb{C}$. תהי $T:V\\to V$ העתקה לינארית צמודה לעצמה. עבור כל אחת מהטענות רישמו אם היא נכונה או לא נכונה. נמקו בקצרה.\nא. קיים $\\lambda\\in\\mathbb{C}$ כך ש-$T-\\lambda I$ אינה הפיכה.\nב. $T-\\lambda I$ הפיכה לכל $\\lambda\\in\\mathbb{C}$ המקיים $|\\lambda|\\ne1$.\nג. $T-\\lambda I$ הפיכה לכל $\\lambda\\in\\mathbb{C}$ המקיים $\\lambda\\notin\\mathbb{R}$.',
        },
      },
      {
        id: 'ג6',
        number: 11,
        type: 'proof_short',
        topic: 'commuting_operators',
        topics: ['invariant_subspace'],
        points: 6,
        summary: '$S,T$ מתחלפות ⟹ $\\ker S$ הוא $T$-אינווריאנטי',
        wording: {
          text: 'יהי $V$ מרחב וקטורי ממימד סופי. תהיינה $S,T:V\\to V$ העתקות מתחלפות. הוכיחו ש-$\\ker(S)$ הוא תת-מרחב $T$-אינווריאנטי.',
        },
      },
      {
        id: 'ב5',
        number: 12,
        type: 'compute',
        topic: 'nilpotent_classify',
        topics: ['matrix_similarity'],
        points: 6,
        summary:
          'האם $A=\\begin{pmatrix}0&1&0&0\\\\0&0&0&0\\\\0&0&0&1\\\\0&0&0&0\\end{pmatrix}$ ו-$B=\\begin{pmatrix}0&1&0&0\\\\0&0&1&0\\\\0&0&0&0\\\\0&0&0&0\\end{pmatrix}$ דומות?',
        wording: {
          text: 'תהיינה $A=\\begin{pmatrix}0&1&0&0\\\\0&0&0&0\\\\0&0&0&1\\\\0&0&0&0\\end{pmatrix}$ ו-$B=\\begin{pmatrix}0&1&0&0\\\\0&0&1&0\\\\0&0&0&0\\\\0&0&0&0\\end{pmatrix}$. האם $A$ ו-$B$ דומות? נמקו.',
        },
      },
    ],
  },
  {
    code: '2011s_ג_I',
    source: '80135_2011_2_3_1',
    year: 2011,
    moed: 'ג',
    semester: 'spring',
    date: '06.10.11',
    lecturers: ["פרופ' יעקב ורשבסקי", 'ד"ר יבגני סטרחוב'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      { name: "חלק א'", points: 40, choose: 2, from: ['ג1', 'ג2', 'א1'] },
      { name: "חלק ב'", points: 30, choose: 2, from: ['ג3', 'ב1', 'ג4'] },
      {
        name: "חלק ג'",
        points: 30,
        choose: 5,
        from: ['ג5', 'ג6', 'ב2', 'ב3', 'ג7', 'ג8'],
      },
    ],
    questions: [
      {
        id: 'ג1',
        number: 1,
        points: 20,
        summary:
          '$V$ מ"מ פנימית ממ"ס: א) $|\\langle u,v\\rangle|\\leq\\|u\\|\\|v\\|$; ב) $\\|u+v\\|\\leq\\|u\\|+\\|v\\|$',
        subparts: [
          {
            id: 'א',
            points: 12,
            type: 'proof_theorem',
            topic: 'cauchy_schwarz',
            summary: 'אי-שוויון קושי-שוורץ',
          },
          {
            id: 'ב',
            points: 8,
            type: 'proof_theorem',
            topic: 'norm_basics',
            summary: 'אי-שוויון המשולש',
          },
        ],
        wording: {
          text: 'יהי $V$ מרחב מכפלה פנימית ממימד סופי.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו ש-$\\|\\langle u,v\\rangle\\|\\le\\|u\\|\\|v\\|$ לכל $u,v\\in V$.',
            },
            { id: 'ב', text: 'הוכיחו ש-$\\|u+v\\|\\le\\|u\\|+\\|v\\|$ לכל $u,v\\in V$.' },
          ],
        },
      },
      {
        id: 'ג2',
        number: 2,
        points: 20,
        summary:
          'א) $T$ צמוד לעצמו ⟹ ע"ע ממשיים; ב) $T$ נורמלי, $v$ ו"ע ל-$\\lambda$ ⟹ $v$ ו"ע של $T^*$ ל-$\\bar\\lambda$; ג) $T$ נורמלי ⟹ ו"ע לע"ע שונים אורתוגונליים',
        subparts: [
          {
            id: 'א',
            points: 6,
            type: 'proof_theorem',
            topic: 'self_adjoint',
            summary: '$T$ צמוד לעצמו ⟹ ע"ע ממשי',
          },
          {
            id: 'ב',
            points: 8,
            type: 'proof_theorem',
            topic: 'normal_operator',
            summary: '$T$ נורמלי, $Tv=\\lambda v$ ⟹ $T^*v=\\bar\\lambda v$',
          },
          {
            id: 'ג',
            points: 6,
            type: 'proof_theorem',
            topic: 'normal_operator',
            summary: '$T$ נורמלי ⟹ ו"ע לע"ע שונים אורתוגונליים',
          },
        ],
        wording: {
          text: 'יהי $V$ מרחב מכפלה פנימית ממימד סופי.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו שאם $T:V\\to V$ העתקה לינארית צמודה לעצמה אזי כל הערכים העצמיים של $T$ הם ממשיים.',
            },
            {
              id: 'ב',
              text: 'נניח ש-$T:V\\to V$ העתקה לינארית נורמלית. הוכיחו שאם $v\\in V$ הוא וקטור עצמי של הערך העצמי $\\lambda$, אזי $v$ הוא גם וקטור עצמי של $T^*$ עם הערך העצמי $\\bar\\lambda$.',
            },
            {
              id: 'ג',
              text: 'הוכיחו שאם $T:V\\to V$ העתקה לינארית נורמלית, אז וקטורים עצמיים של $T$ ששייכים לערכים עצמיים שונים הם אורתוגונלים.',
            },
          ],
        },
      },
      {
        id: 'א1',
        number: 3,
        type: 'proof_theorem',
        topic: 'triangulation',
        points: 20,
        summary:
          '$V$ ממ"ס מעל $\\mathbb{C}$, $T:V\\to V$ ⟹ קיים בסיס שביחס אליו $T$ מטריצה משולשת עליונה',
        wording: {
          text: 'הוכיחו: יהי $V$ מרחב וקטורי ממימד סופי מעל $\\mathbb{C}$. תהי $T:V\\to V$ העתקה לינארית. אזי קיים בסיס ל-$V$ שביחס אליו $T$ מיוצגת על ידי מטריצה משולשית עליונה.',
        },
      },
      {
        id: 'ג3',
        number: 4,
        points: 15,
        summary:
          '$A=\\begin{pmatrix}-1&2&0&0&0\\\\2&2&0&0&0\\\\0&0&0&0&0\\\\0&0&0&3&-i\\\\0&0&0&i&3\\end{pmatrix}$: לכסון אוניטרי + חישוב $\\mathrm{tr}(A^{32})$',
        subparts: [
          {
            id: 'א',
            points: 10,
            type: 'compute',
            topic: 'spectral_theorem_complex',
            summary: 'מצאו $U$ אוניטרית ו-$D$ אלכסונית: $U^{-1}AU=D$',
          },
          {
            id: 'ב',
            points: 5,
            type: 'compute',
            topic: 'trace_basics',
            summary: 'חשבו $\\mathrm{tr}(A^{32})$',
          },
        ],
        wording: {
          text: 'תהי $A\\in M_5(\\mathbb{C})$ נתונה על-ידי $A=\\begin{pmatrix}-1&2&0&0&0\\\\2&2&0&0&0\\\\0&0&0&0&0\\\\0&0&0&3&-i\\\\0&0&0&i&3\\end{pmatrix}$.',
          parts: [
            {
              id: 'א',
              text: 'לכסנו אוניטרית את $A$. כלומר, מצאו מטריצה אוניטרית $U\\in M_5(\\mathbb{C})$ ומטריצה אלכסונית $D\\in M_5(\\mathbb{C})$ כך ש-$U^{-1}\\cdot A\\cdot U=D$.',
            },
            { id: 'ב', text: 'חשבו את $tr(A^{32})$.' },
          ],
        },
      },
      {
        id: 'ב1',
        number: 5,
        type: 'compute',
        topic: 'jordan_form',
        topics: ['matrix_similarity'],
        points: 15,
        summary:
          "הוכיחו שאף אחת מהמטריצות $\\begin{pmatrix}1&0&1\\\\0&1&0\\\\0&0&1\\end{pmatrix}$, $\\begin{pmatrix}1&1&0\\\\0&1&1\\\\0&0&1\\end{pmatrix}$, $\\begin{pmatrix}1&0&1\\\\1&1&0\\\\0&1&1\\end{pmatrix}$, $\\begin{pmatrix}-1&0&1\\\\1&-1&0\\\\0&1&1\\end{pmatrix}$ אינה דומה לאחרת (רמז: צורת ז'ורדן)",
        wording: {
          text: "הוכיחו שאף אחת מהמטריצות הבאות איננה דומה לאחרות:\n$\\begin{pmatrix}1&0&1\\\\0&1&0\\\\0&0&1\\end{pmatrix};\\quad\\begin{pmatrix}1&1&0\\\\0&1&1\\\\0&0&1\\end{pmatrix};\\quad\\begin{pmatrix}1&0&1\\\\1&1&0\\\\0&1&1\\end{pmatrix};\\quad\\begin{pmatrix}-1&0&1\\\\1&-1&0\\\\0&1&1\\end{pmatrix};$\nרמז: במידת הצורך השתמשו בצורת ז'ורדן.",
        },
      },
      {
        id: 'ג4',
        number: 6,
        type: 'compute',
        topic: 'gram_schmidt',
        points: 15,
        summary:
          '$V=M_2(\\mathbb{R})$ עם $\\langle A,B\\rangle=\\mathrm{tr}(B^TA)$: גרם-שמידט על $v_1=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}, v_2=\\begin{pmatrix}1&1\\\\1&0\\end{pmatrix}, v_3=\\begin{pmatrix}1&1\\\\0&0\\end{pmatrix}, v_4=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$',
        wording: {
          text: 'יהי $V=M_2(\\mathbb{R})$ מרחב וקטורי. נגדיר עליו את המכפלה הפנימית הבאה: $\\langle A,B\\rangle=tr(B^T\\cdot A)$.\nבצעו תהליך גרם-שמידט לבסיס הבא וקבלו בסיס אורתונורמלי ל-$V$.\n$v_1=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix};\\quad v_2=\\begin{pmatrix}1&1\\\\1&0\\end{pmatrix};\\quad v_3=\\begin{pmatrix}1&1\\\\0&0\\end{pmatrix};\\quad v_4=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix};$',
        },
      },
      {
        id: 'ג5',
        number: 7,
        points: 6,
        summary:
          '$V$ מ"מ פנימית: א) סכום אופרטורים חיוביים חיובי; ב) $T$ חיובי ⟹ $T^k$ חיובי לכל $k$ שלם חיובי',
        subparts: [
          {
            id: 'א',
            points: 2,
            type: 'proof_short',
            topic: 'self_adjoint',
            summary: 'סכום אופרטורים חיוביים חיובי',
          },
          {
            id: 'ב',
            points: 4,
            type: 'proof_short',
            topic: 'self_adjoint',
            summary: '$T$ חיובי ⟹ $T^k$ חיובי',
          },
        ],
        wording: {
          text: 'יהי $V$ מרחב מכפלה פנימית ממימד סופי. הוכיחו את הטענות הבאות:',
          parts: [
            {
              id: 'א',
              text: 'סכום כל שני אופרטורים לינאריים חיוביים על $V$ הוא אופרטור לינארי חיובי.',
            },
            {
              id: 'ב',
              text: 'אם $T:V\\to V$ הוא אופרטור לינארי חיובי, אז גם $T^k$ הוא אופרטור לינארי חיובי לכל מספר שלם חיובי $k$.',
            },
          ],
        },
      },
      {
        id: 'ג6',
        number: 8,
        type: 'proof_short',
        topic: 'orthogonal_operator',
        points: 6,
        summary: '$S:\\mathbb{R}^3\\to\\mathbb{R}^3$ אורתוגונלי ⟹ קיים $v\\neq0$: $S^2v=v$',
        wording: {
          text: 'הוכיחו שאם $S:\\mathbb{R}^3\\to\\mathbb{R}^3$ היא העתקה לינארית אורתוגונלית, אז קיים וקטור שונה מאפס $v\\in\\mathbb{R}^3$ כך ש-$S^2v=v$.',
        },
      },
      {
        id: 'ב2',
        number: 9,
        type: 'counterexample',
        topic: 'diagonalization',
        points: 6,
        summary: 'א) $T$ לכסין ⟹ $T^2$ לכסין? ב) $T^2$ לכסין ⟹ $T$ לכסין?',
        wording: {
          text: 'יהי $V$ מרחב וקטורי ממימד סופי. תהי $T:V\\to V$ העתקה לינארית. עבור על אחת מהטענות הבאות הוכיחו או תנו דוגמא נגדית:\nא. אם $T$ ניתנת לליכסון אז גם $T^2$ ניתנת לליכסון.\nב. אם $T^2$ ניתנת לליכסון אז גם $T$ ניתנת לליכסון.',
        },
      },
      {
        id: 'ב3',
        number: 10,
        points: 6,
        summary:
          '$B=\\begin{pmatrix}1&5&7\\\\0&2&6\\\\0&0&3\\end{pmatrix}\\in M_3(\\mathbb{R})$: לכסינה? פולינום אופייני של $B^{100}$',
        subparts: [
          {
            id: 'א',
            points: 3,
            type: 'compute',
            topic: 'diagonalization',
            summary: 'האם $B$ לכסינה?',
          },
          {
            id: 'ב',
            points: 3,
            type: 'compute',
            topic: 'char_polynomial',
            summary: 'מהו הפולינום האופייני של $B^{100}$?',
          },
        ],
        wording: {
          text: 'נתונה מטריצה $B=\\begin{pmatrix}1&5&7\\\\0&2&6\\\\0&0&3\\end{pmatrix}\\in M_3(\\mathbb{R})$.',
          parts: [
            { id: 'א', text: 'האם $B$ לכסינה? נמקו בקצרה.' },
            { id: 'ב', text: 'מהו הפולינום האופייני של $B^{100}$? נמקו בקצרה.' },
          ],
        },
      },
      {
        id: 'ג7',
        number: 11,
        type: 'proof_short',
        topic: 'invariant_subspace',
        points: 6,
        summary:
          '$T:V\\to V$ לינארית, $W\\subseteq V$ תת-מרחב $T$-אינווריאנטי ⟹ $T^{-1}(W)$ (התמונה ההפוכה) $T$-אינווריאנטי',
        wording: {
          text: 'הוכיחו: יהי $V$ מרחב וקטורי ממימד סופי. תהי $T:V\\to V$ העתקה לינארית. אם $W\\subseteq V$ הוא תת-מרחב $T$-אינווריאנטי, אז $T^{-1}(W)$ הוא תת-מרחב $T$-אינווריאנטי.',
        },
      },
      {
        id: 'ג8',
        number: 12,
        type: 'counterexample',
        topic: 'unitary_operator',
        points: 6,
        summary:
          '$T$ אוניטרי על $V$ ממ"ס מעל $\\mathbb{C}$, $S=T^2+T+I$. א) $S$ לכסינה? ב) $|\\lambda|\\leq3$ עבור ע"ע של $S$? ג) $S,T$ מתחלפות?',
        wording: {
          text: 'יהי $V$ מרחב מכפלה פנימית ממימד סופי מעל $\\mathbb{C}$. תהי $T:V\\to V$ העתקה לינארית אוניטרית. תהי $S=T^2+T+I$. עבור כל אחת מהטענות הבאות רישמו אם היא נכונה או לא נכונה. נמקו בקצרה.\nא. $S$ ניתנת לליכסון.\nב. אם $\\lambda$ ערך עצמי של $S$, אזי $|\\lambda|\\le3$.\nג. $S$ מתחלפת עם $T$.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2012 (תשע"ב)
  // ════════════════════════════════════════════════════════════════
  {
    code: '2012s_א_I',
    source: '80135_2012_2_1_1',
    year: 2012,
    moed: 'א',
    semester: 'spring',
    date: '18.07.12',
    lecturers: ["פרופ' יעקב ורשבסקי", "פרופ' צליל סלע"],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      { name: "חלק א'", points: 32, choose: 2, from: ['א1', 'ג1', 'א2'] },
      { name: "חלק ב'", points: 38, choose: 2, from: ['ג2', 'ג3', 'ב1'] },
      {
        name: "חלק ג'",
        points: 30,
        choose: 5,
        from: ['ג4', 'ג5', 'ג6', 'ב2', 'א3', 'ב3'],
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        type: 'proof_theorem',
        topic: 'triangulation',
        points: 16,
        summary:
          'כל מטריצה $A\\in M_n(\\mathbb{F})$ מעל שדה סגור אלגברית דומה למטריצה משולשת עליונה',
        wording: {
          text: 'הוכיחו כי כל מטריצה ריבועית מעל שדה סגור אלגברית דומה למטריצה משולשית עליונה.',
        },
      },
      {
        id: 'ג1',
        number: 2,
        points: 16,
        summary: 'א) הגדירו את האופרטור הצמוד $T^*$; ב) הוכיחו שקיים יחיד והוא לינארי',
        subparts: [
          {
            id: 'א',
            points: 6,
            type: 'proof_theorem',
            topic: 'adjoint_operator',
            summary: 'הגדירו את האופרטור הצמוד $T^*$',
          },
          {
            id: 'ב',
            points: 10,
            type: 'proof_theorem',
            topic: 'adjoint_operator',
            summary: 'קיום ויחידות של $T^*$, ולינאריות',
          },
        ],
        wording: {
          text: 'יהי $V$ מרחב מכפלה פנימית ממימד סופי, ותהי $T:V\\to V$ העתקה לינארית.',
          parts: [
            { id: 'א', text: 'הגדירו את הטרנספורמציה הצמודה ל-$T$.' },
            {
              id: 'ב',
              text: 'הוכיחו כי ל-$T$ קיימת טרנספורמציה צמודה, ושטרנספורמציה זו היא יחידה ולינארית.',
            },
          ],
        },
      },
      {
        id: 'א2',
        number: 3,
        type: 'proof_theorem',
        topic: 'diagonalization',
        points: 16,
        summary:
          '$\\lambda_1,\\ldots,\\lambda_k$ כל הע"ע של $T$: $T$ לכסינה ⟺ $\\sum_{i=1}^k\\dim V_{\\lambda_i}=\\dim V$',
        wording: {
          text: 'יהי $V$ מרחב וקטורי ממימד סופי על שדה $F$, ותהי $T:V\\to V$ טרנספורמציה לינארית. יהיו $\\lambda_1,\\dots,\\lambda_k$ כל הערכים העצמיים של $T$, ויהיו $\\{V_{\\lambda_i}\\}_{i=1}^k$ המרחבים העצמיים של $T$. הוכיחו כי $T$ לכסינה אם ורק אם $\\sum_{i=1}^k\\dim V_{\\lambda_i}=\\dim V$.',
        },
      },
      {
        id: 'ג2',
        number: 4,
        type: 'compute',
        topic: 'spectral_theorem_real',
        points: 19,
        summary:
          '$A=\\begin{pmatrix}4&2&2\\\\2&4&2\\\\2&2&4\\end{pmatrix}$: פולינום אופייני, פולינום מינימלי, $D$ אלכסונית, $U$ אוניטרית: $U^*AU=D$',
        wording: {
          text: 'תהי $A$ המטריצה $A=\\begin{pmatrix}4&2&2\\\\2&4&2\\\\2&2&4\\end{pmatrix}$\nחשבו את הפולינום האופייני והמינימלי של $A$, ומצאו מטריצה אלכסונית $D\\in M_3(\\mathbb{C})$ ומטריצה אוניטרית $U\\in M_3(\\mathbb{C})$ כך ש-$U^*AU=D$.',
        },
      },
      {
        id: 'ג3',
        number: 5,
        points: 19,
        summary:
          '$\\mathbb{R}^3$ עם המכפלה הסטנדרטית, $u_1=(1,1,0)^t$, $u_2=(1,0,1)^t$, $U=\\mathrm{span}\\{u_1,u_2\\}$: (א) בסיס אורתונורמלי ל-$U$ ול-$U^\\perp$; (ב) ההטלה הניצבת של $(2,1,-1)^t$ על $U$; (ג) המרחק של $(2,1,-1)^t$ מ-$U$',
        subparts: [
          {
            id: 'א',
            points: 10,
            type: 'compute',
            topic: 'gram_schmidt',
            summary: 'בסיס אורתונורמלי ל-$U$ ול-$U^\\perp$',
          },
          {
            id: 'ב',
            points: 5,
            type: 'compute',
            topic: 'orthogonal_projection',
            summary: 'ההטלה הניצבת של $(2,1,-1)^t$ על $U$',
          },
          {
            id: 'ג',
            points: 4,
            type: 'compute',
            topic: 'orthogonal_projection',
            summary: 'המרחק של $(2,1,-1)^t$ מ-$U$',
          },
        ],
        wording: {
          text: 'יהי $V$ המרחב הווקטורי $\\mathbb{R}^3$ עם המכפלה הפנימית הסטנדרטית. יהיו $u_1=\\begin{pmatrix}1\\\\1\\\\0\\end{pmatrix},\\quad u_2=\\begin{pmatrix}1\\\\0\\\\1\\end{pmatrix}$, ויהי $U=\\mathrm{span}\\{u_1,u_2\\}$.',
          parts: [
            { id: 'א', text: 'מצאו בסיס אורתונורמלי ל-$U$ ול-$U^\\perp$.' },
            {
              id: 'ב',
              text: 'מהי ההטלה הניצבת של הווקטור $\\begin{pmatrix}2\\\\1\\\\-1\\end{pmatrix}$ על $U$?',
            },
            {
              id: 'ג',
              text: 'מהו המרחק של הווקטור $\\begin{pmatrix}2\\\\1\\\\-1\\end{pmatrix}$ מהתת-מרחב $U$?',
            },
          ],
        },
      },
      {
        id: 'ב1',
        number: 6,
        type: 'compute',
        topic: 'jordan_form',
        topics: ['minimal_polynomial'],
        points: 19,
        summary:
          "$A=\\begin{pmatrix}-1&0&1&0&0\\\\0&0&0&0&1\\\\-1&0&1&0&0\\\\0&0&0&1&1\\\\0&0&0&-1&-1\\end{pmatrix}$ נילפוטנטית: פולינום אופייני ומינימלי, $J$ בצורת ז'ורדן ו-$P\\in M_5(\\mathbb{C})$ הפיכה כך ש-$P^{-1}AP=J$",
        wording: {
          text: "נתונה המטריצה הנילפוטנטית הבאה\n$A=\\begin{pmatrix}-1&0&1&0&0\\\\0&0&0&0&1\\\\-1&0&1&0&0\\\\0&0&0&1&1\\\\0&0&0&-1&-1\\end{pmatrix}$\nמצאו את הפולינום האופייני של $A$ ואת הפולינום המינימלי של $A$. כמו כן, מצאו מטריצה $J\\in M_5(\\mathbb{C})$ בצורת ז'ורדן, ומטריצה הפיכה $P\\in M_5(\\mathbb{C})$, כך ש-$P^{-1}AP=J$.",
        },
      },
      {
        id: 'ג4',
        number: 7,
        type: 'counterexample',
        topic: 'spectral_theorem_real',
        points: 6,
        summary: '$T:V\\to V$ ל"ל ממ"ס: בסיס של ו"ע קיים ⟹ קיים בסיס אורתונורמלי של ו"ע?',
        wording: {
          text: 'הוכיחו/הפריכו: יהי $V$ מרחב מכפלה פנימית ממימד סופי, ותהי $T:V\\to V$ העתקה לינארית. אם קיים ל-$V$ בסיס של וקטורים עצמיים של $T$, אז קיים בסיס אורתונורמלי של וקטורים עצמיים של $T$.',
        },
      },
      {
        id: 'ג5',
        number: 8,
        type: 'proof_short',
        topic: 'self_adjoint',
        points: 6,
        summary: 'לא קיים $T:V\\to V$ ל"ל המקיים $TT^*+I=T$',
        wording: {
          text: 'הוכיחו: יהי $V$ מרחב מכפלה פנימית ממימד סופי. לא קיימת העתקה לינארית $T:V\\to V$ המקיימת $TT^*+Id=T$.',
        },
      },
      {
        id: 'ג6',
        number: 9,
        type: 'proof_short',
        topic: 'spectral_theorem_real',
        points: 6,
        summary: '$A\\in M_n(\\mathbb{R})$ סימטרית ו-$A^k=I$ עבור $k>0$ ⟹ $A^2=I$',
        wording: {
          text: 'הוכיחו: תהי $A\\in M_n(\\mathbb{R})$ מטריצה סימטרית. אם קיים מספר טבעי $k>0$ כך ש-$A^k=I$, אזי $A^2=I$.',
        },
      },
      {
        id: 'ב2',
        number: 10,
        type: 'proof_short',
        topic: 'nilpotent_basic',
        points: 6,
        summary: '$N:V\\to V$ נילפוטנטי, $p(x)\\in F[x]$ ⟹ $p(N)$ נילפוטנטי אמ"מ $p(0)=0$',
        wording: {
          text: 'הוכיחו: יהי $V$ מרחב וקטורי ממימד סופי מעל שדה $F$, ותהי $N:V\\to V$ העתקה לינארית נילפוטנטית. יהי $p(x)\\in F[x]$ פולינום עם מקדמים בשדה $F$. אזי $p(N)$ נילפוטנטית אם ורק אם $p(0)=0$.',
        },
      },
      {
        id: 'א3',
        number: 11,
        type: 'compute',
        topic: 'nilpotent_classify',
        points: 6,
        summary: 'מספר מקסימלי של מטריצות נילפוטנטיות ב-$M_4(\\mathbb{C})$ שאף שתיים אינן דומות',
        wording: {
          text: 'מהו המספר המקסימלי של מטריצות נילפוטנטיות ב-$M_4(\\mathbb{C})$ שאף שתיים מהן אינן דומות?',
        },
      },
      {
        id: 'ב3',
        number: 12,
        type: 'counterexample',
        topic: 'jordan_form',
        points: 6,
        summary:
          'האם קיימות מטריצות ב-$M_4(\\mathbb{C})$ עם: (א) $p_A=(x+1)^2(x-2)^2$, $m_A=(x+1)^2(x-2)$; (ב) $p_A=(x+3)^2(x+1)(x-1)$, $m_A=(x+3)(x+1)$?',
        wording: {
          text: 'האם קיימות מטריצות ב-$M_4(\\mathbb{C})$ עם פולינום אופייני $p_A(x)$ ופולינום מינימלי $m_A(x)$, כאשר:\nא. $m_A(x)=(x+1)^2(x-2)\\qquad p_A(x)=(x+1)^2(x-2)^2$\nב. $m_A(x)=(x+3)(x+1)\\qquad p_A(x)=(x+3)^2(x+1)(x-1)$.\nהוכיחו את טענותכם.',
        },
      },
    ],
  },
  {
    code: '2012s_ב_I',
    source: '80135_2012_2_2_1',
    year: 2012,
    moed: 'ב',
    semester: 'spring',
    date: '10.08.12',
    lecturers: ["פרופ' יעקב ורשבסקי", "פרופ' צליל סלע"],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      { name: "חלק א'", points: 32, choose: 2, from: ['ג1', 'א1', 'ב1'] },
      { name: "חלק ב'", points: 38, choose: 2, from: ['ג2', 'ב2', 'ב3'] },
      {
        name: "חלק ג'",
        points: 30,
        choose: 5,
        from: ['א2', 'ג3', 'ג4', 'ג5', 'ב4', 'ג6'],
      },
    ],
    questions: [
      {
        id: 'ג1',
        number: 1,
        points: 16,
        summary:
          '$V$ מ"מ פנימית ממ"ס, $U\\subseteq V$ ת"מ: א) $U\\oplus U^\\perp=V$; ב) $(U^\\perp)^\\perp=U$',
        subparts: [
          {
            id: 'א',
            points: 8,
            type: 'proof_theorem',
            topic: 'orthogonal_complement',
            summary: '$V=U\\oplus U^\\perp$',
          },
          {
            id: 'ב',
            points: 8,
            type: 'proof_theorem',
            topic: 'orthogonal_complement',
            summary: '$(U^\\perp)^\\perp=U$',
          },
        ],
        wording: {
          text: 'יהי $V$ מרחב מכפלה פנימית ממימד סופי, ויהי $U\\subseteq V$ תת-מרחב. הוכיחו:',
          parts: [
            { id: 'א', text: '$U\\oplus U^\\perp=V$.' },
            { id: 'ב', text: '$\\left(U^\\perp\\right)^\\perp=U$.' },
          ],
        },
      },
      {
        id: 'א1',
        number: 2,
        points: 16,
        summary:
          'א) הגדירו פולינום מינימלי; ב) $m_T(x)|q(x)$ עבור $q(T)=0$; ג) $\\lambda$ ע"ע ⟺ שורש של $m_T$',
        subparts: [
          {
            id: 'א',
            points: 4,
            type: 'proof_theorem',
            topic: 'minimal_polynomial',
            summary: 'הגדירו פולינום מינימלי של $T$',
          },
          {
            id: 'ב',
            points: 6,
            type: 'proof_theorem',
            topic: 'minimal_polynomial',
            summary: '$m_T|q$ אמ"מ $q(T)=0$',
          },
          {
            id: 'ג',
            points: 6,
            type: 'proof_theorem',
            topic: 'minimal_polynomial',
            summary: '$\\lambda$ ע"ע ⟺ $\\lambda$ שורש של $m_T$',
          },
        ],
        wording: {
          text: 'יהי $V$ מרחב וקטורי ממימד סופי מעל שדה $F$, ותהי $T:V\\to V$ העתקה לינארית.',
          parts: [
            { id: 'א', text: 'הגדירו את הפולינום המינימלי של $T$.' },
            {
              id: 'ב',
              text: 'יהי $m_T(x)$ הפולינום המינימלי של $T$. הראו כי פולינום $q(x)\\in F[x]$ מקיים $q(T)=0$ אם ורק אם $m_T(x)\\,|\\,q(x)$.',
            },
            {
              id: 'ג',
              text: 'הוכיחו כי $\\lambda$ הוא שורש של הפולינום המינימלי $m_T(x)$ אם ורק אם $\\lambda$ הוא ערך עצמי של $T$.',
            },
          ],
        },
      },
      {
        id: 'ב1',
        number: 3,
        type: 'proof_theorem',
        topic: 'bilinear_form',
        points: 16,
        summary:
          '$F$ שדה במציין שונה מ-2: כל תבנית ביליניארית סימטרית מעל $V$ ניתנת לייצוג ע"י מטריצה אלכסונית',
        wording: {
          text: 'יהי $F$ שדה בעל מציין שונה מ-2. יהי $V$ מרחב וקטורי ממימד סופי מעל $F$. הוכיחו כי כל תבנית בילינארית סימטרית מעל $V\\times V$ ניתנת לייצוג על ידי מטריצה אלכסונית.',
        },
      },
      {
        id: 'ג2',
        number: 4,
        topics: ['normal_operator', 'spectral_theorem_real'],
        points: 19,
        summary:
          '$A=\\begin{pmatrix}0&0&1\\\\0&0&1\\\\-1&-1&0\\end{pmatrix}$: א) $A$ נורמלית; ב) $U$ אוניטרית, $D$ אלכסונית: $U^*AU=D$; ג) $O$ אורתוגונלית, $C\\in M_3(\\mathbb{R})$ בלוקים: $O^tAO=C$',
        subparts: [
          {
            id: 'א',
            points: 5,
            type: 'proof_short',
            topic: 'normal_operator',
            summary: 'הוכיחו ש-$A$ נורמלית',
          },
          {
            id: 'ב',
            points: 7,
            type: 'compute',
            topic: 'spectral_theorem_complex',
            summary: '$U$ אוניטרית, $D$ אלכסונית: $U^*AU=D$',
          },
          {
            id: 'ג',
            points: 7,
            type: 'compute',
            topic: 'spectral_theorem_real',
            summary:
              '$O$ אורתוגונלית, $C$ בלוקים $1\\times1$ ו-$\\begin{pmatrix}a&b\\\\-b&a\\end{pmatrix}$: $O^tAO=C$',
          },
        ],
        wording: {
          text: 'נתונה המטריצה $A=\\begin{pmatrix}0&0&1\\\\0&0&1\\\\-1&-1&0\\end{pmatrix}$',
          parts: [
            { id: 'א', text: 'הוכיחו ש-$A$ נורמלית.' },
            {
              id: 'ב',
              text: 'מצאו מטריצה אוניטרית $U\\in M_3(\\mathbb{C})$ ומטריצה אלכסונית $D\\in M_3(\\mathbb{C})$ כך ש-$U^*AU=D$.',
            },
            {
              id: 'ג',
              text: 'מצאו מטריצה אורתוגונלית $O\\in M_3(\\mathbb{R})$ ומטריצה $C\\in M_3(\\mathbb{R})$, כך ש-$O^tAO=C$ ו-$C$ מטריצת בלוקים, המורכבת מבלוקים מגודל $1\\times1$ ובלוקים מגודל $2\\times2$ מצורה $\\begin{pmatrix}a&b\\\\-b&a\\end{pmatrix}$.',
            },
          ],
        },
      },
      {
        id: 'ב2',
        number: 5,
        type: 'compute',
        topic: 'jordan_form',
        topics: ['matrix_similarity'],
        points: 19,
        summary:
          'הוכיחו שאף אחת מהמטריצות אינה דומה לאחרות: $\\begin{pmatrix}1&0&1\\\\0&1&0\\\\0&0&1\\end{pmatrix},\\begin{pmatrix}1&1&0\\\\0&1&1\\\\0&0&1\\end{pmatrix},\\begin{pmatrix}1&0&1\\\\1&1&0\\\\0&1&1\\end{pmatrix},\\begin{pmatrix}-1&0&1\\\\1&-1&0\\\\0&1&1\\end{pmatrix}$',
        wording: {
          text: 'הוכיחו שאף אחת מהמטריצות הבאות אינה דומה לאחרות:\n$\\begin{pmatrix}1&0&1\\\\0&1&0\\\\0&0&1\\end{pmatrix},\\quad\\begin{pmatrix}1&1&0\\\\0&1&1\\\\0&0&1\\end{pmatrix},\\quad\\begin{pmatrix}1&0&1\\\\1&1&0\\\\0&1&1\\end{pmatrix},\\quad\\begin{pmatrix}-1&0&1\\\\1&-1&0\\\\0&1&1\\end{pmatrix}.$',
        },
      },
      {
        id: 'ב3',
        number: 6,
        type: 'compute',
        topic: 'jordan_form',
        points: 19,
        summary:
          "מצאו $J\\in M_5(\\mathbb{C})$ ז'ורדן ו-$P$ הפיכה: $P^{-1}AP=J$ עבור $A=\\begin{pmatrix}1&0&1&-2&-1\\\\1&1&0&-1&0\\\\0&0&3&-4&1\\\\0&0&1&-1&0\\\\0&0&0&0&1\\end{pmatrix}$",
        wording: {
          text: "נתונה המטריצה הבאה:\n$A=\\begin{pmatrix}1&0&1&-2&-1\\\\1&1&0&-1&0\\\\0&0&3&-4&1\\\\0&0&1&-1&0\\\\0&0&0&0&1\\end{pmatrix}.$\nמצאו מטריצה $J\\in M_5(\\mathbb{C})$ בצורת ז'ורדן, ומטריצה הפיכה $P\\in M_5(\\mathbb{C})$, כך ש-$P^{-1}AP=J$.",
        },
      },
      {
        id: 'א2',
        number: 7,
        type: 'proof_short',
        topic: 'commuting_operators',
        topics: ['invariant_subspace'],
        points: 6,
        summary: '$S,T:V\\to V$ ל"ל מתחלפות ⟹ $\\ker S$ הוא $T$-אינווריאנטי',
        wording: {
          text: 'הוכיחו: יהי $V$ מרחב וקטורי, ותהיינה $S,T:V\\to V$ העתקות לינאריות מתחלפות. אזי $\\ker S$ הוא תת-מרחב $T$-אינווריאנטי.',
        },
      },
      {
        id: 'ג3',
        number: 8,
        type: 'counterexample',
        topic: 'adjoint_operator',
        topics: ['invariant_subspace', 'orthogonal_complement'],
        points: 6,
        summary:
          '$V$ מ"פ, $T$ ל"ל כלשהי, $U\\subseteq V$ $T$-אינווריאנטי ⟹ $U^\\perp$ $T$-אינווריאנטי?',
        wording: {
          text: 'הוכיחו/הפריכו: יהי $V$ מרחב מכפלה פנימית, ותהי $T:V\\to V$ העתקה לינארית. יהי $U\\subseteq V$ תת-מרחב $T$-אינווריאנטי. אזי $U^\\perp\\subseteq V$ הוא גם תת-מרחב $T$-אינווריאנטי.',
        },
      },
      {
        id: 'ג4',
        number: 9,
        type: 'counterexample',
        topic: 'self_adjoint',
        points: 6,
        summary: '$S,T$ צמודות לעצמן ⟹ $T\\circ S$ צמודה לעצמה?',
        wording: {
          text: 'הוכיחו/הפריכו: יהי $V$ מרחב מכפלה פנימית ממימד סופי, ותהיינה $S,T:V\\to V$ העתקות לינאריות צמודות לעצמן. אזי $T\\circ S$ צמודה לעצמה.',
        },
      },
      {
        id: 'ג5',
        number: 10,
        type: 'proof_short',
        topic: 'spectral_theorem_real',
        points: 6,
        summary: '$A\\in M_n(\\mathbb{R})$ סימטרית, $A^{13}=A^{12}$ ⟹ $A^2=A$',
        wording: {
          text: 'הוכיחו: תהי $A\\in M_n(\\mathbb{R})$ סימטרית. אם $A^{13}=A^{12}$ אזי $A^2=A$.',
        },
      },
      {
        id: 'ב4',
        number: 11,
        type: 'proof_short',
        topic: 'nilpotent_basic',
        points: 6,
        summary: '$T:V\\to V$ ל"ל מעל $\\mathbb{C}$ עם ע"ע יחיד $\\lambda=0$ ⟹ $T$ נילפוטנטי',
        wording: {
          text: 'הוכיחו/הפריכו: יהי $V$ מרחב וקטורי מעל $\\mathbb{C}$, ותהי $T:V\\to V$ העתקה לינארית בעלת ערך עצמי יחיד $\\lambda=0$. אזי $T$ נילפוטנטית.',
        },
      },
      {
        id: 'ג6',
        number: 12,
        type: 'proof_short',
        topic: 'primary_decomposition',
        topics: ['nilpotent_classify'],
        points: 6,
        summary:
          '$T:V\\to V$ מעל $\\mathbb{C}$, $\\dim V=n$, $\\ker T^{n-2}\\neq\\ker T^{n-1}$ ⟹ ל-$T$ לכל היותר 2 ע"ע שונים',
        wording: {
          text: 'הוכיחו: יהי $V$ מרחב וקטורי ממימד $n$ מעל $\\mathbb{C}$, ותהי $T:V\\to V$ העתקה לינארית המקיימת $\\ker T^{n-2}\\ne\\ker T^{n-1}$. אז יש ל-$T$ לכל היותר 2 ערכים עצמיים שונים.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2013 (תשע"ג) — Moed B only
  // ════════════════════════════════════════════════════════════════
  {
    code: '2013s_ב_I',
    source: '80135_2013_2_2_1',
    year: 2013,
    moed: 'ב',
    semester: 'spring',
    date: '02.08.13',
    lecturers: ['שחר מוזס', 'אהוד דה שליט'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      { name: "פרק א'", points: 30, choose: 1, from: ['א1', 'ב1'] },
      { name: "פרק ב'", points: 40, choose: 2, from: ['ג1', 'ג2', 'ב2'] },
      {
        name: "פרק ג'",
        points: 30,
        choose: 6,
        from: ['ב3', 'א2', 'ג3', 'ג4', 'ג5', 'ב4'],
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        points: 30,
        summary:
          'א) $v_1,\\ldots,v_k$ ו"ע ל-$T$ עם $k$ ע"ע שונים ⟹ בת"ל; ב) האם המטריצה $\\begin{pmatrix}0&-2&2\\\\1&1&0\\\\1&-1&2\\end{pmatrix}$ דומה למטריצה אלכסונית מעל $\\mathbb{R}$?',
        subparts: [
          {
            id: 'א',
            points: 20,
            type: 'proof_theorem',
            topic: 'eigenvectors_independent',
            summary: 'ו"ע לע"ע שונים בת"ל',
          },
          {
            id: 'ב',
            points: 10,
            type: 'compute',
            topic: 'diagonalization',
            summary:
              'האם $A=\\begin{pmatrix}0&-2&2\\\\1&1&0\\\\1&-1&2\\end{pmatrix}$ לכסינה מעל $\\mathbb{R}$?',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיה $V$ מרחב וקטורי מעל שדה $F$, $T:V\\to V$ טרנספורמציה ליניארית, ויהיו $v_1,\\dots,v_k$ וקטורים עצמיים של $T$ שונים מ-0, עם $k$ ערכים עצמיים שונים. הוכיחו שהוקטורים בלתי תלויים ליניארית.',
            },
            {
              id: 'ב',
              text: 'האם המטריצה $\\begin{pmatrix}0&-2&2\\\\1&1&0\\\\1&-1&2\\end{pmatrix}$ דומה למטריצה אלכסונית מעל $\\mathbb{R}$? נמקו!',
            },
          ],
        },
      },
      {
        id: 'ב1',
        number: 2,
        type: 'proof_theorem',
        topic: 'sylvester_inertia',
        points: 30,
        summary:
          '$V$ מ"ו ממשי סוף-מימדי, $B$ תבנית ביליניארית סימטרית לא מנוונת ⟹ קיים בסיס שמטריצת $B$ אלכסונית עם $1$ או $-1$ באלכסון, ומספר ה-1 לא תלוי בבחירה',
        wording: {
          text: 'יהיה $V$ מרחב וקטורי ממשי סוף-מימדי ותהיה $B$ תבנית בילינארית סימטרית ולא מנוונת על $V$. הוכיחו שיש בסיס של $V$ שביחס אליו המטריצה של $B$ הנה אלכסונית עם 1 או $-1$ באלכסון ושמספר ה-1 אינו תלוי בבחירת הבסיס.',
        },
      },
      {
        id: 'ג1',
        number: 3,
        points: 20,
        summary:
          '$A\\in M_3(\\mathbb{R})$ אורתוגונלית, $\\det A=1$. א) $1$ ע"ע של $A$; ב) $P$ הפיכה: $P^{-1}AP$ מטריצת סיבוב סביב $z$; ג) $\\cos\\theta=\\frac{1}{2}(\\mathrm{tr}(A)-1)$',
        subparts: [
          {
            id: 'א',
            points: 8,
            type: 'proof_short',
            topic: 'orthogonal_operator',
            summary: '$1$ ע"ע של $A$',
          },
          {
            id: 'ב',
            points: 6,
            type: 'compute',
            topic: 'orthogonal_operator',
            summary: '$P$ הפיכה: $P^{-1}AP$ סיבוב סביב $z$',
          },
          {
            id: 'ג',
            points: 6,
            type: 'proof_short',
            topic: 'orthogonal_operator',
            summary: '$\\cos\\theta=\\frac{1}{2}(\\mathrm{tr}(A)-1)$',
          },
        ],
        wording: {
          text: 'תהיה $A\\in M_3(\\mathbb{R})$ מטריצה אורתוגונלית, $det(A)=1$.',
          parts: [
            { id: 'א', text: 'הוכיחו ש-1 הנו ערך עצמי של $A$.' },
            {
              id: 'ב',
              text: 'הוכיחו שיש מטריצה הפיכה $P$ כך ש-$P^{-1}AP$ הנה מטריצת סיבוב סביב ציר $z$.',
            },
            {
              id: 'ג',
              text: 'הראו שאם $\\theta$ הנה זוית הסיבוב ב(ב), מתקיים $cos(\\theta)=\\frac{1}{2}(tr(A)-1)$ (תזכורת: העקבה $tr(A)$ הנה סכום אברי האלכסון של המטריצה $A$).',
            },
          ],
        },
      },
      {
        id: 'ג2',
        number: 4,
        points: 20,
        summary:
          '$V$ מ"ו ממשי 2-מימדי עם $\\{e_1,e_2\\}$. א) קיימת מ"פ פנימית עם מטריצת גרם $\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$; ב) $T$ ל"ל עם $[T]=\\begin{pmatrix}-1&2\\\\2&1\\end{pmatrix}$ — האם צמוד לעצמו?',
        subparts: [
          {
            id: 'א',
            points: 10,
            type: 'proof_short',
            topic: 'inner_product_axioms',
            summary: 'קיים מ"פ פנימי עם המטריצת גרם הנתונה',
          },
          {
            id: 'ב',
            points: 10,
            type: 'compute',
            topic: 'self_adjoint',
            summary: 'האם $T$ צמוד לעצמו? (ביחס למ"פ מסעיף א\')',
          },
        ],
        wording: {
          text: 'יהיה $V$ מרחב וקטורי ממשי 2-מימדי, ויהיה $\\{e_1,e_2\\}$ בסיס של $V$.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו שיש מכפלה פנימית $(u,v)$ על $V$ שמטריצת גרם שלה היא $\\begin{pmatrix}(e_1,e_1)&(e_1,e_2)\\\\(e_2,e_1)&(e_2,e_2)\\end{pmatrix}=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$.',
            },
            {
              id: 'ב',
              text: 'תהי $T$ טרנספורמציה ליניארית שהמטריצה המייצגת אותה בבסיס הנתון הנה $\\begin{pmatrix}-1&2\\\\2&1\\end{pmatrix}$. האם $T$ טרנספורמציה צמודה לעצמה (ביחס למכפלה הפנימית מ(א))?',
            },
          ],
        },
      },
      {
        id: 'ב2',
        number: 5,
        points: 20,
        summary:
          '$A=\\begin{pmatrix}-1&0&0&0\\\\0&2&0&0\\\\0&1&2&0\\\\0&0&1&2\\end{pmatrix}$: א) בסיסים לכל המ"ע ולמ"ע מוכללים; ב) $W=\\{B: AB=BA\\}\\subseteq M_4(\\mathbb{R})$ — מ"ו ומימד',
        subparts: [
          {
            id: 'א',
            points: 10,
            type: 'compute',
            topic: 'primary_decomposition',
            summary: 'בסיסים לכל המ"ע ולמ"ע מוכללים',
          },
          {
            id: 'ב',
            points: 10,
            type: 'compute',
            topic: 'commuting_operators',
            summary: '$W=\\{B:AB=BA\\}$ — הוכיחו שמ"ו ומצאו מימד',
          },
        ],
        wording: {
          text: 'תהיה $A=\\begin{pmatrix}-1&0&0&0\\\\0&2&0&0\\\\0&1&2&0\\\\0&0&1&2\\end{pmatrix}$',
          parts: [
            {
              id: 'א',
              text: 'מצאו בסיסים לכל המרחבים העצמיים, והמרחבים העצמיים המוכללים של $A$ (תזכורת: אם $\\lambda$ הנו ערך עצמי, אזי המרחב העצמי המוכלל של $A$ עם ע"ע $\\lambda$ הנו האיחוד של הגרעינים של $(A-\\lambda I)^k$ לכל $k$).',
            },
            {
              id: 'ב',
              text: 'יהיה $W=\\{B\\in M_4(\\mathbb{R})\\mid AB=BA\\}$. הראו ש-$W$ מרחב וקטורי ומצאו את מימדו מעל $\\mathbb{R}$.',
            },
          ],
        },
      },
      {
        id: 'ב3',
        number: 6,
        type: 'counterexample',
        topic: 'bilinear_form',
        topics: ['dual_space'],
        points: 5,
        summary:
          '$V$ מ"ו $n$-מימדי, $B:V\\times V^*\\to F$, $B(v,\\lambda)=\\lambda(v)$ ⟹ דרגת $B$ היא $n$?',
        wording: {
          text: 'נכון או לא נכון: אם $V$ מרחב וקטורי $n$ מימדי מעל שדה $F$, ו-$B:V\\times V^*\\to F$ התבנית הבילינארית $B(v,\\lambda)=\\lambda(v)$ אזי דרגת $B$ הנה $n$.',
        },
      },
      {
        id: 'א2',
        number: 7,
        type: 'counterexample',
        topic: 'dual_space',
        points: 5,
        summary: '$V$ מ"ו: גרעיני שני פונקציונלים בת"ל חייבים להיות שונים?',
        wording: {
          text: 'נכון או לא נכון: יהי $V$ מרחב וקטורי. הגרעינים של שני פונקציונלים ליניאריים בלתי תלויים ליניארית על $V$ חייבים להיות שונים.',
        },
      },
      {
        id: 'ג3',
        number: 8,
        type: 'counterexample',
        topic: 'self_adjoint',
        points: 5,
        summary: '$V$ ממ"פ מעל $\\mathbb{C}$, $T:V\\to V$ עם כל הע"ע ממשיים ⟹ $T$ צמוד לעצמו?',
        wording: {
          text: 'נכון או לא נכון: יהיו $V$ מרחב מכפלה פנימית מעל המרוכבים, $T:V\\to V$ ט"ל. אם כל הערכים העצמיים של $T$ ממשיים, אזי $T$ צמודה לעצמה.',
        },
      },
      {
        id: 'ג4',
        number: 9,
        type: 'counterexample',
        topic: 'orthonormal_basis',
        topics: ['gram_schmidt'],
        points: 5,
        summary:
          'יש אינסוף בסיסים אורתונורמליים $(f_1,\\ldots,f_{10})$ של $\\mathbb{R}^{10}$ עם $\\mathrm{span}(f_1,\\ldots,f_i)=\\mathrm{span}(e_1,\\ldots,e_i)$ לכל $i$?',
        wording: {
          text: 'נכון או לא נכון: יש אינסוף בסיסים אורתונורמליים $(f_1,\\dots,f_{10})$ של $\\mathbb{R}^{10}$ המקיימים $span\\{f_1,\\dots,f_i\\}=span\\{e_1,\\dots,e_i\\}$ לכל $1\\le i\\le10$ כאשר $(e_1,\\dots,e_{10})$ הנו הבסיס הסטנדרטי.',
        },
      },
      {
        id: 'ג5',
        number: 10,
        type: 'counterexample',
        topic: 'commuting_operators',
        topics: ['invariant_subspace'],
        points: 5,
        summary: '$S,T$ ל"ל מ"ס מתחלפות, $W$ $T$-אינווריאנטי ⟹ $W$ $S$-אינווריאנטי?',
        wording: {
          text: 'נכון או לא נכון: אם $S,T$ הן שתי ט"ל במרחב וקטורי $V$ וקיים $ST=TS$ אזי כל תת-מרחב $T$-אינוריאנטי של $V$ הנו גם $S$-אינוריאנטי.',
        },
      },
      {
        id: 'ב4',
        number: 11,
        type: 'counterexample',
        topic: 'jordan_form',
        topics: ['nilpotent_classify'],
        points: 5,
        summary:
          "$F$ שדה, $A\\in M_4(F)$, $A^4=0$, $A^3\\neq0$ ⟹ בצורת ז'ורדן של $A^2$ יש בדיוק 2 בלוקים מגודל 2?",
        wording: {
          text: "נכון או לא נכון: אם $F$ שדה ו-$A$ מטריצה $4\\times4$ מעל $F$ המקיימת $A^4=0,\\ A^3\\ne0$ אזי בצורת ז'ורדן של $A^2$ יש בדיוק 2 בלוקי ז'ורדן מגודל 2.",
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2014 (תשע"ד)
  // ════════════════════════════════════════════════════════════════
  {
    code: '2014s_א_I',
    source: '80135_2014_2_1_1',
    year: 2014,
    moed: 'א',
    semester: 'spring',
    date: '10.07.14',
    lecturers: ["פרופ' אלכס גורביץ'", 'מר איתמר צביק'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      { name: "חלק א'", points: 30, choose: 2, from: ['א1', 'ג1', 'ב1'] },
      { name: "חלק ב'", points: 40, choose: 2, from: ['ב2', 'ג2', 'ב3'] },
      {
        name: "חלק ג'",
        points: 30,
        choose: 5,
        from: ['א2', 'א3', 'ב4', 'ב5', 'א4', 'ג3'],
      },
    ],
    questions: [
      {
        id: 'א1',
        number: 1,
        type: 'proof_theorem',
        topic: 'eigenvectors_independent',
        points: 15,
        summary:
          '$V$ ממ"ס מעל $\\mathbb{F}$, $f:V\\to V$ ל"ל, $(v^1,\\ldots,v^k)$ ו"ע שונים מאפס לע"ע שונים ⟹ $(v^1,\\ldots,v^k)$ בת"ל',
        wording: {
          text: 'יהי $V$ מרחב וקטורי ממימד סופי מעל שדה $\\mathbb{F}$ ויהי $f:V\\to V$ אופרטור ליניארי. תהי $(v^1,v^2,\\dots,v^k)$ סדרה של וקטורים עצמיים שונים מאפס של $f$ בעלי ערכים עצמיים שונים זה מזה. הוכיחו כי $(v^1,v^2,\\dots,v^k)$ בלתי תלויה ליניארית ב-$V$.',
        },
      },
      {
        id: 'ג1',
        number: 2,
        type: 'proof_theorem',
        topic: 'spectral_theorem_complex',
        topics: ['self_adjoint'],
        points: 15,
        summary:
          '$V$ אוניטרי ממ"ס מעל $\\mathbb{C}$, $f:V\\to V$ צמוד לעצמו ⟹ קיים בסיס אורתונורמלי של ו"ע של $f$',
        wording: {
          text: 'יהי $V$ מרחב אוניטרי (כלומר, מרחב וקטורי ממימד סופי מעל $\\mathbb{C}$ עם מכפלה פנימית מרוכבת) ויהי $f:V\\to V$ אופרטור ליניארי צמוד לעצמו. הוכיחו כי קיים ל-$V$ בסיס אורתונורמלי של וקטורים עצמיים של $f$.',
        },
      },
      {
        id: 'ב1',
        number: 3,
        type: 'proof_theorem',
        topic: 'sylvester_inertia',
        points: 15,
        summary:
          '$V$ מ"ו $n$-מימדי, $g$ תבנית ביליניארית סימטרית; עבור בסיס $B=(b^1,\\ldots,b^n)$, $p_B$ מספר $i$ עם $g(b^i,b^i)>0$. הוכיחו $p_{B_1}=p_{B_2}$ לכל שני בסיסים אורתוגונליים',
        wording: {
          text: 'יהי $V$ מרחב וקטורי ממימד $n$ מעל $\\mathbb{R}$ ותהי $g$ תבנית בילינארית סימטרית על $V$. עבור בסיס $\\mathcal{B}=(b^1,b^2,\\dots,b^n)$ של $V$, נסמן ב-$p_{\\mathcal{B}}$ את מספר האינדקסים $i=1,\\dots,n$ עבורם $g(b^i,b^i)>0$. הוכיחו שלכל שני בסיסים אורתוגונליים $\\mathcal{B}_1,\\mathcal{B}_2$ של $V$ מתקיים $p_{\\mathcal{B}_1}=p_{\\mathcal{B}_2}$.',
        },
      },
      {
        id: 'ב2',
        number: 4,
        type: 'compute',
        topic: 'dual_space',
        points: 20,
        summary:
          "$V=\\mathbb{R}^2_{col}$, $B=(b^1,b^2)=\\left(\\binom{5}{3}, \\binom{2}{1}\\right)$. א) $B^\\vee=(\\ell_1,\\ell_2)$ באמצעות הבסיס הסטנ' של $\\mathbb{R}_1[x,y]$; ב) $\\ell(x,y)=4x-7y$, $[\\ell]_{B^\\vee}$; ג) $f$ עם $[f]=\\begin{pmatrix}1&2\\\\1&0\\end{pmatrix}$, מצאו $[f^\\vee]_{B^\\vee}$",
        wording: {
          text: 'יהי $V=\\mathbb{R}^2_{col}$ ויהי $\\mathcal{B}=(b^1,b^2)=\\left(\\begin{bmatrix}5\\\\3\\end{bmatrix},\\begin{bmatrix}2\\\\1\\end{bmatrix}\\right)$ בסיס סדור של $V$. נזהה את $V^\\vee$ עם\n$\\mathbb{R}_1[x,y]=\\{cx+dy:c,d\\in\\mathbb{R}\\}$\n(כלומר, מרחב הפולינומים הליניאריים ההומוגניים במשתנים $x,y$).\nא. הציגו את איברי הבסיס הדואלי $\\mathcal{B}^\\vee=(\\ell_1,\\ell_2)$ באמצעות הבסיס הסטנדרטי $(x,y)$ של $\\mathbb{R}_1[x,y]$.\nב. יהי $\\ell\\in\\mathbb{R}_1[x,y]$ פונקציונל ליניארי (תבנית ליניארית) על $V$ הנתון על ידי $\\ell(x,y)=4x-7y$. מצאו את $[\\ell]_{\\mathcal{B}^\\vee}$ (כלומר, וקטור הקואורדינטות של $\\ell$ בבסיס הסדור $\\mathcal{B}^\\vee$).\nג. יהי $f:V\\to V$ האופרטור הליניארי הנתון על ידי המטריצה $\\begin{bmatrix}1&2\\\\1&0\\end{bmatrix}$ בבסיס הסטנדרטי. מצאו את המטריצה $[f^\\vee]_{\\mathcal{B}^\\vee}$ (כלומר, המטריצה שמייצגת את האופרטור הדואלי בבסיס $\\mathcal{B}^\\vee$).',
        },
      },
      {
        id: 'ג2',
        number: 5,
        points: 20,
        summary:
          '$V=\\mathbb{R}^3$, $U=\\mathrm{Span}\\{(1,-2,-3),(3,-1,1)\\}$, $r_U$ שיקוף אורתוגונלי ביחס ל-$U$. א) בסיס אורתוגונלי ל-$U$; ב) בסיס ל-$U^\\perp$; ג) ב-$U^\\perp$ הקרוב ל-$(9,5,7)^t$; ד) $r_U((9,5,7)^t)$; ה) ע"ע ומימדים',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'gram_schmidt',
            summary: 'בסיס אורתוגונלי ל-$U$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'orthogonal_complement',
            summary: 'בסיס ל-$U^\\perp$',
          },
          {
            id: 'ג',
            type: 'compute',
            topic: 'orthogonal_projection',
            summary: 'וקטור ב-$U^\\perp$ הקרוב ביותר ל-$(9,5,7)^t$',
          },
          {
            id: 'ד',
            type: 'compute',
            topic: 'orthogonal_operator',
            summary: '$r_U((9,5,7)^t)$',
          },
          {
            id: 'ה',
            type: 'compute',
            topic: 'diagonalization',
            summary: 'ע"ע של $r_U$ ומימדי המ"ע',
          },
        ],
        wording: {
          text: 'יהי $V=\\mathbb{R}^3_{col}$ עם המכפלה הפנימית הסטנדרטית. יהי $U=\\mathrm{Span}\\left\\{\\begin{bmatrix}1\\\\-2\\\\-3\\end{bmatrix},\\begin{bmatrix}3\\\\-1\\\\1\\end{bmatrix}\\right\\}$ ו-$r_U:V\\to V$ השיקוף האורתוגונלי ביחס ל-$U$.',
          parts: [
            { id: 'א', text: 'מצאו בסיס אורתוגונלי עבור $U$.' },
            { id: 'ב', text: 'מצאו בסיס עבור $U^\\perp$.' },
            {
              id: 'ג',
              text: 'מצאו את הוקטור ב-$U^\\perp$ שהינו הקרוב ביותר לוקטור $\\begin{bmatrix}9\\\\5\\\\7\\end{bmatrix}$.',
            },
            {
              id: 'ד',
              text: 'מצאו את הוקטור $r_U\\left(\\begin{bmatrix}9\\\\5\\\\7\\end{bmatrix}\\right)$.',
            },
            {
              id: 'ה',
              text: 'מצאו את הערכים העצמיים של $r_U$ והמימדים של המרחבים העצמיים המתאימים להם.',
            },
          ],
        },
      },
      {
        id: 'ב3',
        number: 6,
        type: 'compute',
        topic: 'bilinear_form',
        points: 20,
        summary:
          '$V=\\mathbb{R}_{\\leq2}[t]$, $g(p,q)=p(3)q(1)+p(1)q(3)$. א) $g$ סימטרית; ב) מטריצת Gram ב-$B=(1,t,t^2)$; ג) בסיס שבו מטריצת Gram אלכסונית; ד) $g$ מנוונת?; ה) קיים $U\\leq V$ דו-מימדי עם $g(u,w)=0$ לכל $u,w\\in U$?',
        wording: {
          text: 'יהי $V=\\mathbb{R}_{\\le2}[t]$ (כלומר, מרחב הפולינומים ממעלה לכל היותר 2 עם מקדמים ממשיים). עבור $p(t),q(t)\\in V$ נגדיר\n$g(p,q)=p(3)\\cdot q(1)+p(1)\\cdot q(3)$\nא. הוכיחו כי $g$ תבנית בילינארית סימטרית.\nב. מצאו את המטריצה המייצגת (מטריצת Gram) של $g$ ביחס לבסיס $\\mathcal{B}=(1,t,t^2)$.\nג. מצאו בסיס של $V$, כך שהמטריצה המייצגת את התבנית $g$ ביחס לבסיס זה הינה אלכסונית.\nד. האם $g$ מנוונת?\nה. האם קיים תת מרחב $U\\le V$ ממימד 2 כך ש-$g(u,w)=0$ לכל $u,w\\in U$?',
        },
      },
      {
        id: 'א2',
        number: 7,
        type: 'counterexample',
        topic: 'dual_space',
        points: 6,
        summary:
          '$V$ ממ"ס מעל $\\mathbb{F}$, $f:V\\to V$ ל"ל. הוכיחו או הפריכו: לכל $W\\leq V$ $f$-אינווריאנטי, המאפס $W^\\circ\\leq V^\\vee$ הוא $f^\\vee$-אינווריאנטי',
        wording: {
          text: 'הוכיחו או הפריכו: יהי $V$ מרחב וקטורי ממימד סופי מעל שדה $\\mathbb{F}$ ויהי $f:V\\to V$ אופרטור ליניארי. אז לכל תת-מרחב $W\\le V$ אינווריאנטי ביחס ל-$f$, תת-המרחב $W^\\circ\\le V^\\vee$ (המאפס של $W$) הינו תת-מרחב אינווריאנטי ביחס ל-$f^\\vee$.',
        },
      },
      {
        id: 'א3',
        number: 8,
        type: 'counterexample',
        topic: 'cayley_hamilton',
        points: 6,
        summary: '$F$ שדה: לכל $A\\in M_n(F)$, $A^n$ צירוף לינארי של $I,A,\\ldots,A^{n-1}$',
        wording: {
          text: 'הוכיחו או הפריכו: יהי $\\mathbb{F}$ שדה. לכל $A\\in M_n(\\mathbb{F})$, המטריצה $A^n$ ניתנת להצגה כצירוף ליניארי של המטריצות $I,A,A^2,\\dots,A^{n-1}$.',
        },
      },
      {
        id: 'ב4',
        number: 9,
        type: 'counterexample',
        topic: 'triangulation',
        points: 6,
        summary:
          '$F$ שדה, $\\dim V=4$, $f:V\\to V$ עם שלשת ו"ע בת"ל $(v^1,v^2,v^3)$ ⟹ קיים בסיס שבו מטריצת $f$ משולשית עליונה?',
        wording: {
          text: 'הוכיחו או הפריכו: יהי $\\mathbb{F}$ שדה, $V$ מרחב וקטורי ממימד 4 מעל $\\mathbb{F}$ ו-$f:V\\to V$ אופרטור ליניארי. יהיו $(v^1,v^2,v^3)$ שלשה של וקטורים עצמיים של $f$ שהינם בלתי תלויים ליניארית. אזי קיים בסיס סדור של $V$, כך שהמטריצה המייצגת של $f$ ביחס לבסיס זה הינה משולשית עליונה.',
        },
      },
      {
        id: 'ב5',
        number: 10,
        type: 'counterexample',
        topic: 'bilinear_form',
        points: 6,
        summary:
          "$V$ ממ\"ס, $g$ ביליניארית סימטרית: לכל $W\\subseteq V$ קיים $W'$ עם $V=W\\oplus W'$ עם $g(w,u)=0$ לכל $w\\in W, u\\in W'$",
        wording: {
          text: 'הוכיחו או הפריכו: יהי $V$ מרחב וקטורי ממימד סופי מעל שדה $\\mathbb{F}$ ותהי $g$ תבנית בילינארית סימטרית על $V$. אזי לכל תת-מרחב $W\\le V$, קיים תת-מרחב $U\\le V$ עבורו $W\\oplus U=V$ ולכל $w\\in W$ ו-$u\\in U$ מתקיים $g(w,u)=0$.',
        },
      },
      {
        id: 'א4',
        number: 11,
        type: 'counterexample',
        topic: 'diagonalization',
        topics: ['minimal_polynomial'],
        points: 6,
        summary:
          '$f:\\mathbb{C}^2\\to\\mathbb{C}^2$, $h(t)=(t-1)(t-2)\\in\\mathbb{C}[t]$. אם $h(f)=0$ ⟹ $f$ ניתן ללכסון',
        wording: {
          text: 'הוכיחו או הפריכו: יהי $f:\\mathbb{C}^2\\to\\mathbb{C}^2$ אופרטור ליניארי ויהי $h(t)=(t-1)(t-2)\\in\\mathbb{C}[t]$. אם $h(f)=0$, אז $f$ ניתן לליכסון.',
        },
      },
      {
        id: 'ג3',
        number: 12,
        type: 'counterexample',
        topic: 'normal_operator',
        topics: ['self_adjoint'],
        points: 6,
        summary:
          '$V=\\mathbb{C}^3_{col}$ עם מ"פ סטנדרטית, $f:V\\to V$, $f^*=f^2$, $w=(1,1,0)^t,v=(1,0,0)^t$ ו"ע ל-$\\lambda,\\mu$ ⟹ $\\lambda=\\mu$',
        wording: {
          text: 'הוכיחו או הפריכו: יהי $V=\\mathbb{C}^3_{col}$ עם המכפלה הפנימית המרוכבת (ההרמיטית) הסטנדרטית ויהי $f:V\\to V$ אופרטור ליניארי המקיים $f^*=f^2$. אם $v=\\begin{bmatrix}1\\\\0\\\\0\\end{bmatrix}$, $w=\\begin{bmatrix}1\\\\1\\\\0\\end{bmatrix}$ וקטורים עצמיים של $f$ עם ערכים עצמיים $\\lambda,\\mu\\in\\mathbb{C}$ בהתאמה, אז $\\lambda=\\mu$.',
        },
      },
    ],
  },
  {
    code: '2014s_ב_I',
    source: '80135_2014_2_2_1',
    year: 2014,
    moed: 'ב',
    semester: 'spring',
    date: '31.07.14',
    lecturers: ["פרופ' אלכס גורביץ'", 'מר איתמר צביק'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      { name: "חלק א'", points: 30, choose: 2, from: ['ב1', 'ב2', 'א1'] },
      { name: "חלק ב'", points: 40, choose: 2, from: ['ב3', 'ג1', 'ב4'] },
      {
        name: "חלק ג'",
        points: 30,
        choose: 5,
        from: ['א2', 'ב5', 'א3', 'א4', 'ג2', 'ב6'],
      },
    ],
    questions: [
      {
        id: 'ב1',
        number: 1,
        type: 'proof_theorem',
        topic: 'dual_space',
        points: 15,
        summary:
          '$V$ מ"ו $n$-מימדי מעל $\\mathbb{F}$, $U\\leq V$ ת"מ $k$-מימדי, $U^\\circ\\subseteq V^\\vee$ המאפס. הוכיחו $\\dim U^\\circ=n-k$',
        wording: {
          text: 'יהי $V$ מרחב וקטורי ממימד $n$ מעל השדה $\\mathbb{F}$, ויהא $U\\le V$ תת-מרחב ממימד $k$. נסמן ב-$U^\\circ\\subset V^\\vee$ את המאפס של $U$. הוכיחו כי $\\dim U^\\circ=n-k$.',
        },
      },
      {
        id: 'ב2',
        number: 2,
        type: 'proof_theorem',
        topic: 'bilinear_form',
        points: 15,
        summary:
          '$V$ מ"ו $n$-מימדי, $g$ תבנית ביליניארית סימטרית ⟹ קיים $V$-בסיס אורתוגונלי $(b^1,\\ldots,b^n)$ עם $g(b^i,b^j)=0$ לכל $i\\neq j$',
        wording: {
          text: 'יהי $V$ מרחב וקטורי ממימד $n$ מעל השדה $\\mathbb{F}$, ותהי $g$ תבנית בילינארית סימטרית על $V$. הוכיחו כי קיים ל-$V$ בסיס אורתוגונלי ביחס ל-$g$, כלומר בסיס $\\mathcal{B}=(b^1,\\dots,b^n)$ של $V$ כך שמתקיים $g(b^i,b^j)=0$ עבור $i\\ne j$.',
        },
      },
      {
        id: 'א1',
        number: 3,
        points: 15,
        summary:
          '$V$ ממ"ס מעל $\\mathbb{F}$, $f:V\\to V$ ל"ל, $0\\neq v\\in V$, $k\\in\\mathbb{N}$ מינימלי כך ש-$(v,fv,\\ldots,f^kv)$ תלויה לינארית. נסמן $U=\\mathrm{Span}(v,fv,\\ldots,f^{k-1}v)$. הוכיחו: א) $(v,fv,\\ldots,f^{k-1}v)$ בת"ל; ב) $f^\\ell v\\in U$ לכל $\\ell\\in\\mathbb{N}$; ג) $U$ הוא $f$-אינווריאנטי',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'minimal_polynomial_vec',
            summary: '$(v,fv,\\ldots,f^{k-1}v)$ בת"ל',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'cyclic_subspace',
            summary: '$f^\\ell v\\in U$ לכל $\\ell$',
          },
          {
            id: 'ג',
            type: 'proof_theorem',
            topic: 'invariant_subspace',
            summary: '$U$ הוא $f$-אינווריאנטי',
          },
        ],
        wording: {
          text: 'יהי $V$ מרחב וקטורי סוף-מימדי מעל השדה $\\mathbb{F}$ ויהא $f:V\\to V$ אופרטור ליניארי על $V$.\nבהנתן $0\\ne v\\in V$, יהי $k\\in\\mathbb{N}$ המספר הטבעי המינימלי כך שהסדרה $(v,fv,f^2v,\\dots,f^kv)$ תלויה ליניארית.\nנסמן $U=\\mathrm{Span}\\,(v,fv,f^2v,\\dots,f^{k-1}v)$. הוכיחו כי:',
          parts: [
            { id: 'א', text: 'הסדרה $(v,fv,f^2v,\\dots,f^{k-1}v)$ בלתי תלויה ליניארית.' },
            { id: 'ב', text: 'הוקטור $f^\\ell v$ שייך ל-$U$ לכל $\\ell\\in\\mathbb{N}$.' },
            { id: 'ג', text: 'התת-מרחב $U$ הנו $f$-שמור (אינווריאנטי).' },
          ],
        },
      },
      {
        id: 'ב3',
        number: 4,
        type: 'compute',
        topic: 'dual_space',
        points: 20,
        summary:
          "$V=\\mathbb{R}_{\\leq2}[x]$, $\\mathcal{L}=(\\ell_1,\\ell_2,\\ell_3)$ עם $\\ell_1(p)=p(0), \\ell_2(p)=p'(1), \\ell_3(p)=p''(1)$. א) $\\ell\\in V^\\vee$ עם $\\ell(p)=p'(0)$, מצאו $[\\ell]_\\mathcal{L}$; ב) $f:V\\to V$, $f(p)=p'$, מטריצה $[f^\\vee]_\\mathcal{L}$; ג) בסיס $B$ ב-$V$: $\\mathcal{L}=B^\\vee$",
        wording: {
          text: "יהי $V=\\mathbb{R}_{\\le2}[x]$. נתון כי סדרת הפונקציונלים $\\mathcal{L}=(\\ell_1,\\ell_2,\\ell_3)$ המוגדרים על-ידי\n$\\ell_1(p)=p(0),\\quad \\ell_2(p)=p'(1),\\quad \\ell_3(p)=p''(1)$\nמהווה בסיס של $V^\\vee$ (אין צורך לוודא עובדה זו).\nא. נתון הפונקציונל $\\ell\\in V^\\vee$ המוגדר על-ידי $\\ell(p)=p'(0)$. מצאו את $[\\ell]_{\\mathcal{L}}$ (כלומר, וקטור הקואורדינטות של $\\ell$ בבסיס הסדור $\\mathcal{L}$).\nב. נתבונן באופרטור $f:V\\to V$ המוגדר על-ידי $f(p)=p'$ לכל $p\\in V$. מצאו את המטריצה $[f^\\vee]_{\\mathcal{L}}$ (כלומר, המטריצה המייצגת את האופרטור הדואלי בבסיס $\\mathcal{L}$).\nג. מצאו בסיס $\\mathcal{B}$ של $V$ כך שמתקיים $\\mathcal{L}=\\mathcal{B}^\\vee$.",
        },
      },
      {
        id: 'ג1',
        number: 5,
        points: 20,
        summary:
          '$\\mathbb{R}^3_{col}$ עם מ"פ סטנ\', $f$: $f(x_1,x_2,x_3)=\\begin{pmatrix}0&1&1\\\\1&0&1\\\\1&1&0\\end{pmatrix}\\cdot x$. א) $(t-2)(t+1)^2$ פולינום אופייני; ב) בסיס $B$ של $\\mathbb{R}^3_{col}$ ש-$[f]_B$ אלכסונית; ג) בסיס אורתוגונלי $U$ של $\\mathbb{R}^3_{col}$ ש-$[f]_U$ אלכסונית',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'char_polynomial',
            summary: '$(t-2)(t+1)^2$ הוא פולינום אופייני של $f$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'diagonalization_compute',
            summary: 'בסיס $B$ ש-$[f]_B$ אלכסונית',
          },
          {
            id: 'ג',
            type: 'compute',
            topic: 'spectral_theorem_real',
            summary: 'בסיס אורתוגונלי $U$ ש-$[f]_U$ אלכסונית',
          },
        ],
        wording: {
          text: 'נביט ב-$\\mathbb{R}^3_{col}$ עם המכפלה הפנימית הסטנדרטית ויהא $f:\\mathbb{R}^3_{col}\\to\\mathbb{R}^3_{col}$ האופרטור הנתון על ידי $f\\left(\\begin{bmatrix}x_1\\\\x_2\\\\x_3\\end{bmatrix}\\right)=\\begin{bmatrix}0&1&1\\\\1&0&1\\\\1&1&0\\end{bmatrix}\\begin{bmatrix}x_1\\\\x_2\\\\x_3\\end{bmatrix}$.',
          parts: [
            {
              id: 'א',
              text: 'הראו כי $(t-2)(t+1)^2\\in\\mathbb{R}[t]$ הנו הפולינום האופייני של $f$.',
            },
            {
              id: 'ב',
              text: 'מצאו בסיס סדור $\\mathcal{B}$ של $\\mathbb{R}^3_{col}$ כך שהמטריצה $[f]_{\\mathcal{B}}$ אלכסונית.',
            },
            {
              id: 'ג',
              text: 'מצאו בסיס אורתוגונלי סדור $\\mathcal{U}$ של $\\mathbb{R}^3_{col}$ עבורו המטריצה $[f]_{\\mathcal{U}}$ אלכסונית.',
            },
          ],
        },
      },
      {
        id: 'ב4',
        number: 6,
        points: 20,
        summary:
          '$A=\\begin{pmatrix}3&-4&1\\\\4&-5&2\\\\0&0&6\\end{pmatrix}\\in M_3(\\mathbb{C})$. א) פולינום אופייני; ב) ע"ע, מימדי המ"ע המוכללים; ג) צורת ז\'ורדן $B$, כלומר $B$ דומה ל-$A$',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'char_polynomial',
            summary: 'פולינום אופייני של $A$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'primary_decomposition',
            summary: 'ע"ע ומימדי המ"ע המוכללים',
          },
          {
            id: 'ג',
            type: 'compute',
            topic: 'jordan_form',
            summary: "צורת ז'ורדן $B$ הדומה ל-$A$",
          },
        ],
        wording: {
          text: 'נתונה המטריצה $A=\\begin{bmatrix}3&-4&1\\\\4&-5&2\\\\0&0&6\\end{bmatrix}\\in M_3(\\mathbb{C})$.',
          parts: [
            { id: 'א', text: 'מצאו את הפולינום האופייני של $A$.' },
            {
              id: 'ב',
              text: 'מצאו את הערכים העצמיים של $A$ והמימדים של המרחבים העצמיים המוכללים המתאימים להם.',
            },
            {
              id: 'ג',
              text: "מצאו את צורת ז'ורדן של המטריצה $A$, כלומר מצאו $B\\in M_3(\\mathbb{C})$ מטריצת ז'ורדן אשר דומה למטריצה $A$.",
            },
          ],
        },
      },
      {
        // הוכחה דרך נילפוטנטיות: עבור $k$ מינימלי, $(f-\lambda I)^{k-1}v\neq0$
        // אך $(f-\lambda I)$ מאפס אותו ⟹ זהו ו"ע. הנושא הוא מרחב עצמי מוכלל
        // ($\ker(f-\lambda I)^k$), הממוקם בפרק הנילפוטנטיות.
        id: 'א2',
        number: 7,
        type: 'counterexample',
        topic: 'primary_decomposition',
        points: 6,
        summary:
          '$V$ ממ"ס, $f:V\\to V$ ל"ל, $\\lambda\\in\\mathbb{F}$. $\\ker(f-\\lambda\\mathrm{Id}_V)^k\\neq\\{0\\}$ עבור $k\\in\\mathbb{N}$ כלשהו ⟹ $\\lambda$ ע"ע של $f$',
        wording: {
          text: 'הוכיחו או הפריכו: יהי $V$ מרחב וקטורי ממימד סופי מעל השדה $\\mathbb{F}$, ו-$f:V\\to V$ אופרטור ליניארי. אם עבור $\\lambda\\in\\mathbb{F}$ קיים $k\\in\\mathbb{N}$ כך שמתקיים $\\ker(f-\\lambda\\cdot\\mathrm{Id}_V)^k\\ne\\{0\\}$, אזי $\\lambda$ הנו ערך עצמי של $f$.',
        },
      },
      {
        id: 'ב5',
        number: 8,
        type: 'counterexample',
        topic: 'bilinear_form',
        points: 6,
        summary:
          '$g$ ביליניארית סימטרית על $\\mathbb{R}^2_{col}$. אם קיים $0\\neq v$ עם $g(v,v)=0$ ⟹ $g$ מנוונת',
        wording: {
          text: 'הוכיחו או הפריכו: תהא $g$ תבנית בילינארית סימטרית על $\\mathbb{R}^2_{col}$. אם קיים $0\\ne v\\in\\mathbb{R}^2_{col}$ כך ש-$g(v,v)=0$, אזי $g$ מנוונת.',
        },
      },
      {
        id: 'א3',
        number: 9,
        type: 'counterexample',
        topic: 'matrix_similarity',
        points: 6,
        summary:
          '$A,B\\in M_2(\\mathbb{C})$ עם $\\det A=\\det B$ ו-$\\mathrm{tr}\\,A=\\mathrm{tr}\\,B$ ⟹ קיימת $P$ הפיכה: $B=P^{-1}AP$',
        wording: {
          text: 'הוכיחו או הפריכו: תהיינה $A,B\\in M_2(\\mathbb{C})$ מטריצות כך ש-$\\det A=\\det B$ וגם $\\mathrm{tr}\\,A=\\mathrm{tr}\\,B$. אזי קיימת מטריצה הפיכה $P\\in M_2(\\mathbb{C})$ כך שמתקיים $B=P^{-1}AP$.',
        },
      },
      {
        id: 'א4',
        number: 10,
        type: 'counterexample',
        topic: 'diagonalization',
        points: 6,
        summary: '$f:V\\to V$ ל"ל, $V$ ממ"ס. $f$ לכסין ⟹ $\\mathrm{Im}\\,f\\cap\\ker f=\\{0\\}$',
        wording: {
          text: 'הוכיחו או הפריכו: יהי $V$ מרחב וקטורי ממימד סופי מעל השדה $\\mathbb{F}$, ויהא $f:V\\to V$ אופרטור ליניארי. אם $f$ לכסין, אזי $\\mathrm{Im}\\,f\\cap\\ker f=\\{0\\}$.',
        },
      },
      {
        id: 'ג2',
        number: 11,
        type: 'counterexample',
        topic: 'self_adjoint',
        topics: ['diagonalization'],
        points: 6,
        summary:
          '$f$ ל"ל על $\\mathbb{R}^2_{col}$, $f$ עם $\\begin{pmatrix}-2&5\\\\-1&3\\end{pmatrix}$ ⟹ קיימת מ"פ פנימית על $\\mathbb{R}^2_{col}$ ביחס אליה $f$ צמוד לעצמו',
        wording: {
          text: 'הוכיחו או הפריכו: יהי $f$ האופרטור הליניארי על $\\mathbb{R}^2_{col}$ המוגדר על-ידי הכפל במטריצה $\\begin{bmatrix}-2&5\\\\-1&3\\end{bmatrix}$. קיימת מכפלה פנימית על $\\mathbb{R}^2_{col}$ אשר ביחס אליה $f$ צמוד לעצמו.',
        },
      },
      {
        id: 'ב6',
        number: 12,
        type: 'counterexample',
        topic: 'bilinear_form',
        topics: ['sylvester_inertia'],
        points: 6,
        summary:
          'לכל $A\\in M_n(\\mathbb{R})$ סימטרית קיימת $P\\in M_n(\\mathbb{R})$ הפיכה: $A^3=P^tAP$',
        wording: {
          text: 'הוכיחו או הפריכו: לכל מטריצה סימטרית $A\\in M_n(\\mathbb{R})$ קיימת מטריצה הפיכה $P\\in M_n(\\mathbb{R})$ כך שמתקיים $A^3=P^tAP$.',
        },
      },
    ],
  },
  {
    code: '2014s_ג_I',
    source: '80135_2014_2_3_1',
    year: 2014,
    moed: 'ג',
    semester: 'spring',
    date: '11.09.14',
    lecturers: ["פרופ' אלכס גורביץ'", 'מר איתמר צביק'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      { name: "חלק א'", points: 30, choose: 2, from: ['ג1', 'ג2', 'ב1'] },
      { name: "חלק ב'", points: 40, choose: 2, from: ['ג3', 'ג4', 'ב2'] },
      {
        name: "חלק ג'",
        points: 30,
        choose: 5,
        from: ['א1', 'א2', 'ג5', 'ג6', 'ב3', 'ב4'],
      },
    ],
    questions: [
      {
        id: 'ג1',
        number: 1,
        type: 'proof_theorem',
        topic: 'orthonormal_basis',
        topics: ['gram_schmidt'],
        points: 15,
        summary:
          '$V$ מ"מ אוקלידית (ממ"ס מעל $\\mathbb{R}$ עם מ"פ פנימית) ⟹ קיים ל-$V$ בסיס אורתונורמלי',
        wording: {
          text: 'יהי $V$ מרחב אוקלידי (כלומר, מרחב וקטורי ממימד סופי מעל $\\mathbb{R}$ עם מכפלה פנימית). הוכיחו כי קיים ל-$V$ בסיס אורתונורמלי.',
        },
      },
      {
        id: 'ג2',
        number: 2,
        points: 15,
        summary:
          '$V$ אוניטרי ממ"ס מעל $\\mathbb{C}$ עם מ"פ מרוכבת, $f:V\\to V$ אוניטרי, $\\lambda$ ע"ע. א) $|\\lambda|=1$; ב) $v,w$ ו"ע לע"ע שונים ⟹ $\\langle v,w\\rangle=0$',
        subparts: [
          { id: 'א', type: 'proof_theorem', topic: 'unitary_operator', summary: '$|\\lambda|=1$' },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'unitary_operator',
            summary: 'ו"ע לע"ע שונים אורתוגונליים',
          },
        ],
        wording: {
          text: 'יהי $V$ מרחב אוניטרי (כלומר, מרחב וקטורי ממימד סופי מעל $\\mathbb{C}$ עם מכפלה פנימית מרוכבת $\\langle\\,,\\rangle$) ויהי $f:V\\to V$ אופרטור אוניטרי. יהיו $v,w\\in V$ וקטורים עצמיים של $f$ שונים מאפס עם ערכים עצמיים $\\lambda,\\mu\\in\\mathbb{C}$ בהתאמה.',
          parts: [
            { id: 'א', text: 'הוכיחו כי $|\\lambda|=1$.' },
            { id: 'ב', text: 'הוכיחו כי אם $\\lambda\\ne\\mu$ אז $\\langle v,w\\rangle=0$.' },
          ],
        },
      },
      {
        id: 'ב1',
        number: 3,
        type: 'proof_theorem',
        topic: 'bilinear_form',
        points: 15,
        summary:
          '$g$ ביליניארית סימטרית על $\\mathbb{R}^n$, $B=(b^1,\\ldots,b^n)$ בסיס אורתוגונלי ביחס ל-$g$ עם $g(b^i,b^i)\\neq0$ עבור $i=1,\\ldots,r$ ו-$g(b^i,b^i)=0$ עבור $i=r+1,\\ldots,n$. הוכיחו $\\mathrm{Span}(b^{r+1},\\ldots,b^n)=\\{w\\in\\mathbb{R}^n: g(v,w)=0\\,\\forall v\\}$',
        wording: {
          text: 'תהי $g$ תבנית בילינארית סימטרית על $\\mathbb{R}^n$. יהי $B=(b^1,b^2,\\dots,b^n)$ בסיס אורתוגונלי של $\\mathbb{R}^n$ ביחס ל-$g$ כך ש-\n$g(b^i,b^i)\\ne0$ עבור $i=1,\\dots,r$,\n$g(b^i,b^i)=0$ עבור $i=r+1,\\dots,n$.\nהוכיחו כי $\\mathrm{span}(b^{r+1},\\dots,b^n)=\\{w\\in\\mathbb{R}^n\\mid g(v,w)=0,\\ \\forall v\\in\\mathbb{R}^n\\}$.',
        },
      },
      {
        id: 'ג3',
        number: 4,
        topics: ['gram_schmidt'],
        points: 20,
        summary:
          '$V=M_2(\\mathbb{R})$ עם $\\langle A,B\\rangle=\\mathrm{tr}(A^tB)$, $U=\\mathrm{span}\\{\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}\\}$. א) בסיס אורתונורמלי ל-$U$; ב) ההיטל האורתוגונלי של $w=\\begin{pmatrix}8&2\\\\2&8\\end{pmatrix}$ על $U$; ג) $d(w,U)$',
        subparts: [
          { id: 'א', type: 'compute', topic: 'gram_schmidt', summary: 'בסיס אורתונורמלי ל-$U$' },
          {
            id: 'ב',
            type: 'compute',
            topic: 'orthogonal_projection',
            summary: 'ההיטל האורתוגונלי של $w=\\begin{pmatrix}8&2\\\\2&8\\end{pmatrix}$ על $U$',
          },
          { id: 'ג', type: 'compute', topic: 'orthogonal_projection', summary: 'המרחק $d(w,U)$' },
        ],
        wording: {
          text: 'נביט במרחב המטריצות $M_2(\\mathbb{R})$ עם המכפלה הפנימית המוגדרת על-ידי $\\langle A,B\\rangle=\\mathrm{tr}(A^tB)$. יהי $U\\le M_2(\\mathbb{R})$ התת מרחב הנפרש על ידי $\\begin{bmatrix}1&1\\\\1&1\\end{bmatrix}$.',
          parts: [
            { id: 'א', text: 'מצאו בסיס אורתונורמלי ל-$U$.' },
            {
              id: 'ב',
              text: 'מצאו את ההיטל האורתוגונלי של $w=\\begin{bmatrix}8&2\\\\2&8\\end{bmatrix}$ על $U$.',
            },
            { id: 'ג', text: 'חשבו את $d(w,U)$, כלומר המרחק מ-$w$ ל-$U$.' },
          ],
        },
      },
      {
        id: 'ג4',
        number: 5,
        points: 20,
        summary:
          '$f:\\mathbb{R}^2_{col}\\to\\mathbb{R}^2_{col}$, $A=\\begin{pmatrix}1&-6\\\\2&8\\end{pmatrix}$. א) פולינום אופייני; ב) ע"ע; ג) בסיס ל-$\\mathbb{R}^2$ של ו"ע; ד) $D,P\\in M_2(\\mathbb{R})$, $D$ אלכסונית: $P^{-1}AP=D$',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'char_polynomial',
            summary: 'פולינום אופייני',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'diagonalization_compute',
            summary: 'ע"ע',
          },
          {
            id: 'ג',
            type: 'compute',
            topic: 'diagonalization_compute',
            summary: 'בסיס של ו"ע',
          },
          {
            id: 'ד',
            type: 'compute',
            topic: 'diagonalization_compute',
            summary: '$P^{-1}AP=D$',
          },
        ],
        wording: {
          text: 'יהא $f:\\mathbb{R}^2_{col}\\to\\mathbb{R}^2_{col}$ האופרטור הנתון על ידי $f\\left(\\begin{bmatrix}x_1\\\\x_2\\end{bmatrix}\\right)=\\begin{bmatrix}1&-6\\\\2&8\\end{bmatrix}\\begin{bmatrix}x_1\\\\x_2\\end{bmatrix}$.',
          parts: [
            { id: 'א', text: 'מצאו את הפולינום האופייני של $f$.' },
            { id: 'ב', text: 'מצאו את הערכים העצמיים של $f$.' },
            { id: 'ג', text: 'מצאו בסיס ל-$\\mathbb{R}^2_{col}$ המורכב מוקטורים עצמיים של $f$.' },
            {
              id: 'ד',
              text: 'מצאו מטריצה הפיכה $P$ ומטריצה אלכסונית $D$, $D,P\\in M_2(\\mathbb{R})$ כך ש-$D=P^{-1}\\begin{bmatrix}1&-6\\\\2&8\\end{bmatrix}P$.',
            },
          ],
        },
      },
      {
        id: 'ב2',
        number: 6,
        points: 20,
        summary:
          "$A=\\begin{pmatrix}0&1&2\\\\0&0&0\\\\0&0&0\\end{pmatrix}\\in M_3(\\mathbb{C})$ (שימו לב $A^2=0$). א) מצאו $v\\in\\mathbb{C}^3$ עם $v\\notin\\ker A$; ב) $J\\in M_3(\\mathbb{C})$ ז'ורדן הדומה ל-$A$; ג) $P$ הפיכה: $J=P^{-1}AP$",
        subparts: [
          { id: 'א', type: 'compute', topic: 'jordan_chain', summary: 'וקטור $v\\notin\\ker A$' },
          { id: 'ב', type: 'compute', topic: 'jordan_form', summary: "$J$ ז'ורדן הדומה ל-$A$" },
          { id: 'ג', type: 'compute', topic: 'jordan_form', summary: '$P$ הפיכה: $J=P^{-1}AP$' },
        ],
        wording: {
          text: 'נתונה המטריצה $A=\\begin{bmatrix}0&1&2\\\\0&0&0\\\\0&0&0\\end{bmatrix}\\in M_3(\\mathbb{C})$. שימו לב כי $A^2=0\\in M_3(\\mathbb{C})$.',
          parts: [
            { id: 'א', text: 'מצאו וקטור $v\\in\\mathbb{C}^3_{col}$ כך ש-$v\\notin\\ker A$.' },
            {
              id: 'ב',
              text: "מצאו את צורת ז'ורדן של המטריצה $A$, כלומר מצאו $J\\in M_3(\\mathbb{C})$ מטריצת ז'ורדן אשר דומה למטריצה $A$.",
            },
            { id: 'ג', text: 'מצאו $P\\in M_3(\\mathbb{C})$ הפיכה עם $J=P^{-1}AP$.' },
          ],
        },
      },
      {
        id: 'א1',
        number: 7,
        type: 'counterexample',
        topic: 'eigenvalue_definition',
        points: 6,
        summary:
          '$V$ מ"ו מעל $\\mathbb{F}$, $f:V\\to V$ ל"ל. אם כל $v\\in V$ ו"ע של $f$ ⟹ $f$ סקלרי (קיים $k\\in\\mathbb{F}$: $f(v)=kv$ לכל $v$)',
        wording: {
          text: 'הוכיחו או הפריכו: יהיו $V$ מרחב וקטורי מעל שדה $\\mathbb{F}$, ו-$f:V\\to V$ אופרטור ליניארי. אם כל $v\\in V$ הוא וקטור עצמי של $f$ אזי $f$ הינו אופרטור סקלרי, כלומר קיים $k\\in\\mathbb{F}$ עם $f(v)=kv$ לכל $v\\in V$.',
        },
      },
      {
        id: 'א2',
        number: 8,
        type: 'counterexample',
        topic: 'diagonalization',
        topics: ['minimal_polynomial'],
        points: 6,
        summary:
          '$f:\\mathbb{R}^2_{col}\\to\\mathbb{R}^2_{col}$ ל"ל, $h(t)=(t-1)^2(t-2)\\in\\mathbb{R}[t]$. אם $h(f)=0$ ⟹ $f$ ניתן ללכסון',
        wording: {
          text: 'הוכיחו או הפריכו: יהי $f:\\mathbb{R}^2_{col}\\to\\mathbb{R}^2_{col}$ אופרטור ליניארי ויהי $h(t)=(t-1)^2(t-2)\\in\\mathbb{R}[t]$. אם $h(f)=0$, אז $f$ ניתן לליכסון.',
        },
      },
      {
        id: 'ג5',
        number: 9,
        type: 'counterexample',
        topic: 'orthogonal_operator',
        topics: ['invariant_subspace'],
        points: 6,
        summary:
          '$f:\\mathbb{R}^3_{col}\\to\\mathbb{R}^3_{col}$ אורתוגונלי ביחס למ"פ פנימית הסטנ\' ⟹ קיים $W\\leq\\mathbb{R}^3_{col}$ ת"מ $f$-אינווריאנטי ממימד 2',
        wording: {
          text: 'הוכיחו או הפריכו: יהי $f:\\mathbb{R}^3_{col}\\to\\mathbb{R}^3_{col}$ אופרטור אורתוגונלי ביחס למכפלה הפנימית הסטנדרטית. אזי קיים $W\\le\\mathbb{R}^3_{col}$ תת-מרחב $f$-אינווריאנטי ממימד 2.',
        },
      },
      {
        id: 'ג6',
        number: 10,
        type: 'counterexample',
        topic: 'bilinear_form',
        points: 6,
        summary:
          '$g$ ביליניארית סימטרית על $\\mathbb{C}^2_{col}$ ⟹ קיים $0\\neq v\\in\\mathbb{C}^2_{col}$: $g(v,v)=0$',
        wording: {
          text: 'הוכיחו או הפריכו: תהא $g$ תבנית בילינארית סימטרית על $\\mathbb{C}^2_{col}$. אז קיים $0\\ne v\\in\\mathbb{C}^2_{col}$ כך ש-$g(v,v)=0$.',
        },
      },
      {
        id: 'ב3',
        number: 11,
        type: 'counterexample',
        topic: 'dual_space',
        points: 6,
        summary:
          '$V,W$ ממ"ס מעל $\\mathbb{F}$, $f:V\\to W$ ל"ל, $f^\\vee:W^\\vee\\to V^\\vee$ הדואלית ⟹ $\\dim\\ker f=\\dim\\ker f^\\vee$',
        wording: {
          text: 'הוכיחו או הפריכו: יהיו $V,W$ מרחבים וקטוריים ממימד סופי מעל שדה $\\mathbb{F}$, $f:V\\to W$ העתקה ליניארית, ו-$f^\\vee:W^\\vee\\to V^\\vee$ ההעתקה הדואלית ל-$f$. אזי $\\dim\\ker f=\\dim\\ker f^\\vee$.',
        },
      },
      {
        id: 'ב4',
        number: 12,
        type: 'counterexample',
        topic: 'dual_space',
        points: 6,
        summary:
          '$V,W$ ממ"ס מעל $\\mathbb{F}$, $f:V\\to W$ ל"ל ⟹ $\\dim\\mathrm{Im}\\,f=\\dim\\mathrm{Im}\\,f^\\vee$',
        wording: {
          text: 'הוכיחו או הפריכו: יהיו $V,W$ מרחבים וקטוריים ממימד סופי מעל שדה $\\mathbb{F}$, $f:V\\to W$ העתקה ליניארית, ו-$f^\\vee:W^\\vee\\to V^\\vee$ ההעתקה הדואלית ל-$f$. אזי $\\dim\\mathrm{Im}f=\\dim\\mathrm{Im}f^\\vee$.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2015 (תשע"ה)
  // ════════════════════════════════════════════════════════════════
  {
    code: '2015s_א_I',
    source: '80135_2015_2_1_1',
    year: 2015,
    moed: 'א',
    semester: 'spring',
    date: '16.07.15',
    lecturers: ['מר בוריס ביגון', "פרופ' עזריאל לוי", 'ד"ר קלואי פרין', 'מר איתמר צביק'],
    duration_hours: 3,
    total_points: 106,
    verified: true,
    parts: [
      { name: "חלק א'", points: 23, choose: 1, from: ['ג1', 'א1'] },
      { name: "חלק ב'", points: 63, choose: 3, from: ['ב1', 'ג2', 'ג3', 'ג4'] },
      { name: "חלק ג'", points: 20, choose: 1, from: ['ג5', 'ג6'] },
    ],
    questions: [
      {
        id: 'ג1',
        number: 1,
        topics: ['self_adjoint'],
        points: 23,
        summary:
          '$V$ ממ"ס מעל $\\mathbb{F}=\\mathbb{C}$ או $\\mathbb{R}$, $T:V\\to V$ צמוד לעצמו. הניחו פולינום אופייני מתפרק לגורמים. א) $U\\subseteq V$ $T$-אינווריאנטי ⟹ $T(U^\\perp)\\subseteq U^\\perp$ (כלומר $U^\\perp$ $T$-אינווריאנטי); ב) קיים בסיס אורתונורמלי של ו"ע של $T$; ג) במקרה $\\mathbb{F}=\\mathbb{C}$, ע"ע ממשיים',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'self_adjoint',
            summary: '$U$ $T$-אינווריאנטי ⟹ $U^\\perp$ $T$-אינווריאנטי',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'spectral_theorem_real',
            summary: 'קיים בסיס אורתונורמלי של ו"ע של $T$',
          },
          {
            id: 'ג',
            type: 'proof_theorem',
            topic: 'self_adjoint',
            summary: '(אם $\\mathbb{F}=\\mathbb{C}$) ע"ע ממשיים',
          },
        ],
        wording: {
          text: 'יהי $V$ מרחב מכפלה פנימית ממימד סופי מעל $\\mathbb{F}=\\mathbb{R}$ או $\\mathbb{F}=\\mathbb{C}$ לבחירתכם. יהי $T:V\\to V$ אופרטור צמוד לעצמו. בשני המקרים ניתן להניח שהפולינום האופייני של האופרטור $T$ מתפרק לגורמים לינאריים.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו כי אם $U\\subseteq V$ תת מרחב $T$-אינווריאנטי, קרי $T(U)\\subseteq U$, אז $U^{\\perp}$ גם הוא $T$-אינווריאנטי.',
            },
            { id: 'ב', text: 'הוכיחו כי קיים ל-$V$ בסיס אורתונורמלי של וקטורים עצמיים של $T$.' },
            {
              id: 'ג',
              text: 'בהנחה ש-$\\mathbb{F}=\\mathbb{C}$ הראו כי כל הערכים העצמיים של $T$ הם ממשיים.',
            },
          ],
        },
      },
      {
        id: 'א1',
        number: 2,
        topics: ['invariant_subspace'],
        points: 23,
        summary:
          '$V$ ממ"ס, $T:V\\to V$, $U\\subseteq V$ ת"מ $T$-אינווריאנטי, $S=T|_U$. א) $\\chi_S(t)|\\chi_T(t)$; ב) הסיקו: ריבוי אלגברי של $\\lambda\\geq$ ריבוי גאומטרי',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'char_polynomial',
            summary: '$\\chi_S|\\chi_T$',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'diagonalization',
            summary: 'ריבוי אלגברי $\\geq$ גאומטרי',
          },
        ],
        wording: {
          text: 'יהא $V$ מרחב וקטורי ממימד סופי מעל השדה $\\mathbb{F}$. יהיו $T:V\\to V$ אופרטור ו-$U\\subseteq V$ תת מרחב $T$-אינווריאנטי, קרי $T(U)\\subseteq U$. נסמן ב-$S=T|_U$ את הצמצום של $T$ ל-$U$.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו כי הפולינום האופייני $\\chi_S(t)$ של $S$ מחלק את הפולינום האופייני $\\chi_T(t)$ של $T$. כלומר, הראו כי $\\chi_S(t)\\mid\\chi_T(t)$.',
            },
            {
              id: 'ב',
              text: 'הסיקו: אם $\\lambda$ ערך עצמי של $T$ ו-$V_\\lambda$ המרחב העצמי המתאים, אזי המימד של $V_\\lambda$ אינו עולה על הריבוי האלגברי של $\\lambda$. הערות: א. $V_\\lambda:=\\{v\\in V:\\ Tv=\\lambda v\\}$. ב. הריבוי האלגברי של הערך העצמי $\\lambda$ הוא הריבוי של $\\lambda$ כשורש של הפולינום האופייני $\\chi_T(t)$.',
            },
          ],
        },
      },
      {
        id: 'ב1',
        number: 3,
        type: 'compute',
        topic: 'dual_space',
        points: 21,
        summary:
          "$V=\\mathbb{R}_{\\leq1}[t]$, $\\varphi^1,\\varphi^2\\in V^\\vee$: $\\varphi^1(p)=\\int_{-1}^1 p(t)dt$, $\\varphi^2(p)=\\int_0^1 p(t)dt$. א) $\\mathcal{C}=(\\varphi^1,\\varphi^2)$ בסיס $V^\\vee$; ב) $B$ בסיס $V$: $B^\\vee=\\mathcal{C}$; ג) $\\phi(p)=p(0)+p'(0)$, $[\\phi]_\\mathcal{C}$; ד) $D:V\\to V$ גזירה, $[D^\\vee]_\\mathcal{C}$",
        wording: {
          text: "יהי $V=\\mathbb{R}_{\\le1}[t]$ מרחב הפולינומים הממשיים ממעלה קטנה או שווה ל-1. נגדיר שני פונקציונלים לינאריים $\\varphi^1,\\varphi^2\\in V^\\vee$ על $V$ על ידי: $\\varphi^1(p):=\\int_{-1}^1p(t)\\,dt$, $\\varphi^2(p):=\\int_0^1p(t)\\,dt$\nא. הראו כי $\\mathcal{C}=(\\varphi^1,\\varphi^2)$ בסיס של $V^\\vee$.\nב. מצאו בסיס סדור $\\mathcal{B}$ של $V$ כך ש-$\\mathcal{B}^\\vee=\\mathcal{C}$. כלומר, מצאו ל-$V$ בסיס סדור $\\mathcal{B}$ כך ש-$\\mathcal{C}$ הוא הבסיס הדואלי ל-$\\mathcal{B}$.\nג. נגדיר $\\phi\\in V^\\vee$ על ידי: $\\phi(p):=p(0)+p'(0)$, כאשר $p'$ היא הנגזרת של $p$. מצאו את וקטור הקואורדינטות $[\\phi]_{\\mathcal{C}}$ של $\\phi$ ביחס לבסיס הסדור $\\mathcal{C}$.\nד. יהי $D:V\\to V$ אופרטור הגזירה על $V$, כלומר $D(p):=p'$. מצאו את המטריצה $[D^\\vee]_{\\mathcal{C}}$ המייצגת את $D^\\vee$ ביחס לבסיס הסדור $\\mathcal{C}$.",
        },
      },
      {
        id: 'ג2',
        number: 4,
        points: 21,
        summary:
          '$A=\\begin{pmatrix}1&0\\\\1+i&i\\end{pmatrix}\\in M_2(\\mathbb{C})$. א) פולינום אופייני, $A$ ניתנת ללכסון; ב) $D,P\\in M_2(\\mathbb{C})$, $P$ הפיכה, $D$ אלכסונית: $D=P^{-1}AP$; ג) בסיס $\\mathbb{C}^2$ המורכב מו"ע של $A$; ד) חשבו $A^{100}$',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'char_polynomial',
            summary: 'פולינום אופייני, $A$ ניתנת ללכסון',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'diagonalization_compute',
            summary: '$D=P^{-1}AP$',
          },
          {
            id: 'ג',
            type: 'compute',
            topic: 'diagonalization_compute',
            summary: 'בסיס $\\mathbb{C}^2$ של ו"ע',
          },
          {
            id: 'ד',
            type: 'compute',
            topic: 'diagonalization_compute',
            summary: 'חשבו $A^{100}$',
          },
        ],
        wording: {
          text: 'תהי $A=\\begin{bmatrix}1&0\\\\1+i&i\\end{bmatrix}\\in M_2(\\mathbb{C})$.',
          parts: [
            {
              id: 'א',
              text: 'מצאו את הפולינום האופייני $\\chi_A(t)$ של $A$ והסיקו כי $A$ ניתנת לליכסון.',
            },
            {
              id: 'ב',
              text: 'מצאו $D,P\\in M_2(\\mathbb{C})$ כאשר $P$ הפיכה ו-$D$ אלכסונית כך ש-$D=P^{-1}AP$.',
            },
            { id: 'ג', text: 'מצאו בסיס של $\\mathbb{C}^2$ המורכב מוקטורים עצמיים של $A$.' },
            { id: 'ד', text: 'חשבו את $A^{100}$.' },
          ],
        },
      },
      {
        id: 'ג3',
        number: 5,
        points: 21,
        summary:
          '$V=\\mathbb{R}^3_{col}$, $U=\\{x+y+z=0\\}$. א) בסיס אורתוגונלי ל-$U$; ב) בסיס ל-$U^\\perp$; ג) הטלה של $(2,1,3)^t$ על $U$; ד) מרחק $(2,1,3)^t$ מ-$U$; ה) $p_U:V\\to V$ ע"ע, מרחבים עצמיים, האם לכסין?',
        subparts: [
          { id: 'א', type: 'compute', topic: 'gram_schmidt', summary: 'בסיס אורתוגונלי ל-$U$' },
          {
            id: 'ב',
            type: 'compute',
            topic: 'orthogonal_complement',
            summary: 'בסיס ל-$U^\\perp$',
          },
          {
            id: 'ג',
            type: 'compute',
            topic: 'orthogonal_projection',
            summary: 'הטלה של $(2,1,3)^t$ על $U$',
          },
          {
            id: 'ד',
            type: 'compute',
            topic: 'orthogonal_projection',
            summary: 'מרחק $(2,1,3)^t$ מ-$U$',
          },
          {
            id: 'ה',
            type: 'compute',
            topic: 'projection_reflection',
            summary: 'ע"ע ומ"ע של $p_U$, האם לכסין?',
          },
        ],
        wording: {
          text: 'יהי $V=\\mathbb{R}^3_{\\mathrm{col}}$ עם המכפלה הפנימית הסטנדרטית. נביט בתת-מרחב $U\\subseteq V$ המוגדר על ידי $U:=\\left\\{\\begin{bmatrix}x\\\\y\\\\z\\end{bmatrix}\\in\\mathbb{R}^3_{\\mathrm{col}}:\\ x+y+z=0\\right\\}$',
          parts: [
            { id: 'א', text: 'מצאו בסיס אורתוגונלי ל-$U$.' },
            { id: 'ב', text: 'מצאו בסיס ל-$U^{\\perp}$ (המשלים הניצב של $U$).' },
            {
              id: 'ג',
              text: 'מצאו את ההטלה האורתוגונלית של $\\begin{bmatrix}2\\\\1\\\\3\\end{bmatrix}$ על $U$.',
            },
            {
              id: 'ד',
              text: 'חשבו את המרחק של הוקטור $\\begin{bmatrix}2\\\\1\\\\3\\end{bmatrix}$ מ-$U$.',
            },
            {
              id: 'ה',
              text: 'תהי $p_U:V\\to V$ ההטלה האורתוגונלית על $U$. מצאו את הערכים העצמיים של האופרטור $p_U$ ואת המרחבים העצמיים המתאימים. האם האופרטור $p_U$ לכסין?',
            },
          ],
        },
      },
      {
        id: 'ג4',
        number: 6,
        type: 'compute',
        topic: 'bilinear_form',
        topics: ['sylvester_inertia'],
        points: 21,
        summary:
          '$g_A:\\mathbb{R}^3_{col}\\times\\mathbb{R}^3_{col}\\to\\mathbb{R}$, $A=\\begin{pmatrix}1&0&2\\\\0&-1&0\\\\2&0&a\\end{pmatrix}$. א) $D,P\\in M_3(\\mathbb{R})$, $P$ הפיכה, $D$ אלכסונית: $D=P^tAP$; ב) ערך $a$: $g_A$ מנוונת; ג) $\\ker g_A=\\{v: g_A(v,w)=0\\,\\forall w\\}$ — ת"מ של $\\mathbb{R}^3_{col}$; ד) $a$ עם סיגנטורה $(2,1)$, מספר $+$, מספר $-$, מימד הגרעין; ה) $U$ במימד מקסימלי: $g_A$ חיובית בהחלט על $U$',
        wording: {
          text: "תהי $A=\\begin{bmatrix}1&0&2\\\\0&-1&0\\\\2&0&a\\end{bmatrix}\\in M_3(\\mathbb{R})$, כאשר $a\\in\\mathbb{R}$, ותהא $g_A:\\mathbb{R}^3_{\\mathrm{col}}\\times\\mathbb{R}^3_{\\mathrm{col}}\\to\\mathbb{R}$ התבנית הבילינארית המוגדרת באמצעות $A$, קרי $g_A(v,w)=v^tAw$ לכל $v,w\\in\\mathbb{R}^3_{\\mathrm{col}}$.\nא. מצאו $D,P\\in M_3(\\mathbb{R})$ כאשר $P$ הפיכה ו-$D$ אלכסונית כך ש-$D=P^tAP$.\nב. מצאו ערך $a\\in\\mathbb{R}$ עבורו התבנית $g_A$ מנוונת.\nג. הגרעין של התבנית הבילינארית $g_A$ מוגדר להיות $\\ker g_A:=\\left\\{v\\in\\mathbb{R}^3_{\\mathrm{col}}:\\ g_A(v,w)=0,\\ \\forall w\\in\\mathbb{R}^3_{\\mathrm{col}}\\right\\}$. זהו תת-מרחב וקטורי של $\\mathbb{R}^3_{\\mathrm{col}}$ (אין צורך להוכיח זאת). עבור הערך של $a$ שמצאתם בסעיף ב', הציגו בסיס ל-$\\ker g_A$.\nד. תנו דוגמה של ערך $a\\in\\mathbb{R}$ עבורו התבנית $g_A$ בעלת סיגנטורה $(2,1)$. כלומר, מצאו $a\\in\\mathbb{R}$ כך שאם מציגים את $g_A$ בבסיס אשר ביחס אליו המטריצה המתקבלת היא אלכסונית, מספר סימני הפלוס במטריצה הוא 2 ומספר סימני המינוס הוא אחד.\nה. עבור הערך שמצאתם בסעיף ד', הציגו בסיס לתת מרחב $U\\subseteq\\mathbb{R}^3_{\\mathrm{col}}$ בעל מימד מקסימלי כך שהתבנית על $U$ חיובית בהחלט, כלומר $0<g_A(u,u)$ לכל $0\\ne u\\in U$. נמקו מדוע המימד של $U$ אכן מקסימלי.",
        },
      },
      {
        id: 'ג5',
        number: 7,
        type: 'proof_short',
        topic: 'bilinear_form',
        topics: ['dual_space'],
        points: 20,
        summary:
          '$g$ ביליניארית סימטרית לא מנוונת על $V$, $T:V\\to V^\\vee$, $(T(w))(v)=g(v,w)$. א) $T$ איזומורפיזם; ב) $T(U^\\perp)=U^0$ לכל ת"מ $U$, כאשר $U^\\perp=\\{v: g(u,v)=0\\ \\forall u\\in U\\}$; ג) $\\mathcal{B}$ אורתונורמלי ביחס ל-$g$ ⟺ $T(\\mathcal{B})$ הבסיס הדואלי ל-$\\mathcal{B}$',
        wording: {
          text: 'יהי $V$ מרחב וקטורי ממימד סופי מעל שדה $\\mathbb{F}$. תהי $g:V\\times V\\to\\mathbb{F}$ תבנית בילינארית סימטרית לא מנוונת. כמו כן, תהי $T:V\\to V^\\vee$ העתקה המוגדרת על ידי $w\\mapsto g(\\cdot,w)$, קרי $(T(w))(v)=g(v,w)$.\nא. הוכיחו כי $T$ איזומורפיזם.\nב. הוכיחו כי לכל תת מרחב $U\\subseteq V$ מתקיים $T(U^{\\perp})=U^0$, כאשר $U^0$ הינו המאפס של $U$ ב-$V^\\vee$ ו-$U^{\\perp}$ מוגדר על-ידי $U^{\\perp}:=\\{v\\in V:g(u,v)=0\\ \\forall u\\in U\\}$.\nג. בסיס $\\mathcal{B}=(v_1,\\dots,v_n)$ יקרא בסיס אורתונורמלי ביחס ל-$g$ אם $g(v_i,v_j)=\\delta_{ij}$ לכל $1\\le i,j\\le n$. הוכיחו כי בסיס $\\mathcal{B}=(v_1,\\dots,v_n)$ אורתונורמלי ביחס ל-$g$ אם ורק אם $T(\\mathcal{B}):=(Tv_1,\\dots,Tv_n)$ הוא הבסיס הדואלי ל-$\\mathcal{B}$.',
        },
      },
      {
        id: 'ג6',
        number: 8,
        topics: ['self_adjoint', 'spectral_theorem_complex'],
        points: 20,
        summary:
          '$V$ מ"פ פנימית ממ"ס מעל $\\mathbb{C}$, $T,S$ צמודים לעצמם. א) אם $TS=ST$: 1. $V_\\lambda$ של $T$ הוא $S$-אינווריאנטי; 2. $(V_\\lambda)^\\perp$ הוא $T$- ו-$S$-אינווריאנטי; ב) $TS=ST$ ⟺ יש בסיס של ו"ע משותפים ל-$S$ ול-$T$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'commuting_operators',
            summary:
              '$TS=ST$ ⟹ $V_\\lambda$ הוא $S$-אינווריאנטי ו-$(V_\\lambda)^\\perp$ הוא $T$- ו-$S$-אינווריאנטי',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'spectral_theorem_complex',
            summary: '$TS=ST$ ⟺ בסיס של ו"ע משותפים',
          },
        ],
        wording: {
          text: 'יהא $V$ מרחב מכפלה פנימית ממימד סופי מעל השדה $\\mathbb{C}$. יהיו $T,S:V\\to V$ אופרטורים צמודים לעצמם.',
          parts: [
            { id: 'א', text: 'נניח כי $TS=ST$.' },
            {
              id: 'א.1',
              text: 'הראו כי לכל $\\lambda$ ערך עצמי של $T$, המרחב העצמי $V_\\lambda:=\\{v\\in V:\\ Tv=\\lambda v\\}$ הוא $S$-אינווריאנטי (כלומר, $S(V_\\lambda)\\subseteq V_\\lambda$).',
            },
            {
              id: 'א.2',
              text: 'הראו כי $(V_\\lambda)^{\\perp}$ הוא $T$-אינווריאנטי וגם $S$-אינווריאנטי.',
            },
            {
              id: 'ב',
              text: 'הוכיחו כי $TS=ST$ אם ורק אם ל-$V$ יש בסיס $\\mathcal{B}=(v_1,\\dots,v_n)$ המורכב מוקטורים עצמיים של $S$ ו-$T$ בו-זמנית (כלומר, קיימים $\\lambda_1,\\dots,\\lambda_n,\\mu_1,\\dots,\\mu_n\\in\\mathbb{C}$ כך שמתקיים $Tv_i=\\lambda_iv_i$ וכן $Sv_i=\\mu_iv_i$ לכל $1\\le i\\le n$).',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2015s_ב_I',
    source: '80135_2015_2_2_1',
    year: 2015,
    moed: 'ב',
    semester: 'spring',
    date: '16.08.15',
    lecturers: ['מר בוריס ביגון', "פרופ' עזריאל לוי", 'ד"ר קלואי פרין', 'מר איתמר צביק'],
    duration_hours: 3,
    total_points: 106,
    verified: true,
    parts: [
      { name: "חלק א'", points: 23, choose: 1, from: ['ג1', 'א1'] },
      { name: "חלק ב'", points: 63, choose: 3, from: ['ג2', 'ג3', 'ג4', 'ג5'] },
      { name: "חלק ג'", points: 20, choose: 1, from: ['ב1', 'ג6'] },
    ],
    questions: [
      {
        id: 'ג1',
        number: 1,
        type: 'proof_theorem',
        topic: 'gram_schmidt',
        points: 23,
        summary:
          '$(V,\\langle,\\rangle)$ ממ"ס מעל $\\mathbb{R}$, $(v_1,\\ldots,v_n)$ בסיס סדור ל-$V$. הוכיחו: קיים בסיס אורתונורמלי סדור $(u_1,\\ldots,u_n)$ ל-$V$ כך שלכל $1\\leq k\\leq n$: $\\mathrm{span}\\{u_1,\\ldots,u_k\\}=\\mathrm{span}\\{v_1,\\ldots,v_k\\}$',
        wording: {
          text: 'יהי $(V,\\langle\\cdot,\\cdot\\rangle)$ מרחב מכפלה פנימית ממימד $n$ מעל $\\mathbb{R}$ ויהי $(v_1,\\dots,v_n)$ בסיס סדור ל-$V$. הוכיחו כי קיים בסיס אורתונורמלי סדור $(u_1,\\dots,u_n)$ ל-$V$ כך שלכל $1\\le k\\le n$ מתקיים $\\mathrm{span}\\{u_1,\\dots,u_k\\}=\\mathrm{span}\\{v_1,\\dots,v_k\\}$.',
        },
      },
      {
        id: 'א1',
        number: 2,
        type: 'proof_theorem',
        topic: 'eigenvectors_independent',
        points: 23,
        summary:
          '$\\mathbb{F}$ שדה, $V$ ממ"ס, $T:V\\to V$ ל"ל, $k\\in\\mathbb{N}$, $\\lambda_1,\\ldots,\\lambda_k$ ע"ע שונים זה מזה של $T$ עם ו"ע $v_1,\\ldots,v_k$ (כלומר $Tv_i=\\lambda_iv_i$ בהתאמה). הוכיחו $(v_1,\\ldots,v_k)$ בת"ל',
        wording: {
          text: 'יהי $\\mathbb{F}$ שדה, $V$ מרחב וקטורי מעל $\\mathbb{F}$ ו-$T:V\\to V$ אופרטור לינארי. יהי $k\\in\\mathbb{N}$ ויהיו $\\lambda_1,\\dots,\\lambda_k\\in\\mathbb{F}$ ערכים עצמיים שונים זה מזה של $T$ עם וקטורים עצמיים $v_1,\\dots,v_k$ בהתאמה (כלומר, $Tv_i=\\lambda_iv_i$). הוכיחו כי $v_1,\\dots,v_k$ בלתי-תלויים לינארית.',
        },
      },
      {
        id: 'ג2',
        number: 3,
        type: 'compute',
        topic: 'dual_space',
        points: 21,
        summary:
          "$V=\\mathbb{R}_{\\leq2}[x]$, $\\varphi_0,\\varphi_1,\\varphi_2\\in V^\\vee$: $\\varphi_i(p)=p^{(i)}(0)$. א) $\\mathcal{C}=(\\varphi^0,\\varphi^1,\\varphi^2)$ בסיס $V^\\vee$; ב) $B=(p_0,p_1,p_2)$ בסיס $V$: $B^\\vee=\\mathcal{C}$; ג) $\\phi(p)=\\int_0^1 p(t)dt$, $[\\phi]_\\mathcal{C}$; ד) $D:V\\to V$, $D(p)=p'$, $[D^\\vee]_\\mathcal{C}$",
        wording: {
          text: "יהי $V=\\mathbb{R}_{\\le2}[x]$ מרחב הפולינומים הממשיים ממעלה קטנה או שווה ל-2. יהיו $\\varphi_0,\\varphi_1,\\varphi_2\\in V^\\vee$ פונקציונלים לינאריים המוגדרים על-ידי $\\varphi_i(p)=p^{(i)}(0)$ כאשר אנחנו מסמנים ב-$p^{(i)}$ את הנגזרת ה-$i$-ית של הפולינום $p$.\nא. הראו כי $\\mathcal{C}=(\\varphi^0,\\varphi^1,\\varphi^2)$ בסיס ל-$V^\\vee$.\nב. מצאו בסיס סדור $\\mathcal{B}=(p_0,p_1,p_2)$ ל-$V$ כך ש-$\\mathcal{B}^\\vee=\\mathcal{C}$. כלומר, מצאו ל-$V$ בסיס סדור $\\mathcal{B}$ כך ש-$\\mathcal{C}$ הוא הבסיס הדואלי ל-$\\mathcal{B}$.\nג. נגדיר $\\phi\\in V^\\vee$ על-ידי $\\phi(p)=\\int_0^1p(t)\\,dt$. מצאו את וקטור הקואורדינטות $[\\phi]_{\\mathcal{C}}$ של $\\phi$ ביחס לבסיס הסדור $\\mathcal{C}$.\nד. יהי $D:V\\to V$ אופרטור הגזירה על $V$, כלומר $D(p):=p'$. מצאו את המטריצה $[D^\\vee]_{\\mathcal{C}}$ המייצגת את $D^\\vee$ ביחס לבסיס הסדור $\\mathcal{C}$.",
        },
      },
      {
        id: 'ג3',
        number: 4,
        points: 21,
        summary:
          '$A=\\begin{pmatrix}2&-1&-1\\\\-1&2&-1\\\\-1&-1&2\\end{pmatrix}\\in M_3(\\mathbb{R})$. א) ע"ע ופולינום אופייני $\\chi_A$; ב) לכל ע"ע, בסיס אורתונורמלי למרחב העצמי (ביחס למ"פ הסטנ\'); ג) $O,D\\in M_3(\\mathbb{R})$, $O$ אורתוגונלית, $D$ אלכסונית: $D=O^{-1}AO$; ד) חשבו $\\mathrm{tr}(A^{10})$',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'char_polynomial',
            summary: 'ע"ע ופולינום אופייני',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'spectral_theorem_real',
            summary: 'בסיס אורתונורמלי של ו"ע',
          },
          {
            id: 'ג',
            type: 'compute',
            topic: 'spectral_theorem_real',
            summary: '$O$ אורתוגונלית, $D$ אלכסונית: $D=O^{-1}AO$',
          },
          {
            id: 'ד',
            type: 'compute',
            topic: 'trace_basics',
            summary: 'חשבו $\\mathrm{tr}(A^{10})$',
          },
        ],
        wording: {
          text: 'תהי המטריצה $A\\in M_3(\\mathbb{R})$: $A=\\begin{bmatrix}2&-1&-1\\\\-1&2&-1\\\\-1&-1&2\\end{bmatrix}$.',
          parts: [
            { id: 'א', text: 'מצאו את הערכים העצמיים ואת הפולינום האופייני $\\chi_A(t)$ של $A$.' },
            {
              id: 'ב',
              text: 'עבור כל אחד מהערכים העצמיים של $A$, מצאו בסיס אורתונורמלי (ביחס למכפלה הפנימית הסטנדרטית) למרחב העצמי המתאים.',
            },
            {
              id: 'ג',
              text: 'מצאו $O,D\\in M_3(\\mathbb{R})$ כאשר $O$ אורתוגונלית ו-$D$ אלכסונית כך ש-$D=O^{-1}AO$.',
            },
            { id: 'ד', text: 'חשבו את $\\mathrm{tr}(A^{10})$.' },
          ],
        },
      },
      {
        id: 'ג4',
        number: 5,
        points: 21,
        summary:
          '$V=\\mathbb{R}_{\\leq2}[x]$, $\\langle p,q\\rangle=\\int_{-1}^1 p(x)q(x)dx$. $p_1(x)=1, p_2(x)=\\alpha+x, p_3(x)=\\beta+\\gamma x+x^2$. א) ערכים $\\alpha,\\beta,\\gamma\\in\\mathbb{R}$ עבורם $(p_1,p_2,p_3)$ בסיס אורתוגונלי ל-$V$; ב) $W=\\mathrm{span}\\{x,x^2\\}$, $P_W:V\\to V$ הטלה אורתוגונלית, חשבו $P_W(1)$; ג) בסיס ל-$W^\\perp$; ד) מרחק הפולינום הקבוע 1 מ-$W$',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'gram_schmidt',
            summary: 'ערכי $\\alpha,\\beta,\\gamma$ עבור בסיס אורתוגונלי',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'orthogonal_projection',
            summary: '$P_W(1)$',
          },
          {
            id: 'ג',
            type: 'compute',
            topic: 'orthogonal_complement',
            summary: 'בסיס ל-$W^\\perp$',
          },
          {
            id: 'ד',
            type: 'compute',
            topic: 'orthogonal_projection',
            summary: 'מרחק 1 מ-$W$',
          },
        ],
        wording: {
          text: 'יהי $V=\\mathbb{R}_{\\le2}[x]$ מרחב הפולינומים הממשיים ממעלה קטנה או שווה ל-2 עם המכפלה הפנימית המוגדרת על-ידי $\\langle p,q\\rangle=\\int_{-1}^1p(x)q(x)\\,dx$. יהיו $p_1(x)=1,\\ p_2(x)=\\alpha+x,\\ p_3(x)=\\beta+\\gamma x+x^2$.',
          parts: [
            {
              id: 'א',
              text: 'מצאו את ערכי $\\alpha,\\beta,\\gamma\\in\\mathbb{R}$ עבורם הפולינומים $(p_1,p_2,p_3)$ מהווים בסיס אורתוגונלי ל-$V$.',
            },
            {
              id: 'ב',
              text: 'יהי $W=\\mathrm{span}\\{x,x^2\\}$. תהי $P_W:V\\to V$ ההטלה האורתוגונלית על תת-המרחב $W$. חשבו את $P_W(1)$ (ההטלה האורתוגונלית של הפולינום הקבוע 1 על התת-מרחב $W$).',
            },
            { id: 'ג', text: 'מצאו בסיס ל-$W^{\\perp}$ (המשלים הניצב ל-$W$).' },
            { id: 'ד', text: 'חשבו את המרחק של הפולינום הקבוע 1 מהתת-מרחב $W$.' },
          ],
        },
      },
      {
        id: 'ג5',
        number: 6,
        type: 'compute',
        topic: 'bilinear_form',
        points: 21,
        summary:
          '$V=M_2(\\mathbb{R})$, $g(A,B)=\\mathrm{tr}(AB)$. א) מטריצה $C$ המייצגת את $g$ ב-$B=(e_{11},e_{12},e_{21},e_{22})$; ב) $P,D\\in M_4(\\mathbb{R})$, $P$ הפיכה, $D$ אלכסונית: $D=P^tCP$; ג) הסיגנטורה של $g$; ד) הסיגנטורה של $g$ לתת-מרחב המטריצות בעלות עקבה 0',
        wording: {
          text: 'יהי $V=M_2(\\mathbb{R})$ מרחב המטריצות הממשיות $2\\times2$ ותהי $g:V\\times V\\to\\mathbb{R}$ מוגדרת על-ידי $g(A,B)=\\mathrm{tr}(AB)$ (כאשר $\\mathrm{tr}(C)$ היא העקבה של המטריצה $C$). הפונקציה $g$ הינה תבנית בילינארית סימטרית על $V$ (אין צורך להוכיח זאת).\nא. מצאו את המטריצה $C$ אשר מייצגת את התבנית $g$ ביחס לבסיס הסדור $\\mathcal{B}=(e_{11},e_{12},e_{21},e_{22})$ של $V$ כאשר $e_{ij}\\in M_2(\\mathbb{R})$ הינה המטריצה $2\\times2$ עם 1 בשורה ה-$i$-ית והעמודה ה-$j$-ית ו-0 בשאר המקומות.\nב. מצאו מטריצות $P,D\\in M_4(\\mathbb{R})$ כאשר $P$ הפיכה ו-$D$ אלכסונית כך ש-$P^tCP=D$.\nג. מצאו את הסיגנטורה של התבנית $g$.\nד. מצאו את הסיגנטורה של צמצומה של התבנית $g$ לתת-מרחב המטריצות בעלות עקבה 0.',
        },
      },
      {
        id: 'ב1',
        number: 7,
        type: 'proof_short',
        topic: 'dual_space',
        points: 20,
        summary:
          '$V$ ממ"ס, $W\\subseteq V$ ת"מ, $\\varphi^1,\\ldots,\\varphi^m:V\\to\\mathbb{F}$, $\\psi^i:=\\varphi^i|_W:W\\to\\mathbb{F}$. א) $\\psi^1,\\ldots,\\psi^m$ בת"ל ב-$W^\\vee$ ⟺ $\\varphi^i$ בת"ל; $\\{\\psi^i\\}$ פורשת ⟺ $\\{\\varphi^i\\}$ פורשת; ב) $(\\psi^1,\\ldots,\\psi^k)$ בסיס $W^\\vee$ ⟹ קיים בסיס $(\\varphi^1,\\ldots,\\varphi^n)$ של $V^\\vee$ עם $\\varphi^i|_W=\\psi^i$',
        wording: {
          text: 'יהי $V$ מרחב וקטורי ממימד סופי מעל שדה $\\mathbb{F}$ ויהי $W\\subseteq V$ תת-מרחב.\nא. יהיו $\\varphi^1,\\dots,\\varphi^m:V\\to\\mathbb{F}$ פונקציונלים לינאריים על $V$. נגדיר פונקציונלים $\\psi^i\\in W^\\vee$ על-ידי $\\psi^i:=\\varphi^i|_W:W\\to\\mathbb{F}$, כלומר, $\\psi^i$ הוא הצמצום של הפונקציונל $\\varphi^i$ לתת-מרחב $W$.\n(א) הוכיחו כי אם $\\psi^1,\\dots,\\psi^m$ הם בלתי-תלויים לינארית (כאיברים ב-$W^\\vee$) אז $\\varphi^1,\\dots,\\varphi^m$ בלתי-תלויים לינארית (כאיברים ב-$V^\\vee$).\n(ב) הוכיחו כי אם $\\{\\varphi^1,\\dots,\\varphi^m\\}$ קבוצה פורשת של $V^\\vee$ אז $\\{\\psi^1,\\dots,\\psi^m\\}$ קבוצה פורשת של $W^\\vee$.\nב. יהי $(\\psi^1,\\dots,\\psi^k)$ בסיס של $W^\\vee$. הוכיחו כי קיים בסיס $(\\varphi^1,\\dots,\\varphi^n)$ ל-$V^\\vee$ כך ש-$\\varphi^i|_W=\\psi^i$ לכל $1\\le i\\le k$.',
        },
      },
      {
        id: 'ג6',
        number: 8,
        topics: ['adjoint_operator'],
        points: 20,
        summary:
          '$A\\in M_n(\\mathbb{R})$ אנטי-סימטרית ($A^t=-A$). א) ע"ע ממשי ⟹ $\\lambda=0$; ב) $c\\in\\mathbb{R}$ ⟹ $I+cA$ הפיכה; ג) $B:=(I-A)(I+A)^{-1}$ אורתוגונלית ו-$\\det B=1$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'adjoint_operator',
            summary: '$\\lambda$ ממשי ע"ע ⟹ $\\lambda=0$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'adjoint_operator',
            summary: '$I+cA$ הפיכה',
          },
          {
            id: 'ג',
            type: 'proof_short',
            topic: 'orthogonal_operator',
            summary: '$B=(I-A)(I+A)^{-1}$ אורתוגונלית, $\\det B=1$',
          },
        ],
        wording: {
          text: 'תהי $A\\in M_n(\\mathbb{R})$ מטריצה אנטי-סימטרית, כלומר $A^t=-A$.',
          parts: [
            {
              id: 'א',
              text: 'הוכיחו כי אם $\\lambda\\in\\mathbb{R}$ ערך עצמי של $A$ אז $\\lambda=0$.',
            },
            { id: 'ב', text: 'יהי $c\\in\\mathbb{R}$. הוכיחו כי המטריצה $I+cA$ הפיכה.' },
            {
              id: 'ג',
              text: 'הוכיחו כי $B:=(I-A)(I+A)^{-1}$ היא מטריצה אורתוגונלית ו-$\\det(B)=1$. רמז: לסעיף זה, הוכיחו תחילה את הטענה הבאה אשר עשויה להועיל: תהיינה $C,D\\in M_n(\\mathbb{R})$ כך ש-$D$ הפיכה ומתקיים $CD=DC$. אז גם $CD^{-1}=D^{-1}C$.',
            },
          ],
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2016 (תשע"ו) — new format: single block, no part division
  // ════════════════════════════════════════════════════════════════
  {
    code: '2016s_א_I',
    source: '80135_2016_2_1_1',
    year: 2016,
    moed: 'א',
    semester: 'spring',
    date: '12.07.16',
    lecturers: ["פרופ' עזריאל לוי", 'ד"ר קלואי פרין', 'מר איתמר צביק'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 4,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'],
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        points: 25,
        summary:
          'א) $T:\\mathbb{R}^4\\to\\mathbb{R}^4$, $T(x,y,z,w)=(2y-z,-x+w,2w+x,3z-y)$, $U$ ת"מ הציקלי ביחס ל-$T$ ע"י $(0,0,0,1)$: בסיס, פולינום אופייני של $T|_U$, קיום ע"ע; ב) $V$ ממ"פ ממ"ס, $U\\subseteq V$ ⟹ $(U^\\perp)^\\perp=U$',
        subparts: [
          {
            id: 'א.i',
            type: 'compute',
            topic: 'cyclic_subspace',
            summary: 'בסיס של תת-מרחב הציקלי שנוצר ע"י $(0,0,0,1)$',
          },
          {
            id: 'א.ii',
            type: 'compute',
            topic: 'char_polynomial',
            summary: 'פולינום אופייני של $T|_U$',
          },
          {
            id: 'א.iii',
            type: 'proof_short',
            topic: 'eigenvalue_definition',
            summary: 'ל-$T$ קיים ע"ע',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'orthogonal_complement',
            summary: '$(U^\\perp)^\\perp=U$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $T:\\mathbb{R}^4\\to\\mathbb{R}^4$ אופרטור לינארי המוגדר על ידי $T(x,y,z,w)=(2y-z,-x+w,2w+x,3z-y)$. נסמן ב-$U$ את התת מרחב הציקלי ביחס ל-$T$ שנוצר על ידי $(0,0,0,1)$.',
            },
            { id: 'א.i', text: 'מצאו בסיס של $U$.' },
            { id: 'א.ii', text: 'חשבו את הפולינום האופייני של $T|_U$, קרי הצמצום של $T$ ל-$U$.' },
            { id: 'א.iii', text: 'הוכיחו כי ל-$T$ קיים ערך עצמי.' },
            {
              id: 'ב',
              text: 'יהיו $V$ מרחב מכפלה פנימית ממימד סופי ו-$U\\subseteq V$ תת מרחב. הוכיחו: $(U^{\\perp})^{\\perp}=U$.',
            },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        topics: ['projection_reflection'],
        points: 25,
        summary:
          'א) $T:\\mathbb{C}^4\\to\\mathbb{C}^4$, $T(x_1,x_2,x_3,x_4)=(x_4,x_1,x_2,x_3)$: פולינום אופייני, ע"ע, בסיס $\\mathbb{C}^4$ של ו"ע; ב) $V$ ממ"פ ממ"ס, $P:V\\to V$ עם $P^2=P$: $P$ צמוד לעצמו ⟺ $P$ הטלה אורתוגונלית',
        subparts: [
          {
            id: 'א.i',
            type: 'compute',
            topic: 'char_polynomial',
            summary: 'פולינום אופייני של $T$ (פרמוטציה ציקלית)',
          },
          { id: 'א.ii', type: 'compute', topic: 'diagonalization_compute', summary: 'ע"ע של $T$' },
          {
            id: 'א.iii',
            type: 'compute',
            topic: 'diagonalization_compute',
            summary: 'בסיס $\\mathbb{C}^4$ של ו"ע',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'orthogonal_projection',
            summary: '$P^2=P$, $P$ צמוד ⟺ $P$ הטלה אורתוגונלית',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $T:\\mathbb{C}^4\\to\\mathbb{C}^4$ אופרטור לינארי המוגדר על ידי $T(x_1,x_2,x_3,x_4)=(x_4,x_1,x_2,x_3)$',
            },
            { id: 'א.i', text: 'חשבו את הפולינום האופייני של $T$.' },
            { id: 'א.ii', text: 'מצאו את הערכים העצמיים של $T$.' },
            { id: 'א.iii', text: 'מצאו בסיס של $\\mathbb{C}^4$ של וקטורים עצמיים של $T$.' },
            {
              id: 'ב',
              text: 'יהיו $V$ מרחב מכפלה פנימית ממימד סופי ו-$P$ אופרטור על $V$ אשר מקיים $P^2=P$. הראו כי $P$ צמוד לעצמו אם ורק אם $P$ הטלה אורתוגונלית, קרי קיים תת מרחב $U\\subseteq V$ כך ש-$P$ הינו ההטלה האורתוגונלית על $U$.',
            },
          ],
        },
      },
      {
        id: 'Q3',
        number: 3,
        points: 25,
        summary:
          "א) $A=\\begin{pmatrix}1&1&1\\\\-1&-1&-1\\\\1&1&0\\end{pmatrix}$ נילפוטנטית: $k$ מינימלי, $J$ ז'ורדן, $P$ הפיכה: $J=P^{-1}AP$; ב) $V$, $g$ ביליניארית סימטרית, $B,B'$ בסיסים — $G,G'$ חופפות",
        subparts: [
          {
            id: 'א.i',
            type: 'compute',
            topic: 'nilpotent_basic',
            summary: '$k$ מינימלי: $A^k=0$',
          },
          {
            id: 'א.ii',
            type: 'compute',
            topic: 'jordan_form',
            summary: "$J$ ז'ורדן הדומה ל-$A$",
          },
          {
            id: 'א.iii',
            type: 'compute',
            topic: 'jordan_form',
            summary: '$P$ הפיכה: $J=P^{-1}AP$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'bilinear_form',
            summary: "$G,G'$ מטריצות מייצגות חופפות",
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'נתונה המטריצה הנילפוטנטית $A=\\begin{bmatrix}1&1&1\\\\-1&-1&-1\\\\1&1&0\\end{bmatrix}\\in M_3(\\mathbb{R})$.',
            },
            { id: 'א.i', text: 'מצאו $k\\in\\mathbb{N}$ מינימלי אשר מקיים $A^k=0$.' },
            { id: 'א.ii', text: "מצאו מטריצה $J$ בצורת ז'ורדן אשר דומה למטריצה $A$." },
            {
              id: 'א.iii',
              text: 'מצאו מטריצה הפיכה $P\\in M_3(\\mathbb{R})$ כך שמתקיים $J=P^{-1}AP$.',
            },
            {
              id: 'ב',
              text: "יהיו $V$ מרחב ממימד סופי $n$ מעל שדה $\\mathbb{F}$ ו-$g$ תבנית בילינארית על $V$. כמו כן יהיו $\\mathcal{B},\\mathcal{B}'$ בסיסים של $V$ ו-$G,G'\\in M_n(\\mathbb{F})$ המטריצות המייצגות את $g$ ביחס ל-$\\mathcal{B},\\mathcal{B}'$ בהתאמה. הוכיחו: $G,G'$ מטריצות חופפות.",
            },
          ],
        },
      },
      {
        id: 'Q4',
        number: 4,
        points: 25,
        summary:
          'א) מ"פ $\\langle\\binom{x_1}{x_2}|\\binom{y_1}{y_2}\\rangle=x_1y_1-x_1y_2-x_2y_1+4x_2y_2$ על $\\mathbb{R}^2$, $T(x_1,x_2)=(4x_1,x_2)$: בסיס אורתונורמלי, מטריצת $T^*$; ב) $V$ ממ"ס, $T$, $p=p_1p_2$ עם $\\gcd(p_1,p_2)=1$, $p(T)=0$ ⟹ $V=\\ker p_1(T)\\oplus\\ker p_2(T)$',
        subparts: [
          {
            id: 'א.i',
            type: 'compute',
            topic: 'gram_schmidt',
            summary: 'בסיס אורתונורמלי ביחס למ"פ הנתונה',
          },
          { id: 'א.ii', type: 'compute', topic: 'adjoint_operator', summary: 'מטריצת $T^*$' },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'primary_decomposition',
            summary: '$V=\\ker p_1(T)\\oplus\\ker p_2(T)$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $\\langle\\cdot\\mid\\cdot\\rangle:\\mathbb{R}^2_{col}\\times\\mathbb{R}^2_{col}\\to\\mathbb{R}$ מכפלה פנימית מוגדרת על $\\mathbb{R}^2_{col}$ על ידי $\\left\\langle\\begin{bmatrix}x_1\\\\x_2\\end{bmatrix}\\middle|\\begin{bmatrix}y_1\\\\y_2\\end{bmatrix}\\right\\rangle=x_1y_1-x_1y_2-x_2y_1+4x_2y_2$ (אין צורך לבדוק שזה אכן מכפלה פנימית), $T:\\mathbb{R}^2_{col}\\to\\mathbb{R}^2_{col}$ אופרטור על $\\mathbb{R}^2_{col}$ מוגדר על ידי $T\\left(\\begin{bmatrix}x_1\\\\x_2\\end{bmatrix}\\right)=\\begin{bmatrix}4x_1\\\\x_2\\end{bmatrix}$ ו-$T^*:\\mathbb{R}^2_{col}\\to\\mathbb{R}^2_{col}$ האופרטור הצמוד לאופרטור $T$ ביחס ל-$\\langle\\cdot\\mid\\cdot\\rangle$.',
            },
            {
              id: 'א.i',
              text: 'מצאו בסיס $\\mathcal{B}$ של $\\mathbb{R}^2_{col}$ אורתונורמלי ביחס ל-$\\langle\\cdot\\mid\\cdot\\rangle$.',
            },
            { id: 'א.ii', text: 'מצאו את המטריצה של $T^*$ ביחס ל-$\\mathcal{B}$.' },
            {
              id: 'ב',
              text: 'יהיו $V$ מרחב וקטורי ממימד סופי מעל שדה $\\mathbb{F}$, $T$ אופרטור על $V$ ו-$p\\in\\mathbb{F}[X]$ פולינום כך ש-$p(T)=0$. הוכיחו: אם קיימים $p_1,p_2\\in\\mathbb{F}[X]$ עם $p=p_1p_2$ ו-$\\gcd(p_1,p_2)=1$ אז $V=\\ker\\,p_1(T)\\oplus\\ker\\,p_2(T)$',
            },
          ],
        },
      },
      {
        id: 'Q5',
        number: 5,
        points: 25,
        summary:
          'א) $g(x,y)=x^tAy$ עם $A=\\begin{pmatrix}1&2&-1\\\\2&5&-1\\\\-1&-1&1\\end{pmatrix}$: בסיס אורתוגונלי, $G$ המייצגת, $0\\neq v$ עם $g(v,v)=0$; ב) $(v,Tv,\\ldots,T^{k-1}v)$ בת"ל ו-$T^kv\\in\\mathrm{Span}(v,\\ldots,T^{k-1}v)$ ⟹ $T^mv\\in\\mathrm{Span}(v,\\ldots,T^{k-1}v)$ לכל $m>k$',
        subparts: [
          { id: 'א.i', type: 'compute', topic: 'bilinear_form', summary: 'בסיס אורתוגונלי ל-$g$' },
          {
            id: 'א.ii',
            type: 'compute',
            topic: 'bilinear_form',
            summary: 'מטריצה $G$ המייצגת ב-$B$',
          },
          {
            id: 'א.iii',
            type: 'compute',
            topic: 'bilinear_form',
            summary: '$0\\neq v$: $g(v,v)=0$',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'cyclic_subspace',
            summary: '$T^mv\\in\\mathrm{Span}(v,\\ldots,T^{k-1}v)$ לכל $m$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'נתונה $g:\\mathbb{R}^3_{col}\\times\\mathbb{R}^3_{col}\\to\\mathbb{R}$ תבנית בילינארית על $\\mathbb{R}^3_{col}$ מוגדרת על ידי $g(x,y)=x^t\\begin{bmatrix}1&2&-1\\\\2&5&-1\\\\-1&-1&1\\end{bmatrix}y$ לכל $x,y\\in\\mathbb{R}^3_{col}$.',
            },
            {
              id: 'א.i',
              text: 'מצאו $\\mathcal{B}$ בסיס של $\\mathbb{R}^3_{col}$ אורתוגונלי ביחס ל-$g$.',
            },
            {
              id: 'א.ii',
              text: 'מצאו את $G\\in M_3(\\mathbb{R})$ המטריצה המייצגת את $g$ בבסיס $\\mathcal{B}$.',
            },
            { id: 'א.iii', text: 'מצאו $0\\ne v\\in\\mathbb{R}^3_{col}$ אשר מקיים $g(v,v)=0$.' },
            {
              id: 'ב',
              text: 'יהיו $V$ מרחב וקטורי ממימד סופי מעל שדה $\\mathbb{F}$, $T$ אופרטור על $V$, $v\\in V$. כמו כן יהי $k\\in\\mathbb{N}$ כך ש-$(v,Tv,\\dots,T^{k-1}v)$ סדרה בלתי תלויה לינארית ובו זמנית $T^kv\\in\\mathrm{Span}(v,Tv,\\dots,T^{k-1}v)$. הוכיחו: $T^mv\\in\\mathrm{Span}(v,Tv,\\dots,T^{k-1}v)$ לכל $k<m\\in\\mathbb{N}$.',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2016s_ב_I',
    source: '80135_2016_2_2_1',
    year: 2016,
    moed: 'ב',
    semester: 'spring',
    date: '15.08.16',
    lecturers: ["פרופ' עזריאל לוי", 'ד"ר קלואי פרין', 'מר איתמר צביק'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 4,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'],
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        points: 25,
        summary:
          'א) $A=\\begin{pmatrix}0&-1\\\\9&6\\end{pmatrix}\\in M_2(\\mathbb{C})$: ע"ע, $J$ ז\'ורדן, $P$ הפיכה: $J=P^{-1}AP$; ב) $V$ ממ"פ ממ"ס, $B=(b_1,\\ldots,b_n)$ בסיס אורתונורמלי. הוכיחו: (i) $[v]_B=(\\langle b_1|v\\rangle,\\ldots,\\langle b_n|v\\rangle)^t$; (ii) $\\langle v|w\\rangle=\\overline{[v]_B}^t[w]_B$',
        subparts: [
          {
            id: 'א.i',
            type: 'compute',
            topic: 'diagonalization_compute',
            summary: 'ע"ע של $A$',
          },
          {
            id: 'א.ii',
            type: 'compute',
            topic: 'jordan_form',
            summary: "$J$ ז'ורדן",
          },
          {
            id: 'א.iii',
            type: 'compute',
            topic: 'jordan_form',
            summary: '$P$ הפיכה: $J=P^{-1}AP$',
          },
          {
            id: 'ב.i',
            type: 'proof_short',
            topic: 'orthonormal_basis',
            summary: '$[v]_B=(\\langle b_1|v\\rangle,\\ldots,\\langle b_n|v\\rangle)^t$',
          },
          {
            id: 'ב.ii',
            type: 'proof_short',
            topic: 'orthonormal_basis',
            summary: '$\\langle v|w\\rangle=\\overline{[v]_B}^t[w]_B$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'נתונה המטריצה $A=\\begin{bmatrix}0&-1\\\\9&6\\end{bmatrix}\\in M_2(\\mathbb{C})$.',
            },
            { id: 'א.i', text: 'מצאו את הערכים העצמיים של $A$.' },
            { id: 'א.ii', text: "מצאו מטריצה $J$ בצורת ז'ורדן אשר דומה למטריצה $A$." },
            {
              id: 'א.iii',
              text: 'מצאו מטריצה הפיכה $P\\in M_3(\\mathbb{R})$ כך שמתקיים $J=P^{-1}AP$.',
            },
            {
              id: 'ב',
              text: 'יהיו $V$ מרחב מכפלה פנימית ממימד סופי $n$ ו-$\\mathcal{B}=(b_1,\\dots,b_n)$ בסיס אורתונורמלי. הוכיחו כי לכל $v,w\\in V$ מתקיים:',
            },
            {
              id: 'ב.i',
              text: '$[v]_{\\mathcal{B}}=\\begin{bmatrix}\\langle b_1\\mid v\\rangle\\\\\\vdots\\\\\\langle b_n\\mid v\\rangle\\end{bmatrix}$,',
            },
            {
              id: 'ב.ii',
              text: '$\\langle v\\mid w\\rangle=\\overline{[v]}_{\\mathcal{B}}^t[w]_{\\mathcal{B}}$.',
            },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        topics: ['commuting_operators'],
        points: 25,
        summary:
          'א) ב-$\\mathbb{R}^4_{col}$ עם המ"פ הסטנ\', $v_0=(2,1,2,0)^t, v_1=(3,1,1,0)^t, v_2=(1,1,3,1)^t$: גרם-שמידט לבסיס אורתונורמלי $B$ של $\\mathrm{Span}(v_0,v_1,v_2)$; חשבו $[v_2]_B$; ב) $V$ ממ"ס, $T,S:V\\to V$, $T$ לכסין עם $n$ ע"ע שונים ⟹ $TS=ST$ ⟺ כל ו"ע של $T$ הוא ו"ע של $S$',
        subparts: [
          {
            id: 'א.i',
            type: 'compute',
            topic: 'gram_schmidt',
            summary: 'גרם-שמידט על $(v_0,v_1,v_2)$',
          },
          { id: 'א.ii', type: 'compute', topic: 'orthonormal_basis', summary: 'חשבו $[v_2]_B$' },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'commuting_operators',
            summary: '$TS=ST$ ⟺ ו"ע של $T$ הם ו"ע של $S$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'במרחב הוקטורי $\\mathbb{R}^4_{col}$ עם המכפלה הסקלרית נתונה סדרה $(v_0,v_1,v_2)$ של הוקטורים: $v_0=\\begin{bmatrix}2\\\\1\\\\2\\\\0\\end{bmatrix},v_1=\\begin{bmatrix}3\\\\1\\\\1\\\\0\\end{bmatrix},v_2=\\begin{bmatrix}1\\\\1\\\\3\\\\1\\end{bmatrix}$',
            },
            {
              id: 'א.i',
              text: 'הפעילו את הליך גרם-שמידט על הסדרה $(v_0,v_1,v_2)$ כדי לקבל בסיס אורתונורמלי $\\mathcal{B}$ של $\\mathrm{Span}(v_0,v_1,v_2)$.',
            },
            { id: 'א.ii', text: 'חשבו את $[v_2]_{\\mathcal{B}}$.' },
            {
              id: 'ב',
              text: 'יהיו $V$ מרחב וקטורי ממימד סופי $n$, ו-$T,S$ אופרטורים על $V$. נניח כי $T$ לכסין עם $n$ ערכים עצמיים שונים זה מזה. הראו כי $TS=ST$ אם ורק אם כל וקטור עצמי של $T$ הוא וקטור עצמי של $S$ (אולי עם ערך עצמי שונה).',
            },
          ],
        },
      },
      {
        id: 'Q3',
        number: 3,
        topics: ['invariant_subspace'],
        points: 25,
        summary:
          "א) מצאו $(x,y)^t\\in\\mathbb{R}^2$ כך שהמרחק בין $(10,3,2)^t$ ל-$\\begin{pmatrix}1&1\\\\1&2\\\\1&3\\end{pmatrix}\\binom{x}{y}$ ב-$\\mathbb{R}^3_{col}$ מינימלי; ב) $T$ אופ\\' על $V$, $U\\subseteq V$ $T$-אינווריאנטי ⟹ $\\chi_{T|_U}|\\chi_T$",
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'orthogonal_projection',
            summary: '(x,y) עם מרחק מינימלי',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'char_polynomial',
            summary: '$\\chi_{T|_U}|\\chi_T$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'מצאו $\\begin{bmatrix}x\\\\y\\end{bmatrix}\\in\\mathbb{R}^2_{col}$ כך שהמרחק בין $\\begin{bmatrix}1&1\\\\1&2\\\\1&3\\end{bmatrix}\\begin{bmatrix}x\\\\y\\end{bmatrix}$ לבין $\\begin{bmatrix}10\\\\3\\\\2\\end{bmatrix}$ ב-$\\mathbb{R}^3_{col}$ ביחס למכפלה הסקלרית יהיה מינימלי.',
            },
            {
              id: 'ב',
              text: 'יהי $T$ אופרטור על מרחב וקטורי $V$ ממימד סופי. יהי $U$ תת מרחב $T$-אינווריאנטי של $V$. הראו כי הפולינום האופייני $\\chi_{T|_U}$ של הצמצום $T|_U$ של $T$ ל-$U$ מחלק את הפולינום האופייני $\\chi_T$ של $T$.',
            },
          ],
        },
      },
      {
        id: 'Q4',
        number: 4,
        points: 25,
        summary:
          'א) $A=\\begin{pmatrix}1&2&0\\\\2&0&2\\\\0&2&-1\\end{pmatrix}$ עם ע"ע $-3,0,3$: בסיס אורתונורמלי של ו"ע, $O$: $O^{-1}AO$ אלכסונית; ב) $V$, $T:V\\to V$, $T^2+T+I=0$. (i) $a,b\\in F$: $p(T)=aI+bT$; (ii) $T$ הפיך, $q(X)$: $q(T)=T^{-1}$',
        subparts: [
          {
            id: 'א.i',
            type: 'compute',
            topic: 'spectral_theorem_real',
            summary: 'בסיס אורתונורמלי',
          },
          {
            id: 'א.ii',
            type: 'compute',
            topic: 'spectral_theorem_real',
            summary: '$O$ אורתוגונלית: $O^{-1}AO$ אלכסונית',
          },
          {
            id: 'ב.i',
            type: 'proof_short',
            topic: 'cayley_hamilton',
            summary: '$p(T)=aI+bT$',
          },
          {
            id: 'ב.ii',
            type: 'proof_short',
            topic: 'cayley_hamilton',
            summary: '$q(T)=T^{-1}$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'נתונה המטריצה $A=\\begin{bmatrix}1&2&0\\\\2&0&2\\\\0&2&-1\\end{bmatrix}\\in M_3(\\mathbb{R})$ עם ערכים עצמיים $-3,0,3$.',
            },
            {
              id: 'א.i',
              text: 'מצאו בסיס של $\\mathbb{R}^3_{col}$ המורכב מוקטורים עצמיים של $A$.',
            },
            {
              id: 'א.ii',
              text: 'מצאו מטריצה אורתוגונלית $O\\in M_3(\\mathbb{R})$ כך שהמטריצה $O^{-1}AO$ היא אלכסונית.',
            },
            {
              id: 'ב',
              text: 'יהיו $V$ מרחב וקטורי מעל שדה $\\mathbb{F}$. יהיו $p(X)\\in\\mathbb{F}[X]$ פולינום ו-$T:V\\to V$ אופרטור אשר מקיים $T^2+T+I=0$ כאשר $I$ אופרטור הזהות על $V$.',
            },
            { id: 'ב.i', text: 'הוכיחו כי קיימים $a,b\\in\\mathbb{F}$ כך ש-$p(T)=aI+bT$.' },
            {
              id: 'ב.ii',
              text: 'הוכיחו כי $T$ הפיך ומצאו $q(X)\\in\\mathbb{F}[X]$ כך ש-$q(T)$ הינו האופרטור ההופכי של $T$.',
            },
          ],
        },
      },
      {
        id: 'Q5',
        number: 5,
        points: 25,
        summary:
          'א) $q(x_1,x_2,x_3)=x_1^2-4x_1x_2+3x_2^2-6x_2x_3-9x_3^2$: מטריצת $g$, בסיס למשלים $\\binom{3}{1,0}^\\perp$, גרעין; ב) $V$ ממ"פ ממ"ס מעל $\\mathbb{C}$, $T$ אוניטרי, $\\lambda$ ע"ע ⟹ $|\\lambda|=1$',
        subparts: [
          {
            id: 'א.i',
            type: 'compute',
            topic: 'quadratic_form',
            summary: "מטריצת $g$ ב-בסיס סטנ'",
          },
          {
            id: 'א.ii',
            type: 'compute',
            topic: 'quadratic_form',
            summary: 'בסיס למשלים $\\binom{3}{1,0}^\\perp$',
          },
          {
            id: 'א.iii',
            type: 'compute',
            topic: 'quadratic_form',
            summary: '$g$ מנוונת? בסיס לגרעין',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'unitary_operator',
            summary: '$|\\lambda|=1$ עבור ע"ע אוניטרי',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'נתונה התבנית הריבועית $q\\left(\\begin{bmatrix}x_1\\\\x_2\\\\x_3\\end{bmatrix}\\right)=x_1^2-4x_1x_2+3x_2^2-6x_2x_3-9x_3^2$ המוגדרת על $\\mathbb{R}^3_{col}$. נסמן ב-$g$ את התבנית הבילינארית הסימטרית המוגדרת על $\\mathbb{R}^3_{col}$ המתאימה ל-$q$.',
            },
            {
              id: 'א.i',
              text: 'מצאו את המטריצה המייצגת של $g$ ביחס לבסיס הסטנדרטי של $\\mathbb{R}^3_{col}$.',
            },
            {
              id: 'א.ii',
              text: 'מצאו בסיס של המשלים הניצב של הוקטור $\\begin{bmatrix}3\\\\1\\\\0\\end{bmatrix}$ ביחס ל-$g$, קרי בסיס של התת-מרחב $\\left\\{v\\in\\mathbb{R}^3\\mid g\\left(\\begin{bmatrix}3\\\\1\\\\0\\end{bmatrix},v\\right)=0\\right\\}$.',
            },
            { id: 'א.iii', text: 'האם $g$ מנוונת? אם כן, מצאו בסיס של הגרעין של $g$.' },
            {
              id: 'ב',
              text: 'יהיו $V$ מרחב מכפלה פנימית ממימד סופי מעל $\\mathbb{C}$ ו-$T:V\\to V$ אופרטור אוניטרי עם ערך עצמי $\\lambda$. הוכיחו כי $|\\lambda|=1$.',
            },
          ],
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2017 (תשע"ז)
  // ════════════════════════════════════════════════════════════════
  {
    code: '2017s_א_I',
    source: '80135_2017_2_1_1',
    year: 2017,
    moed: 'א',
    semester: 'spring',
    date: '19.07.17',
    lecturers: ['ד"ר שאול זמל', 'ד"ר קלואי פרין', 'מר איתמר צביק'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 4,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'],
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        points: 25,
        summary:
          'א) $A=[a^i_j]\\in M_n(\\mathbb{R})$, אילו נכונות (הוכחה או דוגמה נגדית): (i) סכומי כל השורות שווים ⟹ ל-$A$ יש ע"ע; (ii) סכומי כל העמודות שווים ⟹ יש ע"ע; (iii) סכומי ריבועי האיברים בכל העמודות שווים ⟹ יש ע"ע; ב) $g(x,y)=x_1y_1+3x_2y_1+3x_1y_2+9x_2y_2+2x_3y_2+2x_2y_3$ על $\\mathbb{R}^3_{col}$: מצאו בסיס $B$ שבו מטריצת גרם של $g$ אלכסונית',
        subparts: [
          {
            id: 'א.i',
            type: 'counterexample',
            topic: 'eigenvalue_definition',
            summary: 'סכומי כל השורות שווים ⟹ קיים ע"ע?',
          },
          {
            id: 'א.ii',
            type: 'counterexample',
            topic: 'eigenvalue_definition',
            summary: 'סכומי כל העמודות שווים ⟹ קיים ע"ע?',
          },
          {
            id: 'א.iii',
            type: 'counterexample',
            topic: 'eigenvalue_definition',
            summary: 'סכומי ריבועי האיברים בכל העמודות שווים ⟹ קיים ע"ע?',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'bilinear_form',
            summary: 'בסיס $B$ עם מטריצת גרם אלכסונית',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'נתונה מטריצה $A=[a_j^i]\\in M_n(\\mathbb{R})$. אלו מהטענות הבאות נכונות? אם הטענה נכונה, הוכיחו אותה. אם לא, הביאו דוגמה נגדית.',
            },
            {
              id: 'א.i',
              text: 'אם $a_1^i+a_2^i+\\dots+a_n^i=a_1^k+a_2^k+\\dots+a_n^k$ לכל $1\\le i,k\\le n$, אז ל-$A$ יש ערך עצמי.',
            },
            {
              id: 'א.ii',
              text: 'אם $a_l^1+a_l^2+\\dots+a_l^n=a_j^1+a_j^2+\\dots+a_j^n$ לכל $1\\le l,j\\le n$, אז ל-$A$ יש ערך עצמי.',
            },
            {
              id: 'א.iii',
              text: 'אם $(a_l^1)^2+(a_l^2)^2+\\dots+(a_l^n)^2=(a_j^1)^2+(a_j^2)^2+\\dots+(a_j^n)^2$ לכל $1\\le l,j\\le n$, אז ל-$A$ יש ערך עצמי.',
            },
            {
              id: 'ב',
              text: 'תבנית בילינארית סימטרית $g:\\mathbb{R}^3_{col}\\times\\mathbb{R}^3_{col}\\to\\mathbb{R}$ מוגדרת ע"י $g\\left(\\begin{bmatrix}x_1\\\\x_2\\\\x_3\\end{bmatrix},\\begin{bmatrix}y_1\\\\y_2\\\\y_3\\end{bmatrix}\\right)=x_1y_1+3x_2y_1+3x_1y_2+9x_2y_2+2x_3y_2+2x_2y_3$. מצאו בסיס $B$ של $\\mathbb{R}^3_{col}$ כך שמטריצת גרם (Gram) של $g$ בבסיס $B$ היא אלכסונית.',
            },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        points: 25,
        summary:
          'א) $f:V\\to V$ ל"ל, $V$ ממ"פ. הוכיחו שקילות: (i) $\\langle f(v)|f(w)\\rangle=\\langle v|w\\rangle$ לכל $v,w$; (ii) $\\|f(v)\\|=\\|v\\|$ לכל $v$; ב) $A=\\begin{pmatrix}1&1&1&-1\\\\-1&1&-1&1\\\\0&0&-1&1\\\\0&0&-1&-1\\end{pmatrix}\\in M_4(\\mathbb{C})$: פולינום אופייני, ע"ע, האם $A$ לכסינה?',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'orthogonal_operator',
            summary: '(i)⟺(ii) שמירת מ"פ ⟺ שמירת נורמה',
          },
          {
            id: 'ב.i',
            type: 'compute',
            topic: 'char_polynomial',
            summary: 'פולינום אופייני של $A$',
          },
          { id: 'ב.ii', type: 'compute', topic: 'diagonalization_compute', summary: 'ע"ע של $A$' },
          {
            id: 'ב.iii',
            type: 'compute',
            topic: 'diagonalization',
            summary: 'האם $A$ לכסינה ב-$M_4(\\mathbb{C})$?',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב מכפלה פנימית ו-$f:V\\to V$ אופרטור לינארי. הוכיחו כי התנאים הבאים שקולים: תנאי 1: $\\langle f(v)\\mid f(w)\\rangle=\\langle v\\mid w\\rangle$ לכל $v,w\\in V$. תנאי 2: $\\langle f(v)\\mid f(v)\\rangle=\\langle v\\mid v\\rangle$ לכל $v\\in V$, קרי הנורמה של $f(v)$ שווה לנורמה של $v$ לכל $v\\in V$.',
            },
            {
              id: 'ב',
              text: 'נתונה $A=\\begin{bmatrix}1&1&1&-1\\\\-1&1&-1&1\\\\0&0&-1&1\\\\0&0&-1&-1\\end{bmatrix}\\in M_4(\\mathbb{C})$.',
            },
            { id: 'ב.i', text: 'חשבו את הפולינום האופייני של $A$.' },
            { id: 'ב.ii', text: 'מצאו את כל הערכים העצמיים של $A$ ב-$\\mathbb{C}$.' },
            { id: 'ב.iii', text: 'האם $A$ דומה למטריצה אלכסונית ב-$M_4(\\mathbb{C})$?' },
          ],
        },
      },
      {
        id: 'Q3',
        number: 3,
        points: 25,
        summary:
          'א) $V$ ממ"פ ממ"ס, $U\\subseteq V$, $U^\\perp$ המשלים. (i) $P_U+P_{U^\\perp}=\\mathrm{Id}$; (ii) $P_U\\circ P_{U^\\perp}=0$; ב) $\\mathbb{R}^5_{col}$ עם מ"פ סטנ\', $U=\\mathrm{Span}((1,1,1,1,1)^t), W=\\{x_1+\\ldots+x_5=0\\}$. חשבו (i) מטריצת $P_U$; (ii) מטריצת $P_W$',
        subparts: [
          {
            id: 'א.i',
            type: 'proof_short',
            topic: 'orthogonal_projection',
            summary: '$P_U+P_{U^\\perp}=\\mathrm{Id}$',
          },
          {
            id: 'א.ii',
            type: 'proof_short',
            topic: 'orthogonal_projection',
            summary: '$P_U\\circ P_{U^\\perp}=0$',
          },
          {
            id: 'ב.i',
            type: 'compute',
            topic: 'orthogonal_projection',
            summary: 'מטריצת $P_U$',
          },
          {
            id: 'ב.ii',
            type: 'compute',
            topic: 'orthogonal_projection',
            summary: 'מטריצת $P_W$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב מכפלה פנימית ממימד סופי, $U\\subseteq V$ תת מרחב של $V$, $U^{\\perp}$ המשלים הניצב ל-$U$, $P_U$ ההטלה האורתוגונלית על $U$, ו-$P_{U^{\\perp}}$ ההטלה האורתוגונלית על $U^{\\perp}$. הוכיחו כי:',
            },
            { id: 'א.i', text: '$P_U+P_{U^{\\perp}}=Id_V$' },
            { id: 'א.ii', text: '$P_U\\circ P_{U^{\\perp}}=0$' },
            {
              id: 'ב',
              text: 'נתבונן ב-$\\mathbb{R}^5_{col}$ עם המכפלה הפנימית הסטנדרטית. נגדיר $U=\\mathrm{Span}\\left(\\begin{bmatrix}1\\\\1\\\\1\\\\1\\\\1\\end{bmatrix}\\right)$, $W=\\left\\{\\begin{bmatrix}x_1\\\\x_2\\\\x_3\\\\x_4\\\\x_5\\end{bmatrix}\\in\\mathbb{R}^5_{col}\\mid x_1+x_2+x_3+x_4+x_5=0\\right\\}$.',
            },
            {
              id: 'ב.i',
              text: 'חשבו את המטריצה של $P_U$ ביחס לבסיס הסטנדרטי של $\\mathbb{R}^5_{col}$, כאשר $P_U$ היא ההטלה האורתוגונלית על $U$.',
            },
            {
              id: 'ב.ii',
              text: 'חשבו את המטריצה של $P_W$ ביחס לבסיס הסטנדרטי של $\\mathbb{R}^5_{col}$, כאשר $P_W$ היא ההטלה האורתוגונלית על $W$.',
            },
          ],
        },
      },
      {
        id: 'Q4',
        number: 4,
        topics: ['adjoint_operator', 'nilpotent_basic'],
        points: 25,
        summary:
          'א) $V$ ממ"פ ממ"ס, $f$, $W\\subseteq V$ $f$-אינווריאנטי ⟹ $W^\\perp$ הוא $f^*$-אינווריאנטי; ב) $A=\\begin{pmatrix}-2&1&0&-1\\\\-2&1&0&-1\\\\-2&1&0&-1\\\\2&-1&0&1\\end{pmatrix}$ נילפוטנטית: $k$ מינימלי, $J$ ז\'ורדן, $P$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'adjoint_operator',
            summary: "$W$ $f$-אינ' ⟹ $W^\\perp$ $f^*$-אינ'",
          },
          { id: 'ב.i', type: 'compute', topic: 'nilpotent_basic', summary: '$k$ מינימלי: $A^k=0$' },
          { id: 'ב.ii', type: 'compute', topic: 'jordan_form', summary: "$J$ ז'ורדן" },
          {
            id: 'ב.iii',
            type: 'compute',
            topic: 'jordan_form',
            summary: '$P$ הפיכה: $J=P^{-1}AP$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב מכפלה פנימית ממימד סופי, $f:V\\to V$ אופרטור לינארי על $V$, ו-$W\\subseteq V$ תת-מרחב $f$-אינווריאנטי. הוכיחו כי $W^{\\perp}$ הוא תת-מרחב $f^*$-אינווריאנטי.',
            },
            {
              id: 'ב',
              text: 'נתונה המטריצה הנילפוטנטית $A=\\begin{bmatrix}-2&1&0&-1\\\\-2&1&0&-1\\\\-2&1&0&-1\\\\2&-1&0&1\\end{bmatrix}\\in M_4(\\mathbb{R})$.',
            },
            { id: 'ב.i', text: 'מצאו $k\\in\\mathbb{N}$ מינימלי אשר מקיים $A^k=0$.' },
            { id: 'ב.ii', text: "מצאו מטריצה $J$ בצורת ז'ורדן אשר דומה למטריצה $A$." },
            {
              id: 'ב.iii',
              text: 'מצאו מטריצה הפיכה $P\\in M_4(\\mathbb{R})$ כך שמתקיים $J=P^{-1}AP$.',
            },
          ],
        },
      },
      {
        id: 'Q5',
        number: 5,
        points: 25,
        summary:
          "א) $V=\\mathbb{R}_{\\leq3}[X]$, 2 ניסיונות תיקון של $\\langle P|Q\\rangle=\\int P'Q+PQ'$ ו-$\\langle P|Q\\rangle=P(0)Q(0)+\\int P'Q'$ — מ\"פ פנימיות?; ב) $A=\\begin{pmatrix}0&2&2\\\\2&0&2\\\\2&2&0\\end{pmatrix}$ עם ע\"ע $-2,4$: בסיס אורתונורמלי של ו\"ע, $O$ אורתוגונלית: $O^{-1}AO$ אלכסונית",
        subparts: [
          {
            id: 'א.i',
            type: 'counterexample',
            topic: 'inner_product_axioms',
            summary: "האם $h(P,Q)=\\int P'Q+PQ'$ מ\"פ פנימית?",
          },
          {
            id: 'א.ii',
            type: 'counterexample',
            topic: 'inner_product_axioms',
            summary: "האם $k(P,Q)=P(0)Q(0)+\\int P'Q'$ מ\"פ פנימית?",
          },
          {
            id: 'ב.i',
            type: 'compute',
            topic: 'spectral_theorem_real',
            summary: 'בסיס אורתונורמלי של ו"ע',
          },
          {
            id: 'ב.ii',
            type: 'compute',
            topic: 'spectral_theorem_real',
            summary: '$O$ אורתוגונלית: $O^{-1}AO$ אלכסונית',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $V=\\mathbb{R}_{\\le3}[X]$ מרחב הפולינומים מדרגה לכל היותר 3 מעל $\\mathbb{R}$. ידוע כי הנוסחה $\\langle P\\mid Q\\rangle=\\int_{-1}^1P(t)Q(t)\\,dt$ מגדירה מכפלה פנימית על $V$ (אין צורך להוכיח זאת). אלו מהנוסחאות הבאות מגדירות מכפלה פנימית? אם הנוסחה מגדירה מכפלה פנימית, הוכיחו זאת. אם לא, נמקו מדוע.',
            },
            { id: 'א.i', text: "$h(P,Q):=\\int_{-1}^1[P'(t)Q(t)+P(t)Q'(t)]\\,dt$" },
            { id: 'א.ii', text: "$k(P,Q):=P(0)Q(0)+\\int_{-1}^1P'(t)Q'(t)dt$" },
            {
              id: 'ב',
              text: 'נתונה המטריצה $A=\\begin{bmatrix}0&2&2\\\\2&0&2\\\\2&2&0\\end{bmatrix}\\in M_3(\\mathbb{R})$ עם ערכים עצמיים $-2,4$.',
            },
            {
              id: 'ב.i',
              text: 'מצאו בסיס של $\\mathbb{R}^3_{col}$ שמורכב מוקטורים עצמיים של $A$.',
            },
            {
              id: 'ב.ii',
              text: 'מצאו מטריצה אורתוגונלית $O\\in M_3(\\mathbb{R})$ ומטריצה אלכסונית $D\\in M_3(\\mathbb{R})$ כך ש-$D=O^{-1}AO$.',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2017s_ב_I',
    source: '80135_2017_2_2_1',
    year: 2017,
    moed: 'ב',
    semester: 'spring',
    date: '21.08.17',
    lecturers: ['ד"ר שאול זמל', 'ד"ר קלואי פרין', 'מר איתמר צביק'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 4,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'],
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        points: 25,
        summary:
          'א) $V$ ממ"פ פנימית, $(b_1,b_2,b_3)$ בת"ל ⟹ קיים $(u_1,u_2,u_3)$ אורתונורמלי עם $\\mathrm{Span}(u_1,\\ldots,u_i)=\\mathrm{Span}(b_1,\\ldots,b_i)$ לכל $i$; ב) $\\mathbb{R}^4_{col}$ עם מ"פ סטנ\', $U=\\{x+y+z+t=0,x-t=0\\}$, $P_U$ — מצאו מטריצת $P_U$ ב-בסיס סטנ\'',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'gram_schmidt',
            summary: 'תהליך גרם-שמידט סדור',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'orthogonal_projection',
            summary: "מטריצת $P_U$ ב-בסיס סטנ'",
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב מכפלה פנימית ו-$(b_1,b_2,b_3)$ סדרה בלתי תלויה לינארית של וקטורים ב-$V$. הוכיחו כי קיימת סדרה אורתונורמלית $(u_1,u_2,u_3)$ כך ש-$\\mathrm{Span}(u_1)=\\mathrm{Span}(b_1)$, $\\mathrm{Span}(u_1,u_2)=\\mathrm{Span}(b_1,b_2)$, ו-$\\mathrm{Span}(u_1,u_2,u_3)=\\mathrm{Span}(b_1,b_2,b_3)$.',
            },
            {
              id: 'ב',
              text: 'נתבונן ב-$\\mathbb{R}^4_{\\mathrm{col}}$ עם המכפלה הפנימית הסטנדרטית. יהי $U\\subset\\mathbb{R}^4_{\\mathrm{col}}$ אוסף הפתרונות של המערכת ההומוגנית $\\begin{cases}x+y+z+t&=0\\\\x-t&=0\\end{cases}$. תהי $P_U$ ההטלה האורתוגונלית של $\\mathbb{R}^4_{\\mathrm{col}}$ על $U$. מצאו את המטריצה $A$ המייצגת את $P_U$ ביחס לבסיס הסטנדרטי של $\\mathbb{R}^4_{\\mathrm{col}}$.',
            },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        points: 25,
        summary:
          'א) $V$ ממ"פ ממ"ס מעל $\\mathbb{R}$, $U$ ת"מ, $P_U$ הטלה. הוכיחו $\\|v-P_U(v)\\|\\leq\\|v-u\\|$ לכל $u\\in U$; ב) $V=\\mathbb{R}_{\\leq3}[X]$, $f(a+bX+cX^2+dX^3):=aX+bX^2+cX^3$. (i) האם יש ל-$f$ ע"ע? (ii) האם $f$ לכסין?',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'orthogonal_projection',
            summary: '$\\|v-P_U(v)\\|\\leq\\|v-u\\|$',
          },
          { id: 'ב.i', type: 'compute', topic: 'eigenvalue_definition', summary: 'ע"ע של $f$' },
          { id: 'ב.ii', type: 'compute', topic: 'diagonalization', summary: 'האם $f$ לכסין?' },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב מכפלה פנימית ממימד סופי מעל $\\mathbb{R}$, $U\\subseteq V$ תת-מרחב, ו-$P_U$ ההטלה האורתוגונלית של $V$ על $U$. הוכיחו כי לכל $u\\in U$ ו-$v\\in V$ מתקיים $|v-P_U(v)|\\le|v-u|$, כאשר $|w|$ מסמנת את הנורמה של וקטור $w$.',
            },
            {
              id: 'ב',
              text: 'יהיו $V=\\mathbb{R}_{\\le3}[X]$ מרחב הפולינומים מדרגה לכל היותר 3 ו-$f:V\\to V$ האופרטור המוגדר על ידי $f(a+bX+cX^2+dX^3):=aX+bX^2+cX^3$.',
            },
            { id: 'ב.i', text: 'הכריעו האם יש ל-$f$ ערכים עצמיים.' },
            { id: 'ב.ii', text: 'הכריעו האם האופרטור $f$ לכסין.' },
          ],
        },
      },
      {
        id: 'Q3',
        number: 3,
        points: 25,
        summary:
          'א) $V$ ממ"פ ממ"ס מעל $\\mathbb{C}$, $f$ צמוד לעצמו, $\\lambda\\neq\\mu$ ע"ע, $u,v$ ו"ע ⟹ $\\langle u|v\\rangle=0$; ב) $A=\\begin{pmatrix}1&\\alpha\\\\\\alpha&0\\end{pmatrix}$ עם $\\alpha=1+i\\sqrt{3}$, מצאו $P\\in M_2(\\mathbb{C})$: $P^tAP=I$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'self_adjoint',
            summary: 'ו"ע לע"ע שונים אורתוגונליים',
          },
          { id: 'ב', type: 'compute', topic: 'bilinear_form', summary: '$P$: $P^tAP=I$' },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב מכפלה פנימית ממימד סופי מעל $\\mathbb{C}$, $f:V\\to V$ אופרטור לינארי צמוד לעצמו, ו-$\\lambda,\\mu\\in\\mathbb{C}$ שני ערכים עצמיים שונים זה מזה של $f$ עם $u,v\\in V$ וקטורים עצמיים בהתאמה. הוכיחו כי $\\langle u|v\\rangle=0$.',
            },
            {
              id: 'ב',
              text: 'תהי $A=\\begin{bmatrix}1&\\alpha\\\\\\alpha&0\\end{bmatrix}\\in M_2(\\mathbb{C})$ עם $\\alpha=1+i\\sqrt3$. מצאו $P\\in M_2(\\mathbb{C})$ הפיכה כך ש-$P^tAP=\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}$.',
            },
          ],
        },
      },
      {
        id: 'Q4',
        number: 4,
        points: 25,
        summary:
          'א) $V$ ממ"פ פנימית מעל $\\mathbb{R}$, $f^3=\\mathrm{Id}_V$. הוכיחו $g(u,v):=\\langle u|v\\rangle+\\langle fu|fv\\rangle+\\langle f^2u|f^2v\\rangle$ מ"פ ש-$f$ אורתוגונלי ביחס אליה; ב) $A=\\begin{pmatrix}a&1&1&1&1\\\\1&a&1&1&1\\\\1&1&a&1&1\\\\1&1&1&a&1\\\\1&1&1&1&a\\end{pmatrix}$. (i) $a-1$ ע"ע, מימד $V_{a-1}$; (ii) $a+4$ ע"ע; (iii) $A$ לכסינה',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'orthogonal_operator',
            summary: '$g$ מ"פ פנימית עם $f$ אורתוגונלי',
          },
          {
            id: 'ב.i',
            type: 'compute',
            topic: 'diagonalization',
            summary: '$a-1$ ע"ע, מימד $V_{a-1}$',
          },
          {
            id: 'ב.ii',
            type: 'compute',
            topic: 'diagonalization_compute',
            summary: '$a+4$ ע"ע',
          },
          {
            id: 'ב.iii',
            type: 'proof_short',
            topic: 'diagonalization',
            summary: '$A$ לכסינה',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב מכפלה פנימית ממימד סופי מעל $\\mathbb{R}$ ו-$f:V\\to V$ אופרטור לינארי על $V$ המקיים $f^3=Id_V$. הוכיחו כי $g(u,v):=\\langle u|v\\rangle+\\langle fu|fv\\rangle+\\langle f^2u|f^2v\\rangle$ עבור $u,v\\in V$ מגדירה מכפלה פנימית על $V$ וש-$f$ אופרטור אורתוגונלי ביחס ל-$g$.',
            },
            {
              id: 'ב',
              text: 'נתונה $A=\\begin{bmatrix}a&1&1&1&1\\\\1&a&1&1&1\\\\1&1&a&1&1\\\\1&1&1&a&1\\\\1&1&1&1&a\\end{bmatrix}\\in M_5(\\mathbb{R})$.',
            },
            {
              id: 'ב.i',
              text: 'הראו כי $a-1$ הינו ערך עצמי של $A$ וחשבו את המימד של המרחב העצמי $V_{a-1}$ המתאים לערך עצמי זה.',
            },
            { id: 'ב.ii', text: 'הראו כי $a+4$ הינו ערך עצמי של $A$.' },
            { id: 'ב.iii', text: 'הראו כי $A$ מטריצה לכסינה.' },
          ],
        },
      },
      {
        id: 'Q5',
        number: 5,
        topics: ['eigenvalue_definition'],
        points: 25,
        summary:
          'א) $V$ ממ"ס מעל $\\mathbb{F}$, $f,g$ אופ\', $v$ ו"ע של $f\\circ g$ ושל $g\\circ f$ (לא בהכרח לאותו ע"ע). (i) $g$ הפיך ⟹ $v$ ו"ע של $g$? (ii) $f$ הפיך ⟹ $v$ ו"ע של $g$?; ב) לכל $a,b,c\\in\\mathbb{R}$ שאינם כולם 0: $100a+10b+c<101\\sqrt{a^2+b^2+c^2}$',
        subparts: [
          {
            id: 'א.i',
            type: 'counterexample',
            topic: 'eigenvalue_definition',
            summary: '$g$ הפיך ⟹ $v$ ו"ע של $g$?',
          },
          {
            id: 'א.ii',
            type: 'counterexample',
            topic: 'eigenvalue_definition',
            summary: '$f$ הפיך ⟹ $v$ ו"ע של $g$?',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'cauchy_schwarz',
            summary: '$100a+10b+c<101\\sqrt{a^2+b^2+c^2}$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב וקטורי ממימד סופי מעל שדה $\\mathbb{F}$, $f,g:V\\to V$ שני אופרטורים לינאריים על $V$, ו-$v\\in V$ וקטור עצמי של $f$ ושל $g\\circ f$ בו זמנית (לא בהכרח עם אותו ערך עצמי). אילו מהטענות הבאות נכונות? אם הטענה נכונה, הוכיחו אותה. אם לא, הביאו דוגמה נגדית.',
            },
            { id: 'א.i', text: 'אם $g$ הפיך, אז $v$ וקטור עצמי של $g$.' },
            { id: 'א.ii', text: 'אם $f$ הפיך, אז $v$ וקטור עצמי של $g$.' },
            {
              id: 'ב',
              text: 'הוכיחו כי אי-השוויון $100a+10b+c<101\\sqrt{a^2+b^2+c^2}$ מתקיים לכל $a,b,c\\in\\mathbb{R}$ שאינם כולם $0$.',
            },
          ],
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2018 (תשע"ח)
  // ════════════════════════════════════════════════════════════════
  {
    code: '2018s_א_I',
    source: '80135_2018_2_1_1',
    year: 2018,
    moed: 'א',
    semester: 'spring',
    date: '18.07.18',
    lecturers: ['ד"ר שאול זמל', "פרופ' ערן נבו", 'ד"ר קלואי פרין'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 4,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'],
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        points: 25,
        summary:
          'א) $V$ ממ"פ ממ"ס, $T:V\\to V$. הוכיחו קיום $T^*$ ל"ל יחיד עם $\\langle T^*(u)|v\\rangle=\\langle u|T(v)\\rangle$; ב) $A=\\begin{pmatrix}1&a&1&0\\\\0&1&b&2\\\\0&0&2&c\\\\0&0&0&2\\end{pmatrix}$. קבעו $a,b,c$ עבורם $A$ לכסינה',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'adjoint_operator',
            summary: 'קיום ויחידות $T^*$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'diagonalization',
            summary: '$a,b,c$ עבורם $A$ לכסינה',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב מכפלה פנימית ממימד סופי, $T:V\\to V$ אופרטור לינארי. הוכיחו כי קיים אופרטור לינארי $T^*:V\\to V$ כך ש-$\\langle T^*(u)\\mid v\\rangle=\\langle u\\mid T(v)\\rangle$ לכל $u,v\\in V$.',
            },
            {
              id: 'ב',
              text: 'נתונה $A=\\begin{pmatrix}1&a&1&0\\\\0&1&b&2\\\\0&0&2&c\\\\0&0&0&2\\end{pmatrix}\\in M_4(\\mathbb{R})$. קבעו עבור אלו $a,b,c\\in\\mathbb{R}$ המטריצה $A$ לכסינה.',
            },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        points: 25,
        summary:
          'א) $V$, $T$ נילפוטנטי, $0\\neq v$, $k$ מינימלי $T^k v=0$ ⟹ $\\{v,Tv,\\ldots,T^{k-1}v\\}$ בת"ל; ב) $\\langle\\binom{x_1}{x_2}|\\binom{y_1}{y_2}\\rangle=5x_1y_1+2x_2y_1+2x_1y_2+x_2y_2$ על $\\mathbb{R}^2$. (i) מ"פ פנימית?; (ii) גרם-שמידט על בסיס סטנ\'',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'nilpotent_basic',
            summary: '$\\{v,Tv,\\ldots,T^{k-1}v\\}$ בת"ל',
          },
          {
            id: 'ב.i',
            type: 'proof_short',
            topic: 'inner_product_axioms',
            summary: '$\\langle\\cdot|\\cdot\\rangle$ מ"פ פנימית',
          },
          { id: 'ב.ii', type: 'compute', topic: 'gram_schmidt', summary: "גרם-שמידט על בסיס סטנ'" },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב וקטורי מעל שדה $\\mathbb{F}$, $T:V\\to V$ אופרטור נילפוטנטי, $0\\ne v\\in V$, $k\\in\\mathbb{N}$ מינימלי כך ש-$T^k(v)=0$. הוכיחו כי $\\{v,\\dots,T^{k-1}(v)\\}$ בת"ל.',
            },
            {
              id: 'ב',
              text: 'העתקה דו-מקומית $\\langle\\cdot\\mid\\cdot\\rangle:\\mathbb{R}^2\\times\\mathbb{R}^2\\to\\mathbb{R}$ נתונה על ידי $\\left\\langle\\begin{pmatrix}x_1\\\\x_2\\end{pmatrix}\\middle|\\begin{pmatrix}y_1\\\\y_2\\end{pmatrix}\\right\\rangle:=5x_1y_1+2x_2y_1+2x_1y_2+x_2y_2$.',
            },
            {
              id: 'ב.i',
              text: 'הראו כי $\\langle\\cdot\\mid\\cdot\\rangle$ מגדירה מכפלה פנימית על $\\mathbb{R}^2$.',
            },
            {
              id: 'ב.ii',
              text: 'הפעילו את תהליך גראם-שמידט על הבסיס הסטנדרטי של $\\mathbb{R}^2$ כדי לקבל בסיס אורתונורמלי של $\\mathbb{R}^2$ ביחס ל-$\\langle\\cdot\\mid\\cdot\\rangle$.',
            },
          ],
        },
      },
      {
        id: 'Q3',
        number: 3,
        topics: ['matrix_similarity'],
        points: 25,
        summary:
          'א) $V$ ממ"ס, $\\mathrm{char}\\,F\\neq 2$, $g$ ביליניארית סימטרית, $q$ ריבועית. (i) $g(u,v)=(q(u+v)-q(u-v))/4$; (ii) $g\\neq0$ ⟹ קיים $0\\neq v: q(v)\\neq0$; ב) $A=\\begin{pmatrix}0&0&0\\\\1&0&-4\\\\0&0&2\\end{pmatrix}, B=\\begin{pmatrix}0&-2&0\\\\0&2&0\\\\1&-3&0\\end{pmatrix}$: האם דומות?',
        subparts: [
          {
            id: 'א.i',
            type: 'proof_short',
            topic: 'bilinear_form',
            summary: '$g(u,v)=(q(u+v)-q(u-v))/4$',
          },
          {
            id: 'א.ii',
            type: 'proof_short',
            topic: 'bilinear_form',
            summary: '$g\\neq0$ ⟹ קיים $v: q(v)\\neq0$',
          },
          { id: 'ב', type: 'compute', topic: 'jordan_form', summary: 'האם $A,B$ דומות?' },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב וקטורי מעל שדה $\\mathbb{F}$ עם $char\\,\\mathbb{F}\\ne2$, $g$ תבנית בילינארית סימטרית על $V$, ו-$q$ התבנית הריבועית שמתאימה ל-$g$. הוכיחו כי',
            },
            { id: 'א.i', text: '$g(u,v)=\\frac{q(u+v)-q(u-v)}{4}$ לכל $u,v\\in V$.' },
            { id: 'א.ii', text: 'אם $g\\ne0$, אז קיים $v\\in V$ כך ש-$q(v)\\ne0$.' },
            {
              id: 'ב',
              text: 'נתונות $A=\\begin{pmatrix}0&0&0\\\\1&0&-4\\\\0&0&2\\end{pmatrix},B=\\begin{pmatrix}0&-2&0\\\\0&2&0\\\\1&-3&0\\end{pmatrix}\\in M_3(\\mathbb{C})$. האם המטריצות $A,B$ דומות?',
            },
          ],
        },
      },
      {
        id: 'Q4',
        number: 4,
        points: 25,
        summary:
          'א) $T:V\\to V$, $\\lambda\\neq\\mu$ ע"ע, $v$ ו"ע כלשהו של $T$: $V_\\lambda+V_\\mu=V$ ⟹ $v\\in V_\\lambda\\cup V_\\mu$; ב) $A=\\begin{pmatrix}9&12\\\\12&16\\end{pmatrix}$. (i) $O$ אורתוגונלית: $O^{-1}AO$ אלכסונית; (ii) $A$ אי-שלילית, $B$ סימטרית אי-שלילית: $B^2=A$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'eigenvectors_independent',
            summary: '$V_\\lambda+V_\\mu=V$ ⟹ $v\\in V_\\lambda\\cup V_\\mu$',
          },
          {
            id: 'ב.i',
            type: 'compute',
            topic: 'spectral_theorem_real',
            summary: '$O$ אורתוגונלית: $O^{-1}AO$ אלכסונית',
          },
          {
            id: 'ב.ii',
            type: 'compute',
            topic: 'self_adjoint',
            summary: '$B$ סימטרית אי-שלילית: $B^2=A$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב וקטורי מעל שדה $\\mathbb{F}$, $T:V\\to V$ אופרטור לינארי, $\\lambda\\ne\\mu$ ערכים עצמיים של $T$, $v$ וקטור עצמי של $T$ (לאו דווקא שייך ל-$\\lambda$ או $\\mu$). הוכיחו כי אם $V_\\lambda+V_\\mu=V$ אז $v\\in V_\\lambda\\cup V_\\mu$.',
            },
            {
              id: 'ב',
              text: 'נתונה המטריצה $A=\\begin{pmatrix}9&12\\\\12&16\\end{pmatrix}\\in M_2(\\mathbb{R})$.',
            },
            {
              id: 'ב.i',
              text: 'מצאו מטריצה אורתוגונלית $O\\in M_2(\\mathbb{R})$ כך ש-$O^{-1}AO$ אלכסונית.',
            },
            {
              id: 'ב.ii',
              text: 'הראו כי $A$ אי-שלילית ומצאו מטריצה סימטרית אי-שלילית $B\\in M_2(\\mathbb{R})$ כך ש-$B^2=A$.',
            },
          ],
        },
      },
      {
        id: 'Q5',
        number: 5,
        points: 25,
        summary:
          'א) (i) $A\\in M_n(\\mathbb{C})$ ⟹ $A$ ו-$-A$ חופפות; (ii) דוגמה ל-$0\\neq A\\in M_3(\\mathbb{R})$ עם $A,-A$ חופפות; (iii) דוגמה ל-$A\\in M_3(\\mathbb{R})$ עם $A,-A$ לא חופפות; ב) $A,B\\in M_3(\\mathbb{R})$ עם $A^tB=I$ ⟹ $3\\leq\\sqrt{\\sum a_{ij}^2}\\sqrt{\\sum b_{ij}^2}$',
        subparts: [
          {
            id: 'א.i',
            type: 'proof_short',
            topic: 'bilinear_form',
            summary: '$A,-A$ חופפות',
          },
          {
            id: 'א.ii',
            type: 'compute',
            topic: 'bilinear_form',
            summary: 'דוגמה $A\\neq0$ חופפות',
          },
          {
            id: 'א.iii',
            type: 'compute',
            topic: 'bilinear_form',
            summary: 'דוגמה לא חופפות',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'cauchy_schwarz',
            summary: '$3\\leq\\sqrt{(\\sum a^2)(\\sum b^2)}$ — קושי-שוורץ למטריצות',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א.i',
              text: 'הוכיחו כי אם $A\\in M_n(\\mathbb{C})$ אז המטריצות $A$ ו-$-A$ חופפות.',
            },
            {
              id: 'א.ii',
              text: 'הביאו דוגמא של $0\\ne A\\in M_3(\\mathbb{R})$ כך שהמטריצות $A$ ו-$-A$ חופפות.',
            },
            {
              id: 'א.iii',
              text: 'הביאו דוגמא של $A\\in M_3(\\mathbb{R})$ כך שהמטריצות $A$ ו-$-A$ אינן חופפות.',
            },
            {
              id: 'ב',
              text: 'יהיו $B=(b_{i,j})_{i,j=1}^3,\\ A=(a_{i,j})_{i,j=1}^3\\in M_3(\\mathbb{R})$ מטריצות כך שמתקיים $A^tB=I$. הוכיחו כי $3\\le\\sqrt{\\left(\\sum_{i=1}^3\\sum_{i=1}^3a_{i,j}^2\\right)}\\sqrt{\\left(\\sum_{i=1}^3\\sum_{i=1}^3b_{i,j}^2\\right)}$',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2018s_ב_I',
    source: '80135_2018_2_2_1',
    year: 2018,
    moed: 'ב',
    semester: 'spring',
    date: '20.08.18',
    lecturers: ['ד"ר שאול זמל', "פרופ' ערן נבו", 'ד"ר קלואי פרין'],
    duration_hours: 3,
    total_points: 100,
    verified: false,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 4,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'],
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        points: 25,
        summary:
          'א) $V$ ממ"פ ממ"ס מעל $\\mathbb{R}$, $l:V\\to\\mathbb{R}$ פונקציונל. הוכיחו: קיים $u$ יחיד עם $l(v)=\\langle u|v\\rangle$; ב) המספר המקסימלי של $A\\in M_5(\\mathbb{C})$ אי-דומות זו לזו עם $\\mathrm{rk}(A+2I)=4$ ופ"א $p(x)=(x-1)^3(x+2)^2$, ולכל אחת מהן רשמו צורת ז\'ורדן',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'adjoint_operator',
            summary: 'משפט רייס',
          },
          {
            id: 'ב.i',
            type: 'compute',
            topic: 'jordan_form',
            summary: "ספירת צורות ז'ורדן",
          },
          {
            id: 'ב.ii',
            type: 'compute',
            topic: 'jordan_form',
            summary: "צורות ז'ורדן ספציפיות",
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב מכפלה פנימית ממימד סופי מעל $\\mathbb{R}$, $l:V\\to\\mathbb{R}$ פונקציונל לינארי. הוכיחו כי קיים $u\\in V$ יחיד כך ש-$l(v)=\\langle u\\mid v\\rangle$ לכל $v\\in V$.',
            },
            {
              id: 'ב',
              text: 'מהו המספר המקסימלי של מטריצות $A\\in M_5(\\mathbb{C})$ אשר לא דומות זו לזו ומקיימות את התנאים הבאים:',
            },
            { id: 'ב.i', text: '$rk(A+2I)=4$,' },
            {
              id: 'ב.ii',
              text: "הפולינום האופייני של $A$ הנו $p(x)=(x-1)^3(x+2)^2$? לכל אחת מהמטריצות הללו כתבו את צורת ז'ורדן שלה.",
            },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        points: 25,
        summary:
          'א) $V$ ממ"ס, $T:V\\to V$, $k\\in\\mathbb{N}$ עם $\\mathrm{Im}\\,T^k=\\mathrm{Im}\\,T^{k+1}$. נסמן $U=\\mathrm{Im}\\,T^k$. (i) $U$ $T$-אינווריאנטי; (ii) $T|_U$ הפיך; ב) $A=\\begin{pmatrix}\\alpha&i\\alpha\\\\i\\alpha&\\alpha\\end{pmatrix}$, $\\alpha=1/\\sqrt{2}$. (i) $A$ צמודה לעצמה? (ii) $A$ אוניטרית? (iii) $U$ אוניטרית: $U^{-1}AU$ אלכסונית?',
        subparts: [
          {
            id: 'א.i',
            type: 'proof_short',
            topic: 'invariant_subspace',
            summary: '$U$ $T$-אינווריאנטי',
          },
          {
            id: 'א.ii',
            type: 'proof_short',
            topic: 'invariant_subspace',
            summary: '$T|_U$ הפיך',
          },
          {
            id: 'ב.i',
            type: 'compute',
            topic: 'self_adjoint',
            summary: '$A$ צמודה לעצמה?',
          },
          {
            id: 'ב.ii',
            type: 'compute',
            topic: 'unitary_operator',
            summary: '$A$ אוניטרית?',
          },
          {
            id: 'ב.iii',
            type: 'compute',
            topic: 'spectral_theorem_complex',
            summary: '$U$ אוניטרית: $U^{-1}AU$ אלכסונית',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב וקטורי ממימד סופי מעל שדה $\\mathbb{F}$, $T:V\\to V$ אופרטור לינארי, $k\\in\\mathbb{N}$ כך ש-$Im\\,T^k=Im\\,T^{k+1}$. נסמן $Im\\,T^k=U$. הוכיחו כי',
            },
            { id: 'א.i', text: '$U$ תת-מרחב $T$ אינווריאנטי.' },
            { id: 'א.ii', text: '$T_U:U\\to U$ הפיך.' },
            {
              id: 'ב',
              text: 'תהי $A=\\begin{bmatrix}\\alpha&i\\alpha\\\\i\\alpha&\\alpha\\end{bmatrix}\\in M_2(\\mathbb{C})$ עם $\\alpha=\\frac{1}{\\sqrt2}$.',
            },
            { id: 'ב.i', text: 'האם $A$ צמודה לעצמה? נמקו.' },
            { id: 'ב.ii', text: 'האם $A$ אוניטרית? נמקו.' },
            {
              id: 'ב.iii',
              text: 'האם קיימת מטריצה אוניטרית $U\\in M_2(\\mathbb{C})$ כך ש-$U^{-1}AU$ אלכסונית? אם כן, מצאו מטריצה $U$ שכזאת.',
            },
          ],
        },
      },
      {
        id: 'Q3',
        number: 3,
        points: 25,
        summary:
          'א) $V$ ממ"פ ממ"ס מעל $\\mathbb{R}$, $(b_i)$ בסיס אורתונורמלי, $T$ ⟹ $T$ אורתוגונלי אמ"מ $(T(b_i))$ בסיס אורתונורמלי; ב) $g$ ביליניארית סימטרית על $\\mathbb{R}^{2n}$ עם $g(e_i,e_j)=-1$ עבור $1\\leq i,j\\leq n$ או $n+1\\leq i,j\\leq 2n$, אחרת $g(e_i,e_j)=1$.',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'orthogonal_operator',
            summary: '$T$ אורתוגונלי ⟺ ממפה בסיס אורתונורמלי',
          },
          { id: 'ב.i', type: 'compute', topic: 'bilinear_form', summary: 'מטריצת $g$' },
          { id: 'ב.ii', type: 'compute', topic: 'bilinear_form', summary: 'בסיס לגרעין' },
          {
            id: 'ב.iii',
            type: 'compute',
            topic: 'bilinear_form',
            summary: '$D$ אלכסונית, $B$: $g$ מיוצגת ע"י $D$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב מכפלה פנימית ממימד סופי מעל $\\mathbb{R}$, $(b_1,\\dots,b_n)$ בסיס אורתונורמלי של $V$, $T:V\\to V$ אופרטור לינארי. הוכיחו כי $T$ אורתוגונלי אם ורק אם $(T(b_1),\\dots,T(b_n))$ בסיס אורתונורמלי של $V$.',
            },
            {
              id: 'ב',
              text: 'תבנית בילינארית סימטרית $g$ על $\\mathbb{R}^{2n}$ מוגדרת באופן הבא $g(e_i,e_j)=-1$ כאשר $1\\le i,j\\le n$ או $n+1\\le i,j\\le2n$, ו-$g(e_i,e_j)=1$ אחרת. כאן $(e_1,\\dots,e_{2n})$ מסמן את הבסיס הסטנדרטי של $\\mathbb{R}^{2n}$.',
            },
            { id: 'ב.i', text: 'כתבו את המטריצה המייצגת של $g$ ביחס לבסיס הסטנדרטי.' },
            {
              id: 'ב.ii',
              text: 'מצאו בסיס עבור הגרעין של $g$ (כלומר, עבור $\\{u\\in\\mathbb{R}^{2n}\\mid\\forall v\\in\\mathbb{R}^{2n},\\ g(u,v)=0\\}$).',
            },
            {
              id: 'ב.iii',
              text: 'מצאו מטריצה אלכסונית $D$ ובסיס $B$ של $\\mathbb{R}^{2n}$ כך שהמטריצה המייצגת של $g$ ביחס ל-$B$ תהיה שווה ל-$D$.',
            },
          ],
        },
      },
      {
        id: 'Q4',
        number: 4,
        points: 25,
        summary:
          'א) $V$ ממ"ס, $T:V\\to V$, $v\\in V$, $\\dim Z(T,v)=k$. (i) $\\dim Z(T,Tv)\\in\\{k,k-1\\}$; (ii) דוגמה $T:\\mathbb{R}^2\\to\\mathbb{R}^2$ ו-$v$: $k=2$, $\\dim Z(T,Tv)=2$; (iii) דוגמה $k=2$, $\\dim Z(T,Tv)=1$; ב) $\\mathbb{R}[X]_{\\leq 2}$ עם $\\langle P|Q\\rangle=\\int_0^1 PQ$, מצאו בסיס אורתונורמלי',
        subparts: [
          {
            id: 'א.i',
            type: 'proof_short',
            topic: 'cyclic_subspace',
            summary: '$\\dim Z(T,Tv)\\in\\{k,k-1\\}$',
          },
          {
            id: 'א.ii',
            type: 'compute',
            topic: 'cyclic_subspace',
            summary: 'דוגמה $k=2$, $\\dim=2$',
          },
          {
            id: 'א.iii',
            type: 'compute',
            topic: 'cyclic_subspace',
            summary: 'דוגמה $k=2$, $\\dim=1$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'gram_schmidt',
            summary: 'בסיס אורתונורמלי ל-$\\mathbb{R}[X]_{\\leq 2}$ עם מ"פ אינטגרל',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב וקטורי מעל שדה $\\mathbb{F}$, $T:V\\to V$ אופרטור לינארי, $v\\in V$. נסמן $\\dim Z(T,v)=k$ (כלומר, המימד של התת-מרחב ה-$T$-צקלי הנוצר ע"י $v$).',
            },
            { id: 'א.i', text: 'הוכיחו כי $\\dim Z(T,T(v))=k$ או $\\dim Z(T,T(v))=k-1$.' },
            {
              id: 'א.ii',
              text: 'הביאו דוגמא של $T:\\mathbb{R}^2\\to\\mathbb{R}^2$, $v\\in\\mathbb{R}^2$ כך ש-$k=2$ וגם $\\dim Z(T,T(v))=2$.',
            },
            {
              id: 'א.iii',
              text: 'הביאו דוגמא של $T:\\mathbb{R}^2\\to\\mathbb{R}^2$, $v\\in\\mathbb{R}^2$ כך ש-$k=2$ וגם $\\dim Z(T,T(v))=1$.',
            },
            {
              id: 'ב',
              text: 'נתבונן ב-$\\mathbb{R}[X]_{\\le2}$ (כלומר, מרחב הפולינומים הממשיים מדרגה קטנה או שווה ל-2) עם המכפלה הפנימית $\\langle\\cdot\\mid\\cdot\\rangle$ המוגדרת ע"י $\\langle P(X)\\mid Q(X)\\rangle=\\int_0^1P(X)\\cdot Q(X)dX$. מצאו בסיס אורתונורמלי כלשהו עבור $\\mathbb{R}[X]_{\\le2}$.',
            },
          ],
        },
      },
      {
        id: 'Q5',
        number: 5,
        points: 25,
        missing: true,
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2019 (תשע"ט) — winter (course 80135-1)
  // ════════════════════════════════════════════════════════════════
  {
    code: '2019w_א_I',
    source: '80135_2019_1_1_1',
    year: 2019,
    moed: 'א',
    semester: 'winter',
    date: '07.02.19',
    lecturers: ['מר איתמר צביק'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 4,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'],
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        points: 25,
        summary:
          'א) $A\\in M_2(\\mathbb{R})$ סימטרית ⟹ קיים $(u_1,u_2)$ בסיס אורתונורמלי של $\\mathbb{R}^2$ של ו"ע של $A$; ב) $p,q\\in\\mathbb{R}[X]$, $p(X)=(X-1)^2, q(X)=(X-2)$. (i) $r,s\\in\\mathbb{R}[X]$: $rp+sq=1$; (ii) $f$ ל"ל מעל $\\mathbb{R}$ עם $p(f)q(f)=0$ ⟹ $\\mathrm{Im}\\,p(f)=\\ker q(f)$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'spectral_theorem_real',
            summary: '$A$ סימטרית $2\\times2$ ⟹ בסיס אורתונורמלי של ו"ע',
          },
          {
            id: 'ב.i',
            type: 'compute',
            topic: 'primary_decomposition',
            summary: '$r,s$: $rp+sq=1$',
          },
          {
            id: 'ב.ii',
            type: 'proof_short',
            topic: 'primary_decomposition',
            summary: '$\\mathrm{Im}\\,p(f)=\\ker q(f)$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $A\\in M_2(\\mathbb{R})$ מטריצה סימטרית. הוכיחו כי קיים $(u_1,u_2)$ בסיס אורתונורמלי של $\\mathbb{R}^2$ של וקטורים עצמיים של $A$.',
            },
            {
              id: 'ב',
              text: 'יהיו $p,q\\in\\mathbb{R}[X]$ נתונים על ידי $p(X)=(X-1)^2,\\ q(X)=(X-2)$',
            },
            { id: 'ב.i', text: 'מצאו $r,s\\in\\mathbb{R}[X]$ אשר מקיימים $rp+sq=1$' },
            {
              id: 'ב.ii',
              text: 'יהי $f:V\\to V$ אופרטור לינארי על מרחב וקטורי מעל $\\mathbb{R}$ אשר מקיים $p(f)q(f)=0$. הוכיחו כי $\\mathrm{im}\\,p(f)=\\ker q(f)$.',
            },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        points: 25,
        summary:
          'א) $V$ ממ"ס מעל $\\mathbb{F}$, $\\mathrm{char}\\,F\\neq 2$, $f:V\\to V$. (i) הגדירו $f$ שיקוף; (ii) $f$ שיקוף ⟺ $f^2=\\mathrm{Id}_V$; ב) $V=\\mathbb{R}_{\\leq 2}[X]$ עם $\\langle p|q\\rangle:=p(-1)q(-1)+p(0)q(0)+p(1)q(1)$. (i) גרם-שמידט על $(1,X,X^2)$; (ii) $d(X^2,\\mathrm{Span}(1,X))$',
        subparts: [
          {
            id: 'א.i',
            type: 'proof_theorem',
            topic: 'projection_reflection',
            summary: 'הגדרת $f$ שיקוף',
          },
          {
            id: 'א.ii',
            type: 'proof_short',
            topic: 'projection_reflection',
            summary: '$f^2=\\mathrm{Id}$ ⟺ שיקוף',
          },
          {
            id: 'ב.i',
            type: 'compute',
            topic: 'gram_schmidt',
            summary: 'גרם-שמידט על $(1,X,X^2)$',
          },
          {
            id: 'ב.ii',
            type: 'compute',
            topic: 'orthogonal_projection',
            summary: '$d(X^2,\\mathrm{Span}(1,X))$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב וקטורי ממימד סופי מעל שדה $\\mathbb{F}$ כאשר $\\mathrm{char}(\\mathbb{F})\\ne2$ ו-$f:V\\to V$ אופרטור לינארי.',
            },
            { id: 'א.i', text: 'הגדירו: $f$ הינו שיקוף.' },
            {
              id: 'א.ii',
              text: 'הוכיחו כי אם $f^2=1_V$ ($1_V$ הינו אופרטור הזהות על $V$) אזי $f$ הינו שיקוף.',
            },
            {
              id: 'ב',
              text: 'יהי $V=\\mathbb{R}_{\\le2}[X]$ מרחב הפולינומים עם מקדמים ממשיים מדרגה קטנה או שווה ל-2. על $V$ מוגדר מבנה של מרחב אוקלידי באמצעות המכפלה הפנימית $\\langle p\\mid q\\rangle:=p(-1)q(-1)+p(0)q(0)+p(1)q(1)$ לכל $p,q\\in\\mathbb{R}[X]$ (אין צורך להוכיח זאת).',
            },
            { id: 'ב.i', text: 'הפעילו את הליך Gram-Schmidt על הבסיס הסטנדרטי $(1,X,X^2)$.' },
            { id: 'ב.ii', text: 'חשבו את המרחק $d(X^2,\\mathrm{Span}(1,X))$.' },
          ],
        },
      },
      {
        id: 'Q3',
        number: 3,
        topics: ['minimal_polynomial_vec'],
        points: 25,
        summary:
          'א) $V$ ממ"ס מעל $F$, $f:V\\to V$, $0\\neq v$, $h\\in\\mathbb{N}$ עם $f^{h-1}v\\neq0$ ו-$f^hv=0$ ⟹ $(v,fv,\\ldots,f^{h-1}v)$ בת"ל; ב) $A=\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$. חשבו $A^{2019}\\binom{3}{1}$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'nilpotent_basic',
            summary: 'שרשרת ו"ע של $f$ נילפוטנטי בת"ל',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'diagonalization_compute',
            summary: 'חשבו $A^{2019}\\binom{3}{1}$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב וקטורי ממימד סופי מעל שדה $\\mathbb{F}$ ו-$f:V\\to V$ אופרטור לינארי. יהי $0\\ne v\\in V$ ו-$h\\in\\mathbb{N}$ כך שמתקיים $f^hv=0$, $f^{h-1}v\\ne0$. הוכיחו כי $(v,fv,\\dots,f^{h-1}v)$ סדרה בלתי תלויה לינארית ב-$V$.',
            },
            {
              id: 'ב',
              text: 'תהי $A=\\begin{bmatrix}1&2\\\\2&4\\end{bmatrix}\\in M_2(\\mathbb{R})$. חשבו את $A^{2019}\\begin{bmatrix}3\\\\1\\end{bmatrix}$',
            },
          ],
        },
      },
      {
        id: 'Q4',
        number: 4,
        topics: ['invariant_subspace', 'spectral_theorem_complex'],
        points: 25,
        summary:
          'א) $V$, $g,f:V\\to V$ מתחלפים. $V_\\lambda(f)=\\{v:fv=\\lambda v\\}$. (i) $gV_\\lambda(f)\\subseteq V_\\lambda(f)$; (ii) (מעל $\\mathbb{C}$) קיים $0\\neq v$ ו"ע משותף ל-$f$ ול-$g$; ב) $A=\\begin{pmatrix}&-i\\\\i&\\end{pmatrix}$. $U$ אוניטרית, $D$ אלכסונית: $D=U^*AU$',
        subparts: [
          {
            id: 'א.i',
            type: 'proof_short',
            topic: 'commuting_operators',
            summary: '$gV_\\lambda(f)\\subseteq V_\\lambda(f)$',
          },
          {
            id: 'א.ii',
            type: 'proof_short',
            topic: 'commuting_operators',
            summary: 'ו"ע משותף ל-$f,g$ מעל $\\mathbb{C}$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'spectral_theorem_complex',
            summary: '$U$ אוניטרית, $D$: $D=U^*AU$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב וקטורי ממימד סופי מעל שדה $\\mathbb{F}$ ו-$g,f:V\\to V$ אופרטורים לינאריים מתחלפים, קרי מקיימים $gf=fg$. יהיו $\\lambda\\in\\sigma(f)$ ערך עצמי של $f$ ו-$V_\\lambda(f)=\\{v\\in V:fv=\\lambda v\\}$.',
            },
            {
              id: 'א.i',
              text: 'הוכיחו כי $V_\\lambda(f)$ הינו $g$-אינווריאנטי, קרי $gV_\\lambda(f)\\subseteq V_\\lambda(f)$.',
            },
            {
              id: 'א.ii',
              text: 'אם $\\mathbb{F}=\\mathbb{C}$ הוכיחו כי קיים $0\\ne v\\in V$ אשר הינו בו זמנית וקטור עצמי של $f$ ושל $g$ (לאו דווקא עם אותו ערך עצמי).',
            },
            {
              id: 'ב',
              text: 'נתונה המטריצה $A=\\begin{bmatrix}&-i\\\\i&\\end{bmatrix}\\in M_2(\\mathbb{C})$. מצאו מטריצה אוניטרית $U\\in M_2(\\mathbb{C})$ ומטריצה אלכסונית $D\\in M_2(\\mathbb{C})$ אשר מקיימות $D=U^*AU$.',
            },
          ],
        },
      },
      {
        id: 'Q5',
        number: 5,
        points: 25,
        summary:
          'א) $V$ אוקלידי ממ"ס, $f:V\\to V$. (i) הגדירו $f$ אורתוגונלי; (ii) $f$ אורתוגונלי ⟺ ממפה בסיס אורתונורמלי לבסיס אורתונורמלי; ב) $A=\\begin{pmatrix}5&2&1\\\\-1&2&-1\\\\-1&-2&3\\end{pmatrix}$ עם $m_{e_1}=m_{e_2}=m_{e_3}$. (i) בסיס $\\mathbb{R}^3$ של ו"ע של $A$; (ii) $J$ ז\'ורדן; (iii) $P$ הפיכה: $J=P^{-1}AP$',
        subparts: [
          {
            id: 'א.i',
            type: 'proof_theorem',
            topic: 'orthogonal_operator',
            summary: 'הגדרת $f$ אורתוגונלי',
          },
          {
            id: 'א.ii',
            type: 'proof_theorem',
            topic: 'orthogonal_operator',
            summary: 'אורתוגונלי ⟺ שמירת בסיס אורתונורמלי',
          },
          {
            id: 'ב.i',
            type: 'compute',
            topic: 'diagonalization_compute',
            summary: 'בסיס $\\mathbb{R}^3$ של ו"ע של $A$',
          },
          { id: 'ב.ii', type: 'compute', topic: 'jordan_form', summary: "$J$ ז'ורדן" },
          {
            id: 'ב.iii',
            type: 'compute',
            topic: 'jordan_form',
            summary: '$P$ הפיכה: $J=P^{-1}AP$',
          },
        ],
        wording: {
          parts: [
            { id: 'א', text: 'יהיו $V$ מרחב אוקלידי ו-$f:V\\to V$ אופרטור לינארי.' },
            { id: 'א.i', text: 'הגדירו: $f$ אופרטור אורתוגונלי.' },
            {
              id: 'א.ii',
              text: 'הוכיחו כי $f$ אורתוגונלי אם ורק אם לכל $(u_1,\\dots,u_n)$ בסיס אורתונורמלי של $V$, $(fu_1,\\dots,fu_n)$ הינו בסיס אורתונורמלי של $V$.',
            },
            {
              id: 'ב',
              text: 'נתונה המטריצה $A=\\begin{bmatrix}5&2&1\\\\-1&2&-1\\\\-1&-2&3\\end{bmatrix}\\in M_3(\\mathbb{C})$. מתברר כי $m_{e_1}=m_{e_2}=m_{e_3}$, קרי שלושת הפולינומים המינימליים ביחס ל-$A$ של איברי הבסיס הסטנדרטי שווים.',
            },
            { id: 'ב.i', text: 'מצאו בסיס של $\\mathbb{R}^3$ שמורכב מוקטורים עצמיים של $A$.' },
            { id: 'ב.ii', text: "מצאו מטריצה $J$ בצורת ז'ורדן אשר דומה למטריצה $A$." },
            {
              id: 'ב.iii',
              text: 'מצאו מטריצה הפיכה $P\\in M_3(\\mathbb{C})$ כך שמתקיים $J=P^{-1}AP$.',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2019w_ב_I',
    source: '80135_2019_1_2_1',
    year: 2019,
    moed: 'ב',
    semester: 'winter',
    date: '01.03.19',
    lecturers: ['מר איתמר צביק'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 4,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'],
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        points: 25,
        summary:
          'א) $V$ ממ"ס, $f:V\\to V$, $\\lambda\\in F$, $m(X)$ הפ"מ ⟹ $\\lambda$ ע"ע ⟺ $\\lambda$ שורש $m$; ב) $A=\\begin{pmatrix}1&-1\\\\1&a\\end{pmatrix}$. (i) $a$ עם $O$ אורתוגונלית: $D=O^tAO$; (ii) $a$ עם $U$ אוניטרית: $D=U^*AU$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'minimal_polynomial',
            summary: '$\\lambda$ ע"ע ⟺ שורש $m_T$',
          },
          {
            id: 'ב.i',
            type: 'compute',
            topic: 'spectral_theorem_real',
            summary: '$a$ עבורו $D=O^tAO$',
          },
          {
            id: 'ב.ii',
            type: 'compute',
            topic: 'spectral_theorem_complex',
            summary: '$a$ עבורו $D=U^*AU$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב וקטורי ממימד סופי מעל שדה $\\mathbb{F}$ ו-$f:V\\to V$ אופרטור לינארי. יהיו $\\lambda\\in\\mathbb{F}$ ו-$m(X)\\in\\mathbb{F}[X]$ הפולינום המינימלי של $f$. הוכיחו כי $\\lambda$ ערך עצמי של $f$ אם ורק אם $\\lambda$ שורש של $m(X)$.',
            },
            {
              id: 'ב',
              text: 'תהי $A=\\begin{bmatrix}1&-1\\\\1&a\\end{bmatrix}\\in M_2(\\mathbb{R})$.',
            },
            {
              id: 'ב.i',
              text: 'מצאו את קבוצת המספרים $a\\in\\mathbb{R}$ עבורם קיימת מטריצה אורתוגונלית $O\\in M_2(\\mathbb{R})$ ומטריצה אלכסונית $D\\in M_2(\\mathbb{R})$ כך ש-$D=O^tAO$.',
            },
            {
              id: 'ב.ii',
              text: 'מצאו את קבוצת המספרים $a\\in\\mathbb{R}$ עבורם קיימת מטריצה אוניטרית $U\\in M_2(\\mathbb{C})$ ומטריצה אלכסונית $D\\in M_2(\\mathbb{C})$ כך ש-$D=U^*AU$.',
            },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        topics: ['projection_reflection'],
        points: 25,
        summary:
          'א) $V$ ממ"ס מעל $\\mathbb{F}$, $f:V\\to V$. (i) הגדירו: $f$ הטלה; (ii) $f^2=f$ ⟹ $f$ הטלה; ב) $A=\\begin{pmatrix}1&0&0\\\\0&4&-1\\\\0&1&2\\end{pmatrix}$. (i) $J$ ז\'ורדן; (ii) $P$ הפיכה: $J=P^{-1}AP$',
        subparts: [
          {
            id: 'א.i',
            type: 'proof_theorem',
            topic: 'projection_reflection',
            summary: 'הגדרת $f$ הטלה',
          },
          {
            id: 'א.ii',
            type: 'proof_short',
            topic: 'projection_reflection',
            summary: '$f^2=f$ ⟹ $f$ הטלה',
          },
          { id: 'ב.i', type: 'compute', topic: 'jordan_form', summary: "$J$ ז'ורדן" },
          { id: 'ב.ii', type: 'compute', topic: 'jordan_form', summary: '$P$: $J=P^{-1}AP$' },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב וקטורי ממימד סופי מעל שדה $\\mathbb{F}$ ו-$f:V\\to V$ אופרטור לינארי.',
            },
            { id: 'א.i', text: 'הגדירו: $f$ הינו הטלה.' },
            { id: 'א.ii', text: 'הוכיחו כי אם $f^2=f$ אזי $f$ הינו הטלה.' },
            {
              id: 'ב',
              text: 'תהי $A=\\begin{bmatrix}1&0&0\\\\0&4&-1\\\\0&1&2\\end{bmatrix}\\in M_3(\\mathbb{R})$.',
            },
            { id: 'ב.i', text: "מצאו מטריצה $J$ בצורת ז'ורדן אשר דומה למטריצה $A$." },
            {
              id: 'ב.ii',
              text: 'מצאו מטריצה הפיכה $P\\in M_3(\\mathbb{R})$ כך שמתקיים $J=P^{-1}AP$.',
            },
          ],
        },
      },
      {
        id: 'Q3',
        number: 3,
        topics: ['orthogonal_projection'],
        points: 25,
        summary:
          'א) $V$, $f:V\\to V$, $p,q$ זרים, $p(f)q(f)=0$ ⟹ $V=\\ker p(f)\\oplus\\ker q(f)$; ב) $V=M_2(\\mathbb{R})$ עם $\\langle A|B\\rangle=\\mathrm{tr}(A^tB)$. (i) נורמה של $\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}$; (ii) $d(\\begin{pmatrix}8&2\\\\2&8\\end{pmatrix},\\mathrm{Span}(\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}))$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'primary_decomposition',
            summary: '$V=\\ker p(f)\\oplus\\ker q(f)$',
          },
          { id: 'ב.i', type: 'compute', topic: 'norm_basics', summary: 'נורמה של מטריצה' },
          { id: 'ב.ii', type: 'compute', topic: 'orthogonal_projection', summary: 'מרחק מ-Span' },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב וקטורי ממימד סופי מעל שדה $\\mathbb{F}$ ו-$f:V\\to V$ אופרטור לינארי. יהיו $p,q\\in\\mathbb{F}[X]$ זרים זה לזה, קרי $\\gcd(p,q)=1$. הוכיחו כי אם $p(f)q(f)=0$ אז $V=\\ker p(f)\\oplus\\ker q(f)$.',
            },
            {
              id: 'ב',
              text: 'יהי $V=M_2(\\mathbb{R})$ עם המבנה של מרחב אוקלידי שמוגדר באמצעות המכפלה הפנימית $\\langle A\\mid B\\rangle:=\\mathrm{tr}(A^tB)$ לכל $A,B\\in M_2(\\mathbb{R})$.',
            },
            { id: 'ב.i', text: 'חשבו את הנורמה של $\\begin{bmatrix}1&1\\\\1&1\\end{bmatrix}$.' },
            {
              id: 'ב.ii',
              text: 'חשבו את המרחק $d\\left(\\begin{bmatrix}8&2\\\\2&8\\end{bmatrix},\\mathrm{Span}\\left(\\begin{bmatrix}1&1\\\\1&1\\end{bmatrix}\\right)\\right)$.',
            },
          ],
        },
      },
      {
        id: 'Q4',
        number: 4,
        points: 25,
        summary:
          'א) $V$, $f:V\\to V$, $(v_1,\\ldots,v_n)$ ו"ע לע"ע שונים $\\lambda_1,\\ldots,\\lambda_n$ ⟹ בת"ל; ב) $A=\\begin{pmatrix}1&1-i\\\\1+i&0\\end{pmatrix}$. $U$ אוניטרית, $D$: $D=U^*AU$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'eigenvectors_independent',
            summary: 'ו"ע לע"ע שונים בת"ל',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'spectral_theorem_complex',
            summary: '$U$ אוניטרית: $D=U^*AU$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב וקטורי ממימד סופי מעל שדה $\\mathbb{F}$ ו-$f:V\\to V$ אופרטור לינארי. תהי $(v_1,\\dots,v_n)$ סדרת וקטורים עצמיים של $f$ עם $(\\lambda_1,\\dots,\\lambda_n)$ סדרת ערכים עצמיים בהתאמה. הוכיחו כי אם כל הערכים העצמיים שונים זה מזה אז $(v_1,\\dots,v_n)$ סדרה בלתי תלויה לינארית.',
            },
            {
              id: 'ב',
              text: 'נתונה המטריצה $A=\\begin{bmatrix}1&1-i\\\\1+i&0\\end{bmatrix}\\in M_2(\\mathbb{C})$. מצאו מטריצה אוניטרית $U\\in M_2(\\mathbb{C})$ ומטריצה אלכסונית $D\\in M_2(\\mathbb{C})$ אשר מקיימות $D=U^*AU$.',
            },
          ],
        },
      },
      {
        id: 'Q5',
        number: 5,
        points: 25,
        summary:
          'א) $V$ מ"פ הרמיטי ממ"ס, $f:V\\to V$ ל"ל. (i) $\\sigma(f)\\neq\\emptyset$; (ii) $f^*=f$ ⟹ כל הע"ע ממשיים; ב) $f$ נילפוטנטי עם בסיס שרשראות $v_1\\mapsto v_2\\mapsto v_3\\mapsto0$, $v_4\\mapsto v_5\\mapsto v_6\\mapsto0$. (i) הגובה של $f$; (ii) בסיס שרשראות ל-$f^2$ מתוך $(v_1,\\ldots,v_6)$; (iii) מטריצת $f^2$ בבסיס זה',
        subparts: [
          {
            id: 'א.i',
            type: 'proof_theorem',
            topic: 'eigenvalue_definition',
            summary: '$V$ הרמיטי ⟹ $\\sigma(f)\\neq\\emptyset$',
          },
          {
            id: 'א.ii',
            type: 'proof_theorem',
            topic: 'self_adjoint',
            summary: '$f^*=f$ ⟹ ע"ע ממשי',
          },
          {
            id: 'ב.i',
            type: 'compute',
            topic: 'nilpotent_basic',
            summary: 'גובה של $f$ נילפוטנטי',
          },
          { id: 'ב.ii', type: 'compute', topic: 'jordan_chain', summary: 'בסיס שרשרות ל-$f^2$' },
          { id: 'ב.iii', type: 'compute', topic: 'jordan_form', summary: 'מטריצת $f^2$ בבסיס' },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $V$ מרחב הרמיטי (מרחב מכפלה פנימית ממימד סופי מעל $\\mathbb{C}$) ו-$f:V\\to V$ אופרטור לינארי.',
            },
            {
              id: 'א.i',
              text: 'הוכיחו כי $\\sigma(f)\\ne\\emptyset$, קרי ל-$f$ יש ערך עצמי ב-$\\mathbb{C}$.',
            },
            { id: 'א.ii', text: 'הוכיחו כי אם $f^*=f$ אז כל הערכים העצמיים של $f$ הם ממשיים.' },
            {
              id: 'ב',
              text: 'יהיו $V$ מרחב וקטורי ממימד סופי מעל שדה $\\mathbb{F}$ ו-$f:V\\to V$ אופרטור נילפוטנטי. נתון כי הסדרה $(v_1,v_2,v_3,v_4,v_5,v_6)$ הינה בסיס שרשראות של $f$: $v_1\\mapsto v_2\\mapsto v_3\\mapsto0$, $v_4\\mapsto v_5\\mapsto v_6\\mapsto0$',
            },
            { id: 'ב.i', text: 'מהו הגובה של האופרטור $f$?' },
            {
              id: 'ב.ii',
              text: 'צרו בסיס שרשראות לאופרטור $f^2$ באמצעות הסדרה $(v_1,v_2,v_3,v_4,v_5,v_6)$.',
            },
            {
              id: 'ב.iii',
              text: 'מצאו את המטריצה המייצגת את האופרטור $f^2$ בבסיס שמצאתם בסעיף הקודם.',
            },
          ],
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2019 (תשע"ט) — spring
  // ════════════════════════════════════════════════════════════════
  {
    code: '2019s_א_I',
    source: '80135_2019_2_1_1',
    year: 2019,
    moed: 'א',
    semester: 'spring',
    date: '17.07.19',
    lecturers: ['ד"ר קלואי פרין', "פרופ' ערן נבו", 'ד"ר איב גודין'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 4,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'],
        note: "כל שאלה שני סעיפים שווי משקל בערכן 12.5 נק'",
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        topics: ['matrix_similarity'],
        points: 25,
        summary:
          'א) $V$ ממ"פ מעל $\\mathbb{C}$: נסחו והוכיחו את אי-שוויון קושי-שוורץ; ב) $A=\\begin{pmatrix}7&-4&0&0\\\\9&-5&0&0\\\\-5&3&1&0\\\\-10&6&0&1\\end{pmatrix}, B=\\begin{pmatrix}-7&-5&0&8\\\\4&3&0&-4\\\\1&0&1&-1\\\\-6&-4&0&7\\end{pmatrix}\\in M_4(\\mathbb{C})$. האם $A,B$ דומות?',
        subparts: [
          {
            id: 'א',
            points: 12.5,
            type: 'proof_theorem',
            topic: 'cauchy_schwarz',
            summary: 'נסחו והוכיחו את אי-שוויון קושי-שוורץ',
          },
          {
            id: 'ב',
            points: 12.5,
            type: 'compute',
            topic: 'jordan_form',
            summary: 'האם $A,B$ דומות?',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $V$ מרחב מכפלה פנימית מעל $\\mathbb{C}$. נסחו והוכיחו את אי-שוויון קושי שוורץ.',
            },
            {
              id: 'ב',
              text: 'נתונות שתי המטריצות $A=\\begin{bmatrix}7&-4&0&0\\\\9&-5&0&0\\\\-5&3&1&0\\\\-10&6&0&1\\end{bmatrix}$ ו-$B=\\begin{bmatrix}-7&-5&0&8\\\\4&3&0&-4\\\\1&0&1&-1\\\\-6&-4&0&7\\end{bmatrix}$ ב-$M_4(\\mathbb{C})$. האם $A$ ו-$B$ דומות? נמקו!',
            },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        points: 25,
        summary:
          'א) $V$ ממ"פ (לאו דווקא ממ"ס), $T,S:V\\to V$. (i) $\\langle u,Tv\\rangle=\\langle u,Sv\\rangle$ לכל $u,v$ ⟹ $T=S$; (ii) $(S\\circ T)^*=T^*\\circ S^*$; ב) $A=\\begin{pmatrix}0&-1&-1\\\\-1&2&1\\\\-1&1&2\\end{pmatrix}, B=\\begin{pmatrix}1&-1&3\\\\-1&-2&2\\\\3&2&-6\\end{pmatrix}$. האם חופפות מעל $\\mathbb{R}$? מעל $\\mathbb{C}$?',
        subparts: [
          {
            id: 'א.i',
            type: 'proof_short',
            topic: 'adjoint_operator',
            summary: 'שוויון פנימי בכל $u,v$ ⟹ $T=S$',
          },
          {
            id: 'א.ii',
            type: 'proof_short',
            topic: 'adjoint_operator',
            summary: '$(S\\circ T)^*=T^*\\circ S^*$',
          },
          {
            id: 'ב.i',
            type: 'compute',
            topic: 'sylvester_inertia',
            summary: '$A,B$ חופפות מעל $\\mathbb{R}$?',
          },
          {
            id: 'ב.ii',
            type: 'compute',
            topic: 'sylvester_inertia',
            summary: '$A,B$ חופפות מעל $\\mathbb{C}$?',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $V$ מרחב מכפלה פנימית לאו דווקא ממימד סופי. יהיו $T,S:V\\to V$ שני אופרטורים לינאריים.',
            },
            {
              id: 'א.i',
              text: 'נניח שלכל $u,v\\in V$ מתקיים $\\langle u,Tv\\rangle=\\langle u,Sv\\rangle$. הוכיחו כי $T=S$.',
            },
            { id: 'א.ii', text: 'הוכיחו: $(S\\circ T)^*=T^*\\circ S^*$.' },
            {
              id: 'ב',
              text: 'נתונות שתי המטריצות $A=\\begin{bmatrix}0&-1&-1\\\\-1&2&1\\\\-1&1&2\\end{bmatrix}$ ו-$B=\\begin{bmatrix}1&-1&3\\\\-1&-2&2\\\\3&2&-6\\end{bmatrix}$.',
            },
            { id: 'ב.i', text: 'האם $A$ ו-$B$ חופפות על $\\mathbb{R}$?' },
            { id: 'ב.ii', text: 'האם $A$ ו-$B$ חופפות על $\\mathbb{C}$?' },
          ],
        },
      },
      {
        id: 'Q3',
        number: 3,
        points: 25,
        summary:
          'א) $V$ ממ"ס, $T:V\\to V$, $P=QR$ עם $\\gcd(Q,R)=1$, $P(T)=0$ ⟹ $V=\\ker Q(T)\\oplus\\ker R(T)$; ב) $q(x,y,z,w)=x^2+y^2-z^2$ על $\\mathbb{R}^4$, $g$ התבנית הסימטרית המתאימה. (i) שני וקטורים בת"ל, כל אחד ניצב לעצמו ואינו בגרעין; (ii) מימד ה-Span של כל הווקטורים הניצבים לעצמם שאינם בגרעין',
        subparts: [
          {
            id: 'א',
            points: 12.5,
            type: 'proof_theorem',
            topic: 'primary_decomposition',
            summary: '$V=\\ker Q(T)\\oplus\\ker R(T)$',
          },
          { id: 'ב.i', type: 'compute', topic: 'bilinear_form', summary: 'ו"ע ניצבים לעצמם' },
          { id: 'ב.ii', type: 'compute', topic: 'bilinear_form', summary: 'מימד ה-Span' },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $V$ מרחב וקטורי מעל שדה $\\mathbb{F}$ ו-$T:V\\to V$ אופרטור לינארי. יהיו $P,Q,R\\in\\mathbb{F}[X]$ כך ש-$P=Q\\cdot R$ ו-$\\gcd(Q,R)=1$. הוכיחו: אם $P(T)=0$ אז $V=\\ker Q(T)\\oplus\\ker R(T)$.',
            },
            {
              id: 'ב',
              text: 'התבנית הריבועית $q:\\mathbb{R}^4\\to\\mathbb{R}$ נתונה על ידי $q\\left(\\begin{bmatrix}x\\\\y\\\\z\\\\w\\end{bmatrix}\\right)=x^2+y^2-z^2$. תהי $g:\\mathbb{R}^4\\times\\mathbb{R}^4\\to\\mathbb{R}$ התבנית הבילינארית הסימטרית המתאימה ל-$q$.',
            },
            {
              id: 'ב.i',
              text: 'מצאו שני וקטורים בת"ל שכל אחד מהם ניצב לעצמו ואף אחד מהם איננו בגרעין של $g$.',
            },
            {
              id: 'ב.ii',
              text: 'מהו המימד של ה-Span של כל הוקטורים שניצבים לעצמם וגם אינם בגרעין של $g$? נמקו!',
            },
          ],
        },
      },
      {
        id: 'Q4',
        number: 4,
        points: 25,
        summary:
          'א) (i) הגדירו פ"מ של $T$; (ii) הפ"מ מחלק כל פולינום שמאפס את $T$; ב) $\\mathbb{R}^4$ עם מ"פ סטנ\', $v_1=(1,2,-2,0), v_2=(-1,2,0,0), v_3=(1,0,-1,1)$. (i) בסיס אורתונורמלי $(b_1,b_2,b_3)$ של $\\mathrm{sp}(v_1,v_2,v_3)$ עם $\\mathrm{sp}(b_1)=\\mathrm{sp}(v_1)$, $\\mathrm{sp}(b_1,b_2)=\\mathrm{sp}(v_1,v_2)$; (ii) השלימו ל-$(b_1,b_2,b_3,b_4)$',
        subparts: [
          { id: 'א.i', type: 'proof_theorem', topic: 'minimal_polynomial', summary: 'הגדרת פ"מ' },
          {
            id: 'א.ii',
            type: 'proof_theorem',
            topic: 'minimal_polynomial',
            summary: '$m_T|q$ עבור $q(T)=0$',
          },
          {
            id: 'ב.i',
            type: 'compute',
            topic: 'gram_schmidt',
            summary: '$b_1,b_2,b_3$ אורתונורמלי',
          },
          {
            id: 'ב.ii',
            type: 'compute',
            topic: 'gram_schmidt',
            summary: 'השלמה לבסיס אורתונורמלי של $\\mathbb{R}^4$',
          },
        ],
        wording: {
          parts: [
            { id: 'א', text: 'יהי $V$ מרחב וקטורי ממימד סופי ויהי $T:V\\to V$ אופרטור לינארי.' },
            { id: 'א.i', text: 'הגדירו את המושג פולינום מינימלי של $T$.' },
            { id: 'א.ii', text: 'הראו שהפולינום המינימלי של $T$ מחלק כל פולינום שמאפס את $T$.' },
            {
              id: 'ב',
              text: 'ב-$\\mathbb{R}^4$ המצויד עם המכפלה הסקלרית נתונים הווקטורים $v_1=\\begin{bmatrix}1\\\\2\\\\-2\\\\0\\end{bmatrix},v_2=\\begin{bmatrix}-1\\\\2\\\\0\\\\0\\end{bmatrix},v_3=\\begin{bmatrix}1\\\\0\\\\-1\\\\1\\end{bmatrix}$.',
            },
            {
              id: 'ב.i',
              text: 'מצאו ל-$\\mathrm{sp}(v_1,v_2,v_3)$ בסיס אורתונורמלי $(b_1,b_2,b_3)$ כך ש-$\\mathrm{sp}(b_1)=\\mathrm{sp}(v_1)$ ו-$\\mathrm{sp}(b_1,b_2)=\\mathrm{sp}(v_1,v_2)$.',
            },
            {
              id: 'ב.ii',
              text: 'השלימו את $(b_1,b_2,b_3)$ לבסיס אורתונורמלי $(b_1,b_2,b_3,b_4)$ של $\\mathbb{R}^4$.',
            },
          ],
        },
      },
      {
        id: 'Q5',
        number: 5,
        topics: ['diagonalization'],
        points: 25,
        summary:
          'א) $T:V\\to V$, $v_1,\\ldots,v_k$ ו"ע לע"ע שונים זה מזה ⟹ בת"ל; ב) $A=\\begin{pmatrix}0&2&2\\\\2&1&2\\\\2&1&0\\end{pmatrix}\\in M_3(\\mathbb{F}_3)$. האם $A$ לכסינה?',
        subparts: [
          {
            id: 'א',
            points: 12.5,
            type: 'proof_theorem',
            topic: 'eigenvectors_independent',
            summary: 'ו"ע לע"ע שונים בת"ל',
          },
          {
            id: 'ב',
            points: 12.5,
            type: 'compute',
            topic: 'diagonalization',
            summary: '$A$ לכסינה ב-$\\mathbb{F}_3$?',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $V$ מרחב וקטורי מעל שדה $\\mathbb{F}$ ו-$T:V\\to V$ אופרטור לינארי. יהי $k\\in\\mathbb{N}$ ו-$\\{v_1,\\dots,v_k\\}\\subseteq V$ כך ש-$v_i$ וקטור עצמי של $T$ המתאים לערך העצמי $\\lambda_i$. הוכיחו: אם $\\lambda_i\\ne\\lambda_j$ עבור כל $1\\leqslant i\\ne j\\leqslant k$ אזי $\\{v_1,\\dots,v_k\\}$ בלתי תלויה לינארית.',
            },
            {
              id: 'ב',
              text: 'נתונה $A=\\begin{bmatrix}0&2&2\\\\2&1&2\\\\2&1&0\\end{bmatrix}\\in M_3(\\mathbb{F}_3)$ ($\\mathbb{F}_3$ הוא השדה עם 3 איברים). האם $A$ לכסינה? נמקו!',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2019s_ב_I',
    source: '80135_2019_2_2_1',
    year: 2019,
    moed: 'ב',
    semester: 'spring',
    date: '20.08.19',
    lecturers: ['ד"ר קלואי פרין', "פרופ' ערן נבו", 'ד"ר איב גודין'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 4,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'],
        note: "כל שאלה שני סעיפים שווי משקל בערכן 12.5 נק'",
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        topics: ['matrix_similarity'],
        points: 25,
        summary:
          'א) $(V,\\langle\\cdot,\\cdot\\rangle)$ ממ"פ מעל $\\mathbb{C}$ (לאו דווקא ממ"ס). נסחו והוכיחו את אי-שוויון המשולש, כולל מתי יש שוויון; ב) תנו דוגמה ל-$A,B\\in M_n(\\mathbb{C})$ עם אותו פולינום אופייני, אותו פולינום מינימלי ואותו ריבוי גאומטרי לכל ע"ע, שאינן דומות',
        subparts: [
          {
            id: 'א',
            points: 12.5,
            type: 'proof_theorem',
            topic: 'norm_basics',
            summary: 'אי-שוויון משולש + תנאי שוויון',
          },
          {
            id: 'ב',
            points: 12.5,
            type: 'compute',
            topic: 'jordan_form',
            summary: '$A,B$: זהים בכל סטטיסטיקה אך לא דומות',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $(V,\\langle\\cdot,\\cdot\\rangle)$ ממ"פ מעל $\\mathbb{C}$ (לאו דווקא ממימד סופי). נסחו והוכיחו את אי-שוויון המשולש, כולל מתי יש שוויון.',
            },
            {
              id: 'ב',
              text: 'תנו דוגמה ל-$A,B\\in M_{n\\times n}(\\mathbb{C})$ בעלות אותו פולינום אופייני, אותו פולינום מינימלי ואותו ריבוי גיאומטרי לכל ערך עצמי, כך ש-$A$ ו-$B$ אינן דומות מעל $\\mathbb{C}$.',
            },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        topics: ['sylvester_inertia'],
        points: 25,
        summary:
          'א) $V$ ממ"פ ממ"ס מעל $\\mathbb{C}$, $T:V\\to V$. (i) הגדירו $T$ צמוד לעצמו; (ii) ע"ע של $T$ צמוד לעצמו ממשיים; (iii) ו"ע לע"ע שונים ניצבים; ב) $A=\\begin{pmatrix}0&2&1&1\\\\2&0&1&-1\\\\1&1&0&0\\\\1&-1&0&-1\\end{pmatrix}, B=\\begin{pmatrix}-1&0&-1&-1\\\\0&0&0&-1\\\\-1&0&-1&-2\\\\-1&-1&-2&-2\\end{pmatrix}$. האם חופפות מעל $\\mathbb{R}$?',
        subparts: [
          {
            id: 'א.i',
            type: 'proof_theorem',
            topic: 'self_adjoint',
            summary: 'הגדירו $T$ צמוד לעצמו',
          },
          {
            id: 'א.ii',
            type: 'proof_theorem',
            topic: 'self_adjoint',
            summary: 'ע"ע של $T^*=T$ ממשיים',
          },
          {
            id: 'א.iii',
            type: 'proof_theorem',
            topic: 'self_adjoint',
            summary: 'ו"ע לע"ע שונים ניצבים',
          },
          {
            id: 'ב',
            points: 12.5,
            type: 'compute',
            topic: 'sylvester_inertia',
            summary: '$A,B$ חופפות מעל $\\mathbb{R}$?',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א.i',
              text: 'יהי $(V,\\langle\\cdot,\\cdot\\rangle)$ ממ"פ ממימד סופי מעל $\\mathbb{C}$ ויהי $T:V\\to V$ אופרטור לינארי. הגדירו: $T$ צמוד לעצמו.',
            },
            { id: 'א.ii', text: 'הוכיחו שהערכים העצמיים של אופרטור צמוד לעצמו הם ממשיים.' },
            {
              id: 'א.iii',
              text: 'הוכיחו: וקטורים עצמיים המתאימים לערכים עצמיים שונים של אופרטור צמוד לעצמו ניצבים זה לזה.',
            },
            {
              id: 'ב',
              text: 'האם שתי המטריצות $A=\\begin{bmatrix}0&2&1&1\\\\2&0&1&-1\\\\1&1&0&0\\\\1&-1&0&-1\\end{bmatrix}$ ו-$B=\\begin{bmatrix}-1&0&-1&-1\\\\0&0&0&-1\\\\-1&0&-1&-2\\\\-1&-1&-2&-2\\end{bmatrix}$ ב-$M_{4\\times4}(\\mathbb{R})$ חופפות מעל $\\mathbb{R}$?',
            },
          ],
        },
      },
      {
        id: 'Q3',
        number: 3,
        points: 25,
        summary:
          'א) $\\mathbb{F}$ שדה, $P=a_0+\\ldots+a_{n-1}X^{n-1}+X^n$. $A$ המטריצה המלווה של $P$. הוכיחו $P(A)=O_n$ ו-$Q(A)\\neq O_n$ לכל $0\\leq\\deg Q<n$; ב) $V$ ממ"ס מעל $F$, $\\mathrm{char}(F)\\neq 2$, $g$ ביליניארית סימטרית. האם קיים בסיס $B$ אורתוגונלי ביחס ל-$g$ המכיל וקטור $b_i$ ניצב לעצמו שאינו בגרעין?',
        subparts: [
          {
            id: 'א',
            points: 12.5,
            type: 'proof_short',
            topic: 'char_polynomial',
            summary: 'מטריצה מלווה: $P(A)=0$ ואין מאפס ממעלה $<n$',
          },
          {
            id: 'ב',
            points: 12.5,
            type: 'counterexample',
            topic: 'bilinear_form',
            summary: 'בסיס אורתוגונלי עם וקטור איזוטרופי לא בגרעין?',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $\\mathbb{F}$ שדה, $n\\in\\mathbb{N}$ ו-$P=a_0+a_1X+\\dots+a_{n-1}X^{n-1}+X^n\\in\\mathbb{F}[X]$. תהי $A=\\begin{bmatrix}0&0&\\cdots&0&-a_0\\\\1&0&\\cdots&0&-a_1\\\\0&1&\\cdots&0&-a_2\\\\\\vdots&\\vdots&\\ddots&\\vdots&\\vdots\\\\0&0&\\cdots&1&-a_{n-1}\\end{bmatrix}\\in M_{n\\times n}(\\mathbb{F})$ המטריצה המלווה של $P$. הוכיחו ש-$P(A)=O_n$ וש-$Q(A)\\ne O_n$ עבור כל פולינום $Q\\in\\mathbb{F}[X]$ עם $0\\leqslant\\deg(Q)<n$.',
            },
            {
              id: 'ב',
              text: 'יהי $V$ מרחב וקטורי מעל שדה $\\mathbb{F}$, כאשר $\\mathrm{char}(\\mathbb{F})\\ne2$. תהי $g:V\\times V\\to\\mathbb{F}$ תבנית בילינארית על $V$. האם קיים בסיס $B$ של $V$ כך ש-$B$ אורתוגונלי ביחס ל-$g$ ומכיל וקטור $b_i$ שניצב לעצמו ואיננו בגרעין של $g$?',
            },
          ],
        },
      },
      {
        id: 'Q4',
        number: 4,
        points: 25,
        summary:
          'א) $V$ ממ"פ פנימית, $W\\subseteq V$. (i) הגדירו $v_W$ הטלה אורתוגונלית; (ii) $\\|v-v_W\\|\\leq\\|v-w\\|$ לכל $w\\in W$; ב) (i) $P(1)=0,P(-2)=5$ ⟹ $\\gcd(P,X^2+X-2)=X-1$; (ii) $T(P)=$ שארית $P/S$ — לינארי?',
        subparts: [
          {
            id: 'א.i',
            type: 'proof_theorem',
            topic: 'orthogonal_projection',
            summary: 'הגדרת $v_W$',
          },
          {
            id: 'א.ii',
            type: 'proof_theorem',
            topic: 'orthogonal_projection',
            summary: '$\\|v-v_W\\|\\leq\\|v-w\\|$',
          },
          {
            id: 'ב.i',
            type: 'counterexample',
            topic: 'primary_decomposition',
            summary: '$P(1)=0$, $P(-2)=5$ ⟹ $\\gcd(P,X^2+X-2)=X-1$',
          },
          {
            id: 'ב.ii',
            type: 'counterexample',
            topic: 'minimal_polynomial',
            summary: '$T(P)=$ השארית של $P$ בחלוקה ב-$S$ — העתקה לינארית?',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $V$ ממ"פ מעל שדה $\\mathbb{F}$ (לאו דווקא ממימד סופי) ויהי $W$ תת-מרחב של $V$.',
            },
            { id: 'א.i', text: 'יהי $v\\in V$. הגדירו: $v_W$ הטלה אורתוגונלית של $v$ על $W$.' },
            {
              id: 'א.ii',
              text: 'הוכיחו שאם $v_W$ הטלה אורתוגונלית של $v$ על $W$ אזי לכל $w\\in W$ מתקיים $\\|v-v_W\\|\\leqslant\\|v-w\\|$.',
            },
            { id: 'ב', text: 'הוכיחו או הפריכו את הטענות הבאות (אין קשר לוגי בין סעיפים):' },
            {
              id: 'ב.i',
              text: 'נתון פולינום $P\\in\\mathbb{R}[X]$ שמקיים $P(1)=0$ ו-$P(-2)=5$. אזי $\\gcd(P,X^2+X-2)=X-1$.',
            },
            {
              id: 'ב.ii',
              text: 'יהי $\\mathbb{F}$ שדה ויהי $S\\in\\mathbb{F}[X]$ פולינום נתון. אזי הפונקציה $T:\\mathbb{F}[X]\\to\\mathbb{F}[X]$ המתאימה לכל פולינום $P$ את השארית של החילוק האוקלידי של $P$ ב-$S$ היא העתקה לינארית.',
            },
          ],
        },
      },
      {
        id: 'Q5',
        number: 5,
        topics: ['diagonalization'],
        points: 25,
        summary:
          'א) $V$ ממ"ס, $U_1,\\ldots,U_k$ ת"מ שונים מ-$\\{0\\}$, $U=U_1+\\ldots+U_k$. (i) הגדירו: $(U_1,\\ldots,U_k)$ בת"ל; (ii) אם אינם בת"ל ⟹ $\\dim U<\\dim U_1+\\ldots+\\dim U_k$; ב) $A=\\begin{pmatrix}3&0&0\\\\1&1&3\\\\2&1&4\\end{pmatrix}\\in M_3(\\mathbb{F}_5)$. האם לכסינה?',
        subparts: [
          {
            id: 'א.i',
            type: 'proof_theorem',
            topic: 'primary_decomposition',
            summary: 'הגדרת תתי-מרחב ל"י',
          },
          {
            id: 'א.ii',
            type: 'proof_theorem',
            topic: 'primary_decomposition',
            summary: 'אינם בת"ל ⟹ $\\dim U<\\sum\\dim U_i$',
          },
          {
            id: 'ב',
            points: 12.5,
            type: 'compute',
            topic: 'diagonalization',
            summary: '$A$ לכסינה ב-$\\mathbb{F}_5$?',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $V$ מרחב וקטורי ממימד סופי ויהיו $U_1,\\dots,U_k$ תת-מרחבים שונים מ-$\\{\\vec0\\}$ של $V$. נסמן $U=U_1+\\dots+U_k$.',
            },
            {
              id: 'א.i',
              text: 'הגדירו: המשפחה של תת-מרחבים $(U_1,\\dots,U_k)$ בלתי תלויה לינארית.',
            },
            {
              id: 'א.ii',
              text: 'הוכיחו: אם $U_1,\\dots,U_k$ אינם בלתי תלויים לינארית אז $\\dim U<\\dim U_1+\\dots+\\dim U_k$. (זהו חלק ממשפט של ההרצאה. אסור כמובן להשתמש באותו המשפט.)',
            },
            {
              id: 'ב',
              text: 'נתונה $A=\\begin{bmatrix}3&0&0\\\\1&1&3\\\\2&1&4\\end{bmatrix}\\in M_{3\\times3}(\\mathbb{F}_5)$ ($\\mathbb{F}_5$ הוא השדה עם 5 איברים). האם $A$ לכסינה? נמקו!',
            },
          ],
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2020 (תש"ף) — Moed A only (COVID)
  // ════════════════════════════════════════════════════════════════
  {
    code: '2020w_א_I',
    source: '80135_2020_1_1_1',
    year: 2020,
    moed: 'א',
    semester: 'winter',
    date: '16.02.20',
    lecturers: ['ד"ר קלואי פרין'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 4,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'],
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        points: 25,
        summary:
          'א) (i) $P(a)=0$ ⟺ $X-a|P$; (ii) $\\deg P=n$ ⟹ לכל היותר $n$ שורשים; ב) $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$. חשבו $A^{2020}$',
        subparts: [
          {
            id: 'א.i',
            type: 'proof_short',
            topic: 'char_polynomial',
            summary: '$P(a)=0$ ⟺ $X-a|P$',
          },
          {
            id: 'א.ii',
            type: 'proof_short',
            topic: 'char_polynomial',
            summary: '$\\deg P=n$ ⟹ $\\leq n$ שורשים',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'diagonalization_compute',
            summary: 'חשבו $A^{2020}$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $\\mathbb{F}$ שדה, יהי $P\\in\\mathbb{F}[X]$ פולינום ויהי $a\\in\\mathbb{F}$.',
            },
            { id: 'א.i', text: 'הוכיחו: $P(a)=0$ אם ורק אם $X-a$ מחלק את $P$.' },
            { id: 'א.ii', text: 'הוכיחו: אם $\\deg P=n$ אז ל-$P$ יש לכל היותר $n$ שורשים שונים.' },
            {
              id: 'ב',
              text: 'נתונה המטריצה $A=\\begin{bmatrix}2&1\\\\1&2\\end{bmatrix}\\in M_{2\\times2}(\\mathbb{R})$. חשבו את $A^{2020}$.',
            },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        points: 25,
        summary:
          'א) $T:\\mathbb{R}^2\\to\\mathbb{R}^2$ עם ע"ע $\\lambda\\neq\\mu$, $0\\neq v$ ⟹ מתקיים בדיוק אחד: $v\\in V_\\mu$, או $(T-\\mu\\,\\mathrm{id})v\\in V_\\lambda$; ב) ב-$\\mathbb{C}^3$ עם המ"פ הסטנ\', $u_1=(1,i,-1)^t, u_2=(0,2,-i)^t$: בסיס אורתונורמלי ל-$\\mathrm{span}\\{u_1,u_2\\}$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'eigenvalue_definition',
            summary: '$v\\in V_\\mu$ או $(T-\\mu I)v\\in V_\\lambda$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'gram_schmidt',
            summary: 'בסיס אורתונורמלי לתת-Span ב-$\\mathbb{C}^3$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $T:\\mathbb{R}^2\\longrightarrow\\mathbb{R}^2$ אופרטור לינארי כך שהערכים העצמיים שלו הם $\\lambda,\\mu$ ו-$\\lambda\\ne\\mu$. יהי $0\\ne v\\in\\mathbb{R}^2$. הוכיחו כי מתקיים אחד מהשניים הבאים: $v$ הוא וקטור עצמי השייך לערך עצמי $\\mu$; $(T-\\mu\\,\\mathrm{id})(v)$ הוא וקטור עצמי השייך לערך עצמי $\\lambda$.',
            },
            {
              id: 'ב',
              text: 'במרחב $\\mathbb{C}^3$ עם המכפלה הפנימית הסטנדרטית נתונים הוקטורים $u_1=\\begin{bmatrix}1\\\\i\\\\-1\\end{bmatrix},u_2=\\begin{bmatrix}0\\\\2\\\\-i\\end{bmatrix}$. מצאו בסיס אורתונורמלי לתת-מרחב $\\mathrm{span}\\{u_1,u_2\\}$.',
            },
          ],
        },
      },
      {
        id: 'Q3',
        number: 3,
        points: 25,
        summary:
          'א) $V$ ממ"פ ממ"ס מעל $\\mathbb{C}$, $T,U:V\\to V$ עם $U$ אוניטרי, $T$ צמוד ⟹ $UT$ נורמלי ⟺ $UT^2=T^2U$; ב) $V=M_2(\\mathbb{R})$, $g(A,B)=\\mathrm{tr}(AB)$ — סימטרית, מטריצה ב-בסיס סטנ\'',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'normal_operator',
            summary: '$UT$ נורמלי ⟺ $UT^2=T^2U$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'bilinear_form',
            summary: 'מטריצת $g(A,B)=\\mathrm{tr}(AB)$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $V$ מרחב מכפלה פנימית ממימד סופי מעל $\\mathbb{C}$. יהיו $T,U:V\\to V$ אופרטורים לינאריים כך ש-$U$ אוניטרי ו-$T$ צמוד לעצמו. הוכיחו: $UT$ נורמלי אם ורק אם $UT^2=T^2U$.',
            },
            {
              id: 'ב',
              text: 'יהי $V=M_{2\\times2}(\\mathbb{R})$. נגדיר פונקציה $g:V\\times V\\to\\mathbb{R}$ על ידי $g(A,B)=\\mathrm{trace}(AB)$ כאשר trace של מטריצה הוא סכום איברי האלכסון. הראו כי $g$ תבנית בילינארית סימטרית ומצאו את המטריצה המייצגת את $g$, בבסיס הסטנדרטי של $V$ (כלומר בבסיס הסדור $M_1=\\begin{bmatrix}1&0\\\\0&0\\end{bmatrix},M_2=\\begin{bmatrix}0&1\\\\0&0\\end{bmatrix},M_3=\\begin{bmatrix}0&0\\\\1&0\\end{bmatrix},M_4=\\begin{bmatrix}0&0\\\\0&1\\end{bmatrix}$).',
            },
          ],
        },
      },
      {
        id: 'Q4',
        number: 4,
        points: 25,
        summary:
          'א) $V$ ממ"פ ממ"ס מעל $\\mathbb{C}$, $T$ נורמלי ונילפוטנטי. (i) $\\lambda$ ע"ע ⟹ $\\lambda=0$; (ii) $T=0$; ב) $\\mathbb{R}^n$ סטנ\', $0\\neq u$, $M=uu^t$. (i) $\\ker M=\\{u\\}^\\perp$; (ii) $u$ ו"ע של $M$; (iii) פ"א של $M$',
        subparts: [
          {
            id: 'א.i',
            type: 'proof_short',
            topic: 'normal_operator',
            summary: '$T$ נורמלי ונילפוטנטי, $\\lambda$ ע"ע ⟹ $\\lambda=0$',
          },
          {
            id: 'א.ii',
            type: 'proof_short',
            topic: 'normal_operator',
            summary: '$T$ נורמלי ונילפוטנטי ⟹ $T=0$',
          },
          {
            id: 'ב.i',
            type: 'proof_short',
            topic: 'orthogonal_complement',
            summary: '$\\ker M=\\{u\\}^\\perp$',
          },
          {
            id: 'ב.ii',
            type: 'proof_short',
            topic: 'eigenvalue_definition',
            summary: '$u$ ו"ע של $M$',
          },
          {
            id: 'ב.iii',
            type: 'compute',
            topic: 'char_polynomial',
            summary: 'פ"א של $M=uu^t$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $V$ מרחב מכפלה פנימית ממימד סופי מעל $\\mathbb{C}$. יהי $T:V\\to V$ אופרטור לינארי נורמלי ונילפוטנטי.',
            },
            { id: 'א.i', text: 'הוכיחו: אם $\\lambda$ ערך עצמי של $T$, אז $\\lambda=0$.' },
            { id: 'א.ii', text: 'הוכיחו: $T=0$.' },
            {
              id: 'ב',
              text: 'יהי $V=\\mathbb{R}^n$ עם המכפלה הפנימית הסטנדרטית ויהי $0\\ne u=\\begin{bmatrix}u_1\\\\\\vdots\\\\u_n\\end{bmatrix}\\in V$. נגדיר $M=uu^t\\in M_{n\\times n}(\\mathbb{R})$.',
            },
            { id: 'ב.i', text: 'הראו כי $\\ker M=\\{u\\}^{\\perp}$.' },
            { id: 'ב.ii', text: 'הראו כי $u$ הוא וקטור עצמי של $M$.' },
            { id: 'ב.iii', text: 'מצאו את הפולינום האופייני של $M$.' },
          ],
        },
      },
      {
        id: 'Q5',
        number: 5,
        topics: ['projection_reflection', 'diagonalization'],
        points: 25,
        summary:
          'א) $V$ ממ"פ ממ"ס מעל $\\mathbb{F}$, $T$ צמוד לעצמו. (i) ע"ע ב-$\\mathbb{R}$; (ii) ו"ע לע"ע שונים — אורתוגונליים; ב) $A\\in M_n(\\mathbb{F}_2)$. $A$ לכסינה ⟺ $A$ הטלה',
        subparts: [
          {
            id: 'א.i',
            type: 'proof_theorem',
            topic: 'self_adjoint',
            summary: 'ע"ע של $T^*=T$ ב-$\\mathbb{R}$',
          },
          {
            id: 'א.ii',
            type: 'proof_theorem',
            topic: 'self_adjoint',
            summary: 'ו"ע לע"ע שונים — אורתוגונליים',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'projection_reflection',
            summary: '$A\\in M_n(\\mathbb{F}_2)$ לכסינה ⟺ הטלה',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $V$ מרחב מכפלה פנימית מעל $\\mathbb{F}=\\mathbb{R}\\text{ or }\\mathbb{C}$ ממימד סופי ויהי $T:V\\to V$ אופרטור לינארי צמוד לעצמו.',
            },
            { id: 'א.i', text: 'הראו כי הערכים העצמיים של $T$ הם ממשיים.' },
            {
              id: 'א.ii',
              text: 'הראו כי וקטורים עצמיים של $T$ המתאימים לערכים עצמיים שונים הם ניצבים.',
            },
            {
              id: 'ב',
              text: 'תהי $A\\in M_{n\\times n}(\\mathbb{F}_2)$ כאשר $\\mathbb{F}_2$ הוא השדה עם שני איברים. הוכיחו: $A$ ניתנת ללכסון אם ורק אם $A$ מייצגת הטלה (הכוונה היא ל"הטלה במקביל").',
            },
          ],
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2021 (תשפ"א) — Moed B, unusual format: two separate parts
  // ════════════════════════════════════════════════════════════════
  {
    code: '2021w_ב_I',
    source: '80135_2021_1_2_1',
    year: 2021,
    moed: 'ב',
    semester: 'winter',
    date: '09.03.21',
    lecturers: ["פרופ' יעקב ורשבסקי"],
    duration_hours: 2,
    total_points: 102,
    verified: true,
    parts: [
      {
        name: 'חלק 1',
        points: 51,
        choose: 3,
        from: ['Q1', 'Q2', 'Q3'],
        note: "ענו על כל 3 השאלות — 17 נק' כל אחת, 1 שעה",
      },
      {
        name: 'חלק 2',
        points: 51,
        choose: 3,
        from: ['Q4', 'Q5', 'Q6', 'Q7'],
        note: "ענו על 3 מתוך 4 — 17 נק' כל אחת, 1 שעה",
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        type: 'compute',
        topic: 'diagonalization_compute',
        points: 17,
        summary:
          '$A=\\begin{pmatrix}5&4\\\\3&4\\end{pmatrix}\\in M_2(\\mathbb{R})$. מצאו $B\\in M_2(\\mathbb{R})$: $B^3=A$',
        wording: {
          text: 'נתונה מטריצה $A=\\begin{bmatrix}5&4\\\\3&4\\end{bmatrix}\\in M_2(\\mathbb{R})$. מצאו מטריצה $B\\in M_2(\\mathbb{R})$ כך ש-$B^3=A$.',
        },
      },
      {
        id: 'Q2',
        number: 2,
        type: 'compute',
        topic: 'jordan_form',
        topics: ['matrix_similarity'],
        points: 17,
        summary:
          '$A=\\begin{pmatrix}1&0&1\\\\-1&0&-1\\\\1&2&3\\end{pmatrix}, B=\\begin{pmatrix}2&3&1\\\\0&0&3\\\\0&0&2\\end{pmatrix}\\in M_3(\\mathbb{C})$. קבעו האם דומות',
        wording: {
          text: 'נתונות מטריצות $A=\\begin{bmatrix}1&0&1\\\\-1&0&-1\\\\1&2&3\\end{bmatrix},B=\\begin{bmatrix}2&3&1\\\\0&0&3\\\\0&0&2\\end{bmatrix}\\in M_3(\\mathbb{C})$. קבעו האם $A$ ו-$B$ דומות. נמקו את תשובתכם.',
        },
      },
      {
        id: 'Q3',
        number: 3,
        topics: ['inner_product_axioms', 'adjoint_operator'],
        points: 17,
        summary:
          '$Q=\\begin{pmatrix}1&-1\\\\-1&4\\end{pmatrix}$, $g(u,v)=u^tQv$ על $\\mathbb{R}^2$. (א) בסיס אורתונורמלי ביחס ל-$g$; (ב) $A=\\begin{pmatrix}1&0\\\\0&4\\end{pmatrix}$, חשבו $f_A^*\\binom{1}{1}$',
        subparts: [
          {
            id: 'א',
            points: 10,
            type: 'compute',
            topic: 'gram_schmidt',
            summary: 'בסיס אורתונורמלי ביחס ל-$g$',
          },
          {
            id: 'ב',
            points: 7,
            type: 'compute',
            topic: 'adjoint_operator',
            summary: '$f_A^*\\binom{1}{1}$',
          },
        ],
        wording: {
          text: 'תהי $Q=\\begin{bmatrix}1&-1\\\\-1&4\\end{bmatrix}\\in M_2(\\mathbb{R})$. נגדיר את המכפלה הפנימית $g:\\mathbb{R}^2\\times\\mathbb{R}^2\\to\\mathbb{R}$ על ידי $g(u,v)=u^tQv$. אין צורך להראות שזו מכפלה פנימית.',
          parts: [
            {
              id: 'א',
              text: 'מצאו בסיס אורתונורמלי למרחב $\\mathbb{R}^2$ ביחס למכפלה הפנימית $g$.',
            },
            {
              id: 'ב',
              text: 'תהי מטריצה $A=\\begin{bmatrix}1&0\\\\0&4\\end{bmatrix}\\in M_2(\\mathbb{R})$ ויהי $f_A:\\mathbb{R}^2\\to\\mathbb{R}^2$ אופרטור הכפל משמאל ב-$A$, קרי $f_A(v)=A\\cdot v$. חשבו את $(f_A)^*\\left(\\begin{bmatrix}1\\\\1\\end{bmatrix}\\right)$. ניתן להשתמש בכל שיטה שנלמדה במסגרת הקורס.',
            },
          ],
        },
      },
      {
        id: 'Q4',
        number: 4,
        points: 17,
        summary:
          '$V$ ממ"ס מעל $\\mathbb{F}$, $f:V\\to V$, $\\lambda_1,\\ldots,\\lambda_k$ כל הע"ע השונים. (א) הגדירו אופרטור לכסין, סכום וסכום ישר של תתי-מרחבים; (ב) הוכיחו $f$ לכסין אמ"מ $V=\\bigoplus_{i=1}^k V_{\\lambda_i}$',
        subparts: [
          {
            id: 'א',
            points: 5,
            type: 'proof_theorem',
            topic: 'diagonalization',
            summary: 'הגדירו אופרטור לכסין, סכום וסכום ישר של תתי-מרחבים',
          },
          {
            id: 'ב',
            points: 12,
            type: 'proof_theorem',
            topic: 'diagonalization',
            summary: '$f$ לכסין אמ"מ $V=\\bigoplus_{i=1}^k V_{\\lambda_i}$',
          },
        ],
        wording: {
          text: 'יהיו $V$ מרחב וקטורי סוף מימדי מעל השדה $\\mathbb{F}$, $f:V\\to V$ אופרטור, ו-$\\lambda_1,\\dots,\\lambda_k\\in\\mathbb{F}$ כל הערכים העצמיים השונים של $f$.',
          parts: [
            { id: 'א', text: 'הגדירו אופרטור לכסין, סכום תתי-מרחבים וסכום ישר של תתי-מרחבים.' },
            {
              id: 'ב',
              text: 'הוכיחו כי $f$ לכסין אם ורק אם $V=\\bigoplus_{i=1}^k V_{\\lambda_i}$.',
            },
          ],
        },
      },
      {
        id: 'Q5',
        number: 5,
        type: 'proof_theorem',
        topic: 'minimal_polynomial',
        topics: ['char_polynomial'],
        points: 17,
        summary:
          '$V$ ממ"ס מעל $\\mathbb{F}$, $f:V\\to V$, $m_f$ הפ"מ, $\\chi_f$ הפ"א, $\\lambda\\in\\mathbb{F}$. הוכיחו את הגרירות (i)⟹(ii)⟹(iii)⟹(i): (i) $\\lambda$ ע"ע של $f$; (ii) $m_f(\\lambda)=0$; (iii) $\\chi_f(\\lambda)=0$',
        wording: {
          text: 'יהיו $V$ מרחב וקטורי סוף-מימדי מעל שדה $\\mathbb{F}$, $f:V\\to V$ אופרטור, $m_f$ הפולינום המינימלי של $f$, $\\chi_f$ הפולינום האופייני של $f$, ו-$a\\in\\mathbb{F}$. הוכיחו את הגרירות $(i)\\Rightarrow(ii)\\Rightarrow(iii)\\Rightarrow(i)$ בין הטענות הבאות:\n$(i)$ $a$ ערך עצמי של $f$.\n$(ii)$ $m_f(a)=0$.\n$(iii)$ $\\chi_f(a)=0$.',
        },
      },
      {
        id: 'Q6',
        number: 6,
        type: 'counterexample',
        topic: 'inner_product_axioms',
        points: 17,
        summary:
          '$V=\\mathbb{R}_{\\leq4}[x]$. הוכיחו או הפריכו: (א) $\\langle P|Q\\rangle=\\sum_{i=1}^4 P(i)Q(i)$ מ"פ פנימית על $V$; (ב) $\\langle P|Q\\rangle=\\sum_{i=1}^5 P(i)Q(i)$ מ"פ פנימית על $V$',
        wording: {
          text: 'יהי $V=\\mathbb{R}[x]_{\\le4}$, כלומר מרחב הפולינומים מעל $\\mathbb{R}$ ממעלה לכל היותר 4. הוכיחו או הפריכו:\n(א) הפונקציה $\\langle\\cdot\\mid\\cdot\\rangle:V\\times V\\to\\mathbb{R}$ המוגדרת ע"י $\\langle P|Q\\rangle=\\sum_{i=1}^4P(i)Q(i)$ היא מכפלה פנימית על $V$.\n(ב) הפונקציה $\\langle\\cdot\\mid\\cdot\\rangle:V\\times V\\to\\mathbb{R}$ המוגדרת ע"י $\\langle P|Q\\rangle=\\sum_{i=1}^5P(i)Q(i)$ היא מכפלה פנימית על $V$.',
        },
      },
      {
        id: 'Q7',
        number: 7,
        points: 17,
        summary:
          '$V$ ממ"פ ממ"ס מעל $\\mathbb{R}$, $f:V\\to V$ אופ\' הפיך. (א) $v\\perp f(v)$ לכל $v$ ⟹ ל-$f$ אין ע"ע; (ב) $f^*=-f$ ⟹ ל-$f$ אין ע"ע',
        subparts: [
          {
            id: 'א',
            points: 7,
            type: 'proof_short',
            topic: 'eigenvalue_definition',
            summary: '$v\\perp f(v)\\,\\forall v$ ⟹ אין ע"ע',
          },
          {
            id: 'ב',
            points: 10,
            type: 'proof_short',
            topic: 'adjoint_operator',
            summary: '$f^*=-f$ ⟹ אין ע"ע',
          },
        ],
        wording: {
          text: "יהי $V$ מרחב מכפלה פנימית סוף-מימדי מעל $\\mathbb{R}$ ויהי $f:V\\to V$ אופרטור הפיך. אין קשר ישיר בין הוכחת סעיפים א',ב'.",
          parts: [
            { id: 'א', text: 'הראו שאם $v\\perp f(v)$ לכל $v\\in V$, אז ל-$f$ אין ערכים עצמיים.' },
            { id: 'ב', text: 'הראו כי אם $f^*=-f$ אז ל-$f$ אין ערכים עצמיים.' },
          ],
        },
      },
    ],
  },
  {
    code: '2021s_א_I',
    source: '80135_2021_2_1_1',
    year: 2021,
    moed: 'א',
    semester: 'spring',
    date: '21.07.21',
    lecturers: ["פרופ' אלכס גורביץ'", "פרופ' צליל סלע", "פרופ' איתי קפלן"],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 4,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'],
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        topics: ['triangulation'],
        points: 25,
        summary:
          'א) $T:V\\to V$ נילפוטנטי ⟺ קיים בסיס שמיוצג ע"י משולשת עליונה עם 0 על אלכסון; ב) $A=\\begin{pmatrix}0&1&1\\\\1&0&1\\\\1&1&0\\end{pmatrix}$. $O$ אורתוגונלית, $D$ אלכסונית: $D=O^tAO$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'nilpotent_basic',
            summary: '$T$ נילפוטנטי ⟺ משולש עליון עם 0 על אלכסון',
          },
          { id: 'ב', type: 'compute', topic: 'spectral_theorem_real', summary: '$D=O^tAO$' },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $V$ מ"ו ממימד סופי מעל שדה $\\mathbb{F}$. הוכיחו כי אופרטור לינארי $T:V\\to V$ הוא נילפוטנטי אם ורק אם יש בסיס ל-$V$ שביחס אליו $T$ מיוצג ע"י מטריצה משולשית עליונה עם אפסים על האלכסון. (כלומר מטריצה בה כל האיברים על האלכסון ומתחת לו הם $0$).',
            },
            {
              id: 'ב',
              text: 'תהי $A=\\begin{bmatrix}0&1&1\\\\1&0&1\\\\1&1&0\\end{bmatrix}\\in M_3(\\mathbb{R})$. מצאו מטריצה אורתוגונלית $O\\in M_3(\\mathbb{R})$ ומטריצה אלכסונית $D\\in M_3(\\mathbb{R})$ כך ש-$D=O^tAO$. רמז: שימו לב ש-$(-1)$ הוא ערך עצמי של מטריצה זו.',
            },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        points: 25,
        summary:
          '(א) $V$ ממ"ס מעל $\\mathbb{F}$, $f:V\\to V$ עם $\\ell\\geq2$ טבעי כך ש-$f^\\ell=f$. הוכיחו: אם $W\\subseteq V$ תת-מרחב $f$-ציקלי אז $\\dim W\\leq\\ell$; (ב) $\\langle x|y\\rangle=4x_1y_1-2x_1y_2-2x_2y_1+2x_2y_2+x_3y_3$ על $\\mathbb{R}^3$. (1) הוכיחו שזו מ"פ פנימית; (2) מצאו בסיס אורתונורמלי ל-$U=\\mathrm{Span}\\{e_1,e_2\\}$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'cyclic_subspace',
            summary: '$f^\\ell=f$, $W$ $f$-ציקלי ⟹ $\\dim W\\leq\\ell$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'gram_schmidt',
            summary:
              'מ"פ פנימית על $\\mathbb{R}^3$: הוכחה + בסיס אורתונורמלי ל-$\\mathrm{Span}\\{e_1,e_2\\}$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $V$ מרחב וקטורי ממימד סופי מעל שדה $\\mathbb{F}$. יהי $f:V\\to V$ אופרטור לינארי כך שיש $l\\ge2$ טבעי עבורו $f^l=f$. הוכיחו כי אם $W\\subseteq V$ תת-מרחב $f$-ציקלי אזי מתקיים $\\dim W\\le l$.',
            },
            {
              id: 'ב',
              text: 'נגדיר את ההעתקה $\\langle\\cdot\\mid\\cdot\\rangle:\\mathbb{R}^3\\times\\mathbb{R}^3\\to\\mathbb{R}$ ע"י $\\left\\langle\\begin{bmatrix}x_1\\\\x_2\\\\x_3\\end{bmatrix}\\middle|\\begin{bmatrix}y_1\\\\y_2\\\\y_3\\end{bmatrix}\\right\\rangle=4x_1y_1-2x_1y_2-2x_2y_1+2x_2y_2+x_3y_3$',
            },
            { id: 'ב.1', text: 'הוכיחו כי $\\langle\\cdot\\mid\\cdot\\rangle$ היא מכפלה פנימית.' },
            {
              id: 'ב.2',
              text: 'מצאו בסיס אורתונורמלי ל-$U=\\mathrm{Span}\\left\\{\\begin{bmatrix}1\\\\0\\\\0\\end{bmatrix},\\begin{bmatrix}0\\\\1\\\\0\\end{bmatrix}\\right\\}$ ביחס ל-$\\langle\\cdot\\mid\\cdot\\rangle$ הנתונה.',
            },
          ],
        },
      },
      {
        id: 'Q3',
        number: 3,
        topics: ['orthogonal_projection', 'projection_reflection'],
        points: 25,
        summary:
          'א) $V$ ממ"פ מעל $\\mathbb{R}$, $U\\subseteq V$. $R_U=2P_U-\\mathrm{Id}$ אורתוגונלי; ב) קושי-שוורץ משוקלל: $\\left(\\sum x_jy_j\\right)^2\\leq\\left(\\sum jx_j^2\\right)\\left(\\sum y_j^2/j\\right)$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'orthogonal_operator',
            summary: '$R_U=2P_U-\\mathrm{Id}$ אורתוגונלי',
          },
          { id: 'ב', type: 'proof_short', topic: 'cauchy_schwarz', summary: 'אי-שוויון משוקלל' },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $V$ ממ"פ ממימד סופי מעל $\\mathbb{R}$, $U$ תת-מרחב של $V$. נגדיר $R_U=2P_U-\\mathrm{id}_V$ כאשר $P_U$ הוא ההטלה האורתוגונלית על $U$. הוכיחו כי $R_U$ אופרטור אורתוגונלי.',
            },
            {
              id: 'ב',
              text: 'הוכיחו כי לכל $x_1,\\dots,x_n,y_1,\\dots,y_n\\in\\mathbb{R}$ מתקיים $\\left(\\sum_{j=1}^n x_jy_j\\right)^2\\le\\left(\\sum_{j=1}^n j\\cdot x_j^2\\right)\\left(\\sum_{j=1}^n\\frac{y_j^2}{j}\\right)$',
            },
          ],
        },
      },
      {
        id: 'Q4',
        number: 4,
        topics: ['matrix_similarity'],
        points: 25,
        summary:
          'א) $A\\in M_n(\\mathbb{C})$. הוכיחו $\\ker(I_n+AA^*)=\\{0\\}$; ב) מצאו שתי מטריצות נילפוטנטיות $A,B\\in M_7(\\mathbb{R})$ שאינן דומות, עם אותו פולינום מינימלי ו-$\\mathrm{rk}(A)=\\mathrm{rk}(B)$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'self_adjoint',
            summary: '$\\ker(I_n+AA^*)=\\{0\\}$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'nilpotent_classify',
            summary: '$A,B\\in M_7$ נילפוטנטיות לא דומות, אותו $m_T$ ודרגה',
          },
        ],
        wording: {
          parts: [
            { id: 'א', text: 'תהי $A\\in M_n(\\mathbb{C})$. הוכיחו כי $\\ker(I_n+AA^*)=\\{0\\}$.' },
            {
              id: 'ב',
              text: 'מצאו שתי מטריצות נילפוטנטיות $A,B\\in M_7(\\mathbb{R})$ שאינן דומות כך שהפולינום המינימלי של $A$ ושל $B$ זהה ו-$\\mathrm{rk}(A)=\\mathrm{rk}(B)$ (דרגת עמודות זהה).',
            },
          ],
        },
      },
      {
        id: 'Q5',
        number: 5,
        topics: ['matrix_similarity', 'bilinear_form'],
        points: 25,
        summary:
          'א) $V$ מ"ו מעל $\\mathbb{F}$, $g$ ביליניארית, $S=(s_1,\\ldots,s_k)$ סדרת וקטורים, $A=(g(s_i,s_j))$. הוכיחו: $A$ הפיכה ⟹ $S$ בת"ל; ב) $a,b,d\\in\\mathbb{R}$, $b\\neq0$: $\\begin{pmatrix}a&b\\\\0&d\\end{pmatrix}$ ו-$\\begin{pmatrix}a&0\\\\0&d\\end{pmatrix}$ דומות ⟺ $a\\neq d$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'bilinear_form',
            summary: '$S$ עם מטריצת גרם הפיכה ⟹ בת"ל',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'diagonalization',
            summary: 'דמיון מטריצה משולשת לאלכסונית',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $V$ מ"ו מעל $\\mathbb{F}$, $g:V\\times V\\to\\mathbb{F}$ תבנית בילינארית, ותהי $S=(s_1,\\dots,s_k)$ סדרה של וקטורים ב-$V$. נגדיר מטריצה $A=(a_{ij})_{i,j=1}^k\\in M_k(\\mathbb{F})$ באמצעות $a_{ij}=g(s_i,s_j)$. הוכיחו כי אם $A$ הפיכה, אז $S$ בלתי-תלויה-לינארית.',
            },
            {
              id: 'ב',
              text: 'יהיו $a,b,d\\in\\mathbb{R}$, $b\\ne0$. הוכיחו כי המטריצות $\\begin{bmatrix}a&0\\\\0&d\\end{bmatrix}$ ו-$\\begin{bmatrix}a&b\\\\0&d\\end{bmatrix}$ הן דומות אם ורק אם $a\\ne d$.',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2021s_ב_I',
    source: '80135_2021_2_2_1',
    year: 2021,
    moed: 'ב',
    semester: 'spring',
    date: '15.08.21',
    lecturers: ["פרופ' אלכס גורביץ'", "פרופ' צליל סלע", "פרופ' איתי קפלן"],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 4,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'],
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        points: 25,
        summary:
          'א) $A\\in M_n(\\mathbb{C})$ עם $A^n=I_n$. (i) ע"ע מקיים $\\lambda^n=1$; (ii) $A$ לכסינה; ב) $f:\\mathbb{R}^2\\to\\mathbb{R}^2$ אורתוגונלי. $f^*=f$ ⟺ $f=\\pm\\mathrm{Id}$ או $\\det f=-1$',
        subparts: [
          {
            id: 'א.i',
            type: 'proof_short',
            topic: 'char_polynomial',
            summary: '$A^n=I$ ⟹ $\\lambda^n=1$',
          },
          {
            id: 'א.ii',
            type: 'proof_short',
            topic: 'diagonalization',
            summary: '$A^n=I$ ⟹ $A$ לכסינה',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'orthogonal_operator',
            summary: '$f$ אורתוגונלי+צמוד עצמי ⟺ $\\pm\\mathrm{Id}$ או $\\det=-1$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $A\\in M_n(\\mathbb{C})$. נניח כי $A^n=I_n$ ($I_n$ היא מטריצת היחידה מסדר $n$).',
            },
            { id: 'א.i', text: 'הוכיחו כי כל ערך עצמי $\\lambda$ של $A$ מקיים $\\lambda^n=1$.' },
            { id: 'א.ii', text: 'הוכיחו כי $A$ ניתנת ללכסון.' },
            {
              id: 'ב',
              text: 'יהי $f:\\mathbb{R}^2\\to\\mathbb{R}^2$ אופרטור אורתוגונלי. הוכיחו כי $f$ הוא צמוד לעצמו אם ורק אם $f=\\pm\\mathrm{id}_{\\mathbb{R}^2}$ או $\\det f=-1$.',
            },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        topics: ['nilpotent_basic', 'orthogonal_projection'],
        points: 25,
        summary:
          'א) $T$ אוניפוטנטי אם $T-\\mathrm{id}_V$ נילפוטנטי; $V$ ממ"ס מעל $\\mathbb{C}$, $T$ אוניפוטנטי. (1) מהו הפ"א של $T$? (2) מהם הע"ע של $T$?; ב) $f:\\mathbb{R}^3\\to\\mathbb{R}^3$, $f(x,y,z)=\\frac13(2x-y+z,\\,-x+2y+z,\\,x+y+2z)$. (1) $f=P_U$ הטלה אורתוגונלית על ת"מ כלשהו; (2) בסיס אורתונורמלי $B$ עם $[f]_B=\\mathrm{diag}(1,1,0)$',
        subparts: [
          {
            id: 'א.1',
            type: 'compute',
            topic: 'char_polynomial',
            summary: 'הפ"א של $T$ אוניפוטנטי',
          },
          {
            id: 'א.2',
            type: 'compute',
            topic: 'eigenvalue_definition',
            summary: 'הע"ע של $T$ אוניפוטנטי',
          },
          {
            id: 'ב.1',
            type: 'compute',
            topic: 'orthogonal_projection',
            summary: '$f=P_U$ הטלה אורתוגונלית',
          },
          {
            id: 'ב.2',
            type: 'compute',
            topic: 'orthonormal_basis',
            summary: 'בסיס אורתונורמלי $B$ עם $[f]_B=\\mathrm{diag}(1,1,0)$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'אופרטור $T:V\\to V$ נקרא אוניפוטנטי אם $T-\\mathrm{id}_V$ הוא נילפוטנטי. נניח כי $V$ מ"ו ממימד סופי מעל $\\mathbb{C}$ ו-$T$ אוניפוטנטי.',
            },
            { id: 'א.1', text: 'מהו הפולינום האופייני של $T$?' },
            { id: 'א.2', text: 'מהם הערכים העצמיים של $T$?' },
            {
              id: 'ב',
              text: 'תהי $f:\\mathbb{R}^3\\to\\mathbb{R}^3$ ההעתקה הלינארית $f\\left(\\begin{bmatrix}x\\\\y\\\\z\\end{bmatrix}\\right)=\\frac13\\begin{bmatrix}2x-y+z\\\\-x+2y+z\\\\x+y+2z\\end{bmatrix}$.',
            },
            {
              id: 'ב.1',
              text: 'הוכיחו כי $f$ היא הטלה אורתוגונלית (ביחס למכפלה הסקלרית), כלומר $f=P_U$ עבור תת-מרחב כלשהו $U\\subseteq\\mathbb{R}^3$.',
            },
            {
              id: 'ב.2',
              text: 'מצאו בסיס אורתונורמלי $B$ ל-$\\mathbb{R}^3$ כך ש-$[f]_B^B=\\begin{bmatrix}1&0&0\\\\0&1&0\\\\0&0&0\\end{bmatrix}$.',
            },
          ],
        },
      },
      {
        id: 'Q3',
        number: 3,
        points: 25,
        summary:
          'א) $W\\subseteq U$ ⟹ $P_W\\circ P_U=P_W$; ב) $|x_1x_2+x_2x_3+\\ldots+x_6x_1|\\leq x_1^2+\\ldots+x_6^2$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'orthogonal_projection',
            summary: '$W\\subseteq U$ ⟹ $P_W\\circ P_U=P_W$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'cauchy_schwarz',
            summary: '$|\\sum x_ix_{i+1}|\\leq\\sum x_i^2$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $U,W$ תתי-מרחבים של $V$ ממימד סופי כך ש-$W\\subseteq U$. יהיו $P_U:V\\to V$ ההטלה האורתוגונלית על $U$, $P_W:V\\to V$ ההטלה האורתוגונלית על $W$. הוכיחו כי $P_W\\circ P_U=P_W$.',
            },
            {
              id: 'ב',
              text: 'נתונים $x_1,\\dots,x_6\\in\\mathbb{R}$. הוכיחו כי $|x_1x_2+x_2x_3+x_3x_4+x_4x_5+x_5x_6+x_6x_1|\\le x_1^2+\\dots+x_6^2$',
            },
          ],
        },
      },
      {
        id: 'Q4',
        number: 4,
        topics: ['orthogonal_operator'],
        points: 25,
        summary:
          'א) $V$ ממ"פ ממ"ס מעל $\\mathbb{R}$, $B$ בסיס אורתונורמלי, $C$ בסיס, $T$ אורתוגונלי: אם $[T]_C^B$ אורתוגונלית אז $C$ אורתונורמלי; ב) כמה $A\\in M_6(\\mathbb{C})$ אי-דומות זו לזו עם $\\mathrm{rk}(A-2I)=4$ ופ"א $(X-2)^4(X+4)^2$? כתבו את צורות ז\'ורדן',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'orthogonal_operator',
            summary: '$[T]_C^B$ אורתוגונלית ⟹ $C$ אורתונורמלי',
          },
          {
            id: 'ב.i',
            type: 'compute',
            topic: 'jordan_form',
            summary: "ספירת ז'ורדנים",
          },
          {
            id: 'ב.ii',
            type: 'compute',
            topic: 'jordan_form',
            summary: "כתבו את צורות ז'ורדן",
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $V$ ממ"פ ממימד סופי מעל $\\mathbb{R}$, $B$ בסיס אורתונורמלי של $V$, $C$ בסיס של $V$, $T:V\\to V$ אופרטור אורתוגונלי. הוכיחו כי אם $[T]_C^B$ מטריצה אורתוגונלית, אז $C$ בסיס אורתונורמלי.',
            },
            {
              id: 'ב',
              text: 'כמה מטריצות $A\\in M_6(\\mathbb{C})$ אפשר למצוא כך שאף אחת לא דומה לשנייה וכולן מקיימות את התנאים הבאים:',
            },
            { id: 'ב.i', text: '$\\mathrm{rk}(A-2I_6)=4$.' },
            {
              id: 'ב.ii',
              text: "הפולינום האופייני של $A$ הוא $\\chi_A(X)=(X-2)^4(X+4)^2$. לכל אחת מהמטריצות כתבו את צורת ז'ורדן שלה.",
            },
          ],
        },
      },
      {
        id: 'Q5',
        number: 5,
        topics: ['spectral_theorem_real'],
        points: 25,
        summary:
          'א) $A$ סימטרית עם $(Ax)\\cdot x\\geq 0$ ⟹ חופפת ל-$D$ עם 0,1; ב) $A=\\begin{pmatrix}1&i\\\\i&1\\end{pmatrix}$. (i) $A$ נורמלית; (ii) $U$ אוניטרית, $D$: $D=U^*AU$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'bilinear_form',
            summary: '$A$ אי-שלילית ⟹ חופפת ל-$D$ של 0,1',
          },
          {
            id: 'ב.i',
            type: 'proof_short',
            topic: 'normal_operator',
            summary: '$A=\\begin{pmatrix}1&i\\\\i&1\\end{pmatrix}$ נורמלית',
          },
          {
            id: 'ב.ii',
            type: 'compute',
            topic: 'spectral_theorem_complex',
            summary: '$D=U^*AU$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $A\\in M_n(\\mathbb{R})$ מטריצה סימטרית כך שלכל $x\\in\\mathbb{R}^n$ מתקיים $(Ax)\\cdot x\\ge0$ כאשר $\\cdot$ מסמן את המכפלה הסקלרית ב-$\\mathbb{R}^n$. הוכיחו כי קיימת מטריצה אלכסונית $D\\in M_n(\\mathbb{R})$ חופפת ל-$A$ כך שכל המספרים על האלכסון של $D$ הם $0$ או $1$.',
            },
            {
              id: 'ב',
              text: 'תהי $A=\\begin{bmatrix}1&i\\\\i&1\\end{bmatrix}\\in M_2(\\mathbb{C})$.',
            },
            { id: 'ב.i', text: 'הוכיחו כי $A$ נורמלית' },
            {
              id: 'ב.ii',
              text: 'ומצאו מטריצה אוניטרית $U\\in M_2(\\mathbb{C})$ ומטריצה אלכסונית $D\\in M_2(\\mathbb{C})$ כך ש-$D=U^*AU$.',
            },
          ],
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2022 (תשפ"ב) — winter (course 80135-1), new format: mandatory + choose blocks
  // ════════════════════════════════════════════════════════════════
  {
    code: '2022w_א_I',
    source: '80135_2022_1_1_1',
    year: 2022,
    moed: 'א',
    semester: 'winter',
    date: '06.02.22',
    lecturers: ['מר איתמר צביק'],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [
      { name: 'חובה', points: 16, choose: 1, from: ['Q1'], mandatory: ['Q1'] },
      {
        name: 'חלק (א)',
        points: 28,
        choose: 2,
        from: ['Q2', 'Q3', 'Q4'],
        note: "כל שאלה 14 נק'",
      },
      {
        name: 'חלק (ב)',
        points: 56,
        choose: 4,
        from: ['Q5', 'Q6', 'Q7', 'Q8', 'Q9'],
        note: "כל שאלה 14 נק'",
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        points: 16,
        summary:
          "$V=\\mathbb{Q}^3$, $A=\\begin{pmatrix}1&-1&\\\\1&3&\\\\&&1\\end{pmatrix}\\in M_3(\\mathbb{Q})$. (i) פולינום מינימלי $\\min_{e_1}(T)\\in\\mathbb{Q}[T]$ של $e_1=\\binom{1}{0,0}$ ביחס ל-$A$; (ii) בסיס ז'ורדן עבור $A$; (iii) תת-מרחב מקסימלי שצמצום $A$ אליו ניתן ללכסון",
        subparts: [
          {
            id: 'i',
            type: 'compute',
            topic: 'minimal_polynomial_vec',
            summary: '$\\min_{e_1}(T)\\in\\mathbb{Q}[T]$',
          },
          {
            id: 'ii',
            type: 'compute',
            topic: 'jordan_form',
            summary: "בסיס ז'ורדן ל-$A$",
          },
          {
            id: 'iii',
            type: 'compute',
            topic: 'diagonalization',
            summary: 'ת"מ מקסימלי שעליו $A$ לכסין',
          },
        ],
        wording: {
          text: 'יהיו $V=\\mathbb{Q}^3$ ו-$A=\\begin{bmatrix}1&-1&\\\\1&3&\\\\&&1\\end{bmatrix}\\in M_3(\\mathbb{Q})$.',
          parts: [
            {
              id: 'i',
              text: 'מצאו את $\\min_{e_1}(T)\\in\\mathbb{Q}[T]$ הפולינום המינימלי של $e_1=\\begin{bmatrix}1\\\\0\\\\0\\end{bmatrix}$ ביחס ל-$A$.',
            },
            { id: 'ii', text: "מצאו בסיס ז'ורדן עבור $A$." },
            { id: 'iii', text: 'מצאו תת מרחב ממימד מקסימלי אשר הצמצום של $A$ אליו ניתן ללכסון.' },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        type: 'compute',
        topic: 'spectral_theorem_complex',
        points: 14,
        summary:
          '$H=\\begin{pmatrix}2&i\\\\-i&2\\end{pmatrix}\\in M_2(\\mathbb{C})$. נמקו: $H$ נורמלית; ע"ע של $H$; $D,U\\in M_2(\\mathbb{C})$, $U$ אוניטרית, $D$ אלכסונית: $D=U^*HU$',
        wording: {
          text: 'תהי $H=\\begin{bmatrix}2&i\\\\-i&2\\end{bmatrix}\\in M_2(\\mathbb{C})$.\nנמקו: $H$ נורמלית.\nמצאו את כל הערכים העצמיים של $H$.\nמצאו $D,U\\in M_2(\\mathbb{C})$ עם $U$ אוניטרית ו-$D$ אלכסונית אשר $D=U^*HU$.',
        },
      },
      {
        id: 'Q3',
        number: 3,
        type: 'compute',
        topic: 'orthogonal_projection',
        points: 14,
        summary:
          '$V=\\mathbb{R}^3$ מ"פ סטנ\', $U=\\{x+y-z=0\\}$. בסיס אורתוגונלי ל-$U$; הטלה אורתוגונלית של $\\binom{3}{3,0}$ על $U^\\perp$, המשלים האורתוגונלי של $U$; מרחק מ-$\\binom{3}{3,0}$ ל-$U$',
        wording: {
          text: 'יהיו $V=\\mathbb{R}^3$ עם המכפלה הסקלרית הסטנדרטית ו-$U\\le V$ תת מרחב מוגדר על ידי $U:=\\left\\{\\begin{bmatrix}x\\\\y\\\\x\\end{bmatrix}\\in\\mathbb{R}^3:x+y-z=0\\right\\}$\nמצאו בסיס אורתוגונלי עבור $U$.\nמצאו את ההטלה האורתוגונלית של $\\begin{bmatrix}3\\\\3\\\\0\\end{bmatrix}$ על $U^{\\perp}$, המשלים האורתוגונלי של $U$.\nחשבו את המרחק של הווקטור $\\begin{bmatrix}3\\\\3\\\\0\\end{bmatrix}$ מ-$U$.',
        },
      },
      {
        id: 'Q4',
        number: 4,
        type: 'compute',
        topic: 'bilinear_form',
        points: 14,
        summary:
          '$g:\\mathbb{R}^2\\times\\mathbb{R}^2\\to\\mathbb{R}$ ביליניארית מוגדרת בבסיס סטנ\' ע"י $G=\\begin{pmatrix}2&4\\\\4&1\\end{pmatrix}$. $D,P\\in M_2(\\mathbb{R})$ אלכסונית: $D=P^tGP$. האם $g$ מ"פ פנימית? נמקו',
        wording: {
          text: 'תהי $g:\\mathbb{R}^2\\times\\mathbb{R}^2\\to\\mathbb{R}$ תבנית בי לינארית מוגדרת בבסיס הסטנדרטי על ידי המטריצה $G=\\begin{bmatrix}2&4\\\\4&1\\end{bmatrix}$.\nמצאו $D,P\\in M_2(\\mathbb{R})$ עם $D$ אלכסונית אשר $D=P^tGP$.\nהאם $g$ היא מכפלה פנימית? נמקו.',
        },
      },
      {
        id: 'Q5',
        number: 5,
        type: 'proof_theorem',
        topic: 'spectral_theorem_real',
        points: 14,
        summary:
          '$V$ ממ"פ פנימית מ"מ 2 מעל $\\mathbb{R}$, $f:V\\to V$ אופ\' צמוד לעצמו (סימטרי) ביחס למ"פ. ידוע $\\lambda\\in\\mathbb{R}$ ע"ע של $f$. הוכיחו: קיים $B=(b_1,b_2)$ בסיס אורתונורמלי כך ש-$D=[f]_B=\\begin{pmatrix}\\lambda&\\\\&\\mu\\end{pmatrix}\\in M_2(\\mathbb{R})$',
        wording: {
          text: 'יהיו $V$ מרחב מכפלה פנימית ממימד 2 מעל $\\mathbb{R}$ ו-$f:V\\to V$ אופרטור צמדו לעצמו (סימטרי) ביחס למכפלה הפנימית.\nידוע כי קיים $\\lambda\\in\\mathbb{R}$ שהוא ערך עצמי של $f$.\nהוכיחו כי קיים $\\mathcal{B}=(b_1,b_2)$ בסיס אורתונורמלי כך ש-$D=[f]_{\\mathcal{B}}=\\begin{bmatrix}\\lambda&\\\\&\\mu\\end{bmatrix}\\in M_2(\\mathbb{R})$, קרי המטריצה המייצגת את $f$ בבסיס $\\mathcal{B}$ היא אלכסונית.',
        },
      },
      {
        id: 'Q6',
        number: 6,
        type: 'proof_short',
        topic: 'invariant_subspace',
        points: 14,
        summary:
          '$V$ מ"מ ממ"ד 4 מעל $\\mathbb{R}$, $f:V\\to V$ אופ\' לינארי. הוכיחו: קיים $\\{0_V\\}\\subsetneq W\\subsetneq V$ ת"מ שמור תחת $f$ ובו זמנית $1\\leq\\dim W\\leq 2$',
        wording: {
          text: 'יהיו $V$ מרחב וקטורי ממימד 4 מעל $\\mathbb{R}$ ו-$f:V\\to V$ אופרטור לינארי.\nהוכיחו כי קיים $\\{0_V\\}<W<V$ תת מרחב שמור תחת $f$ ובו זמנית $1\\le\\dim W\\le2$.',
        },
      },
      {
        id: 'Q7',
        number: 7,
        type: 'proof_theorem',
        topic: 'unitary_operator',
        points: 14,
        summary:
          '$V$ ממ"פ ממ"ד 2 מעל $\\mathbb{C}$, $f:V\\to V$ אופ\'. הגדירו: $f$ אוניטרי. הוכיחו: אם $\\lambda\\in\\mathbb{C}$ ע"ע של $f$ אז $|\\lambda|=1$. הוכיחו: אם $(v,w)$ זוג ו"ע של $f$ עם ע"ע $\\lambda\\neq\\mu$ אז $v\\perp w$',
        wording: {
          text: 'יהיו $V$ מרחב מכפלה פנימית ממימד 2 מעל $\\mathbb{C}$ ו-$f:V\\to V$ אופרטור.\nהגדירו: $f$ אופרטור אוניטרי.\nהוכיחו כי אם $\\lambda\\in\\mathbb{C}$ ערך עצמי של $f$ אז מתקיים $|\\lambda|=1$.\nהוכיחו כי אם $(v,w)$ זוג וקטורים עצמיים של $f$ עם ערכים עצמיים $\\lambda,\\mu\\in\\mathbb{C}$ שונים זה מזה אז $v\\perp w$.',
        },
      },
      {
        id: 'Q8',
        number: 8,
        type: 'proof_theorem',
        topic: 'nilpotent_basic',
        points: 14,
        summary:
          '$V$ מ"מ ממ"ס מעל שדה $\\mathbb{F}$, $f:V\\to V$ אופ\'. יהי $h\\in\\mathbb{N}$ ו-$0\\neq v\\in V$ כך שמתקיים $f^h v=0$ ו-$f^{h-1}v\\neq 0$. הוכיחו $(v,fv,\\ldots,f^{h-1}v)$ בלתי תלויה לינארית ב-$V$',
        wording: {
          text: 'יהיו $V$ מרחב וקטורי ממימד סופי מעל שדה $\\mathbb{F}$ ו-$f:V\\to V$ אופרטור לינארי.\nיהי $0\\ne v\\in V$ ו-$h\\in\\mathbb{N}$ כך שמתקיים $f^hv=0$, $f^{h-1}v\\ne0$.\nהוכיחו כי $(v,fv,\\dots,f^{h-1}v)$ סדרה בלתי תלויה לינארית ב-$V$.',
        },
      },
      {
        id: 'Q9',
        number: 9,
        type: 'proof_theorem',
        topic: 'eigenvectors_independent',
        points: 14,
        summary:
          '$V$ מ"מ מעל שדה $\\mathbb{F}$, $f:V\\to V$ אופ\'. הוכיחו: אם $(v,w)$ זוג ו"ע של $f$ עם ע"ע $\\lambda,\\mu\\in\\mathbb{F}$ שונים זה מזה אז $(v,w)$ בת"ל ב-$V$',
        wording: {
          text: 'יהיו $V$ מרחב וקטורי מעל שדה $\\mathbb{F}$ ו-$f:V\\to V$ אופרטור.\nהוכיחו כי אם $(v,w)$ זוג וקטורים עצמיים של $f$ עם ערכים עצמיים $\\lambda,\\mu\\in\\mathbb{F}$ שונים זה מזה אז $(v,w)$ בלתי תלוי לינארית ב-$V$.',
        },
      },
    ],
  },
  {
    code: '2022w_ב_I',
    source: '80135_2022_1_2_1',
    year: 2022,
    moed: 'ב',
    semester: 'winter',
    date: '02.03.22',
    lecturers: ['מר איתמר צביק'],
    duration_hours: 2.5,
    total_points: 100,
    verified: true,
    parts: [
      { name: 'חובה', points: 16, choose: 1, from: ['Q1'], mandatory: ['Q1'] },
      {
        name: 'חלק (א)',
        points: 28,
        choose: 2,
        from: ['Q2', 'Q3', 'Q4'],
        note: "כל שאלה 14 נק'",
      },
      {
        name: 'חלק (ב)',
        points: 56,
        choose: 4,
        from: ['Q5', 'Q6', 'Q7', 'Q8', 'Q9'],
        note: "כל שאלה 14 נק'",
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        points: 16,
        summary:
          '$V=\\mathbb{R}^3$, $f:V\\to V$ נתון ע"י $f(x)=Ax$ עם $A=\\begin{pmatrix}0&1&1\\\\1&0&1\\\\1&1&0\\end{pmatrix}\\in M_3(\\mathbb{R})$. (i) הוכיחו $\\chi_A(T)=(T+1)^2(T-2)\\in\\mathbb{R}[T]$ הוא הפ"א של $A$; (ii) מצאו בסיס סדור $U$ של $V$ אורתוגונלי ביחס למ"פ הסטנ\' כך ש-$[f]_U$ אלכסונית; (iii) מצאו תת-מרחב ציקלי ביחס ל-$A$ ממימד מקסימלי',
        subparts: [
          {
            id: 'i',
            type: 'compute',
            topic: 'char_polynomial',
            summary: '$\\chi_A(T)=(T+1)^2(T-2)$',
          },
          {
            id: 'ii',
            type: 'compute',
            topic: 'spectral_theorem_real',
            summary: 'בסיס אורתוגונלי שבו $[f]_U$ אלכסונית',
          },
          {
            id: 'iii',
            type: 'compute',
            topic: 'cyclic_subspace',
            summary: 'ת"מ ציקלי מקסימלי',
          },
        ],
        wording: {
          text: 'יהיו $V=\\mathbb{R}^3$, $A=\\begin{bmatrix}&1&1\\\\1&&1\\\\1&1&\\end{bmatrix}\\in M_3(\\mathbb{R})$ ו-$f:V\\to V$ הנתון על ידי $f(x)=Ax$.',
          parts: [
            {
              id: 'i',
              text: 'הוכיחו כי $\\chi_A(T)=(T+1)^2(T-2)\\in\\mathbb{R}[T]$ הוא הפולינום האופייני של $A$.',
            },
            {
              id: 'ii',
              text: 'מצאו בסיס סדור $\\mathcal{U}$ של $V$ אורתוגונלי ביחס למכפלה הסקלרית כך ש-$[f]_{\\mathcal{U}}$ אלכסונית.',
            },
            { id: 'iii', text: 'מצאו תת מרחב ציקלי ביחס ל-$A$ ממימד מקסימלי.' },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        type: 'compute',
        topic: 'spectral_theorem_complex',
        points: 14,
        summary:
          '$A=\\begin{pmatrix}1&i\\\\i&1\\end{pmatrix}\\in M_2(\\mathbb{C})$. נמקו: $A$ נורמלית. מצאו ע"ע של $A$. $D,U\\in M_2(\\mathbb{C})$, $U$ אוניטרית, $D$ אלכסונית: $D=U^*AU$',
        wording: {
          text: 'תהי $A=\\begin{bmatrix}1&i\\\\i&1\\end{bmatrix}\\in M_2(\\mathbb{C})$.\nנמקו: $A$ נורמלית.\nמצאו את כל הערכים העצמיים של $A$.\nמצאו $D,U\\in M_2(\\mathbb{C})$ עם $U$ אוניטרית ו-$D$ אלכסונית אשר $D=U^*AU$.',
        },
      },
      {
        id: 'Q3',
        number: 3,
        type: 'compute',
        topic: 'orthogonal_projection',
        points: 14,
        summary:
          '$V=M_2(\\mathbb{R})$ עם המ"פ הפנימית $\\langle A|B\\rangle=\\mathrm{tr}(A^tB)$. יהי $U\\leq M_2(\\mathbb{R})$ ת"מ הנפרש ע"י $\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}$. בסיס אורתונורמלי ל-$U$; הטלה אורתוגונלית של $\\begin{pmatrix}8&2\\\\2&8\\end{pmatrix}$ על $U$; מרחק',
        wording: {
          text: 'יהי $V=M_2(\\mathbb{R})$ עם המכפלה הפנימית המוגדרת על ידי $(A\\mid B)=\\mathrm{tr}(A^tB)$.\nיהי $U\\le M_2(\\mathbb{R})$ התת מרחב שנפרש על ידי $\\begin{bmatrix}1&1\\\\1&1\\end{bmatrix}$.\nמצאו בסיס אורתונורמלי עבור $U$.\nמצאו את ההטלה האורתוגונלית של $\\begin{bmatrix}8&2\\\\2&8\\end{bmatrix}$ על $U$.\nחשבו את המרחק של הווקטור $\\begin{bmatrix}8&2\\\\2&8\\end{bmatrix}$ מ-$U$.',
        },
      },
      {
        id: 'Q4',
        number: 4,
        type: 'compute',
        topic: 'bilinear_form',
        points: 14,
        summary:
          '$g:\\mathbb{R}^3\\times\\mathbb{R}^3\\to\\mathbb{R}$ ביליניארית מוגדרת בבסיס סטנ\' ע"י $G=\\begin{pmatrix}4&-2\\\\-2&2\\\\&&1\\end{pmatrix}$. הוכיחו: $g$ תבנית חיובית בהחלט. מצאו בסיס $\\mathbb{R}^3$ אורתונורמלי ביחס ל-$g$',
        wording: {
          text: 'תהי $g:\\mathbb{R}^3\\times\\mathbb{R}^3\\to\\mathbb{R}$ תבנית בי לינארית מוגדרת בבסיס הסטנדרטי על ידי המטריצה $G=\\begin{bmatrix}4&-2&\\\\-2&2&\\\\&&1\\end{bmatrix}$.\nהוכיחו כי $g$ תבנית חיובית בהחלט.\nמצאו בסיס של $\\mathbb{R}^3$ אורתונורמלי ביחס ל-$g$.',
        },
      },
      {
        id: 'Q5',
        number: 5,
        type: 'proof_theorem',
        topic: 'spectral_theorem_complex',
        points: 14,
        summary:
          '$V$ ממ"פ ממ"ד 2 מעל $\\mathbb{C}$, $f:V\\to V$ אופ\' אוניטרי. הוכיחו: קיים בסיס אורתונורמלי $B=(b_1,b_2)$ כך ש-$D=[f]_B=\\begin{pmatrix}\\lambda&\\\\&\\mu\\end{pmatrix}\\in M_2(\\mathbb{C})$, קרי המטריצה המייצגת את $f$ בבסיס $B$ אלכסונית',
        wording: {
          text: 'יהיו $V$ מרחב מכפלה פנימית ממימד 2 מעל $\\mathbb{C}$ ו-$f:V\\to V$ אופרטור אוניטרי.\nהוכיחו כי קיים $\\mathcal{B}=(b_1,b_2)$ בסיס אורתונורמלי כך ש-$D=[f]_{\\mathcal{B}}=\\begin{bmatrix}\\lambda&\\\\&\\mu\\end{bmatrix}\\in M_2(\\mathbb{C})$, קרי המטריצה המייצגת את $f$ בבסיס $\\mathcal{B}$ היא אלכסונית.',
        },
      },
      {
        id: 'Q6',
        number: 6,
        type: 'proof_theorem',
        topic: 'projection_reflection',
        topics: ['diagonalization'],
        points: 14,
        summary:
          '$V$ מ"מ ממ"ס מעל שדה $\\mathbb{F}$, $f:V\\to V$ אופ\' לינארי עם $f^2=\\mathrm{id}_V$. יהיו $V_{-1}=\\{v\\in V:f(v)=-v\\}$, $V_1=\\{v\\in V:f(v)=v\\}$. הוכיחו: $V=V_{-1}\\oplus V_1$',
        wording: {
          text: 'יהיו $V$ מרחב וקטורי מעל שדה $\\mathbb{F}$ ו-$f:V\\to V$ אופרטור לינארי אשר מקיים $f^2=id_V$.\nיהיו $V_1=\\{v\\in V:f(v)=v\\};\\ V_{-1}=\\{v\\in V:f(v)=-v\\}$.\nהוכיחו כי $V=V_{-1}\\oplus V_1$.',
        },
      },
      {
        id: 'Q7',
        number: 7,
        type: 'proof_theorem',
        topic: 'orthogonal_complement',
        points: 14,
        summary:
          '$V$ ממ"פ פנימית מעל $\\mathbb{R}$ ממ"ס, $W\\leq V$ ת"מ. הגדירו $W^\\perp$. הוכיחו: $V=W\\oplus W^\\perp$',
        wording: {
          text: 'יהיו $V$ מרחב מכפלה פנימית ממימד סופי מעל $\\mathbb{R}$ ו-$\\{0_V\\}<W<V$ תת מרחב.\nהגדירו: $W^{\\perp}$.\nהוכיחו כי $V=W\\oplus W^{\\perp}$.',
        },
      },
      {
        id: 'Q8',
        number: 8,
        type: 'proof_theorem',
        topic: 'minimal_polynomial_vec',
        points: 14,
        summary:
          '$V$ מ"מ ממ"ס מעל שדה $\\mathbb{F}$, $f:V\\to V$ אופ\'. יהי $0\\neq v\\in V$ כך שמתקיים $P(T)\\in\\mathbb{F}[T]$, $P(f)(v)=0_V$. הוכיחו $\\min_v(T)|P(T)$',
        wording: {
          text: 'יהיו $V$ מרחב וקטורי ממימד סופי מעל שדה $\\mathbb{F}$ ו-$f:V\\to V$ אופרטור לינארי.\nיהי $0\\ne v\\in V$ ו-$P(T)\\in\\mathbb{F}[T]$ כך שמתקיים $P(f)(v)=0_V$.\nהוכיחו כי $\\min_v(T)\\mid P(T)$.',
        },
      },
      {
        id: 'Q9',
        number: 9,
        type: 'proof_short',
        topic: 'char_polynomial',
        points: 14,
        summary:
          '$V$ מ"מ ממ"ד 2 מעל שדה $\\mathbb{F}$, $f:V\\to V$ אופ\'. הוכיחו: אם $v\\in V$ ו"ע של $f$ עם ע"ע $\\lambda\\in\\mathbb{F}$ אז $(T-\\lambda)\\mid\\chi_f(T)$',
        wording: {
          text: 'יהיו $V$ מרחב וקטורי ממימד 2 מעל שדה $\\mathbb{F}$ ו-$f:V\\to V$ אופרטור.\nהוכיחו כי אם $v\\in V$ וקטור עצמי של $f$ עם ערך עצמי $\\lambda\\in\\mathbb{F}$ אז $(T-\\lambda)\\mid\\chi_f(T)$.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2022 (תשפ"ב) — spring
  // ════════════════════════════════════════════════════════════════
  {
    code: '2022s_א_I',
    source: '80135_2022_2_1_1',
    year: 2022,
    moed: 'א',
    semester: 'spring',
    date: '25.07.22',
    lecturers: ["פרופ' אלכס גורביץ'", "פרופ' צליל סלע", 'ד"ר ארי שנידמן'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 4,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'],
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        points: 25,
        summary:
          'א) $A\\in M_n(\\mathbb{C})$ אנטי-סימטרית ($A=-A^t$) עם איברים ממשיים. הוכיחו ע"ע של $A$ הם מדומים טהורים (כלומר $\\lambda=ai$, $a\\in\\mathbb{R}$); ב) מצאו מטריצה לא-לכסינה $A\\in M_2(\\mathbb{R})$ עם ע"ע $\\lambda=1$ וו"ע $\\binom{1}{1}$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'self_adjoint',
            summary: 'ע"ע של $A=-A^t$ ממשית ⟹ מדומה טהור',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'diagonalization',
            summary: '$A\\in M_2(\\mathbb{R})$ לא לכסינה עם $\\lambda=1$ וו"ע $\\binom{1}{1}$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $A\\in M_n(\\mathbb{C})$ מטריצה אנטי-סימטרית ($A=-A^t$), עם איברים ממשיים. הוכיחו כי כל הערכים העצמיים של $A$ הם מדומים טהורים (כלומר $ai$ כש-$a\\in\\mathbb{R}$).',
            },
            {
              id: 'ב',
              text: 'מצאו מטריצה לא-לכסינה $A\\in M_2(\\mathbb{R})$ עם ערך עצמי $\\lambda=1$ ווקטור עצמי $\\begin{bmatrix}1\\\\1\\end{bmatrix}$.',
            },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        topics: ['matrix_similarity', 'bilinear_form'],
        points: 25,
        summary:
          'א) $A,B\\in M_n(\\mathbb{F})$ הפיכות. הוכיחו או תנו דוגמא נגדית: $A,B$ בהכרח חופפות כאשר: (i) $\\mathbb{F}=\\mathbb{C}$; (ii) $\\mathbb{F}=\\mathbb{R}$; ב) $B=\\begin{pmatrix}1&0&0\\\\a&1&0\\\\b&c&1\\end{pmatrix}, A=\\begin{pmatrix}1&0&0\\\\1&1&0\\\\0&1&1\\end{pmatrix}$. קבעו עבור אילו ערכי $a,b,c\\in\\mathbb{R}$ המטריצות $A$ ו-$B$ דומות',
        subparts: [
          {
            id: 'א.i',
            type: 'counterexample',
            topic: 'bilinear_form',
            summary: '$A,B$ הפיכות בהכרח חופפות מעל $\\mathbb{C}$?',
          },
          {
            id: 'א.ii',
            type: 'counterexample',
            topic: 'bilinear_form',
            summary: '$A,B$ הפיכות בהכרח חופפות מעל $\\mathbb{R}$?',
          },
          { id: 'ב', type: 'compute', topic: 'jordan_form', summary: '$a,b,c$ עבורם $A,B$ דומות' },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'נתונות $A,B\\in M_n(\\mathbb{F})$ הפיכות. הוכיחו או תנו דוגמא נגדית: $A,B$ בהכרח חופפות כאשר:',
            },
            { id: 'א.i', text: '$\\mathbb{F}=\\mathbb{C}$?' },
            { id: 'א.ii', text: '$\\mathbb{F}=\\mathbb{R}$?' },
            {
              id: 'ב',
              text: 'נתונות המטריצות $A=\\begin{bmatrix}1&0&0\\\\1&1&0\\\\0&1&1\\end{bmatrix},B=\\begin{bmatrix}1&0&0\\\\a&1&0\\\\b&c&1\\end{bmatrix}$. קבעו עבור אילו ערכי $a,b,c\\in\\mathbb{R}$ המטריצות $A$ ו-$B$ הן דומות.',
            },
          ],
        },
      },
      {
        id: 'Q3',
        number: 3,
        topics: ['minimal_polynomial'],
        points: 25,
        summary:
          'א) $A\\in M_n(\\mathbb{C})$ עם $A^m=I_n$ עבור $m\\in\\mathbb{N}$. בנוסף נתון של-$A$ יש ע"ע $\\lambda$ יחיד. הוכיחו $A=\\lambda I_n$; ב) $q:\\mathbb{R}^3\\to\\mathbb{R}$ תבנית ריבועית $q(x,y,z)=x^2+10y^2+3z^2+6xy+4yz$. האם קיים $0\\neq v\\in\\mathbb{R}^3$ עם $q(v)=0$?',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'diagonalization',
            summary: '$A^m=I$ + ע"ע יחיד ⟹ $A$ סקלרית',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'quadratic_form',
            summary: 'האם $\\exists v: q(v)=0$?',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $A\\in M_n(\\mathbb{C})$ כך ש-$A^m=I_n$ עבור $m\\in\\mathbb{N}$ כלשהו. בנוסף נתון של-$A$ יש ערך עצמי $\\lambda$ יחיד. הוכיחו כי $A=\\lambda I_n$.',
            },
            {
              id: 'ב',
              text: 'תהי $q:\\mathbb{R}^3\\to\\mathbb{R}$ תבנית ריבועית המוגדרת ע"י $q\\left(\\begin{bmatrix}x\\\\y\\\\z\\end{bmatrix}\\right)=x^2+10y^2+3z^2+6xy+4yz$. האם קיים $\\vec0\\ne v\\in\\mathbb{R}^3$ כך ש-$q(v)=0$? אם כן, מצאו $v$ שכזה. אם לא - הוכיחו.',
            },
          ],
        },
      },
      {
        id: 'Q4',
        number: 4,
        points: 25,
        summary:
          'א) $V$ ממ"פ ממ"ס, $U,W\\subseteq V$ ת"מ עם $U\\perp W$. יהי $v\\in V$ ו-$v_U,v_W$ ההטלות האורתוגונליות שלו על $U,W$ בהתאמה. הוכיחו $\\|v\\|^2\\geq\\|v_U\\|^2+\\|v_W\\|^2$; ב) הוכיחו $x,y,z\\in\\mathbb{R}$ חיוביים, $x+y+z=1$ ⟹ $(x\\sqrt{z}+y\\sqrt{x}+z\\sqrt{y})^2\\leq xyz(\\frac{1}{x}+\\frac{1}{y}+\\frac{1}{z})$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'orthogonal_projection',
            summary: '$\\|v\\|^2\\geq\\|v_U\\|^2+\\|v_W\\|^2$ עבור $U\\perp W$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'cauchy_schwarz',
            summary: 'אי-שוויון על $x+y+z=1$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $(V,\\langle\\cdot\\mid\\cdot\\rangle)$ מרחב מכפלה פנימית ממימד סופי. יהיו $U,W\\subseteq V$ תתי-מרחבים, $U\\perp W$. יהיו $v\\in V$ ו-$v_U,v_W$ ההטלות האורתוגונליות של $v$ על $U,W$, בהתאמה. הוכיחו כי $\\|v\\|^2\\ge\\|v_U\\|^2+\\|v_W\\|^2$.',
            },
            {
              id: 'ב',
              text: 'יהיו $x,y,z\\in\\mathbb{R}$ חיוביים, כך ש-$x+y+z=1$. הוכיחו כי: $\\left(x\\sqrt{z}+y\\sqrt{x}+z\\sqrt{y}\\right)^2\\le xyz\\left(\\frac1x+\\frac1y+\\frac1z\\right)$',
            },
          ],
        },
      },
      {
        id: 'Q5',
        number: 5,
        topics: ['invariant_subspace'],
        points: 25,
        summary:
          'א) $V$ ממ"ס מעל $\\mathbb{F}$, $f:V\\to V$. יהיו $u,w$ ו"ע של $f$ לערכים $\\lambda\\neq\\mu$ בהתאמה, ו-$W\\subseteq V$ ת"מ $f$-אינווריאנטי כך ש-$u+w\\in W$. הוכיחו $u,w\\in W$; ב) $A\\in M_7(\\mathbb{C})$ עם פ"מ $(X-1)^2(X-4)^2$ ו-$\\mathrm{rk}(A-4I_7)=4$. רשמו את כל מטריצות הז\'ורדן עבור $A$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'invariant_subspace',
            summary: 'ת"מ $f$-אינווריאנטי, $u+w\\in W$ ⟹ $u,w\\in W$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'jordan_form',
            summary: "ספירת ז'ורדנים של $A\\in M_7$ עם $m_T,\\mathrm{rk}$ נתונים",
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $V$ מרחב וקטורי מעל שדה $\\mathbb{F}$, ו-$f$ אופרטור לינארי על $V$. יהיו $u,w$ וקטורים עצמיים של $f$ השייכים לערכים העצמיים $\\lambda,\\mu$ בהתאמה, $\\lambda\\ne\\mu$. יהי $W\\subseteq V$ תת-מרחב $f$-אינווריאנטי כך ש-$u+v\\in W$. הוכיחו כי $u,v\\in W$.',
            },
            {
              id: 'ב',
              text: "רשמו את כל מטריצות ז'ורדן $A\\in M_7(\\mathbb{C})$ עם פולינום מינימלי $(X-1)^2(X-4)^2$ המקיימות $\\mathrm{rk}(A-4I_7)=4$.",
            },
          ],
        },
      },
    ],
  },
  {
    code: '2022s_ב_I',
    source: '80135_2022_2_2_1',
    year: 2022,
    moed: 'ב',
    semester: 'spring',
    date: '18.08.22',
    lecturers: ["פרופ' אלכס גורביץ'", "פרופ' צליל סלע", 'ד"ר ארי שנידמן'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 4,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'],
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        topics: ['matrix_similarity', 'normal_operator'],
        points: 25,
        summary:
          'א) $A\\in M_n(\\mathbb{C})$. הוכיחו $A$ דומה ל-$A^t$ (השחלוף); ב) הוכיחו לכל $x,y,z\\in\\mathbb{C}$ המקיימים $|y|=|z|$ קיים $a\\in\\mathbb{C}$ כך ש-$\\begin{pmatrix}x&y\\\\z&a\\end{pmatrix}$ ניתנת ללכסון אוניטרי',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'jordan_form',
            summary: '$A$ דומה ל-$A^t$ (שחלוף)',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'spectral_theorem_complex',
            summary: 'קיום $a$: $\\begin{pmatrix}x&y\\\\z&a\\end{pmatrix}$ לכסינה אוניטרית',
          },
        ],
        wording: {
          parts: [
            { id: 'א', text: 'תהי $A\\in M_n(\\mathbb{C})$. הוכיחו כי $A$ דומה ל-$A^t$.' },
            {
              id: 'ב',
              text: 'הוכיחו שלכל $x,y,z\\in\\mathbb{C}$ המקיימים $|y|=|z|$ קיים $a\\in\\mathbb{C}$ כך ש-$\\begin{bmatrix}x&y\\\\z&a\\end{bmatrix}$ לכסינה-אוניטרית.',
            },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        points: 25,
        summary:
          "א) $V$ ממ\"ס, $g:V\\times V\\to\\mathbb{R}$ תבנית ביליניארית סימטרית עם סיגנטורה (חתימה) שאינה $(0,n)$ ואינה $(n,0)$. הוכיחו שקיים $0\\neq v\\in V$ כך ש-$g(v,v)=0$; ב) $B=(v_1,\\ldots,v_n)$ בסיס $V$ מעל $\\mathbb{C}$, $f:V\\to V$ אופ' עם $f(v_i)=v_{i+1}$ עבור $1\\leq i<n$ ו-$f(v_n)=v_1$. חשבו את צורת ז'ורדן של $f$",
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'bilinear_form',
            summary: 'סיגנטורה לא מוגדרת ⟹ קיים $v\\neq0$: $g(v,v)=0$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'jordan_form',
            summary: "$f$ פרמוטציה ציקלית — צורת ז'ורדן",
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $V$ מרחב וקטורי ממימד סופי $n$. תהי $g:V\\times V\\to\\mathbb{R}$ תבנית בילינארית סימטרית עם סיגנטורה (חתימה) שאינה $(0,n)$ ואינה $(n,0)$. הוכיחו שקיים $0\\ne v\\in V$ כך ש-$g(v,v)=0$.',
            },
            {
              id: 'ב',
              text: "יהי $B=(v_1,\\dots,v_n)$ בסיס ל-$V$ מעל $\\mathbb{C}$. יהי $f:V\\to V$ האופרטור כך ש-$f(b_i)=b_{i+1}$ לכל $1\\le i<n$ ו-$f(b_n)=b_1$. חשבו את צורת ז'ורדן של $f$.",
            },
          ],
        },
      },
      {
        id: 'Q3',
        number: 3,
        points: 25,
        summary:
          'א) $V$ מ"מ מעל $\\mathbb{C}$, $f:V\\to V$ ל"ל מקיים $f^2=-\\mathrm{id}_V$. מצאו את כל הע"ע של $f$ והוכיחו $f$ לכסין; ב) נתון מ"פ פנימית $\\langle\\cdot|\\cdot\\rangle$ על $\\mathbb{R}^3$ כך שלכל $x,y,z\\in\\mathbb{R}$ מתקיים $\\left\\|\\binom{x}{y,z}\\right\\|^2=x^2+11y^2+12z^2+6xy+2yz-2xz$. מצאו בסיס אורתוגונלי של $\\mathbb{R}^3$ ביחס ל-$\\langle\\cdot|\\cdot\\rangle$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'diagonalization',
            summary: '$f^2=-I$ ⟹ ע"ע $\\pm i$ ו-$f$ לכסין',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'gram_schmidt',
            summary: "בסיס אורתוגונלי ל-$\\mathbb{R}^3$ עם נורמה לא-סטנ'",
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $V$ מרחב וקטורי מעל $\\mathbb{C}$, ו-$f$ אופרטור לינארי על $V$ המקיים $f^2=-\\mathrm{id}_V$. מצאו את כל הערכים העצמיים של $f$ והוכיחו כי $f$ לכסין.',
            },
            {
              id: 'ב',
              text: 'נתונה מכפלה פנימית $\\langle\\cdot\\mid\\cdot\\rangle$ על $\\mathbb{R}^3$ כך שלכל $x,y,z\\in\\mathbb{R}$ מתקיים $\\left\\|\\begin{bmatrix}x\\\\y\\\\z\\end{bmatrix}\\right\\|^2=x^2+11y^2+12z^2+6xy+2yz-2xz$. מצאו בסיס אורתוגונלי כלשהו של $\\mathbb{R}^3$ לפי $\\langle\\cdot\\mid\\cdot\\rangle$.',
            },
          ],
        },
      },
      {
        id: 'Q4',
        number: 4,
        points: 25,
        summary:
          'א) $V,\\langle\\cdot|\\cdot\\rangle$ ממ"פ ממ"ס, $W\\subseteq V$ ת"מ. $u,v\\in V$, $u_W,v_W$ ההטלות האורתוגונליות שלהן על $W$. הוכיחו $d(u_W,v_W)\\leq d(u,v)$ ($d$ פונקציית המרחק $d(x,y)=\\|x-y\\|$); ב) הוכיחו לכל $x_1,\\ldots,x_{2n}\\in\\mathbb{R}$ מתקיים $(x_1+\\ldots+x_{2n})^2\\leq(x_1^2+\\ldots+x_n^2+n)(x_{n+1}^2+\\ldots+x_{2n}^2+n)$ ומצאו את כל הערכים $x_1,\\ldots,x_{2n}$ עבורם מתקיים שוויון',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'orthogonal_projection',
            summary: '$d(u_W,v_W)\\leq d(u,v)$ — ההטלה מקצרת מרחקים',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'cauchy_schwarz',
            summary: 'אי-שוויון 2n + תנאי שוויון',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $(V,\\langle\\cdot\\mid\\cdot\\rangle)$ מרחב מכפלה פנימית ממימד סופי. יהי $W\\subseteq V$ תת-מרחב. יהיו $u,v\\in V$ ו-$u_W,v_W$ ההטלות האורתוגונליות של $u,v$ על $W$, בהתאמה. הוכיחו כי $d(u_W,v_W)\\le d(u,v)$. תזכורת: $d(x,y)=\\|x-y\\|$.',
            },
            {
              id: 'ב',
              text: 'הוכיחו כי לכל $x_1,\\dots,x_{2n}\\in\\mathbb{R}$ מתקיים $(x_1+\\dots+x_{2n})^2\\le(x_1^2+\\dots+x_n^2+n)(x_{n+1}^2+\\dots+x_{2n}^2+n)$. מצאו את כל הערכים של $x_1,\\dots,x_{2n}$ עבורם מתקיים שיוויון.',
            },
          ],
        },
      },
      {
        id: 'Q5',
        number: 5,
        points: 25,
        summary:
          "א) $0\\neq f:V\\to V$ אופ' נילפוטנטי. הוכיחו לא קיים תת-מרחב $f$-אינווריאנטי $U\\neq\\{0_V\\}$ עם $U\\oplus\\ker f=V$; ב) מצאו את כל הערכים $a\\in\\mathbb{C}$ עבורם המטריצה $\\begin{pmatrix}2&a&1\\\\0&2&0\\\\0&4&3+a\\end{pmatrix}\\in M_3(\\mathbb{C})$ ניתנת ללכסון",
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'nilpotent_basic',
            summary: 'אין $U\\neq 0$ אינווריאנטי: $U\\oplus\\ker f=V$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'diagonalization',
            summary: '$a\\in\\mathbb{C}$ עבורם המטריצה לכסינה',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $0\\ne f:V\\to V$ אופרטור נילפוטנטי. הוכיחו כי לא קיים תת-מרחב $f$-אינווריאנטי $U$ כך ש-$V=\\ker f\\oplus U$.',
            },
            {
              id: 'ב',
              text: 'מצאו את כל הערכים $a\\in\\mathbb{C}$ עבורם המטריצה $\\begin{bmatrix}2&a&1\\\\0&2&0\\\\0&4&3+a\\end{bmatrix}\\in M_3(\\mathbb{C})$ לכסינה.',
            },
          ],
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2023 (תשפ"ג) — winter
  // ════════════════════════════════════════════════════════════════
  {
    code: '2023w_א_I',
    source: '80135_2023_1_1_1',
    year: 2023,
    moed: 'א',
    semester: 'winter',
    date: '15.02.23',
    lecturers: ['מר איתמר צביק'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'חובה',
        points: 30,
        choose: 2,
        from: ['Q1', 'Q2'],
        mandatory: ['Q1', 'Q2'],
        note: "Q1: 16 נק', Q2: 14 נק'",
      },
      {
        name: 'חלק (א)',
        points: 14,
        choose: 1,
        from: ['Q3', 'Q4'],
        note: "כל שאלה 14 נק'",
      },
      {
        name: 'חלק (ב)',
        points: 56,
        choose: 4,
        from: ['Q5', 'Q6', 'Q7', 'Q8', 'Q9'],
        note: "כל שאלה 14 נק'",
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        points: 16,
        summary:
          "$V=\\mathbb{Q}^3$, $A=\\begin{pmatrix}1&&\\\\1&2&1\\\\-1&&1\\end{pmatrix}\\in M_3(\\mathbb{Q})$. (i) פולינום מינימלי $\\min_{e_1}(T)\\in\\mathbb{Q}[T]$ של $e_1=\\binom{1}{0,0}$ ביחס ל-$A$; (ii) בסיס ז'ורדן עבור $A$; (iii) תת-מרחב מקסימלי שצמצום $A$ אליו ניתן ללכסון",
        subparts: [
          {
            id: 'i',
            type: 'compute',
            topic: 'minimal_polynomial_vec',
            summary: '$\\min_{e_1}(T)$',
          },
          {
            id: 'ii',
            type: 'compute',
            topic: 'jordan_form',
            summary: "בסיס ז'ורדן ל-$A$",
          },
          {
            id: 'iii',
            type: 'compute',
            topic: 'diagonalization',
            summary: 'ת"מ מקסימלי שעליו $A$ לכסין',
          },
        ],
        wording: {
          text: 'יהיו $V=\\mathbb{Q}^3$ ו-$A=\\begin{bmatrix}1&&\\\\1&2&1\\\\-1&&1\\end{bmatrix}\\in M_3(\\mathbb{Q})$.',
          parts: [
            {
              id: 'i',
              text: 'מצאו את $\\min_{e_1}(T)\\in\\mathbb{Q}[T]$ הפולינום המינימלי של $e_1=\\begin{bmatrix}1\\\\0\\\\0\\end{bmatrix}$ ביחס ל-$A$.',
            },
            { id: 'ii', text: "מצאו בסיס ז'ורדן עבור $A$." },
            { id: 'iii', text: 'מצאו תת מרחב ממימד מקסימלי אשר הצמצום של $A$ אליו ניתן ללכסון.' },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        points: 14,
        summary:
          '$A=\\begin{pmatrix}&i\\\\i&\\end{pmatrix}\\in M_2(\\mathbb{C})$. מצאו ע"ע של $A$. $D,U\\in M_2(\\mathbb{C})$ אוניטרית, $D$ אלכסונית: $D=U^*AU$. חשבו $A^{203}$',
        subparts: [
          {
            id: 'i',
            type: 'compute',
            topic: 'diagonalization_compute',
            summary: 'ע"ע של $A$',
          },
          {
            id: 'ii',
            type: 'compute',
            topic: 'spectral_theorem_complex',
            summary: '$U$ אוניטרית: $D=U^*AU$',
          },
          {
            id: 'iii',
            type: 'compute',
            topic: 'diagonalization_compute',
            summary: '$A^{203}$',
          },
        ],
        wording: {
          text: 'תהי $A=\\begin{bmatrix}&i\\\\i&\\end{bmatrix}\\in M_2(\\mathbb{C})$.',
          parts: [
            { id: 'i', text: 'מצאו את כל הערכים העצמיים של $A$.' },
            {
              id: 'ii',
              text: 'מצאו $D,U\\in M_2(\\mathbb{C})$ עם $U$ אוניטרית ו-$D$ אלכסונית אשר $D=U^*AU$.',
            },
            { id: 'iii', text: 'חשבו $A^{203}$.' },
          ],
        },
      },
      {
        id: 'Q3',
        number: 3,
        type: 'compute',
        topic: 'orthogonal_projection',
        topics: ['gram_schmidt'],
        points: 14,
        summary:
          '$V=\\mathbb{R}^3$ עם המ"פ הסקלרית הסטנ\', $U=\\{x-2y+2z=0\\}\\subseteq V$. הפעילו תהליך גרם-שמידט על $\\left(\\binom{2}{2,1},\\binom{0}{1,1}\\right)$ כדי לקבל בסיס אורתונורמלי ל-$U$. מצאו את ההטלה האורתוגונלית של $\\binom{3}{3,0}$ על $U^\\perp$, המשלים האורתוגונלי של $U$. חשבו את המרחק מ-$\\binom{3}{3,0}$ ל-$U$',
        wording: {
          text: 'יהיו $V=\\mathbb{R}^3$ עם המכפלה הסקלרית הסטנדרטית ו-$U\\le V$ תת מרחב מוגדר על ידי $U:=\\left\\{\\begin{bmatrix}x\\\\y\\\\z\\end{bmatrix}\\in\\mathbb{R}^3:x-2y+2z=0\\right\\}$\nהפעילו את הליך Gram-Schmidt על $\\left(\\begin{bmatrix}2\\\\2\\\\1\\end{bmatrix},\\begin{bmatrix}0\\\\1\\\\1\\end{bmatrix}\\right)$ כדי להפיק בסיס אורתונורמלי של $U$.\nמצאו את ההטלה האורתוגונלית של $\\begin{bmatrix}3\\\\3\\\\0\\end{bmatrix}$ על $U^{\\perp}$, המשלים האורתוגונלי של $U$.\nחשבו את המרחק של הווקטור $\\begin{bmatrix}3\\\\3\\\\0\\end{bmatrix}$ מ-$U$.',
        },
      },
      {
        id: 'Q4',
        number: 4,
        points: 14,
        summary:
          "(א) הניחו ש-$A,B\\in M_2(\\mathbb{C})$ שתי מטריצות עם אותו פולינום אופייני ואותו פולינום מינימלי. הוכיחו כי לשתיהן יש אותה צורת ז'ורדן; (ב) תנו דוגמא לשתי מטריצות ז'ורדן שונות $A,B\\in M_4(\\mathbb{C})$ עם אותו פולינום אופייני ואותו פולינום מינימלי. הסבירו את תשובתכם",
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'jordan_form',
            summary: "$M_2$: $\\chi,m$ זהים ⟹ ז'ורדן זהה",
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'jordan_form',
            summary: "$M_4$: דוגמה ל-$\\chi,m$ זהים אך ז'ורדן שונה",
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: "נניח כי $A,B\\in M_2(\\mathbb{C})$ שתי מטריצות עם אותו פולינום אופייני ואותו פולינום מינימלי. הוכיחו כי לשתיהן יש אותה צורת ז'ורדן.",
            },
            {
              id: 'ב',
              text: "תנו דוגמה לשתי מטריצות ז'ורדן שונות $A,B\\in M_4(\\mathbb{C})$ עם אותו פולינום אופייני ואותו פולינום מינימלי. הסבירו את תשובתכם.",
            },
          ],
        },
      },
      {
        id: 'Q5',
        number: 5,
        type: 'proof_theorem',
        topic: 'spectral_theorem_real',
        points: 14,
        summary:
          '$A\\in M_2(\\mathbb{R})$ סימטרית. הוכיחו כי קיים $(u_1,u_2)$ בסיס אורתונורמלי של $\\mathbb{R}^2$ של ו"ע של $A$',
        wording: {
          text: 'תהי $A\\in M_2(\\mathbb{R})$ מטריצה סימטרית.\nהוכיחו כי קיים $(u_1,u_2)$ בסיס אורתונורמלי של $\\mathbb{R}^2$ של וקטורים עצמיים של $A$.',
        },
      },
      {
        id: 'Q6',
        number: 6,
        type: 'proof_theorem',
        topic: 'jordan_chain',
        points: 14,
        summary:
          '$V$ מ"מ ממ"ס מעל שדה $\\mathbb{F}$, $f:V\\to V$ אופ\'. יהי $0\\neq v\\in V$ עבורו מתקיים $f^2v\\neq0$, $f^3v=0$. הוכיחו $(v,fv,f^2v)$ בלתי תלויה לינארית ב-$V$',
        wording: {
          text: 'יהיו $V$ מרחב וקטורי ממימד סופי מעל שדה $\\mathbb{F}$ ו-$f:V\\to V$ אופרטור לינארי.\nיהי $0\\ne v\\in V$ עבורו מתקיים $f^3v=0$, $f^2v\\ne0$.\nהוכיחו כי $(v,fv,f^2v)$ סדרה בלתי תלויה לינארית ב-$V$.',
        },
      },
      {
        id: 'Q7',
        number: 7,
        type: 'proof_theorem',
        topic: 'primary_decomposition',
        points: 14,
        summary:
          '$V$ מ"מ ממ"ס מעל שדה $\\mathbb{F}$, $f:V\\to V$ אופ\'. יהיו $P,Q\\in\\mathbb{F}[T]$ זרים זה לזה, קרי $\\gcd(P,Q)=1$. הוכיחו: $V=\\ker P(f)\\oplus\\ker Q(f)$ אם $P(f)Q(f)=0$',
        wording: {
          text: 'יהיו $V$ מרחב וקטורי ממימד סופי מעל שדה $\\mathbb{F}$ ו-$f:V\\to V$ אופרטור לינארי.\nיהיו $P,Q\\in\\mathbb{F}[T]$ זרים זה לזה, קרי $\\gcd(P,Q)=1$.\nהוכיחו כי אם $P(f)Q(f)=0$ אז $V=\\ker P(f)\\oplus\\ker Q(f)$.',
        },
      },
      {
        id: 'Q8',
        number: 8,
        type: 'proof_theorem',
        topic: 'minimal_polynomial',
        points: 14,
        summary:
          '$V$ מ"מ ממ"ס מעל שדה $\\mathbb{F}$, $f:V\\to V$ אופ\' לינארי. יהיו $\\lambda\\in\\mathbb{F}$ ו-$\\mu(T)\\in\\mathbb{F}[T]$ הפ"מ של $f$. הוכיחו $\\lambda$ ע"ע של $f$ אם ורק אם $\\lambda$ שורש של $\\mu(T)$',
        wording: {
          text: 'יהיו $V$ מרחב וקטורי ממימד סופי מעל שדה $\\mathbb{F}$ ו-$f:V\\to V$ אופרטור לינארי.\nיהיו $\\lambda\\in\\mathbb{F}$ ו-$\\mu(T)\\in\\mathbb{F}[T]$ הפולינום המינימלי של $f$.\nהוכיחו כי $\\lambda$ ערך עצמי של $f$ אם ורק אם $\\lambda$ שורש של $\\mu(T)$.',
        },
      },
      {
        id: 'Q9',
        number: 9,
        points: 14,
        summary:
          '$V$ ממ"פ ממ"ס מעל $\\mathbb{C}$, $f:V\\to V$ אופ\'. (א) הוכיחו כי קיים $\\lambda\\in\\mathbb{C}$ ע"ע של $f$; (ב) הוכיחו: אם $f$ אוניטרי ו-$\\lambda\\in\\mathbb{C}$ ע"ע של $f$ אז $|\\lambda|=1$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'eigenvalue_definition',
            summary: 'קיים ע"ע מעל $\\mathbb{C}$',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'unitary_operator',
            summary: '$f$ אוניטרי, $\\lambda$ ע"ע ⟹ $|\\lambda|=1$',
          },
        ],
        wording: {
          text: 'יהיו $V$ מרחב מכפלה פנימית ממימד סופי מעל $\\mathbb{C}$ ו-$f:V\\to V$ אופרטור.',
          parts: [
            { id: 'א', text: 'הוכיחו כי קיים $\\lambda\\in\\mathbb{C}$ ערך עצמי של $f$.' },
            {
              id: 'ב',
              text: 'הוכיחו כי אם $f$ אוניטרי ו-$\\lambda\\in\\mathbb{C}$ ערך עצמי של $f$ אז $|\\lambda|=1$.',
            },
          ],
        },
      },
    ],
  },
  {
    code: '2023w_ב_I',
    source: '80135_2023_1_2_1',
    year: 2023,
    moed: 'ב',
    semester: 'winter',
    date: '10.03.23',
    lecturers: ['מר איתמר צביק'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'חובה',
        points: 30,
        choose: 2,
        from: ['Q1', 'Q2'],
        mandatory: ['Q1', 'Q2'],
        note: "Q1: 16 נק', Q2: 14 נק'",
      },
      {
        name: 'חלק (א)',
        points: 14,
        choose: 1,
        from: ['Q3', 'Q4'],
        note: "כל שאלה 14 נק'",
      },
      {
        name: 'חלק (ב)',
        points: 56,
        choose: 4,
        from: ['Q5', 'Q6', 'Q7', 'Q8', 'Q9'],
        note: "כל שאלה 14 נק'",
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        points: 16,
        summary:
          "$A=\\begin{pmatrix}1&0&0\\\\0&4&-1\\\\0&1&2\\end{pmatrix}\\in M_3(\\mathbb{R})$. (i) מצאו מטריצה $J$ בצורת ז'ורדן הדומה למטריצה $A$; (ii) מצאו מטריצה הפיכה $P\\in M_3(\\mathbb{R})$ כך שמתקיים $J=P^{-1}AP$; (iii) מצאו וקטור ציקלי של $A$, קרי וקטור שתת-מרחב הציקלי שנוצר על ידו באמצעות $A$ הוא $\\mathbb{R}^3$",
        subparts: [
          {
            id: 'i',
            type: 'compute',
            topic: 'jordan_form',
            summary: "$J$ ז'ורדן הדומה ל-$A$",
          },
          {
            id: 'ii',
            type: 'compute',
            topic: 'jordan_form',
            summary: '$P$ הפיכה: $J=P^{-1}AP$',
          },
          {
            id: 'iii',
            type: 'compute',
            topic: 'cyclic_subspace',
            summary: 'ו"ע ציקלי של $A$',
          },
        ],
        wording: {
          text: 'תהי $A=\\begin{bmatrix}1&0&0\\\\0&4&-1\\\\0&1&2\\end{bmatrix}\\in M_3(\\mathbb{R})$.',
          parts: [
            { id: 'i', text: "מצאו מטריצה $J$ בצורת ז'ורדן אשר דומה למטריצה $A$." },
            {
              id: 'ii',
              text: 'מצאו מטריצה הפיכה $P\\in M_3(\\mathbb{R})$ כך שמתקיים $J=P^{-1}AP$.',
            },
            {
              id: 'iii',
              text: 'מצאו וקטור ציקלי של $A$, קרי וקטור שתת מרחב הציקלי שנוצר על ידו באמצעות $A$ הוא $\\mathbb{R}^3$.',
            },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        points: 14,
        summary:
          '$A=\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}\\in M_2(\\mathbb{R})$. מצאו ע"ע של $A$. $D,O\\in M_2(\\mathbb{R})$, $O$ אורתוגונלית, $D$ אלכסונית: $D=O^tAO$. חשבו $A^{2023}\\binom{-2}{1}$',
        subparts: [
          {
            id: 'i',
            type: 'compute',
            topic: 'diagonalization_compute',
            summary: 'ע"ע של $A$',
          },
          {
            id: 'ii',
            type: 'compute',
            topic: 'spectral_theorem_real',
            summary: '$O$ אורתוגונלית: $D=O^tAO$',
          },
          {
            id: 'iii',
            type: 'compute',
            topic: 'diagonalization_compute',
            summary: 'חשבו $A^{2023}\\binom{-2}{1}$',
          },
        ],
        wording: {
          text: 'תהי $A=\\begin{bmatrix}1&2\\\\2&4\\end{bmatrix}\\in M_2(\\mathbb{R})$.',
          parts: [
            { id: 'i', text: 'מצאו את כל הערכים העצמיים של $A$.' },
            {
              id: 'ii',
              text: 'מצאו $D,O\\in M_2(\\mathbb{R})$ עם $O$ אורתוגונלית ו-$D$ אלכסונית אשר $D=O^tAO$.',
            },
            { id: 'iii', text: 'חשבו $A^{2023}\\begin{bmatrix}-2\\\\1\\end{bmatrix}$.' },
          ],
        },
      },
      {
        id: 'Q3',
        number: 3,
        type: 'compute',
        topic: 'orthogonal_projection',
        points: 14,
        summary:
          '$V=M_2(\\mathbb{R})$ עם המ"פ הפנימית $\\langle A|B\\rangle=\\mathrm{Tr}(A^tB)$. בסיס אורתונורמלי לתת-המרחב $U=\\mathrm{Span}\\left(\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix},\\begin{pmatrix}1&1\\\\0&0\\end{pmatrix}\\right)$. חשבו את $p_U\\left(\\begin{pmatrix}1&0\\\\2&0\\end{pmatrix}\\right)$, ההטלה האורתוגונלית של הוקטור על תת המרחב $U$. חשבו את המרחק מ-$\\begin{pmatrix}1&0\\\\2&0\\end{pmatrix}$ ל-$U$',
        wording: {
          text: 'יהי $V=M_2(\\mathbb{R})$ עם המכפלה הפנימית $\\langle A\\mid B\\rangle=\\mathrm{Tr}(A^tB)$\nמצאו בסיס אורתונורמלי לתת המרחב $U=\\mathrm{Span}\\left(\\begin{bmatrix}1&1\\\\1&1\\end{bmatrix},\\begin{bmatrix}1&1\\\\0&0\\end{bmatrix}\\right)$.\nחשבו את $p_U\\left(\\begin{bmatrix}1&0\\\\2&0\\end{bmatrix}\\right)$ ההטלה האורתוגונלית של הווקטור $\\begin{bmatrix}1&0\\\\2&0\\end{bmatrix}$ על תת המרחב $U$.\nחשבו את המרחק של הווקטור $\\begin{bmatrix}1&0\\\\2&0\\end{bmatrix}$ מ-$U$.',
        },
      },
      {
        id: 'Q4',
        number: 4,
        points: 14,
        summary:
          "(א) כתבו את כל מטריצות ז'ורדן $J\\in M_6(\\mathbb{C})$ עד כדי סידור בלוקים, המקיימות $\\mu_J(T)=(T-2)^2(T-3)^3$; (ב) לכל אחת מהמטריצות שמצאתם בסעיף א', מצאו את הפולינום האופייני $\\chi_J(T)$ ואת הריבוי הגאומטרי של כל אחד מהערכים העצמיים. הסבירו את תשובתכם",
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'jordan_form',
            summary: "כל ז'ורדנים $\\in M_6$ עם $\\mu_J=(T-2)^2(T-3)^3$",
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'diagonalization',
            summary: 'פ"א וריבוי גאומטרי לכל ז\'ורדן',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: "כתבו את כל מטריצות ז'ורדן $J\\in M_6(\\mathbb{C})$ עד כדי סידור בלוקים המקיימות $\\mu_J(T)=(T-2)^2(T-3)^3$.",
            },
            {
              id: 'ב',
              text: "לכל אחת מהמטריצות שמצאתם בסעיף א', מצאו את הפולינום האופייני $\\chi_J(T)$ ואת הריבוי הגאומטרי של כל אחד מהערכים העצמיים. הסבירו את תשובתכם.",
            },
          ],
        },
      },
      {
        id: 'Q5',
        number: 5,
        type: 'proof_theorem',
        topic: 'spectral_theorem_complex',
        points: 14,
        summary:
          '$V$ ממ"פ פנימית ממ"ד 2 מעל $\\mathbb{C}$, $f:V\\to V$ אוניטרי. הוכיחו: קיים $B=(b_1,b_2)$ בסיס אורתונורמלי של $V$ כך ש-$D=[f]_B=\\begin{pmatrix}\\lambda&\\\\&\\mu\\end{pmatrix}\\in M_2(\\mathbb{C})$ אלכסונית',
        wording: {
          text: 'יהיו $V$ מרחב מכפלה פנימית ממימד 2 מעל $\\mathbb{C}$ ו-$f:V\\to V$ אופרטור אוניטרי.\nהוכיחו כי קיים $\\mathcal{B}=(b_1,b_2)$ בסיס אורתונורמלי כך ש-$D=[f]_{\\mathcal{B}}=\\begin{bmatrix}\\lambda&\\\\&\\mu\\end{bmatrix}\\in M_2(\\mathbb{C})$, קרי המטריצה המייצגת את $f$ בבסיס $\\mathcal{B}$ היא אלכסונית.',
        },
      },
      {
        id: 'Q6',
        number: 6,
        type: 'proof_theorem',
        topic: 'projection_reflection',
        topics: ['primary_decomposition'],
        points: 14,
        summary:
          '$V$ מ"מ מעל שדה $\\mathbb{F}$, $f:V\\to V$ אופ\' לינארי המקיים $f^2=f$. הוכיחו כי קיימים תת-מרחבים $U,W\\leq V$ כך ש-$f$ ההטלה על $U$ במקביל ל-$W$',
        wording: {
          text: 'יהיו $V$ מרחב וקטורי מעל שדה $\\mathbb{F}$ ו-$f:V\\to V$ אופרטור לינארי אשר מקיים $f^2=f$.\nהוכיחו כי קיימים תת מרחבים $U,W\\le V$ כך ש-$f$ ההטלה על $U$ במקביל ל-$W$.',
        },
      },
      {
        id: 'Q7',
        number: 7,
        type: 'proof_theorem',
        topic: 'orthogonal_operator',
        points: 14,
        summary:
          '$V$ ממ"פ אוקלידית ממ"ד 2, $f:V\\to V$ אופ\' לינארי. הגדירו $f$ אורתוגונלי. הוכיחו $f$ אורתוגונלי אמ"מ לכל $(u_1,u_2)$ בסיס אורתונורמלי של $V$, $(fu_1,fu_2)$ הוא בסיס אורתונורמלי של $V$',
        wording: {
          text: 'יהיו $V$ מרחב אוקלידי ממימד 2 ו-$f:V\\to V$ אופרטור לינארי.\nהגדירו: $f$ אופרטור אורתוגונלי.\nהוכיחו כי $f$ אורתוגונלי אם ורק אם לכל $(u_1,u_2)$ בסיס אורתונורמלי של $V$, $(fu_1,fu_2)$ הנו בסיס אורתונורמלי של $V$.',
        },
      },
      {
        id: 'Q8',
        number: 8,
        type: 'proof_theorem',
        topic: 'diagonalization',
        topics: ['minimal_polynomial'],
        points: 14,
        summary:
          '$V$ מ"מ ממ"ד 2 מעל $\\mathbb{C}$, $f:V\\to V$ אופ\' לינארי. הוכיחו כי $f$ לכסין אמ"מ הפ"מ של $f$ לינארי או מהצורה $\\mu(T)=(T-\\lambda)(T-\\delta)$ עם $\\lambda\\neq\\delta$',
        wording: {
          text: 'יהיו $V$ מרחב וקטורי ממימד 2 מעל $\\mathbb{C}$ ו-$f:V\\to V$ אופרטור לינארי.\nהוכיחו כי $f$ אופרטור לכסין אם ורק אם הפולינום המינימלי של $f$ לינארי או מהצורה $\\mu(T)=(T-\\lambda)(T-\\delta)$ עם $\\lambda\\ne\\delta$.',
        },
      },
      {
        id: 'Q9',
        number: 9,
        points: 14,
        summary:
          '$V$ ממ"פ ממ"ס מעל $\\mathbb{C}$, $f:V\\to V$ אופ\'. (א) הוכיחו כי קיים $\\lambda\\in\\mathbb{C}$ ע"ע של $f$; (ב) הוכיחו: אם $f$ צמוד לעצמו ו-$\\lambda\\in\\mathbb{C}$ ע"ע של $f$ אז $\\lambda\\in\\mathbb{R}$',
        subparts: [
          {
            id: 'א',
            type: 'proof_theorem',
            topic: 'eigenvalue_definition',
            summary: 'קיום ע"ע מעל $\\mathbb{C}$',
          },
          {
            id: 'ב',
            type: 'proof_theorem',
            topic: 'self_adjoint',
            summary: '$f$ צמוד לעצמו ⟹ ע"ע ב-$\\mathbb{R}$',
          },
        ],
        wording: {
          text: 'יהיו $V$ מרחב מכפלה פנימית ממימד סופי מעל $\\mathbb{C}$ ו-$f:V\\to V$ אופרטור.',
          parts: [
            { id: 'א', text: 'הוכיחו כי קיים $\\lambda\\in\\mathbb{C}$ ערך עצמי של $f$.' },
            {
              id: 'ב',
              text: 'הוכיחו כי אם $f$ צמוד לעצמו ו-$\\lambda\\in\\mathbb{C}$ ערך עצמי של $f$ אז $\\lambda\\in\\mathbb{R}$.',
            },
          ],
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2024 (תשפ"ד) — Moed A.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2024w_א_I',
    source: '80135_2024_1_1_1',
    year: 2024,
    moed: 'א',
    semester: 'winter',
    date: '09.04.24',
    lecturers: ['ד"ר שי אברה'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 4,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'],
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        points: 25,
        summary:
          '(1) $\\mathbb{F}$ שדה, $a,b,c,d\\in\\mathbb{F}$. הוכיחו כי $A=\\begin{pmatrix}a&1&0\\\\0&a&0\\\\b&c&d\\end{pmatrix}$ אינה לכסינה; (2) $V$ ממ"פ פנימית מעל $\\mathbb{R}$ ממ"ס, $T:V\\to V$ אופרטור. הוכיחו $T$ אורתוגונלי ($T^*T=I_V$) אמ"מ $\\|T(v)\\|=\\|v\\|$ לכל $v\\in V$',
        subparts: [
          {
            id: '1',
            type: 'proof_short',
            topic: 'diagonalization',
            summary: '$A=\\begin{pmatrix}a&1&0\\\\0&a&0\\\\b&c&d\\end{pmatrix}$ אינה לכסינה',
          },
          {
            id: '2',
            type: 'proof_theorem',
            topic: 'orthogonal_operator',
            summary: '$T^*T=I_V$ ⟺ $\\|Tv\\|=\\|v\\|$ לכל $v$',
          },
        ],
        wording: {
          parts: [
            {
              id: '1',
              text: 'יהיו $a,b,c,d\\in\\mathbb{F}$. הוכיחו כי $A=\\begin{pmatrix}a&1&0\\\\0&a&0\\\\b&c&d\\end{pmatrix}$ איננה לכסינה.',
            },
            {
              id: '2',
              text: 'יהי $V$ מרחב מכפלה פנימית מעל $\\mathbb{R}$ ממימד סופי ו-$T:V\\to V$ אופרטור. הוכיחו כי $T$ אורתוגונלי ($T^*T=I_V$) אם ורק אם $\\|T(v)\\|=\\|v\\|$ לכל $v\\in V$.',
            },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        topics: ['primary_decomposition'],
        points: 25,
        summary:
          '(1) $T:V\\to V$ ממ"ס, $T^2=T$. נסמן $\\mathrm{im}(T)=\\{T(v):v\\in V\\}$. הוכיחו $V=\\ker(T)\\oplus\\mathrm{im}(T)$; (2) $V=M_2(\\mathbb{R})$ עם $\\langle A,B\\rangle=\\mathrm{trace}(A^tB)$, $T(A)=\\tfrac12(A+A^t)$. מצאו בסיס אורתונורמלי $B$ כך ש-$[T]_B$ אלכסונית',
        subparts: [
          {
            id: '1',
            type: 'proof_theorem',
            topic: 'projection_reflection',
            summary: '$T^2=T$ ⟹ $V=\\ker T\\oplus\\mathrm{im}\\,T$',
          },
          {
            id: '2',
            type: 'compute',
            topic: 'spectral_theorem_real',
            summary: '$T(A)=\\tfrac12(A+A^t)$: בסיס אורתונורמלי שבו $[T]_B$ אלכסונית',
          },
        ],
        wording: {
          parts: [
            {
              id: '1',
              text: 'יהי $V$ מרחב וקטורי סוף מימדי ויהי $T:V\\to V$ אופרטור המקיים $T^2=T$. נסמן $\\mathrm{im}(T)=\\{T(v)\\mid v\\in V\\}$. הוכיחו כי $V=\\ker(T)\\oplus\\mathrm{im}(T)$.',
            },
            {
              id: '2',
              text: 'יהי $V=M_2(\\mathbb{R})$ המרחב מכפלה פנימית ביחס למכפלה הפנימית $\\langle,\\rangle:V\\times V\\to\\mathbb{R},\\quad\\langle A,B\\rangle=\\mathrm{trace}(A^tB)=(A^tB)_{11}+(A^tB)_{22}$. נגדיר את האופרטור $T:V\\to V$ על ידי $T(A)=\\frac12(A+A^t)$. מצאו בסיס אורתונורמלי $B$ כך ש-$[T]_B$ מטריצה אלכסונית.',
            },
          ],
        },
      },
      {
        id: 'Q3',
        number: 3,
        points: 25,
        summary:
          '(1) $A=\\begin{pmatrix}1&2&3\\\\4&4&4\\\\3&2&1\\end{pmatrix}\\in M_3(\\mathbb{R})$. מצאו $P,B\\in M_3(\\mathbb{R})$, $P$ הפיכה, כך ש-$A^{100}P=PB$; (2) מצאו $0\\neq x\\in\\mathbb{R}^n$ שעבורו $\\frac{(x_1+2x_2+\\ldots+nx_n)^2}{x_1^2+\\ldots+x_n^2}$ מקבל ערך מקסימלי, והוכיחו שהוא המקסימום',
        subparts: [
          {
            id: '1',
            type: 'compute',
            topic: 'diagonalization_compute',
            summary: '$A^{100}P=PB$ עבור $P$ הפיכה',
          },
          {
            id: '2',
            type: 'compute',
            topic: 'cauchy_schwarz',
            summary: 'מקסום $(x_1+2x_2+\\ldots+nx_n)^2/\\sum x_i^2$ (קושי-שוורץ)',
          },
        ],
        wording: {
          parts: [
            {
              id: '1',
              text: 'תהי $A=\\begin{pmatrix}1&2&3\\\\4&4&4\\\\3&2&1\\end{pmatrix}\\in M_3(\\mathbb{R})$. מצאו זוג מטריצות $P,B\\in M_3(\\mathbb{R})$, כאשר $P$ הפיכה, כך ש-$A^{100}P=PB$.',
            },
            {
              id: '2',
              text: 'מצאו $0\\ne x=(x_1,x_2,\\dots,x_n)\\in\\mathbb{R}^n$ כך שהביטוי $\\frac{(x_1+2x_2+\\dots+nx_n)^2}{x_1^2+x_2^2+\\dots+x_n^2}$ מקבל את הערך המקסימלי האפשרי, והוכיחו שהוא אכן המקסימום.',
            },
          ],
        },
      },
      {
        id: 'Q4',
        number: 4,
        topics: ['cayley_hamilton'],
        points: 25,
        summary:
          '(1) $A\\in M_n(\\mathbb{F})$, $Z=\\mathrm{span}\\{I,A,A^2,A^3,\\ldots\\}\\leq M_n(\\mathbb{F})$. הוכיחו $\\dim(Z)\\leq n$; (2) $A=\\begin{pmatrix}2&-1&0\\\\-1&2&-1\\\\0&-1&2\\end{pmatrix}\\in M_3(\\mathbb{R})$. מצאו $D$ אלכסונית ו-$O$ אורתוגונלית כך ש-$D=O^tAO$',
        subparts: [
          {
            id: '1',
            type: 'proof_short',
            topic: 'minimal_polynomial',
            summary: '$\\dim\\mathrm{span}\\{I,A,A^2,\\ldots\\}\\leq n$',
          },
          {
            id: '2',
            type: 'compute',
            topic: 'spectral_theorem_real',
            summary: 'לכסון אורתוגונלי $D=O^tAO$ למטריצה סימטרית',
          },
        ],
        wording: {
          parts: [
            {
              id: '1',
              text: 'תהי $A\\in M_n(\\mathbb{F})$ ונתבונן בתת מרחב $Z=\\mathrm{span}\\{I,A,A^2,A^3,\\dots\\}\\le M_n(\\mathbb{F})$. הוכיחו כי $\\dim(Z)\\le n$.',
            },
            {
              id: '2',
              text: 'יהי $A=\\begin{pmatrix}2&-1&0\\\\-1&2&-1\\\\0&-1&2\\end{pmatrix}\\in M_3(\\mathbb{R})$. מצאו $D\\in M_3(\\mathbb{R})$ אלכסונית ו-$O\\in M_3(\\mathbb{R})$ אורתוגונלית כך ש-$D=O^tAO$.',
            },
          ],
        },
      },
      {
        id: 'Q5',
        number: 5,
        points: 25,
        summary:
          '(1) $A=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}\\in M_2(\\mathbb{C})$ המקיימת $a+d=0$ ו-$ad-bc\\neq0$. הוכיחו כי קיימת $B\\in M_2(\\mathbb{C})$ כך ש-$B^2=A$; (2) $V=\\mathbb{R}^3$ עם המ"פ הסקלרית, $U=\\mathrm{span}\\left\\{\\begin{pmatrix}1\\\\2\\\\-2\\end{pmatrix},\\begin{pmatrix}1\\\\5\\\\1\\end{pmatrix}\\right\\}$, $P_U$ ההטלה האורתוגונלית על $U$. חשבו את $[P_U]_E$, המטריצה המייצגת של $P_U$ ביחס לבסיס הסטנדרטי',
        subparts: [
          {
            id: '1',
            type: 'proof_short',
            topic: 'diagonalization',
            summary: '$\\mathrm{tr}A=0$, $\\det A\\neq0$ ⟹ קיימת $B$ עם $B^2=A$',
          },
          {
            id: '2',
            type: 'compute',
            topic: 'orthogonal_projection',
            summary: '$[P_U]_E$ עבור $U=\\mathrm{span}\\{(1,2,-2),(1,5,1)\\}$',
          },
        ],
        wording: {
          parts: [
            {
              id: '1',
              text: 'תהי $A=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}\\in M_2(\\mathbb{C})$ המקיימת $a+d=0$ ו-$ad-bc\\ne0$. הוכיחו כי קיימת $B\\in M_2(\\mathbb{C})$ כך ש-$B^2=A$.',
            },
            {
              id: '2',
              text: 'יהי $V=\\mathbb{R}^3$ עם המכפלה הפנימית הסקלרית, $U=\\mathrm{span}\\left\\{\\begin{pmatrix}1\\\\2\\\\-2\\end{pmatrix},\\begin{pmatrix}1\\\\5\\\\1\\end{pmatrix}\\right\\}$ ויהי $P_U$ החטלה האורתוגונלית על $U$. חשבו את $[P_U]_E$ המטריצה המייצגת של $P_U$ ביחס לבסיס הסטנדרטי.',
            },
          ],
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2024 (תשפ"ד) — Moed B.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2024w_ב_I',
    source: '80135_2024_1_2_1',
    year: 2024,
    moed: 'ב',
    semester: 'winter',
    date: '26.05.24',
    lecturers: ['ד"ר שי אברה'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 4,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'],
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        points: 25,
        summary:
          '(1) $A\\in M_5(\\mathbb{R})$ עם $\\mathrm{rank}(I+A)=\\mathrm{rank}(2I-A)=3$ ו-$\\det(A)=20$. הוכיחו $A$ לכסינה ומצאו מטריצה אלכסונית הדומה לה; (2) $V$ ממ"פ פנימית ממ"ס מעל $\\mathbb{C}$, יהי $B$ בסיס אורתונורמלי, $T:V\\to V$ אופרטור. הוכיחו: $T$ אוניטרי אמ"מ $[T]_B$ אוניטרית',
        subparts: [
          {
            id: '1',
            type: 'proof_short',
            topic: 'diagonalization',
            summary: '$A\\in M_5$ עם דרגות נתונות ו-$\\det=20$ ⟹ לכסינה',
          },
          {
            id: '2',
            type: 'proof_theorem',
            topic: 'unitary_operator',
            summary: '$T$ אוניטרי ⟺ $[T]_B$ אוניטרית',
          },
        ],
        wording: {
          parts: [
            {
              id: '1',
              text: 'תהי $A\\in M_5(\\mathbb{R})$ כך ש-$\\det(A)=20$ ו-$\\mathrm{rank}(I+A)=\\mathrm{rank}(2I-A)=3$. הוכיחו כי $A$ היא לכסינה ומצאו מטריצה אלכסונית הדומה לה.',
            },
            {
              id: '2',
              text: 'יהי $V$ מרחב מכפלה פנימית מעל $\\mathbb{C}$ ממימד סופי, יהי $B$ בסיס אורתונורמלי ויהי $T:V\\to V$ אופרטור. הוכיחו כי $T$ אוניטרי אם ורק אם $[T]_B$ אוניטרי.',
            },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        points: 25,
        summary:
          '(1) $V$ ממ"ס, $T:V\\to V$ אופ\' לכסין. נסמן $\\mathrm{im}(T)=\\{T(v)|v\\in V\\}$. הוכיחו $\\ker(T)\\cap\\mathrm{im}(T)=\\{0\\}$; (2) $A\\in M_n(\\mathbb{R})$. הראו שקיימת $B\\in M_n(\\mathbb{R})$ עם $B^2=A^tA$',
        subparts: [
          {
            id: '1',
            type: 'proof_short',
            topic: 'diagonalization',
            summary: '$T$ לכסין ⟹ $\\ker T\\cap\\mathrm{im}\\,T=\\{0\\}$',
          },
          {
            id: '2',
            type: 'proof_short',
            topic: 'self_adjoint',
            summary: '$B\\in M_n(\\mathbb{R})$: $B^2=A^tA$',
          },
        ],
        wording: {
          parts: [
            {
              id: '1',
              text: 'יהי $V$ מרחב וקטורי סוף מימדי ויהי $T:V\\to V$ אופרטור לכסין. נסמן $\\mathrm{im}(T)=\\{T(v)\\mid v\\in V\\}$. הוכיחו כי $\\ker(T)\\cap\\mathrm{im}(T)=\\{0\\}$.',
            },
            {
              id: '2',
              text: 'תהי $A\\in M_n(\\mathbb{R})$. הראו שקיימת $B\\in M_n(\\mathbb{R})$ כך ש-$B^2=A^tA$.',
            },
          ],
        },
      },
      {
        id: 'Q3',
        number: 3,
        topics: ['matrix_similarity'],
        points: 25,
        summary:
          '(1) הראו שהמטריצות $A=\\begin{pmatrix}1&4&0\\\\0&2&0\\\\0&5&3\\end{pmatrix}, B=\\begin{pmatrix}3&0&0\\\\4&2&5\\\\0&0&1\\end{pmatrix}$ דומות; (2) הראו לכל $a,b,c\\in\\mathbb{R}$ מתקיים $(a^2b+b^2c+c^2a)(ab^2+bc^2+ca^2)\\geq 9a^2b^2c^2$',
        subparts: [
          {
            id: '1',
            type: 'compute',
            topic: 'diagonalization',
            summary: "$A,B$ דומות (בדיקת ז'ורדן/חיתוך)",
          },
          {
            id: '2',
            type: 'proof_short',
            topic: 'cauchy_schwarz',
            summary: '$(a^2b+b^2c+c^2a)(ab^2+bc^2+ca^2)\\geq 9a^2b^2c^2$',
          },
        ],
        wording: {
          parts: [
            {
              id: '1',
              text: 'הראו שהמטריצות $A=\\begin{pmatrix}1&4&0\\\\0&2&0\\\\0&5&3\\end{pmatrix}$ ו-$B=\\begin{pmatrix}3&0&0\\\\4&2&5\\\\0&0&1\\end{pmatrix}$ דומות.',
            },
            {
              id: '2',
              text: 'הראו כי לכל $a,b,c\\in\\mathbb{R}$ מתקיים $(a^2b+b^2c+c^2a)(ab^2+bc^2+ca^2)\\ge9a^2b^2c^2$.',
            },
          ],
        },
      },
      {
        id: 'Q4',
        number: 4,
        points: 25,
        summary:
          '(1) $V$ מ"מ מעל $\\mathbb{R}$, $T:V\\to V$ אופ\', $\\alpha_1<\\ldots<\\alpha_n\\in\\mathbb{R}$, $v_1,\\ldots,v_n\\in V$ עם $T(v_k)=\\alpha_k\\cdot v_k$ לכל $k=1,\\ldots,n$. הוכיחו $v_1,\\ldots,v_n$ בלתי תלויים לינארית; (2) $V=\\mathbb{R}^2$ עם המ"פ הפנימית "הבאה" (אין צורך להוכיח שזאת מכ"פ): $\\langle,\\rangle:V\\times V\\to\\mathbb{R}$, $\\langle v,u\\rangle=v^t\\begin{pmatrix}2&-3\\\\-3&6\\end{pmatrix}u$. הפעילו את תהליך גרם-שמידט על הבסיס הסטנדרטי',
        subparts: [
          {
            id: '1',
            type: 'proof_theorem',
            topic: 'eigenvectors_independent',
            summary: 'ו"ע לע"ע שונים בת"ל',
          },
          {
            id: '2',
            type: 'compute',
            topic: 'gram_schmidt',
            summary: 'גרם-שמידט עם מ"פ לא-סטנ\' על $\\mathbb{R}^2$',
          },
        ],
        wording: {
          parts: [
            {
              id: '1',
              text: 'יהי $V$ מרחב וקטורי מעל $\\mathbb{R}$, $T:V\\to V$ אופרטור, $\\alpha_1<\\dots<\\alpha_n\\in\\mathbb{R}$ ו-$v_1,\\dots,v_n\\in V$ כך ש-$T(v_k)=\\alpha_k\\cdot v_k$ לכל $k=1,\\dots,n$. הוכיחו כי $v_1,\\dots,v_n$ הם בלתי תלויים לינארית.',
            },
            {
              id: '2',
              text: 'יהי $V=\\mathbb{R}^2$ עם המכפלה הפנימית הבאה (אין צורך להוכיח שזאת מכ"פ) $\\langle,\\rangle:V\\times V\\to\\mathbb{R},\\quad\\langle v,u\\rangle=v^t\\begin{pmatrix}2&-3\\\\-3&6\\end{pmatrix}u$. הפעילו את תהליך גרם-שמידט על הבסיס הסטנדרטי.',
            },
          ],
        },
      },
      {
        id: 'Q5',
        number: 5,
        points: 25,
        summary:
          '(1) $A=\\begin{pmatrix}2&1\\\\-6&7\\end{pmatrix}\\in M_2(\\mathbb{R})$. חשבו את $A^{100}$; (2) $A\\in M_n(\\mathbb{C})$. הראו כי $\\ker(A)=\\ker(A^*A)$',
        subparts: [
          {
            id: '1',
            type: 'compute',
            topic: 'diagonalization_compute',
            summary: 'חשבו $A^{100}$ עבור $A=\\begin{pmatrix}2&1\\\\-6&7\\end{pmatrix}$',
          },
          {
            id: '2',
            type: 'proof_short',
            topic: 'self_adjoint',
            summary: '$\\ker(A)=\\ker(A^*A)$',
          },
        ],
        wording: {
          parts: [
            {
              id: '1',
              text: 'תהי $A=\\begin{pmatrix}2&1\\\\-6&7\\end{pmatrix}\\in M_2(\\mathbb{R})$. חשבו את $A^{100}$.',
            },
            { id: '2', text: 'תהי $A\\in M_n(\\mathbb{C})$. הראו כי $\\ker(A)=\\ker(A^*A)$.' },
          ],
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2024 (תשפ"ד) — Moed C.  Note: the paper is labeled "Moed B"; coded "C" here
  //  to distinguish it from Avraham's Moed B that year.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2024s_ב_I',
    source: '80135_2024_2_2_1',
    year: 2024,
    moed: 'ב',
    semester: 'spring',
    date: '03.09.24',
    lecturers: ["פרופ' אלכס גורביץ'", "אורי פרזנצ'בסקי"],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 8,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'Q7', 'Q8', 'Q9'],
        note: "ענו על 8 מתוך 9 שאלות; כל שאלה 13 נק', הציון המרבי 100",
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        points: 13,
        type: 'compute',
        topic: 'determinant_basics',
        summary:
          '$a\\in\\mathbb{R}$; חשבו דטרמיננטה של המטריצה הטרי-דיאגונלית $A\\in M_5(\\mathbb{R})$ ($a$ באלכסון, $1$ מעליו ומתחתיו); עבור אילו ערכי $a$ היא הפיכה',
        wording: {
          text: 'יהי $a\\in\\mathbb{R}$. המטריצה $A\\in M_{5\\times5}(\\mathbb{R})$ מוגדרת באופן הבא: $A=\\begin{bmatrix}a&1&0&0&0\\\\1&a&1&0&0\\\\0&1&a&1&0\\\\0&0&1&a&1\\\\0&0&0&1&a\\end{bmatrix}$\nחשבו את הדטרמיננטה של $A$ וקבעו עבור אילו ערכי $a$ המטריצה $A$ הפיכה.',
        },
      },
      {
        id: 'Q2',
        number: 2,
        points: 13,
        type: 'counterexample',
        topic: 'commuting_operators',
        topics: ['invariant_subspace'],
        summary:
          '$S\\circ T=T\\circ S$, $\\lambda$ ע"ע של $S$, $V_\\lambda$ המרחב העצמי. הוכיחו/הפריכו: (א) $\\lambda$ בהכרח ע"ע של $T$; (ב) $V_\\lambda$ בהכרח $T$-אינווריאנטי',
        wording: {
          text: 'יהי $V$ מרחב וקטורי מעל $\\mathbb{F}$, ויהיו $T,S:V\\longrightarrow V$ אופרטורים לינאריים כך ש-$S\\circ T=T\\circ S$, $\\lambda\\in\\mathbb{F}$ ערך עצמי של $S$, $V_\\lambda$ המרחב העצמי של $\\lambda$ ביחס ל-$S$.\nעבור כל אחת מהטענות הבאות, קבעו אם היא נכונה או שגויה והוכיחו/הפריכו אותה בהתאם.\nא) $\\lambda$ הוא בהכרח ערך עצמי של $T$.\nב) $V_\\lambda$ הוא בהכרח תת-מרחב $T$-אינווריאנטי.',
        },
      },
      {
        id: 'Q3',
        number: 3,
        points: 13,
        type: 'compute',
        topic: 'diagonalization',
        topics: ['char_polynomial', 'matrix_similarity'],
        summary:
          'האם $A=\\begin{pmatrix}0&2&0\\\\3&0&2\\\\5&3&0\\end{pmatrix}$, $B=\\begin{pmatrix}0&2&0\\\\4&0&2\\\\5&2&0\\end{pmatrix}\\in M_3(\\mathbb{C})$ דומות? הסבירו',
        wording: {
          text: 'האם המטריצות $A=\\begin{bmatrix}0&2&0\\\\3&0&2\\\\5&3&0\\end{bmatrix},B=\\begin{bmatrix}0&2&0\\\\4&0&2\\\\5&2&0\\end{bmatrix}\\in M_{3\\times3}(\\mathbb{C})$ דומות? הסבירו את תשובתכם.',
        },
      },
      {
        id: 'Q4',
        number: 4,
        points: 13,
        type: 'proof_short',
        topic: 'orthogonal_operator',
        summary:
          '$V$ ממ"פ ממשי ממ"ס, $T:V\\to V$ כך שלכל וקטור יחידה $v$ גם $T(v)$ וקטור יחידה ⟹ $T$ אורתוגונלי',
        wording: {
          text: 'יהי $V$ מרחב מכפלה פנימית מעל $\\mathbb{R}$, $T:V\\to V$ אופרטור לינארי כך שלכל וקטור יחידה $v\\in V$ מתקיים כי גם $T(v)$ הוא וקטור יחידה.\nהוכיחו כי $T$ אורתוגונלי.\nתזכורת: וקטור $u\\in V$ נקרא וקטור יחידה כאשר $\\|u\\|=1$.',
        },
      },
      {
        id: 'Q5',
        number: 5,
        points: 13,
        type: 'proof_short',
        topic: 'cauchy_schwarz',
        summary:
          'הוכיחו לכל $x,y\\in\\mathbb{R}$: $x^2+xy+y^2\\leq\\sqrt{(2x^2+y^2)(x^2+2y^2)}$; קבעו עבור אילו $x,y$ מתקיים שוויון',
        wording: {
          text: 'הוכיחו כי לכל $x,y\\in\\mathbb{R}$ מתקיים $x^2+xy+y^2\\le\\sqrt{(2x^2+y^2)(x^2+2y^2)}$\nוקבעו עבור אלו $x,y$ מתקיים השוויון.',
        },
      },
      {
        id: 'Q6',
        number: 6,
        points: 13,
        type: 'proof_short',
        topic: 'nilpotent_classify',
        summary:
          '$A\\in M_{n\\times n}(\\mathbb{R})$, $A^k=0$ ⟹ הוכיחו $\\mathrm{rk}\\,A\\leq\\frac{(k-1)n}{k}$',
        wording: {
          text: 'נתונה $A\\in M_{n\\times n}(\\mathbb{R})$ כך ש-$A^k=0$. הוכיחו כי $\\mathrm{rk}\\,A\\le\\frac{(k-1)n}{k}$.',
        },
      },
      {
        id: 'Q7',
        number: 7,
        points: 13,
        type: 'compute',
        topic: 'gram_schmidt',
        summary:
          '$\\mathbb{R}^4$ (מ"פ סטנדרטית), $S=\\{(1,1,-1,-2),(-2,-2,1,1)\\}$: (א) בסיס כלשהו ל-$S^\\perp$; (ב) בסיס אורתונורמלי ל-$\\mathrm{Span}(S)$',
        wording: {
          text: 'נתבונן ב-$\\mathbb{R}^4$ עם המכפלה הסקלרית (המכפלה הפנימית הסטנדרטית). נסמן $S=\\left\\{\\begin{bmatrix}1\\\\1\\\\-1\\\\-2\\end{bmatrix},\\begin{bmatrix}-2\\\\-2\\\\1\\\\1\\end{bmatrix}\\right\\}\\subseteq\\mathbb{R}^4$.\nא) מצאו בסיס כלשהו ל-$S^{\\perp}$.\nב) מצאו בסיס אורתונורמלי ל-$\\mathrm{Span}(S)$.',
        },
      },
      {
        id: 'Q8',
        number: 8,
        points: 13,
        type: 'proof_short',
        topic: 'orthogonal_projection',
        summary:
          '$u_1,u_2$ ההיטלים האורתוגונליים של $v_1,v_2$ על תת-מרחב $U$; הוכיחו $\\langle u_1\\mid v_2\\rangle=\\langle v_1\\mid u_2\\rangle$',
        wording: {
          text: 'יהי $V$ מרחב מכפלה פנימית ממימד סופי, $v_1,v_2\\in V$, $U$ תת-מרחב של $V$, $u_1$ הוא ההיטל האורתוגונלי של $v_1$ על $U$, $u_2$ הוא ההיטל האורתוגונלי של $v_2$ על $U$. הוכיחו כי $\\langle u_1\\mid v_2\\rangle=\\langle v_1\\mid u_2\\rangle$.',
        },
      },
      {
        id: 'Q9',
        number: 9,
        points: 13,
        type: 'compute',
        topic: 'spectral_theorem_real',
        summary:
          '$A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}\\in M_2(\\mathbb{R})$; מצאו $O$ אורתוגונלית כך ש-$O^{-1}AO$ אלכסונית; קבעו האם קיים $x\\in\\mathbb{R}^2$: $(Ax)^tx<0$',
        wording: {
          text: 'נתונה $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}\\in M_{2\\times2}(\\mathbb{R})$. מצאו מטריצה אורתוגונלית $O\\in M_{2\\times2}(\\mathbb{R})$ כך ש-$O^{-1}AO$ אלכסונית\nוקבעו האם קיים $x\\in\\mathbb{R}^2$ כך ש-$(Ax)^tx<0$, כלומר המכפלה הסקלרית של $Ax$ ו-$x$ שלילית.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2025 (תשפ"ה) — Moed A.  Note: the paper's header says "תשפ"ד" but the date
  //  is תשפ"ה (header typo).
  // ════════════════════════════════════════════════════════════════
  {
    code: '2025w_א_I',
    source: '80135_2025_1_1_1',
    year: 2025,
    moed: 'א',
    semester: 'winter',
    date: '23.02.25',
    lecturers: ['ד"ר שי אברה'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 4,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'],
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        points: 25,
        summary:
          '(א) $\\mathbb{F}$ שדה, $a\\in\\mathbb{F}$, $A=\\begin{pmatrix}-a+4&a-2&0\\\\-a+2&a&2\\\\0&0&3\\end{pmatrix}\\in M_3(\\mathbb{F})$. מצאו עבור אילו ערכים של $a$ המטריצה הנ"ל היא לכסינה; (ב) $A\\in M_n(\\mathbb{C})$ נורמלית עם ע"ע $\\lambda_1,\\ldots,\\lambda_n$. הוכיחו כי $A$ הרמיטית אם ורק אם כל הערכים העצמיים ממשיים',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'diagonalization',
            summary: '$a\\in\\mathbb{F}$ עבורם $A$ לכסינה',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'normal_operator',
            summary: '$A$ נורמלית ⟹ ($A$ הרמיטית ⟺ הע"ע ממשיים)',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $\\mathbb{F}$ שדה, יהי $a\\in\\mathbb{F}$ ותהי $A=\\begin{pmatrix}-a+4&a-2&0\\\\-a+2&a&2\\\\0&0&3\\end{pmatrix}\\in M_3(\\mathbb{F})$. מצאו עבור אילו ערכים של $a$ המטריצה הנ"ל היא לכסינה.',
            },
            {
              id: 'ב',
              text: 'תהי $A\\in M_n(\\mathbb{C})$ נורמלית ויהיו $\\lambda_1,\\dots,\\lambda_n\\in\\mathbb{C}$ הערכים העצמיים של $A$. הוכיחו כי $\\lambda_1,\\dots,\\lambda_n\\in\\mathbb{R}$ אם ורק אם $A$ הרמיטית.',
            },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        topics: ['minimal_polynomial'],
        points: 25,
        summary:
          '(א) $T$ אופרטור על מ"מ $V$, $m_T$ הפ"מ של $T$. לכל $v\\in V$ יהי $Z_v$ המרחב הציקלי שלו ביחס ל-$T$. הוכיחו: $\\deg m_T=1$ ⟺ ($\\forall 0\\neq v\\in V$, $\\dim Z_v=1$); (ב) $V=\\mathbb{R}^4$ ממ"פ פנימית ביחס למ"פ הסקלרית, $W=\\mathrm{Span}\\left\\{\\binom{1}{-1,0,0},\\binom{0}{0,1,-1},\\binom{0}{1,-1,0}\\right\\}\\subseteq V$. מצאו בסיס אורתונורמלי ל-$W$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'cyclic_subspace',
            summary: '$\\deg m_T=1$ ⟺ $\\dim Z_v=1\\,\\forall v$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'gram_schmidt',
            summary: 'בסיס אורתונורמלי ל-$W\\subseteq\\mathbb{R}^4$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $T$ אופרטור על מרחב וקטורי $V$, יהי $m_T$ הפולינום המינימלי של $T$ ולכל $v\\in V$ יהי $Z_v$ המרחב הציקלי שלו ביחס ל-$T$. הוכיחו כי $\\deg m_T=1\\iff(\\forall0\\ne v\\in V,\\ \\dim Z_v=1)$',
            },
            {
              id: 'ב',
              text: 'יהי $V=\\mathbb{R}^4$ מרחב המכפלה הפנימית ביחס למכפלה הסקלרית ויהי $W=\\mathrm{Span}\\left\\{\\begin{pmatrix}1\\\\-1\\\\0\\\\0\\end{pmatrix},\\begin{pmatrix}0\\\\0\\\\1\\\\-1\\end{pmatrix},\\begin{pmatrix}0\\\\1\\\\-1\\\\0\\end{pmatrix}\\right\\}\\subseteq V$. מצאו בסיס אורתונורמלי ל-$W$.',
            },
          ],
        },
      },
      {
        id: 'Q3',
        number: 3,
        topics: ['matrix_similarity'],
        points: 25,
        summary:
          '(א) $A=\\begin{pmatrix}1&3\\\\0&2\\end{pmatrix}, B=\\begin{pmatrix}a&b\\\\4b&a\\end{pmatrix}\\in M_2(\\mathbb{C})$. עבור אילו ערכים של $a,b\\in\\mathbb{C}$ המטריצות דומות?; (ב) הוכיחו לכל $0<a,b,c,d\\in\\mathbb{R}$ מתקיים $\\frac{16}{a+b+c+d}\\leq\\frac{1}{a}+\\frac{1}{b}+\\frac{1}{c}+\\frac{1}{d}$ ותנו תנאי הכרחי ומספיק על $a,b,c,d$ למתי שוויון מתקיים',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'diagonalization',
            summary: '$a,b\\in\\mathbb{C}$ עבורם $A,B$ דומות',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'cauchy_schwarz',
            summary: '$16/(a+b+c+d)\\leq 1/a+1/b+1/c+1/d$ + שוויון',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $A=\\begin{pmatrix}1&3\\\\0&2\\end{pmatrix},B=\\begin{pmatrix}a&b\\\\4b&a\\end{pmatrix}\\in M_2(\\mathbb{C})$. עבור אילו ערכים של $a,b\\in\\mathbb{C}$ המטריצות דומות?',
            },
            {
              id: 'ב',
              text: 'יהיו $0<a,b,c,d\\in\\mathbb{R}$. הוכיחו כי $\\frac{16}{a+b+c+d}\\le\\frac1a+\\frac1b+\\frac1c+\\frac1d$ ותנו תנאי הכרחי ומספיק על $a,b,c,d$ למתי שוויון מתקיים.',
            },
          ],
        },
      },
      {
        id: 'Q4',
        number: 4,
        points: 25,
        summary:
          "(א) הוכיחו כי קיימת צורת ז'ורדן למטריצה הבאה ומצאו אותה: $A=\\begin{pmatrix}2&1&1&1&1\\\\0&2&0&1&1\\\\0&0&2&1&1\\\\0&0&0&2&1\\\\0&0&0&0&2\\end{pmatrix}\\in M_5(\\mathbb{C})$; (ב) $A\\in M_3(\\mathbb{R})$ צמודה לעצמה. הוכיחו שקיימת $B\\in M_3(\\mathbb{R})$ צמודה לעצמה כך ש-$B^3=A$",
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'jordan_form',
            summary:
              "קיום ומציאת צורת ז'ורדן ל-$A\\in M_5(\\mathbb{C})$ משולשית עליונה עם 2 באלכסון",
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'spectral_theorem_real',
            summary: '$A\\in M_3(\\mathbb{R})$ צמודה לעצמה ⟹ קיימת $B$ צמודה לעצמה: $B^3=A$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: "הוכיחו כי קיימת צורת ז'ורדן למטריצה הבאה ומצאו אותה $A=\\begin{pmatrix}2&1&1&1&1\\\\0&2&0&1&1\\\\0&0&2&1&1\\\\0&0&0&2&1\\\\0&0&0&0&2\\end{pmatrix}\\in M_5(\\mathbb{C})$",
            },
            {
              id: 'ב',
              text: 'תהי $A\\in M_3(\\mathbb{R})$ צמודה עצמית. הוכיחו שקיימת $B\\in M_3(\\mathbb{R})$ צמודה עצמית כך ש-$B^3=A$.',
            },
          ],
        },
      },
      {
        id: 'Q5',
        number: 5,
        topics: ['matrix_similarity'],
        points: 25,
        summary:
          '(א) $A\\in M_3(\\mathbb{C})$. הוכיחו כי $A$ דומה ל-$A^t$; (ב) $V$ ממ"פ פנימית מעל הממשיים ויהיו $v,u\\in V$. הוכיחו: $\\|v\\|=\\|u\\|$ אמ"מ $u+v\\perp u-v$. האם הטענה נכונה גם מעל המרוכבים? הוכיחו או תנו דוגמא נגדית',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'jordan_form',
            summary: '$A\\in M_3(\\mathbb{C})$ דומה ל-$A^t$',
          },
          {
            id: 'ב',
            type: 'counterexample',
            topic: 'norm_basics',
            summary: '$\\|v\\|=\\|u\\|$ ⟺ $u+v\\perp u-v$ (ממשי vs מרוכב)',
          },
        ],
        wording: {
          parts: [
            { id: 'א', text: 'תהי $A\\in M_3(\\mathbb{C})$. הוכיחו כי $A$ דומה ל-$A^t$.' },
            {
              id: 'ב',
              text: 'יהי $V$ מרחב מכפלה פנימית מעל הממשיים ויהיו $v,u\\in V$. הוכיחו כי אם $\\|v\\|=\\|u\\|$ אז $u+v\\perp u-v$. האם הטענה נכונה גם מעל המרוכבים? הוכיחו או תנו דוגמא נגדית.',
            },
          ],
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2025 (תשפ"ה) — Moed B.  Source: full PDF pp. 159–160 (last exam in the file).
  //  Distinct from Moed A (23.2.25): 5 questions, each with parts A/B.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2025w_ב_I',
    source: '80135_2025_1_2_1',
    year: 2025,
    moed: 'ב',
    semester: 'winter',
    date: '19.03.25',
    lecturers: ['ד"ר שי אברה'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 4,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'],
        note: "ענו על 4 מתוך 5 שאלות — 25 נק' כל אחת; כל שאלה בשני סעיפים א/ב",
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        topics: ['trace_basics'],
        points: 25,
        summary:
          '(א) $A\\in M_6(\\mathbb{Q})$ מדרגה $2$ עם פולינום אופייני $p_A$ המקיים $x^2-2x-15\\mid p_A$; חשבו את $\\mathrm{tr}(A^2)$; (ב) $V$ ממ"פ ממשי ממימד אי-זוגי, $T$ אורתוגונלי וצמוד לעצמו, $B$ בסיס עם $\\det[T]_B=1$ ⟹ קיים $0\\neq v\\in V$: $T(v)=v$',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'char_polynomial',
            summary:
              '$A\\in M_6(\\mathbb{Q})$, rank $2$, $x^2-2x-15\\mid p_A$ ⟹ $\\mathrm{tr}(A^2)$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'orthogonal_operator',
            summary:
              '$T$ אורתוגונלי+צמוד לעצמו, ממד אי-זוגי, $\\det=1$ ⟹ $\\exists v\\neq0$: $Tv=v$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $A\\in M_6(\\mathbb{Q})$ מדרגה $\\mathrm{rank}A=2$ ועם פולינום אופייני $P_A$ המקיים $x^2-2x-15\\mid P_A$. חשבו את העקבה של ריבוע המטריצה $\\mathrm{tr}(A^2)$.',
            },
            {
              id: 'ב',
              text: 'יהי $V$ מרחב מכפלה פנימית ממשי ממימד אי זוגי. יהי $T$ אופרטור אורתוגונלי וצמוד עצמית על $V$. יהי $B\\subset V$ בסיס ונניח $\\det[T]_B=1$. הוכיחו שקיים $0\\ne v\\in V$ כך ש-$T(v)=v$.',
            },
          ],
        },
      },
      {
        id: 'Q2',
        number: 2,
        points: 25,
        summary:
          '(א) $a\\neq b\\in\\mathbb{Q}$; מצאו בסיס של וקטורים עצמיים לאופרטור $T:\\mathbb{Q}^3\\to\\mathbb{Q}^3$, $T(x,y,z)=(ax+by+bz,\\,bx+ay+bz,\\,bx+by+az)$; (ב) $U,W\\subseteq V$ תתי-מרחבים ⟹ $(U+W)^\\perp=U^\\perp\\cap W^\\perp$',
        subparts: [
          {
            id: 'א',
            type: 'compute',
            topic: 'diagonalization_compute',
            summary: 'בסיס ו"ע ל-$T(x,y,z)=(ax+by+bz,bx+ay+bz,bx+by+az)$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'orthogonal_complement',
            summary: '$(U+W)^\\perp=U^\\perp\\cap W^\\perp$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהיו $a,b\\in\\mathbb{Q}$, $a\\ne b$. מצאו בסיס של וקטורים עצמיים לאופרטור הבא $T:\\mathbb{Q}^3\\to\\mathbb{Q}^3,\\quad T\\begin{pmatrix}x\\\\y\\\\z\\end{pmatrix}=\\begin{pmatrix}ax+by+bz\\\\bx+ay+bz\\\\bx+by+az\\end{pmatrix}$',
            },
            {
              id: 'ב',
              text: 'יהי $V$ מרחב מכפלה פנימית ו-$U,W\\subseteq V$ תתי-מרחבים. הראו כי $(U+W)^{\\perp}=U^{\\perp}\\cap W^{\\perp}$',
            },
          ],
        },
      },
      {
        id: 'Q3',
        number: 3,
        points: 25,
        summary:
          '(א) $A\\in M_n(\\mathbb{F})$ הפיכה ⟹ קיים $Q\\in\\mathbb{F}[x]$: $A^{-1}=Q(A)$; (ב) עבור אילו $1\\leq n\\in\\mathbb{Z}$ הפונקציה $f(x_1,\\ldots,x_n)=\\frac{\\left(\\sum_{k=1}^n\\sqrt{k}\\,x_k\\right)^2}{\\sum_{k=1}^n x_k^2}$ מקיימת $f(x)\\leq 15$ לכל $x\\neq0$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'cayley_hamilton',
            summary: '$A$ הפיכה ⟹ $A^{-1}=Q(A)$ (קיילי-המילטון)',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'cauchy_schwarz',
            summary: '$f(x)=(\\sum\\sqrt{k}x_k)^2/\\sum x_k^2\\leq 15$ — עבור אילו $n$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $A\\in M_n(\\mathbb{F})$ הפיכה. הוכיחו כי קיים $Q\\in\\mathbb{F}[x]$ כך ש-$A^{-1}=Q(A)$.',
            },
            {
              id: 'ב',
              text: 'עבור איזה ערכי $1\\le n\\in\\mathbb{Z}$ הפונקציה הבאה $f:\\mathbb{R}^n\\setminus\\{0\\}\\to\\mathbb{R},\\quad f(x_1,\\dots,x_n)=\\frac{\\left(\\sum_{k=1}^n\\sqrt{k}x_k\\right)^2}{\\sum_{k=1}^n x_k^2}$ מקיימת $f(x)\\le15$ לכל $0\\ne x\\in\\mathbb{R}^n$.',
            },
          ],
        },
      },
      {
        id: 'Q4',
        number: 4,
        points: 25,
        summary:
          '(א) $T$ אופרטור ממשי עם $p_T=x^2+4$ ⟹ לכל $0\\neq v\\in V$ המרחב הציקלי $Z_{T,v}=V$; (ב) $T$ הרמיטי עם ע"ע $\\lambda_1,\\ldots,\\lambda_n$ ⟹ $\\langle v,Tv\\rangle\\in\\mathbb{R}$, $\\lambda_i\\in\\mathbb{R}$, ושקילות $0<\\lambda_i\\Leftrightarrow 0<\\langle v,Tv\\rangle\\,\\forall v\\neq0$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'cyclic_subspace',
            summary: '$p_T=x^2+4$ ⟹ $Z_{T,v}=V$ לכל $v\\neq0$',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'self_adjoint',
            summary:
              '$T$ הרמיטי: ע"ע ממשיים ו-$0<\\lambda_i\\Leftrightarrow 0<\\langle v,Tv\\rangle$ (אופרטור חיובי)',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'יהי $T$ אופרטור מעל מרחב וקטורי ממשי $V$ עם פולינום אופייני $P_T=x^2+4\\in\\mathbb{R}[x]$. הוכיחו כי לכל $0\\ne v\\in V$ המרחב הציקלי של $v$ ביחס ל-$T$ הוא כל המרחב $V$.',
            },
            {
              id: 'ב',
              text: 'יהי $V$ מרחב מכפלה פנימית מעל המרוכבים, יהי $T$ אופרטור הרמיטי על $V$ ויהיו $\\lambda_1,\\dots,\\lambda_n\\in\\mathbb{C}$ הערכים העצמיים של $T$. הוכיחו כי: (1) $\\langle v,Tv\\rangle\\in\\mathbb{R}$ לכל $v\\in V$, (2) $\\lambda_1,\\dots,\\lambda_n\\in\\mathbb{R}$ ו-(3) שתי התכונות הבאות שקולות $0<\\lambda_1,\\dots,\\lambda_n\\iff(\\forall0\\ne v\\in V,\\ 0<\\langle v,Tv\\rangle)$',
            },
          ],
        },
      },
      {
        id: 'Q5',
        number: 5,
        topics: ['minimal_polynomial', 'projection_reflection'],
        points: 25,
        summary:
          '(א) $A\\in M_n(\\mathbb{R})$, $A^2=I$; אם $1$ הוא הע"ע היחיד של $A$ ⟹ $A=I$; (ב) $V=M_2(\\mathbb{R})$, $\\langle A,B\\rangle=\\mathrm{trace}(A^tB)$, $W=\\mathrm{span}\\left\\{\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix},\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}\\right\\}$; חשבו $P_W\\left(\\begin{pmatrix}1&2\\\\0&0\\end{pmatrix}\\right)$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'diagonalization',
            summary: '$A^2=I$ + ע"ע יחיד $1$ ⟹ $A=I$',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'orthogonal_projection',
            summary:
              '$P_W\\left(\\begin{pmatrix}1&2\\\\0&0\\end{pmatrix}\\right)$ ב-$M_2(\\mathbb{R})$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $A\\in M_n(\\mathbb{R})$ כך ש-$A^2=I$. הוכיחו כי אם $1$ הוא הע"ע היחיד של $A$ אז $A=I$.',
            },
            {
              id: 'ב',
              text: 'יהי $V=M_2(\\mathbb{R})$ עם המכפלה הפנימית (אין צורך להוכיח עובדה זו) $\\langle,\\rangle:V\\times V\\to\\mathbb{R},\\quad\\langle A,B\\rangle=\\mathrm{trace}(A^tB)$. נסמן $W=\\mathrm{span}\\left\\{\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix},\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}\\right\\}\\le V$ ויהי $P_W$ ההטלה האורתוגונלית על $W$. חשבו את $P_W\\left(\\begin{pmatrix}1&2\\\\0&0\\end{pmatrix}\\right)$ (ניתן לתת תשובה שהיא צירוף לינארי של 2 או 3 וקטורים).',
            },
          ],
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2025 (תשפ"ה) — spring, Moed A. Coded "2025s" because the winter exams
  //  of that year already hold 2025_א_I and 2025_ב_I.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2025s_א_I',
    source: '80135_2025_2_1_1',
    year: 2025,
    moed: 'א',
    semester: 'spring',
    date: '13.07.25',
    lecturers: ["פרופ' אלכס גורביץ'", 'ליאור יאנובסקי'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 8,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'Q7', 'Q8', 'Q9'],
        note: "ענו על 8 מתוך 9 שאלות; כל שאלה 13 נק', הציון המרבי 100",
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        points: 13,
        type: 'proof_short',
        topic: 'eigenvalue_definition',
        summary:
          '$T:\\mathbb{R}^n\\to\\mathbb{R}^n$ אופ\' לינארי, $w_1,\\ldots,w_k\\in\\mathbb{R}^n$ ו"ע של $T$ כך ש-$w_1,\\ldots,w_k\\notin\\ker(T)$. הוכיחו: אם $\\dim\\ker(T)>n-k$ אז $(w_1,\\ldots,w_k)$ תלויה לינארית',
        wording: {
          text: 'יהי $T:\\mathbb{R}^n\\to\\mathbb{R}^n$ אופרטור לינארי ויהיו $w_1,\\dots,w_k\\in\\mathbb{R}^n$ וקטורים עצמיים של $T$ כך ש-$w_1,\\dots,w_k\\notin\\ker(T)$.\nהוכיחו כי אם $\\dim\\ker(T)>n-k$, אז $(w_1,\\dots,w_k)$ תלויה לינארית.',
        },
      },
      {
        id: 'Q2',
        number: 2,
        points: 13,
        type: 'compute',
        topic: 'diagonalization',
        summary:
          '$A=\\begin{pmatrix}1&1&1\\\\0&a&0\\\\0&0&b\\end{pmatrix}\\in M_3(\\mathbb{C})$. עבור אילו ערכים של $a$ ו-$b$ המטריצה $A$ לכסינה?',
        wording: {
          text: 'תהי מטריצה $A=\\begin{pmatrix}1&1&1\\\\0&a&0\\\\0&0&b\\end{pmatrix}\\in M_3(\\mathbb{C})$. עבור אילו ערכים של $a$ ו-$b$ המטריצה $A$ לכסינה?',
        },
      },
      {
        id: 'Q3',
        number: 3,
        points: 13,
        topics: ['projection_reflection'],
        summary:
          '$\\sigma:\\{1,\\ldots,n\\}\\to\\{1,\\ldots,n\\}$ תמורה עם $\\sigma^2=Id$, ו-$P_\\sigma=(p_{ij})\\in M_n(\\mathbb{R})$ מטריצת התמורה ($p_{ij}=1$ אם $i=\\sigma(j)$, אחרת $0$). א) הוכיחו: $P_\\sigma$ לכסינה ו-$1$ ע"ע של $P_\\sigma$; ב) הוכיחו: $\\dim(V_1)\\geq\\frac{n}{2}$, כאשר $V_1$ המרחב העצמי של $P_\\sigma$ לע"ע $1$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'diagonalization',
            summary: '$P_\\sigma$ לכסינה ו-$1$ ע"ע שלה',
          },
          {
            id: 'ב',
            type: 'proof_short',
            topic: 'diagonalization',
            summary: '$\\dim V_1\\geq\\frac{n}{2}$',
          },
        ],
        wording: {
          text: 'תהי $\\sigma:\\{1,\\dots,n\\}\\to\\{1,\\dots,n\\}$ תמורה המקיימת $\\sigma^2=Id$. נסמן ב-$P_\\sigma=(p_{ij})\\in M_n(\\mathbb{R})$ את מטריצת התמורה של $\\sigma$, כלומר $p_{ij}=\\begin{cases}1 & i=\\sigma(j)\\\\0 & \\text{else}\\end{cases}$.',
          parts: [
            { id: 'א', text: 'הוכיחו כי $P_\\sigma$ לכסינה וכי $1$ הוא ערך עצמי של $P_\\sigma$.' },
            {
              id: 'ב',
              text: 'הוכיחו כי $\\dim(V_1)\\ge\\frac{n}{2}$, כאשר $V_1$ מסמן את המרחב העצמי של $P_\\sigma$ המתאים לערך העצמי $1$.',
            },
          ],
        },
      },
      {
        id: 'Q4',
        number: 4,
        points: 13,
        type: 'compute',
        topic: 'jordan_form',
        summary:
          "מצאו מטריצה בצורת ז'ורדן הדומה ל-$A=\\begin{pmatrix}2&2&3\\\\1&3&3\\\\-1&-2&-2\\end{pmatrix}\\in M_3(\\mathbb{C})$",
        wording: {
          text: "מצאו מטריצה בצורת ז'ורדן אשר דומה למטריצה $A=\\begin{pmatrix}2&2&3\\\\1&3&3\\\\-1&-2&-2\\end{pmatrix}\\in M_3(\\mathbb{C})$.",
        },
      },
      {
        id: 'Q5',
        number: 5,
        points: 13,
        topics: ['orthogonal_complement'],
        summary:
          '$M_n(\\mathbb{R})$ עם המ"פ $\\langle A,B\\rangle=\\mathrm{tr}(A^TB)$. א) $A,B\\in M_n(\\mathbb{R})$, $A$ סימטרית ($A=A^T$) ו-$B$ אנטי-סימטרית ($B=-B^T$). הוכיחו $A\\perp B$; ב) $U=\\{B\\in M_3(\\mathbb{R})\\mid B=-B^T\\}$. מצאו $K\\in U$ כך ש-$d\\left(K,\\begin{pmatrix}1&2&3\\\\4&5&6\\\\7&8&9\\end{pmatrix}\\right)$ מינימלי',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'orthogonal_complement',
            summary: 'סימטרית $\\perp$ אנטי-סימטרית',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'orthogonal_projection',
            summary:
              '$K$ אנטי-סימטרית הקרובה ביותר ל-$\\begin{pmatrix}1&2&3\\\\4&5&6\\\\7&8&9\\end{pmatrix}$',
          },
        ],
        wording: {
          text: 'נתבונן במרחב $M_n(\\mathbb{R})$ עם המכפלה הפנימית $\\langle A,B\\rangle=\\mathrm{tr}(A^TB)$.',
          parts: [
            {
              id: 'א',
              text: 'תהיינה מטריצות $A,B\\in M_n(\\mathbb{R})$ כך שהמטריצה $A$ סימטרית (כלומר $A=A^T$) והמטריצה $B$ אנטי-סימטרית (כלומר $B=-B^T$). הוכיחו כי $A\\perp B$.',
            },
            {
              id: 'ב',
              text: 'יהי $U=\\{B\\in M_3(\\mathbb{R})\\mid B=-B^T\\}\\subseteq M_3(\\mathbb{R})$ תת המרחב של המטריצות האנטי-סימטריות. מצאו מטריצה $K\\in U$ כך שהמרחק $d\\left(K,\\begin{pmatrix}1&2&3\\\\4&5&6\\\\7&8&9\\end{pmatrix}\\right)$ יהיה מינימלי.',
            },
          ],
        },
      },
      {
        id: 'Q6',
        number: 6,
        points: 13,
        type: 'proof_short',
        topic: 'cauchy_schwarz',
        summary:
          '$x_1,\\ldots,x_n\\in\\mathbb{R}$ אי-שליליים. הוכיחו: $\\sqrt{x_1+x_2}+\\ldots+\\sqrt{x_{n-1}+x_n}+\\sqrt{x_n+x_1}\\leq\\sqrt{2n(x_1+\\ldots+x_n)}$',
        wording: {
          text: 'יהיו $x_1,\\dots,x_n\\in\\mathbb{R}$ אי-שליליים. הוכיחו כי $\\sqrt{x_1+x_2}+\\dots\\sqrt{x_{n-1}+x_n}+\\sqrt{x_n+x_1}\\le\\sqrt{2n(x_1+\\dots+x_n)}$.',
        },
      },
      {
        id: 'Q7',
        number: 7,
        points: 13,
        type: 'proof_short',
        topic: 'orthogonal_complement',
        summary:
          '$V$ ממ"פ, $(v_1,\\ldots,v_n)$ סדרה בת"ל ב-$V$, ו-$0_V\\neq v\\in V$ כך ש-$v\\perp v_i$ לכל $1\\leq i\\leq n$. הוכיחו: $(v_1,\\ldots,v_n,v)$ בת"ל',
        wording: {
          text: 'יהיו $V$ מרחב מכפלה פנימית, $(v_1,\\dots,v_n)$ סדרה בלתי תלויה לינארית של וקטורים מ-$V$, ווקטור $0_V\\ne v\\in V$ כך ש-$v_i\\perp v$ לכל $1\\le i\\le n$. הוכיחו כי הסדרה $(v_1,\\dots,v_n,v)$ היא בלתי תלויה לינארית.',
        },
      },
      {
        id: 'Q8',
        number: 8,
        points: 13,
        type: 'compute',
        topic: 'gram_schmidt',
        summary:
          '$\\mathbb{R}^4$ עם המ"פ $\\langle x,y\\rangle=2x_1y_1+x_1y_2+x_2y_1+x_2y_2+x_3y_3+x_3y_4+x_4y_3+2x_4y_4$ (אין צורך להוכיח שזו מ"פ). מצאו בסיס אורתונורמלי ל-$\\mathbb{R}^4$ ביחס למ"פ זו',
        wording: {
          text: 'נתבונן במרחב $\\mathbb{R}^4$ עם המכפלה הפנימית המוגדרת על ידי (אין צורך להוכיח שזו מכפלה פנימית)\n$\\langle x,y\\rangle=2x_1y_1+x_1y_2+x_2y_1+x_2y_2+x_3y_3+x_3y_4+x_4y_3+2x_4y_4$\nמצאו בסיס אורתונורמלי עבור $\\mathbb{R}^4$ ביחס למכפלה פנימית זו.',
        },
      },
      {
        id: 'Q9',
        number: 9,
        points: 13,
        type: 'proof_short',
        topic: 'spectral_theorem_real',
        topics: ['orthogonal_operator', 'projection_reflection'],
        summary:
          '$V$ ממ"פ נוצר סופית, $T:V\\to V$ אופ\' אורתוגונלי עם $T^2=Id$. הוכיחו: $T$ לכסין אורתוגונלית',
        wording: {
          text: 'יהי $V$ מרחב מכפלה פנימית נוצר סופית ויהי $T:V\\to V$ אופרטור אורתוגונלי לכסין. הוכיחו כי $T^2=Id$.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2025 (תשפ"ה) — spring, Moed B. Coded "2025s" because the winter exams
  //  of that year already hold 2025_א_I and 2025_ב_I.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2025s_ב_I',
    source: '80135_2025_2_2_1',
    year: 2025,
    moed: 'ב',
    semester: 'spring',
    date: '10.08.25',
    lecturers: ["פרופ' אלכס גורביץ'", 'ליאור יאנובסקי'],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 8,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'Q7', 'Q8', 'Q9'],
        note: "ענו על 8 מתוך 9 שאלות; כל שאלה 13 נק', הציון המרבי 100",
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        points: 13,
        type: 'proof_short',
        topic: 'diagonalization',
        summary:
          '$V$ מ"מ נוצר סופית מעל $\\mathbb{C}$, $T:V\\to V$ אופ\' לינארי כך שלכל $\\lambda\\in\\mathbb{C}$ מתקיים $\\ker(T-\\lambda Id)\\cap\\mathrm{Im}(T-\\lambda Id)=\\{0\\}$. הוכיחו: $T$ לכסין',
        wording: {
          text: 'יהי $V$ מרחב וקטורי נוצר סופית מעל $\\mathbb{C}$, ויהי $T:V\\to V$ אופרטור לינארי כך שלכל $\\lambda\\in\\mathbb{C}$ מתקיים $\\mathrm{Ker}(T-\\lambda\\mathrm{Id})\\cap\\mathrm{Im}(T-\\lambda\\mathrm{Id})=\\{0\\}$.\nהוכיחו כי $T$ לכסין.',
        },
      },
      {
        id: 'Q2',
        number: 2,
        points: 13,
        type: 'compute',
        topic: 'nilpotent_basic',
        summary:
          '$A=\\begin{pmatrix}1&1&3\\\\a&2&b\\\\-2&-1&-3\\end{pmatrix}$. מצאו את כל ערכי $a,b\\in\\mathbb{R}$ שעבורם $A$ נילפוטנטית; הוכיחו את תשובתכם',
        wording: {
          text: 'נתונה המטריצה $A=\\begin{pmatrix}1&1&3\\\\a&2&b\\\\-2&-1&-3\\end{pmatrix}$. מצאו את כל ערכי $a,b\\in\\mathbb{R}$ עבורם המטריצה $A$ נילפוטנטית. הוכיחו את תשובתכם.',
        },
      },
      {
        id: 'Q3',
        number: 3,
        points: 13,
        type: 'proof_short',
        topic: 'minimal_polynomial',
        topics: ['char_polynomial'],
        summary:
          '$V$ מ"מ נוצר סופית מעל $\\mathbb{C}$, $T:V\\to V$ אופ\' לינארי עם פ"מ $m_T$ ופ"א $p_T$. הוכיחו: קיים $k\\in\\mathbb{N}$ כך ש-$p_T\\mid(m_T)^k$',
        wording: {
          text: 'יהי $V$ מרחב וקטורי נוצר סופית מעל $\\mathbb{C}$, ויהי $T:V\\to V$ אופרטור לינארי עם פולינום מינימלי $m_T$ ופולינום אופייני $p_T$.\nהוכיחו כי קיים $k\\in\\mathbb{N}$ כך שמתקיים $p_T\\mid(m_T)^k$.',
        },
      },
      {
        id: 'Q4',
        number: 4,
        points: 13,
        type: 'compute',
        topic: 'jordan_form',
        summary:
          "מצאו מטריצה בצורת ז'ורדן הדומה ל-$A=\\begin{pmatrix}1&0&0\\\\5&6&2\\\\-14&-15&-5\\end{pmatrix}\\in M_3(\\mathbb{C})$",
        wording: {
          text: "מצאו מטריצה בצורת ז'ורדן אשר דומה למטריצה $A=\\begin{pmatrix}1&0&0\\\\5&6&2\\\\-14&-15&-5\\end{pmatrix}\\in M_3(\\mathbb{C})$.",
        },
      },
      {
        id: 'Q5',
        number: 5,
        points: 13,
        topics: ['spectral_theorem_real'],
        summary:
          'א) $A\\in M_n(\\mathbb{R})$ כך ש-$\\langle x,y\\rangle=x^TAy$ מגדירה מ"פ על $\\mathbb{R}^n$. הוכיחו: $A$ סימטרית וכל ע"ע שלה חיובי; ב) $A=\\begin{pmatrix}-2&a&1\\\\a&2&0\\\\1&0&2\\end{pmatrix}$. הוכיחו: לכל $a\\in\\mathbb{R}$, $\\langle x,y\\rangle=x^TAy$ אינה מ"פ על $\\mathbb{R}^3$',
        subparts: [
          {
            id: 'א',
            type: 'proof_short',
            topic: 'spectral_theorem_real',
            summary: '$x^TAy$ מ"פ ⟹ $A$ סימטרית עם ע"ע חיוביים',
          },
          {
            id: 'ב',
            type: 'compute',
            topic: 'inner_product_axioms',
            summary: '$x^TAy$ אינה מ"פ לאף $a$',
          },
        ],
        wording: {
          parts: [
            {
              id: 'א',
              text: 'תהי $A\\in M_n(\\mathbb{R})$ כך שהנוסחא $\\langle x,y\\rangle=x^TAy$ מגדירה מכפלה פנימית על $\\mathbb{R}^n$. הוכיחו כי $A$ סימטרית וכל ערך עצמי שלה הוא חיובי.',
            },
            {
              id: 'ב',
              text: 'תהי $A=\\begin{pmatrix}-2&a&1\\\\a&2&0\\\\1&0&2\\end{pmatrix}$. הוכיחו כי לכל $a\\in\\mathbb{R}$ מתקיים כי $\\langle x,y\\rangle=x^TAy$ איננה מכפלה פנימית על $\\mathbb{R}^3$.',
            },
          ],
        },
      },
      {
        id: 'Q6',
        number: 6,
        points: 13,
        type: 'proof_short',
        topic: 'cauchy_schwarz',
        summary:
          '$a_1,\\ldots,a_n\\in\\mathbb{R}$ חיוביים עם $\\sum_{i=1}^n a_i=1$. הוכיחו: לכל $x_1,\\ldots,x_n\\in\\mathbb{R}$ מתקיים $\\sum_{i=1}^n x_i^2a_i\\geq\\left(\\sum_{i=1}^n x_ia_i\\right)^2$, ושוויון מתקיים אם ורק אם $x_1=\\ldots=x_n$',
        wording: {
          text: 'יהיו $a_1,\\dots,a_n\\in\\mathbb{R}$ חיוביים המקיימים $\\sum_{i=1}^n a_i=1$.\nהוכיחו כי לכל $x_1,\\dots,x_n\\in\\mathbb{R}$ מתקיים $\\sum_{i=1}^n x_i^2a_i\\ge\\left(\\sum_{i=1}^n x_ia_i\\right)^2$, וכי שוויון מתקיים אם ורק אם $x_1=x_2=\\dots=x_n$.',
        },
      },
      {
        id: 'Q7',
        number: 7,
        points: 13,
        type: 'proof_short',
        topic: 'orthogonal_operator',
        summary:
          '$A\\in M_n(\\mathbb{R})$. הוכיחו: עמודות $A$ בסיס אורתונורמלי ל-$\\mathbb{R}^n$ (מ"פ סקלרית) אם ורק אם שורות $A$ בסיס אורתונורמלי ל-$\\mathbb{R}^n$',
        wording: {
          text: 'תהי $A\\in M_n(\\mathbb{R})$. הוכיחו כי סדרת העמודות של $A$ מהווה בסיס אורתונורמלי עבור $\\mathbb{R}^n$ עם המכפלה הסקלרית אם ורק אם סדרת השורות של $A$ מהווה בסיס אורתונורמלי עבור $\\mathbb{R}^n$ עם המכפלה הסקלרית.',
        },
      },
      {
        id: 'Q8',
        number: 8,
        points: 13,
        type: 'compute',
        topic: 'gram_schmidt',
        topics: ['orthogonal_complement'],
        summary:
          '$\\mathbb{R}^3$ עם המ"פ $\\langle x,y\\rangle=5x_1y_1+3x_2y_2-2x_2y_3-2x_3y_2+2x_3y_3$. מצאו בסיס אורתונורמלי ל-$\\left\\{\\begin{pmatrix}1\\\\1\\\\1\\end{pmatrix}\\right\\}^\\perp$',
        wording: {
          text: 'תהי $\\langle\\cdot,\\cdot\\rangle$ מכפלה פנימית על המרחב $\\mathbb{R}^3$ המוגדרת על ידי $\\left\\langle\\begin{pmatrix}x_1\\\\x_2\\\\x_3\\end{pmatrix},\\begin{pmatrix}y_1\\\\y_2\\\\y_3\\end{pmatrix}\\right\\rangle=5x_1y_1+3x_2y_2-2x_2y_3-2x_3y_2+2x_3y_3$.\nמצאו בסיס אורתונורמלי עבור תת המרחב $\\left\\{\\begin{pmatrix}1\\\\1\\\\1\\end{pmatrix}\\right\\}^{\\perp}$.',
        },
      },
      {
        id: 'Q9',
        number: 9,
        points: 13,
        type: 'proof_short',
        topic: 'orthogonal_operator',
        topics: ['orthogonal_complement'],
        summary:
          '$V$ ממ"פ נוצר סופית, $T:V\\to V$ אופ\' לינארי. הוכיחו: לכל ת"מ $U\\subseteq V$ מתקיים $T(U^\\perp)=T(U)^\\perp$ אם ורק אם קיימים $0\\neq\\lambda\\in\\mathbb{R}$ ואופ\' אורתוגונלי $S:V\\to V$ כך ש-$T=\\lambda S$',
        wording: {
          text: 'יהיו $V$ מרחב מכפלה פנימית נוצר סופית, ויהי $T:V\\to V$ אופרטור לינארי.\nהוכיחו: לכל תת מרחב $U\\subseteq V$ מתקיים $T(U^{\\perp})=T(U)^{\\perp}$ אם ורק אם קיימים $0\\ne\\lambda\\in\\mathbb{R}$ ואופרטור אורתוגונלי $S:V\\to V$ כך ש-$T=\\lambda S$.',
        },
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2026 (תשפ"ו) — Moed B.  Source: entered manually by the user, not present in
  //  any project PDF. verified:false = not page-checked, but user-attested.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2026w_ב_I',
    year: 2026,
    moed: 'ב',
    semester: 'winter',
    date: '19.03.26',
    lecturers: ["פרופ' אלכס גורביץ'"],
    duration_hours: 3,
    total_points: 100,
    verified: false,
    parts: [
      {
        name: 'כל המבחן',
        points: 100,
        choose: 7,
        from: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'Q7', 'Q8', 'Q9', 'Q10'],
        note: 'ענו על 7 מתוך 10 שאלות',
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        type: 'compute',
        topic: 'char_polynomial',
        summary:
          '$A\\in M_3(\\mathbb{Q})$, $\\mathrm{rank}\\,A=2$, $x^3-5x-2\\mid p_A$; חשבו $\\mathrm{tr}(A^2)$',
      },
      {
        id: 'Q2',
        number: 2,
        type: 'proof_short',
        topic: 'orthogonal_operator',
        summary:
          '$T$ אורתוגונלי וצמוד לעצמו על $V$ אי-זוגי, $\\det[T]_B=1$ ⟹ קיים $v\\neq0$: $T(v)=v$',
      },
      {
        id: 'Q3',
        number: 3,
        type: 'compute',
        topic: 'diagonalization_compute',
        summary: 'מצאו בסיס ו"ע לאופרטור $(x,y,z)\\mapsto(ax+by+bz,\\,bx+ay+bz,\\,bx+by+az)$',
      },
      {
        id: 'Q4',
        number: 4,
        type: 'proof_short',
        topic: 'orthogonal_complement',
        summary: 'הוכיחו: $(U+W)^\\perp=U^\\perp\\cap W^\\perp$',
      },
      {
        id: 'Q5',
        number: 5,
        type: 'proof_short',
        topic: 'cayley_hamilton',
        summary: 'הוכיחו: $A$ הפיכה ⟹ קיים $Q\\in F[x]$: $A^{-1}=Q(A)$ (קיילי-המילטון)',
      },
      {
        id: 'Q6',
        number: 6,
        type: 'compute',
        topic: 'cauchy_schwarz',
        summary:
          'עבור אילו $n\\in\\{2,3,4\\}$: $f(x)=\\sqrt{\\frac{x^n-1}{x-1}}<1.5$ לכל $x>0$, $x\\neq1$',
      },
      {
        id: 'Q7',
        number: 7,
        type: 'proof_short',
        topic: 'cyclic_subspace',
        summary: '$p_T=x^2+4\\in\\mathbb{R}[x]$ ⟹ $Z_{T,v}=V$ לכל $v\\neq0$ ($T$ פרימיטיבי)',
      },
      {
        id: 'Q8',
        number: 8,
        type: 'proof_short',
        topic: 'self_adjoint',
        summary:
          '$T$ הרמיטי, $\\lambda_1,\\ldots,\\lambda_k$ ע"ע; אפיינו מתי $\\langle u,Tv\\rangle\\geq0$ לכל $u,v$',
      },
      {
        id: 'Q9',
        number: 9,
        type: 'proof_short',
        topic: 'diagonalization',
        topics: ['minimal_polynomial', 'projection_reflection'],
        summary: '$A^2=I$, הע"ע היחיד הוא $1$ ⟹ $A=I$',
      },
      {
        id: 'Q10',
        number: 10,
        type: 'compute',
        topic: 'orthogonal_projection',
        summary:
          '$V=M_2(\\mathbb{R})$, $\\langle A,B\\rangle=\\mathrm{tr}(A^tB)$, $W=\\{$מטריצות סימטריות$\\}$; חשבו $P_W(I_2)$',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  //  2026 (תשפ"ו) — Moed A.  Source: the exam-report PDF (id 202600801351170);
  //  questions only — the handwritten solution and grade report are not indexed.
  // ════════════════════════════════════════════════════════════════
  {
    code: '2026w_א_I',
    year: 2026,
    moed: 'א',
    semester: 'winter',
    date: '13.02.26',
    lecturers: ["פרופ' אלכס גורביץ'"],
    duration_hours: 3,
    total_points: 100,
    verified: true,
    parts: [
      {
        name: "חלק א'",
        points: 20,
        choose: 1,
        from: ['Q1', 'Q2'],
        note: "ענו על 1 מתוך 2 שאלות — 20 נק' כל אחת",
      },
      {
        name: "חלק ב'",
        points: 84,
        choose: 6,
        from: ['Q3', 'Q4', 'Q5', 'Q6', 'Q7', 'Q8', 'Q9'],
        note: "ענו על 6 מתוך 7 שאלות — 14 נק' כל אחת (מקסימום מבחן 100)",
      },
    ],
    questions: [
      {
        id: 'Q1',
        number: 1,
        type: 'proof_theorem',
        topic: 'minimal_polynomial',
        points: 20,
        summary:
          '$T:V\\to V$ על מ"ו נוצר סופית, $P\\in\\mathbb{F}[x]$ עם $P(T)=0$; הוכיחו כי $m_T\\mid P$',
        wording: {
          text: 'יהיו $V$ מרחב וקטורי נוצר סופית מעל שדה $\\mathbb{F}$, $T:V\\to V$ אופרטור לינארי, $P\\in\\mathbb{F}[x]$ כך ש-$P(T)=0$.\nהוכיחו כי $m_T\\mid P$.\nתזכורת: $m_T$ מסמן את הפולינום המינימלי של האופרטור $T$.',
        },
      },
      {
        id: 'Q2',
        number: 2,
        type: 'proof_theorem',
        topic: 'jordan_chain',
        points: 20,
        summary:
          '$T:V\\to V$ נילפוטנטי, $v$ וקטור מגובה $h$; הוכיחו ש-$(v,T(v),\\ldots,T^{h-1}(v))$ בת"ל',
        wording: {
          text: 'יהיו $V$ מרחב וקטורי נוצר סופית מעל שדה $\\mathbb{F}$, $T:V\\to V$ אופרטור נילפוטנטי, $v\\in V$ וקטור מגובה $h$.\nהוכיחו כי הסדרה $B=(v,T(v),\\ldots,T^{h-1}(v))$ היא בלתי תלויה לינארית.',
        },
      },
      {
        id: 'Q3',
        number: 3,
        type: 'proof_short',
        topic: 'diagonalization',
        topics: ['minimal_polynomial', 'projection_reflection', 'commuting_operators'],
        points: 14,
        summary:
          '$T\\circ T\\circ T=T$; (א) הוכיחו $T$ לכסין; (ב) קיימים $T_1$ אידמפוטנטי ו-$T_2$ אינוולוציה מתחלפים עם $T=T_1\\circ T_2$',
        wording: {
          text: 'יהי $V$ מרחב וקטורי נוצר סופית, ויהי $T:V\\to V$ אופרטור לינארי כך ש-$T\\circ T\\circ T=T$. הוכיחו כי\nא. $T$ לכסין.\nב. קיימים אופרטורים לינאריים $T_1:V\\to V$ ו-$T_2:V\\to V$ כך שמתקיים $T_1\\circ T_1=T_1$, $T_2\\circ T_2=Id_V$ וגם $T=T_1\\circ T_2=T_2\\circ T_1$.',
        },
      },
      {
        id: 'Q4',
        number: 4,
        type: 'compute',
        topic: 'jordan_form',
        points: 14,
        summary:
          "$T:\\mathbb{R}[x]_{\\leq2}\\to\\mathbb{R}[x]_{\\leq2}$, $T(p)=2p-p'$; מצאו מטריצת ז'ורדן של $T$ ובסיס $B$ שבו $[T]_B$ ז'ורדנית",
        wording: {
          text: "אופרטור לינארי $T:\\mathbb{R}[x]_{\\leq2}\\to\\mathbb{R}[x]_{\\leq2}$ מוגדר על ידי $T(p(x))=2p(x)-p'(x)$.\nא. הראו כי קיימת מטריצת ז'ורדן המייצגת את $T$ ומצאו אותה.\nב. מצאו בסיס $B$ של $\\mathbb{R}[x]_{\\leq2}$ כך ש-$[T]_B$ היא מטריצת ז'ורדן.",
        },
      },
      {
        id: 'Q5',
        number: 5,
        type: 'counterexample',
        topic: 'norm_basics',
        points: 14,
        summary:
          '$u,v,w$ עם $u\\perp v$, $w\\perp v$; הוכיחו או הפריכו: (א) $\\|u\\|^2+\\|w\\|^2=\\|v\\|^2\\Rightarrow w\\perp u$; (ב) $\\|u\\|^2+\\|v\\|^2+\\|w\\|^2=\\|u+v+w\\|^2\\Rightarrow w\\perp u$',
        wording: {
          text: 'יהי $V$ מרחב מכפלה פנימית מעל $\\mathbb{R}$, ויהיו $u,v,w\\in V$ כך ש-$v\\perp w$ וגם $u\\perp v$.\nאילו מהטענות הבאות נכונות? אם הטענה נכונה, הוכיחו אותה. אם לא הביאו דוגמא נגדית.\nא. אם $\\|u\\|^2+\\|w\\|^2=\\|v\\|^2$, אז $u\\perp w$.\nב. אם $\\|u\\|^2+\\|v\\|^2+\\|w\\|^2=\\|u+v+w\\|^2$, אז $u\\perp w$.',
        },
      },
      {
        id: 'Q6',
        number: 6,
        type: 'compute',
        topic: 'cauchy_schwarz',
        points: 14,
        summary:
          '$a,b,c>0$, $a+b+c=1$; מצאו את הערך המקסימלי של $\\sqrt{2a+1}+\\sqrt{2b+1}+\\sqrt{2c+1}$ והוכיחו שהוא מקסימלי (קושי-שוורץ)',
        wording: {
          text: 'מצאו $a,b,c\\in\\mathbb{R}$ חיוביים המקיימים $a+b+c=1$ כך שהביטוי $\\sqrt{2a+1}+\\sqrt{2b+1}+\\sqrt{2c+1}$ מקבל את הערך המקסימלי האפשרי, והוכיחו שהוא אכן מקסימלי.',
        },
      },
      {
        id: 'Q7',
        number: 7,
        points: 14,
        summary:
          'מ"פ ב-$\\mathbb{R}^3$: $\\langle x,y\\rangle=2x_1y_1+x_2y_1+x_1y_2+2x_2y_2+3x_3y_3$, $W=\\{x_1+x_2+x_3=0\\}$',
        subparts: [
          {
            id: 'א',
            points: 7,
            type: 'compute',
            topic: 'gram_schmidt',
            summary: 'מצאו בסיס אורתונורמלי ל-$W$',
          },
          {
            id: 'ב',
            points: 7,
            type: 'compute',
            topic: 'orthogonal_projection',
            summary: 'חשבו את ההיטל האורתוגונלי של $(1,0,0)$ על $W$',
          },
        ],
        wording: {
          text: 'נתבונן ב-$\\mathbb{R}^3$ עם המכפלה הפנימית המוגדרת ע"י $\\left\\langle\\begin{pmatrix}x_1\\\\x_2\\\\x_3\\end{pmatrix},\\begin{pmatrix}y_1\\\\y_2\\\\y_3\\end{pmatrix}\\right\\rangle:=2x_1y_1+x_2y_1+x_1y_2+2x_2y_2+3x_3y_3$\n(אין צורך להוכיח כי זאת אכן מכפלה פנימית).',
          parts: [
            {
              id: 'א',
              text: 'מצאו בסיס אורתונורמלי של $W=\\left\\{\\begin{pmatrix}x_1\\\\x_2\\\\x_3\\end{pmatrix}\\in\\mathbb{R}^3\\mid x_1+x_2+x_3=0\\right\\}$.',
            },
            {
              id: 'ב',
              text: 'חשבו את ההיטל האורתוגונלי של $\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix}$ על $W$.',
            },
          ],
        },
      },
      {
        id: 'Q8',
        number: 8,
        type: 'proof_short',
        topic: 'orthogonal_operator',
        points: 14,
        summary:
          '$T$ אורתוגונלי, $1$ ו-$(-1)$ ע"ע, $\\dim V_1+\\dim V_{-1}>n-2$; הוכיחו $V=V_1\\oplus V_{-1}$',
        wording: {
          text: 'יהי $V$ מרחב מכפלה פנימית נוצר סופית מעל $\\mathbb{R}$, ויהי $T:V\\to V$ אופרטור אורתוגונלי כך ש-$1$ ו-$-1$ הם ערכים עצמיים של $T$ וגם מתקיים $\\dim V_1+\\dim V_{-1}>n-2$.\nהוכיחו כי $V=V_1\\oplus V_{-1}$.\nתזכורת: $V_\\lambda$ מסמן את המרחב העצמי של ערך עצמי $\\lambda$.',
        },
      },
      {
        id: 'Q9',
        number: 9,
        type: 'compute',
        topic: 'spectral_theorem_complex',
        points: 14,
        summary:
          '$A=\\begin{pmatrix}2&i\\\\z&2\\end{pmatrix}\\in M_2(\\mathbb{C})$; (א) עבור אילו $z$ היא לכסינה אוניטרית; (ב) עבור $z=i$ מצאו $U$ אוניטרית עם $U^{-1}AU$ אלכסונית',
        wording: {
          text: 'נתונה $A=\\begin{pmatrix}2&i\\\\z&2\\end{pmatrix}\\in M_2(\\mathbb{C})$ כאשר $z\\in\\mathbb{C}$ מספר כלשהו.\nא. קבעו עבור אילו ערכים של $z$ המטריצה $A$ לכסינה אוניטרית.\nב. עבור $z=i$ ודאו כי $A$ לכסינה אוניטרית ומצאו מטריצה אוניטרית $U\\in M_2(\\mathbb{C})$ כך ש-$U^{-1}AU$ אלכסונית.',
        },
      },
    ],
  },
];
