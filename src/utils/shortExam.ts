// A short exam: a few questions on one topic, or of those the student marked hard, sat in
// real time like a simulation. Pure, so the screens only display. Rules: DESIGN.md,
// "Simulation".
import type { Exam, ExamShape } from '../courses/types';
import { examsNewestFirst } from './examTime';
import { questionKey } from './keys';
import { topicPriority } from './priority';
import { questionTopics } from './questions';
import type { SimPart } from './simulation';

/** A short exam on the questions marked hard; any other focus is a topic's key. */
export const HARD_FOCUS = 'hard';
/** How many questions a short exam has unless the student changes it, and at most. */
export const SHORT_DEFAULT = 4;
export const SHORT_MAX = 10;

export interface ShortCandidate {
  key: string;
  /** The topics the question touches; its own first. */
  topics: readonly string[];
}

/**
 * The questions a short exam may draw, newest first: whole, from an exam not reserved, and on
 * the topic or marked hard. A question across chapters may be drawn, as no shape asks for one.
 */
export function shortPool(
  exams: readonly Exam[],
  reserved: ReadonlySet<string>,
  focus: string,
  hard: ReadonlySet<string>,
): ShortCandidate[] {
  return examsNewestFirst(exams)
    .filter((e) => !reserved.has(e.code))
    .flatMap((exam) =>
      exam.questions.flatMap((q) => {
        if (q.missing) return [];
        const key = questionKey(exam, q);
        const topics = questionTopics(q);
        const on = focus === HARD_FOCUS ? hard.has(key) : topics.includes(focus);
        return on ? [{ key, topics }] : [];
      }),
    );
}

/**
 * A short exam of `count` questions from the pool, each worth the same, out of 100. On a
 * topic, the questions mainly on it first; of the hard ones, by the topic most likely to be
 * asked, a topic not asked yet first. Then the newest; and first a question not solved and
 * not in an earlier simulation, then one not solved, then any.
 */
export function composeShort(
  pool: readonly ShortCandidate[],
  focus: string,
  count: number,
  exams: readonly Exam[],
  isDone: (key: string) => boolean,
  used: ReadonlySet<string>,
): SimPart[] {
  const hard = focus === HARD_FOCUS;
  const ranked = new Map(topicPriority(exams, () => false).map((t, i) => [t.topic, i]));
  const rank = (c: ShortCandidate) => {
    const main = c.topics[0] ?? '';
    if (!hard) return main === focus ? 0 : 1;
    return ranked.get(main) ?? ranked.size;
  };
  // Sorting is stable, so within a topic the newest stays first.
  const open = [...pool].sort((a, b) => rank(a) - rank(b));
  const tiers = [(k: string) => !isDone(k) && !used.has(k), (k: string) => !isDone(k), () => true];
  const taken = new Set<string>();
  const asked = new Set<string>();
  const n = Math.max(0, Math.min(count, SHORT_MAX, pool.length));
  while (taken.size < n) {
    let found: ShortCandidate | undefined;
    for (const fresh of hard ? [true, false] : [false])
      for (const tier of tiers)
        found ??= open.find(
          (c) =>
            !taken.has(c.key) && tier(c.key) && (!fresh || !c.topics.some((t) => asked.has(t))),
        );
    if (!found) break;
    taken.add(found.key);
    found.topics.forEach((t) => asked.add(t));
  }
  const points = 100 / Math.max(1, taken.size);
  return taken.size ? [{ questions: [...taken].map((key) => ({ key, points })) }] : [];
}

/** A short exam's time: the course's exam time a question, for each question, in fives. */
export function shortMinutes(shape: ExamShape, count: number): number {
  const answered = shape.parts.reduce(
    (n, p) => n + (p.choose ?? p.chapters.reduce((m, c) => m + c.questions, 0)),
    0,
  );
  const each = (shape.hours * 60) / Math.max(1, answered);
  return Math.max(5, Math.round((each * count) / 5) * 5);
}
