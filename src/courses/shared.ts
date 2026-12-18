import type { QuestionType } from './types';

/**
 * The four question types every course has so far (DESIGN.md, "What a question's tags
 * mean"). A course with types of its own writes its own table instead.
 */
export const STANDARD_QUESTION_TYPES: Record<string, QuestionType> = {
  proof_theorem: { label: 'הוכחה מהקורס', kind: 'theorem' },
  proof_short: { label: 'הוכחה', kind: 'proof' },
  compute: { label: 'חישוב', kind: 'calc' },
  counterexample: { label: 'הוכח או הפרך', kind: 'ts' },
};

/** A course's syllabus: each chapter with its topics (key → Hebrew name), in teaching order. */
export type Syllabus = readonly (readonly [chapter: string, topics: Record<string, string>])[];

/** The topics' Hebrew names and chapters, read off the syllabus. */
export function syllabusMaps(syllabus: Syllabus): {
  TOPIC_HE: Record<string, string>;
  TOPIC_CHAPTER: Record<string, string>;
} {
  return {
    TOPIC_HE: Object.fromEntries(syllabus.flatMap(([, topics]) => Object.entries(topics))),
    TOPIC_CHAPTER: Object.fromEntries(
      syllabus.flatMap(([chapter, topics]) => Object.keys(topics).map((t) => [t, chapter])),
    ),
  };
}
