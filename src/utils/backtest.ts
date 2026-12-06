import type { Exam } from '../courses/types';
import { questionTopics } from './questions';

/** A year is tested only against this many earlier years with exams, or more. */
export const MIN_PAST_YEARS = 4;
/** The share of a year's questions a student would want covered. */
export const ENOUGH = 0.8;

export interface Backtest {
  /** How many of the most frequent topics were taken. */
  topics: number;
  /** Their average share of the next year's questions, 0 to 1. */
  share: number;
  /** The fewest most frequent topics that covered ENOUGH on average; null when none did. */
  forEnough: number | null;
  /** How many years were tested. */
  years: number;
}

type IsExcluded = (topic: string) => boolean;

// The topics of the exams before a year, most frequent first: by the share of exams each
// appears in, as Insights ranks them.
function rankedBefore(exams: readonly Exam[], year: number, isExcluded: IsExcluded): string[] {
  const count = new Map<string, number>();
  for (const exam of exams) {
    if (exam.year >= year) continue;
    const topics = new Set(
      exam.questions.filter((q) => !q.missing).flatMap((q) => questionTopics(q)),
    );
    for (const t of topics) if (t && !isExcluded(t)) count.set(t, (count.get(t) ?? 0) + 1);
  }
  return [...count].sort((a, b) => b[1] - a[1]).map(([t]) => t);
}

/**
 * How well "learn the most frequent topics" worked in the past: each year with enough years
 * before it, against the topics most frequent in those years. Honest about the past, it
 * promises nothing about the next exam. Null with too few years to test.
 */
export function coverageBacktest(
  exams: readonly Exam[],
  isExcluded: IsExcluded,
  topics: number,
): Backtest | null {
  const years = [...new Set(exams.map((e) => e.year))].sort((a, b) => a - b);
  const tested = years.slice(MIN_PAST_YEARS).map((year) => ({
    ranked: rankedBefore(exams, year, isExcluded),
    questions: exams
      .filter((e) => e.year === year)
      .flatMap((e) => e.questions.filter((q) => !q.missing)),
  }));
  const cases = tested.filter((c) => c.questions.length > 0);
  if (!cases.length) return null;

  const average = (n: number) =>
    cases.reduce((sum, c) => {
      const top = new Set(c.ranked.slice(0, n));
      const hit = c.questions.filter((q) => questionTopics(q).some((t) => top.has(t))).length;
      return sum + hit / c.questions.length;
    }, 0) / cases.length;

  const most = Math.max(...cases.map((c) => c.ranked.length));
  let forEnough: number | null = null;
  for (let n = 1; n <= most; n++)
    if (average(n) >= ENOUGH) {
      forEnough = n;
      break;
    }
  return { topics, share: average(topics), forEnough, years: cases.length };
}
