import { EXCLUDED_TOPICS } from './config';
export { EXCLUDED_TOPICS };
export const isExcluded = (topic: string): boolean => EXCLUDED_TOPICS.has(topic);

// The syllabus, chapter by chapter, in the order it is taught. Each topic belongs to one
// chapter, and a question's chapters follow from its topics (`src/utils/examChapters.ts`).
// The rules for giving a question its topics are in DESIGN.md (Algebra 2: topics and types).
const SYLLABUS: [chapter: string, topics: Record<string, string>][] = [
  [
    'א',
    {
      // ── מבוא ויסודות (פולינומים, דטרמיננטות ודמיון מטריצות) ──
      determinant_basics: 'דטרמיננטה',
      trace_basics: 'עקבה',
      matrix_similarity: 'דמיון מטריצות',
      // ── פרק 2: אופרטורים, ערכים עצמיים ולכסינות ──
      invariant_subspace: 'תת-מרחב אינווריאנטי',
      cyclic_subspace: 'תת-מרחב ציקלי',
      minimal_polynomial_vec: 'פולינום מינימלי של וקטור',
      commuting_operators: 'אופרטורים מתחלפים (ST=TS)',
      eigenvalue_definition: 'ערך עצמי: הגדרה',
      eigenvectors_independent: 'ו"ע לע"ע שונים — בת"ל',
      char_polynomial: 'פולינום אופייני',
      cayley_hamilton: 'קיילי-המילטון',
      minimal_polynomial: 'פולינום מינימלי של אופרטור',
      diagonalization: 'לכסינות (תנאים, ריבוי אלגברי וגאומטרי)',
      diagonalization_compute: 'לכסון: חישוב P, D',
      projection_reflection: 'הטלה ושיקוף (f²=f, f²=I)',
      triangulation: 'משולשון (מעל C)',
      primary_decomposition: 'פירוק ראשוני ומרחבים עצמיים מוכללים',
    },
  ],
  [
    'ב',
    {
      // ── פרק 3: אופרטורים נילפוטנטיים וצורת ז'ורדן ──
      nilpotent_basic: 'אופרטור נילפוטנטי: הגדרה',
      nilpotent_classify: 'סיווג נילפוטנטיות',
      jordan_chain: "שרשראות ז'ורדן",
      jordan_form: "צורת ז'ורדן: מציאה ובסיס",
    },
  ],
  [
    'ג',
    {
      // ── פרק 4: מרחבי מכפלה פנימית ואורתוגונליות ──
      inner_product_axioms: 'מ"פ פנימית: אקסיומות',
      norm_basics: 'נורמה ופיתגורס',
      triangle_inequality: 'אי-שוויון המשולש',
      cauchy_schwarz: 'אי-שוויון קושי-שוורץ',
      orthogonal_complement: 'משלים אורתוגונלי',
      orthonormal_basis: 'בסיס אורתונורמלי',
      orthogonal_projection: 'היטל אורתוגונלי ומרחק',
      gram_schmidt: 'תהליך גרם-שמידט',
      // ── פרק 5: אופרטורים במרחבי מכפלה פנימית ──
      adjoint_operator: 'אופרטור צמוד T* ומשפט ריס',
      self_adjoint: 'אופרטור צמוד לעצמו',
      orthogonal_operator: 'אופרטור אורתוגונלי',
      spectral_theorem_real: 'משפט ספקטרלי (ממשי): לכסון אורתוגונלי',
      unitary_operator: 'אופרטור אוניטרי',
      normal_operator: 'אופרטור נורמלי',
      spectral_theorem_complex: 'משפט ספקטרלי (מרוכב): לכסון אוניטרי',
    },
  ],
  // ── נושאים שאינם בסילבוס הנוכחי (EXCLUDED), כל אחד בפרק שבו נלמד ──
  ['א', { dual_space: 'מרחב דואלי', volume_function: 'פונקציית נפח' }],
  [
    'ג',
    {
      bilinear_form: 'תבנית בילינארית',
      quadratic_form: 'תבנית ריבועית',
      sylvester_inertia: 'משפט ההתמדה של סילבסטר',
    },
  ],
];

export const TOPIC_HE: Record<string, string> = Object.fromEntries(
  SYLLABUS.flatMap(([, topics]) => Object.entries(topics)),
);

export const TOPIC_CHAPTER: Record<string, string> = Object.fromEntries(
  SYLLABUS.flatMap(([chapter, topics]) => Object.keys(topics).map((topic) => [topic, chapter])),
);
