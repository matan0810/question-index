import { EXCLUDED_TOPICS } from './config';
export { EXCLUDED_TOPICS };
export const isExcluded = (topic: string): boolean => EXCLUDED_TOPICS.has(topic);

// The syllabus of 80132 (the university's catalogue, 2022 and 2026: four units), chapter by
// chapter, in the order it is taught. Each topic belongs to one chapter, and a question's
// chapters follow from its topics (`src/utils/examChapters.ts`). The 2024 and 2025 syllabi
// order the units differently (derivatives, integral, series) and drop sequences of functions
// in 2024; the chapters follow 2022 and 2026. The rules for giving a question its topics and
// type are in DESIGN.md (Calculus 2: what a question's tags mean).
const SYLLABUS: [chapter: string, topics: Record<string, string>][] = [
  [
    'א',
    {
      // ── 1. השלמות מאינפי 1 ──
      limsup: 'lim sup / lim inf',
      uniform_continuity: 'רציפות במידה שווה / היינה-בורל',
      derivatives: 'נגזרות / משפטי הערך הממוצע / קמירות',
      lhopital: 'כלל לופיטל / גבולות',
    },
  ],
  [
    'ב',
    {
      // ── 2. טורים ──
      series_basic: 'טורים — בסיסי / קושי / זנב',
      series_pos: 'טורים חיוביים — מבחנים',
      series_alt: 'לייבניץ / התכנסות בתנאי ובהחלט',
      series_rearr: 'משפט רימן / שינוי סדר סכימה',
      series_product: 'מכפלות טורים / מרטנס / קושי',
      countable_sums: 'קבוצות בנות מנייה / סכומים לא מסודרים',
    },
  ],
  [
    'ג',
    {
      // ── 3. האינטגרל ──
      riemann_int: 'אינטגרביליות רימן',
      riemann_sums: 'סכומי רימן / גבולות של סכומים',
      ftoc: 'המשפט היסודי של החשבון האינטגרלי',
      integration_techniques: 'שיטות אינטגרציה / הצבה / חלקים / שברים חלקיים',
      improper_int: 'אינטגרלים לא אמיתיים',
      int_series_link: 'מבחן האינטגרל / קשר טורים-אינטגרלים',
      bv: 'השתנות חסומה',
    },
  ],
  [
    'ד',
    {
      // ── 4. סדרות וטורים של פונקציות ──
      func_sequences: 'סדרות פונקציות / התכנסות במ"ש',
      func_series: 'טורי פונקציות / ויירשטראס',
      power_series: 'טורי חזקות / רדיוס התכנסות',
      taylor: 'פולינומי / טורי טיילור / שאריות',
    },
  ],
  // ── נושאים שאינם בסילבוס הנוכחי (EXCLUDED), כל אחד בפרק הקרוב אליו ──
  ['א', { multivariable: 'חדו"א רב-משתני' }],
  ['ג', { applications: 'יישומים: עקומות, שטחים, פורייה' }],
];

export const TOPIC_HE: Record<string, string> = Object.fromEntries(
  SYLLABUS.flatMap(([, topics]) => Object.entries(topics)),
);

export const TOPIC_CHAPTER: Record<string, string> = Object.fromEntries(
  SYLLABUS.flatMap(([chapter, topics]) => Object.keys(topics).map((topic) => [topic, chapter])),
);
