import type { Found } from './questionSearch';

/**
 * Practice by choice: several topics, and what to take from them by the student's own marks.
 * DESIGN.md, "Practice by choice".
 */
export const MIX_MARKS = ['undone', 'done', 'hard', 'later'] as const;
export type MixMark = (typeof MIX_MARKS)[number];
export const isMixMark = (v: string): v is MixMark => (MIX_MARKS as readonly string[]).includes(v);

export interface MixMarks {
  isDone: (key: string) => boolean;
  hasLabel: (key: string, label: 'hard' | 'later') => boolean;
}

/** Whether a question has one of the marks asked; none asked takes every question. */
export function hasMark(key: string, marks: readonly MixMark[], ctx: MixMarks): boolean {
  if (!marks.length) return true;
  return marks.some((m) =>
    m === 'undone' ? !ctx.isDone(key) : m === 'done' ? ctx.isDone(key) : ctx.hasLabel(key, m),
  );
}

/**
 * The questions of the topics chosen, in the order given (the syllabus's, then each topic's
 * ladder order), each once even when it belongs to several topics, with the marks asked.
 */
export function mixQuestions(
  topics: readonly string[],
  pool: (topic: string) => readonly Found[],
  marks: readonly MixMark[],
  ctx: MixMarks,
): Found[] {
  const seen = new Set<string>();
  const out: Found[] = [];
  for (const topic of topics)
    for (const found of pool(topic)) {
      if (seen.has(found.key) || !hasMark(found.key, marks, ctx)) continue;
      seen.add(found.key);
      out.push(found);
    }
  return out;
}

/** How many of these questions each mark takes, for the counts beside the choices. */
export function markCounts(questions: readonly Found[], ctx: MixMarks): Record<MixMark, number> {
  const count = (mark: MixMark) => questions.filter((q) => hasMark(q.key, [mark], ctx)).length;
  return {
    undone: count('undone'),
    done: count('done'),
    hard: count('hard'),
    later: count('later'),
  };
}
