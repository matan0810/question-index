import type { Exam } from '../courses/types';
import { questionTopics } from './questions';

// Per-year topic frequencies from `fromYear` onward, skipping excluded topics:
// { [year]: { [topic]: count } }. Feeds the year-over-year trend chart.
export function computeYearTopics(
  exams: readonly Exam[],
  fromYear: number,
  isExcluded: (topic: string) => boolean,
): Record<number, Record<string, number>> {
  const byYear: Record<number, Record<string, number>> = {};
  for (const e of exams) {
    if (e.year < fromYear) continue;
    const year = (byYear[e.year] ??= {});
    for (const q of e.questions) {
      for (const t of questionTopics(q)) {
        if (!isExcluded(t)) year[t] = (year[t] ?? 0) + 1;
      }
    }
  }
  return byYear;
}

// The `limit` most frequent (non-excluded) topics from `fromYear` onward,
// most-frequent first — the series the trend chart plots.
export function getTopTopics(
  exams: readonly Exam[],
  fromYear: number,
  isExcluded: (topic: string) => boolean,
  limit = 15,
): string[] {
  const counts: Record<string, number> = {};
  exams.forEach((e) => {
    if (e.year < fromYear) return;
    e.questions.forEach((q) => {
      questionTopics(q).forEach((t) => {
        if (!isExcluded(t)) counts[t] = (counts[t] ?? 0) + 1;
      });
    });
  });
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([t]) => t);
}
