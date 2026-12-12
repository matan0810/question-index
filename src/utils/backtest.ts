import type { Exam, Question } from '../courses/types';
import { examTimes } from './examTime';
import { questionTopics } from './questions';

/**
 * The backtest behind the study plan's order (DESIGN.md, "Study plan"): for every past exam,
 * rank the topics from the exams sat before it only, and measure how much of it a student who
 * studied the first few topics could have answered.
 */

/** An exam is predicted only from at least this many exams before it. */
export const MIN_HISTORY = 8;
/** How many topics the student studied, in turn. */
export const STUDIED = [5, 10, 15, 20] as const;

/** Ranks the topics, the first to study first, from the exams sat so far. */
export type Ranker = (history: readonly Exam[]) => readonly string[];

type IsExcluded = (topic: string) => boolean;

/** The best total of `count` values, the `mandatory` ones always included. */
function best(
  values: ReadonlyMap<string, number>,
  ids: readonly string[],
  count: number,
  mandatory: readonly string[],
) {
  const forced = mandatory.reduce((sum, id) => sum + (values.get(id) ?? 0), 0);
  const rest = ids
    .filter((id) => !mandatory.includes(id))
    .map((id) => values.get(id) ?? 0)
    .sort((a, b) => b - a)
    .slice(0, Math.max(0, count - mandatory.length));
  return forced + rest.reduce((sum, v) => sum + v, 0);
}

/**
 * The share of an exam a student could answer having studied these topics, or null when the
 * exam asks nothing of the syllabus. A question counts by the share of its syllabus topics
 * studied, by points when every question has them; where the student chooses ("6 of 7"), the
 * best questions are taken. Questions wholly out of the syllabus are left out.
 */
export function answerableShare(
  exam: Exam,
  studied: ReadonlySet<string>,
  isExcluded: IsExcluded,
): number | null {
  const byPoints = exam.questions.every((q) => q.points !== undefined);
  const got = new Map<string, number>();
  const full = new Map<string, number>();
  const weigh = (q: Question) => {
    const topics = questionTopics(q).filter((t) => !isExcluded(t));
    const value = topics.length ? (byPoints ? (q.points ?? 0) : 1) : 0;
    full.set(q.id, value);
    got.set(
      q.id,
      topics.length ? (value * topics.filter((t) => studied.has(t)).length) / topics.length : 0,
    );
  };
  exam.questions.forEach(weigh);

  let answered = 0;
  let total = 0;
  const inParts = new Set<string>();
  for (const part of exam.parts ?? []) {
    const ids = part.from ?? [];
    if (!ids.length) continue;
    ids.forEach((id) => inParts.add(id));
    const count = part.choose ?? ids.length;
    const mandatory = part.mandatory ?? [];
    answered += best(got, ids, count, mandatory);
    total += best(full, ids, count, mandatory);
  }
  for (const q of exam.questions)
    if (!inParts.has(q.id)) {
      answered += got.get(q.id) ?? 0;
      total += full.get(q.id) ?? 0;
    }
  return total > 0 ? answered / total : null;
}

export interface BacktestResult {
  /** For each exam predicted, the mean share answerable over STUDIED, oldest first. */
  perExam: { code: string; share: number }[];
  /** The mean share answerable at each count of STUDIED. */
  byStudied: number[];
  /** The mean over every exam predicted and every count. */
  mean: number;
}

/** Runs the backtest of one ranking over a course's exams. */
export function backtest(
  exams: readonly Exam[],
  isExcluded: IsExcluded,
  rank: Ranker,
): BacktestResult {
  const times = examTimes(exams);
  const sorted = exams
    .map((exam) => ({ exam, at: times.get(exam) ?? exam.year }))
    .sort((a, b) => a.at - b.at);
  const perExam: BacktestResult['perExam'] = [];
  const sums: number[] = STUDIED.map(() => 0);
  for (const { exam, at } of sorted) {
    const history = sorted.filter((e) => e.at < at).map((e) => e.exam);
    if (history.length < MIN_HISTORY) continue;
    const ranked = rank(history);
    const shares = STUDIED.map((n) =>
      answerableShare(exam, new Set(ranked.slice(0, n)), isExcluded),
    );
    if (shares.some((s) => s === null)) continue;
    const values = shares.map((s) => s ?? 0);
    values.forEach((v, i) => (sums[i] = (sums[i] ?? 0) + v));
    perExam.push({ code: exam.code, share: values.reduce((a, b) => a + b, 0) / values.length });
  }
  const n = perExam.length;
  return {
    perExam,
    byStudied: sums.map((s) => (n ? s / n : 0)),
    mean: n ? perExam.reduce((sum, e) => sum + e.share, 0) / n : 0,
  };
}
