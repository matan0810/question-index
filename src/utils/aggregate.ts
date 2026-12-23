import type { Exam } from '../courses/types';
import { questionKey } from './keys';
import { questionTopics } from './questions';

// Aggregates over a list of exams — for headers, footers, badges and dropdowns.

// Distinct exam years, oldest → newest — for the year-filter dropdowns.
export const examYears = (exams: readonly Exam[]): number[] =>
  [...new Set(exams.map((e) => e.year))].sort((a, b) => a - b);

// Total questions across a list of exams — for result-count badges.
export const countQuestions = (exams: readonly Exam[]): number =>
  exams.reduce((sum, exam) => sum + exam.questions.length, 0);

/** How many of the exams' questions are marked done; a mark on any other exam is left out. */
export const countDone = (exams: readonly Exam[], isDone: (key: string) => boolean): number =>
  exams.reduce((sum, e) => sum + e.questions.filter((q) => isDone(questionKey(e, q))).length, 0);

// Header/footer totals in a single pass: question count and the covered year
// range. Returns zeros for an empty list.
export const examTotals = (exams: readonly Exam[]) => {
  if (!exams.length) return { totalQuestions: 0, minYear: 0, maxYear: 0 };
  let totalQuestions = 0;
  let minYear = Infinity;
  let maxYear = -Infinity;
  for (const exam of exams) {
    totalQuestions += exam.questions.length;
    if (exam.year < minYear) minYear = exam.year;
    if (exam.year > maxYear) maxYear = exam.year;
  }
  return { totalQuestions, minYear, maxYear };
};

// Distinct topics the exams touch, every topic of a question counted (questionTopics).
export const countTopics = (exams: readonly Exam[]): number =>
  new Set(exams.flatMap((exam) => exam.questions.flatMap(questionTopics))).size;

/** Adds one to a key's count. */
export const bump = <K>(counts: Map<K, number>, key: K): void => {
  counts.set(key, (counts.get(key) ?? 0) + 1);
};
