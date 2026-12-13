import { EXCLUDED_TOPICS } from './config';
export { EXCLUDED_TOPICS };
export const isExcluded = (topic: string): boolean => EXCLUDED_TOPICS.has(topic);

// The syllabus of 80181 (the university's catalogue, 2025 and 2026: eleven sections), chapter
// by chapter, in the order it is taught. Each topic belongs to one chapter, and a question's
// chapters follow from its topics (`src/utils/examChapters.ts`). Every section falls whole in
// one chapter: א sections 1–3 and 10, ב 4–7, ג 8–9, ד 11. The rules for giving a question its
// topics and type are in DESIGN.md (Discrete Mathematics: what a question's tags mean).
const SYLLABUS: [chapter: string, topics: Record<string, string>][] = [
  [
    'א',
    {
      // ── 1. קבוצות ולוגיקה ──
      propositional_logic: 'לוגיקה: קשרים וכמתים',
      sets: 'קבוצות, פעולות וזהויות',
      power_set: 'קבוצת החזקה',
      // ── 2. פונקציות ותמורות ──
      functions: 'פונקציות, תמונה ותמונה הפוכה',
      injection_surjection: 'חח"ע ועל',
      invertible_function: 'פונקציות הפיכות',
      function_composition: 'הרכבת פונקציות',
      permutations: 'תמורות',
      // ── 3. יחסים ──
      relations: 'יחסים ותכונותיהם',
      equivalence_relation: 'יחסי שקילות',
      partial_order: 'יחסי סדר',
      // ── 10. עוצמות ──
      cardinality: 'עוצמות, קבוצות בנות מנייה והאלכסון של קנטור',
    },
  ],
  [
    'ב',
    {
      // ── 4. בעיות מנייה ──
      counting_basic: 'כללי הסכום והמכפלה',
      permutations_combinations: 'סידורים וצירופים ללא חזרות',
      permutations_with_repetition: 'סידור בשורה עם חזרות',
      fourth_problem: 'הבעיה הרביעית: צירופים עם חזרות',
      // ── 5. מקדם בינומי, בינום ומולטינום ──
      binomial: 'משולש פסקל והמקדם הבינומי',
      combinatorial_proof: 'הוכחות קומבינטוריות',
      multinomial: 'מולטינום',
      // ── 6. עקרון השיקוף ומספרי קטלן ──
      lattice_paths: 'מסלולים בסריג ועקרון השיקוף',
      catalan: 'מספרי קטלן',
      // ── 7. הכלה והדחה ──
      inclusion_exclusion: 'עקרון ההכלה וההדחה',
      derangement: 'אי-סדרים (תמורות ללא נקודת שבת)',
    },
  ],
  [
    'ג',
    {
      // ── 8. שובך היונים ומשפט ארדש-סקרש ──
      pigeonhole: 'עקרון שובך היונים',
      erdos_szekeres: 'משפט ארדש-סקרש',
      // ── 9. אינדוקציה ורקורסיה ──
      induction: 'אינדוקציה מלאה',
      recurrence: "רקורסיה ונוסחאות נסיגה (כולל פיבונאצ'י)",
      // In the syllabus until 2024 ("קצב הגידול"), taught after recursion.
      asymptotics: 'קצב גידול (Θ, O)',
    },
  ],
  [
    'ד',
    {
      // ── 11. תורת הגרפים ──
      graph_basic: 'גרפים: יסודות',
      degree_sequence: 'דרגות וסדרת דרגות',
      connectivity: 'קשירות ורכיבי קשירות',
      trees: 'עצים',
      prufer_sequence: 'קוד פרופר ומניית עצים',
      bipartite: 'גרפים דו-צדדיים',
      planar_graph: 'גרפים מישוריים ונוסחת אוילר',
      euler_path: 'מעגלים ומסילות אוילר',
      hamilton_path: 'מעגלים ומסילות המילטון',
      matching: 'זיווגים ומשפט הול',
      ramsey: 'תורת רמזי',
      graph_coloring: 'צביעת גרפים',
    },
  ],
  // ── נושאים שאינם בסילבוס הנוכחי (EXCLUDED), כל אחד בפרק הקרוב אליו ──
  ['ב', { euler_phi: 'פונקציית אוילר φ', divisors_count: 'מספר וסכום מחלקים' }],
  [
    'ג',
    {
      divisibility: 'חלוקה ומחלק משותף',
      modular_arithmetic: 'חשבון מודולרי',
      generating_functions: 'פונקציות יוצרות',
    },
  ],
  ['ד', { stable_matching: 'שידוכים יציבים' }],
];

export const TOPIC_HE: Record<string, string> = Object.fromEntries(
  SYLLABUS.flatMap(([, topics]) => Object.entries(topics)),
);

export const TOPIC_CHAPTER: Record<string, string> = Object.fromEntries(
  SYLLABUS.flatMap(([chapter, topics]) => Object.keys(topics).map((topic) => [topic, chapter])),
);
