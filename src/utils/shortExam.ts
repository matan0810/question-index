// A quiz: a few questions on the topics the student picks (all of them when none), and only
// those marked hard when asked, sat like a simulation, untimed unless a time is set. Pure, so
// the screens only display. Rules: DESIGN.md, "Simulation".
import type { Exam, ExamShape } from '../courses/types';
import { examsNewestFirst } from './examTime';
import { questionKey } from './keys';
import { topicPriority } from './priority';
import { questionTopics } from './questions';
import type { SimPart } from './simulation';

/** How many questions a quiz has unless the student changes it, and at most. */
export const SHORT_DEFAULT = 4;
export const SHORT_MAX = 10;
/** How many topics a quiz may be asked for, in the address or saved. */
export const MAX_QUIZ_TOPICS = 60;

/** What a quiz draws from: these topics (all when empty), and only the hard ones if asked. */
export interface QuizFocus {
  topics: readonly string[];
  hard: boolean;
}

export const ALL_TOPICS: QuizFocus = { topics: [], hard: false };

/** In the address (`simOn`): `quiz`, `hard`, or topics' keys joined by commas. */
export const QUIZ_ALL = 'quiz';
export const QUIZ_HARD = 'hard';

/** A quiz asked for by the address, its topics checked against the course's; null for none. */
export function parseQuizFocus(value: string, known: ReadonlySet<string>): QuizFocus | null {
  if (value === QUIZ_ALL) return ALL_TOPICS;
  if (value === QUIZ_HARD) return { topics: [], hard: true };
  const topics = [...new Set(value.split(','))].filter((t) => known.has(t));
  return topics.length ? { topics: topics.slice(0, MAX_QUIZ_TOPICS), hard: false } : null;
}

export interface ShortCandidate {
  key: string;
  /** The topics the question touches; its own first. */
  topics: readonly string[];
}

/**
 * The questions a quiz may draw, newest first: whole, from an exam not reserved, touching a
 * topic asked for (with none, any topic of the syllabus by its own), and marked hard if only
 * those are asked for. A question across chapters may be drawn, as no shape asks for one.
 */
export function shortPool(
  exams: readonly Exam[],
  reserved: ReadonlySet<string>,
  focus: QuizFocus,
  hard: ReadonlySet<string>,
  isExcluded: (topic: string) => boolean,
): ShortCandidate[] {
  const asked = new Set(focus.topics);
  return examsNewestFirst(exams)
    .filter((e) => !reserved.has(e.code))
    .flatMap((exam) =>
      exam.questions.flatMap((q) => {
        if (q.missing) return [];
        const key = questionKey(exam, q);
        const topics = questionTopics(q);
        if (focus.hard && !hard.has(key)) return [];
        const on = asked.size ? topics.some((t) => asked.has(t)) : !isExcluded(q.topic);
        return on ? [{ key, topics }] : [];
      }),
    );
}

/**
 * A quiz of `count` questions from the pool, each worth the same, out of 100. On one topic,
 * the questions whose own topic it is first, then the newest. On several or all, a question
 * whose own topic was asked for first, by the topic most likely to be asked, a topic not
 * asked yet first, then the newest. Each way, first a question not solved and not in an
 * earlier simulation, then one not solved, then any.
 */
export function composeShort(
  pool: readonly ShortCandidate[],
  focus: QuizFocus,
  count: number,
  exams: readonly Exam[],
  isDone: (key: string) => boolean,
  used: ReadonlySet<string>,
): SimPart[] {
  const asked = new Set(focus.topics);
  const one = asked.size === 1;
  const ranked = new Map(topicPriority(exams, () => false).map((t, i) => [t.topic, i]));
  const rank = (c: ShortCandidate) => {
    const main = c.topics[0] ?? '';
    const away = asked.size && !asked.has(main) ? 1 : 0;
    return away * (ranked.size + 1) + (one ? 0 : (ranked.get(main) ?? ranked.size));
  };
  // Sorting is stable, so within a rank the newest stays first.
  const open = [...pool].sort((a, b) => rank(a) - rank(b));
  const tiers = [(k: string) => !isDone(k) && !used.has(k), (k: string) => !isDone(k), () => true];
  const taken = new Set<string>();
  const given = new Set<string>();
  const n = Math.max(0, Math.min(count, SHORT_MAX, pool.length));
  while (taken.size < n) {
    let found: ShortCandidate | undefined;
    for (const fresh of one ? [false] : [true, false])
      for (const tier of tiers)
        found ??= open.find(
          (c) => !taken.has(c.key) && tier(c.key) && (!fresh || !given.has(c.topics[0] ?? '')),
        );
    if (!found) break;
    taken.add(found.key);
    given.add(found.topics[0] ?? '');
  }
  const points = 100 / Math.max(1, taken.size);
  return taken.size ? [{ questions: [...taken].map((key) => ({ key, points })) }] : [];
}

/** A quiz's time when the student sets one: the course exam's time a question, in fives. */
export function shortMinutes(shape: ExamShape, count: number): number {
  const answered = shape.parts.reduce(
    (n, p) => n + (p.choose ?? p.chapters.reduce((m, c) => m + c.questions, 0)),
    0,
  );
  const each = (shape.hours * 60) / Math.max(1, answered);
  return Math.max(5, Math.round((each * count) / 5) * 5);
}

/**
 * The topic a quiz is on unless the student picks another: the first of today's topics in the
 * study plan, else the topic most likely to be asked, of those a quiz can be on.
 */
export function quizDefaultTopic(
  topics: readonly string[],
  today: readonly string[] | null,
  exams: readonly Exam[],
): string {
  const can = new Set(topics);
  const planned = today?.find((t) => can.has(t));
  if (planned) return planned;
  const likely = topicPriority(exams, () => false).find((t) => can.has(t.topic));
  return likely?.topic ?? topics[0] ?? '';
}
