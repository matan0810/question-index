// What the admin screen shows of a report, worked out apart from the screen.
import type { AdminError } from '../../shared/errorReport';

/** The course page a report points at: the exam of its question, or the course itself. */
export function reportAddress(course: string, question: string): string {
  const code = question.split('__')[0] ?? '';
  return code
    ? `/course/${encodeURIComponent(course)}?tab=exams&exam=${encodeURIComponent(code)}`
    : `/course/${encodeURIComponent(course)}`;
}

/** The errors that more than one device met: the site's, more likely than a device's. */
export const commonErrors = (errors: readonly AdminError[]): AdminError[] =>
  errors.filter((e) => e.devices > 1);

/** A report's day and time, as the screen writes it. */
export const reportTime = (at: number): string =>
  new Date(at).toLocaleString('he-IL', { dateStyle: 'short', timeStyle: 'short' });
