import type { Exam, Moed, Semester } from '../courses/types';

const DATE = /^(\d{1,2})\.(\d{1,2})\.(\d{2})$/;

// The month a session is usually held in, as the dated exams of the courses show: a winter
// course sits in February and March, any other in July and August; a third session in October.
const WINTER: Record<Moed, number> = { א: 2, ב: 3, ג: 10, מיוחד: 3 };
const SPRING: Record<Moed, number> = { א: 7, ב: 8, ג: 10, מיוחד: 8 };
const usualMonth = (semester: Semester | undefined, moed: Moed): number =>
  (semester === 'winter' ? WINTER : SPRING)[moed];

/**
 * When an exam sat, in years (20.08.25 is about 2025.6): its date (dd.mm.yy), else the first
 * of the month its semester and session are usually held in (a spring course when the
 * semester is not given). Exams are ordered and weighed by it, never by the device's clock.
 */
export function examTime(exam: Exam): number {
  const m = DATE.exec(exam.date ?? '');
  if (!m) return exam.year + (usualMonth(exam.semester, exam.moed) - 1) / 12;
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
