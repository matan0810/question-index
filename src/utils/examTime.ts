import type { Exam } from '../courses/types';
import { MOED_ORDER } from './sessions';

const DATE = /^(\d{1,2})\.(\d{1,2})\.(\d{2})$/;
const sessionRank = (exam: Exam) => MOED_ORDER[exam.moed] ?? Object.keys(MOED_ORDER).length;

/** When a dated exam sat, in years (20.08.25 is about 2025.6), or undefined without a date. */
function datedTime(exam: Exam): number | undefined {
  const m = DATE.exec(exam.date ?? '');
  // A day is less than a twelfth of a month's step, so later dates always sort later.
  return m ? 2000 + Number(m[3]) + (Number(m[2]) - 1) / 12 + (Number(m[1]) - 1) / 372 : undefined;
}

/**
 * When each exam sat, in years, for ordering and weighing exams, never by the device's
 * clock. A dated exam by its date. An exam without one is given no month of its own: it
 * stands with the latest dated exam of its year whose session is not later than its own
 * (a second session after the first), else at the start of its year.
 */
export function examTimes(exams: readonly Exam[]): Map<Exam, number> {
  const times = new Map<Exam, number>();
  for (const exam of exams) {
    const own = datedTime(exam);
    if (own !== undefined) {
      times.set(exam, own);
      continue;
    }
    const before = exams.flatMap((other) => {
      const at = other.year === exam.year && sessionRank(other) <= sessionRank(exam);
      const t = at ? datedTime(other) : undefined;
      return t === undefined ? [] : [t];
    });
    times.set(exam, Math.max(exam.year, ...before));
  }
  return times;
}

/** The exams from the newest: by time, then the later session, then the later in the list. */
export function examsNewestFirst(exams: readonly Exam[]): Exam[] {
  const times = examTimes(exams);
  return exams
    .map((exam, i) => ({ exam, i, at: times.get(exam) ?? exam.year }))
    .sort((a, b) => b.at - a.at || sessionRank(b.exam) - sessionRank(a.exam) || b.i - a.i)
    .map((e) => e.exam);
}
