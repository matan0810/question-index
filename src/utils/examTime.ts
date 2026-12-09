import type { Exam } from '../courses/types';

const DATE = /^(\d{1,2})\.(\d{1,2})\.(\d{2})$/;

/**
 * When an exam sat, in years (20.08.25 is about 2025.6): its date (dd.mm.yy), else the start
 * of its year. Exams are ordered and weighed by it, never by the device's clock.
 */
export function examTime(exam: Exam): number {
  const m = DATE.exec(exam.date ?? '');
  if (!m) return exam.year;
  // A day is less than a twelfth of a month's step, so later dates always sort later.
  return 2000 + Number(m[3]) + (Number(m[2]) - 1) / 12 + (Number(m[1]) - 1) / 372;
}

/** The exams from the newest: by date, else by year, then the later in the course's list. */
export function examsNewestFirst(exams: readonly Exam[]): Exam[] {
  return exams
    .map((exam, i) => ({ exam, i, at: examTime(exam) }))
    .sort((a, b) => b.at - a.at || b.i - a.i)
    .map((e) => e.exam);
}
