import { record } from './json.ts';

/**
 * A student's report of a mistake in a question: what the site sends and the Worker accepts.
 * The same checks run on both ends (SERVER.md in project-template: `shared/`).
 */

/** What can be wrong in a question, a closed list; the interface names each in `src/strings.ts`. */
export const QUESTION_REPORT_KINDS = ['topic', 'wording', 'other'] as const;
export type QuestionReportKind = (typeof QUESTION_REPORT_KINDS)[number];
/** Every kind: a question's, or "format", a lecturer's exam format the site does not know yet. */
export const REPORT_KINDS = [...QUESTION_REPORT_KINDS, 'format'] as const;
export type ReportKind = (typeof REPORT_KINDS)[number];

/** The student's own words: optional, except for "other", and capped. */
export const REPORT_TEXT_MAX = 500;
/** The request body, in bytes: the report and room for its keys, never more. */
export const REPORT_BODY_MAX = 4096;

/** Reports from one internet address an hour, and from everyone a day (SECURITY.md). */
export const REPORTS_PER_HOUR = 10;
export const REPORTS_PER_DAY = 500;
/** A report is kept this long; the daily issue has it long before. */
export const REPORT_KEEP_DAYS = 90;

export interface Report {
  /** The course's id, as in the site's addresses (`#/course/<id>`). */
  course: string;
  /** The question's key (`questionKey`); empty for a report of the exam format. */
  question: string;
  kind: ReportKind;
  text: string;
}

const isKind = (value: unknown): value is ReportKind =>
  typeof value === 'string' && REPORT_KINDS.some((kind) => kind === value);

// C0 and C1 controls but the newline, and the marks that reorder text (bidi overrides and
// isolates): nothing a student needs to write, and they can disguise what a report says.
// eslint-disable-next-line no-control-regex
const HIDDEN = /[\u0000-\u0009\u000B-\u001F\u007F-\u009F‎‏‪-‮⁦-⁩]/g;

/** The student's words as they will be kept: no hidden characters, no runs of blank lines. */
export function cleanReportText(raw: string): string {
  return raw
    .replace(/\r\n?/g, '\n')
    .replace(HIDDEN, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * A report from a request body, or undefined. `known` says whether a question exists, and for
 * an empty question whether the course does: a report names a real question of a real course,
 * or, about the exam format alone, a real course and no question.
 */
export function parseReport(
  value: unknown,
  known: (course: string, question: string) => boolean,
): Report | undefined {
  const body = record(value, ['course', 'question', 'kind', 'text']);
  if (!body) return undefined;
  const { course, question, kind } = body;
  const raw = body.text ?? '';
  if (typeof course !== 'string' || typeof question !== 'string') return undefined;
  if (!isKind(kind) || typeof raw !== 'string') return undefined;
  if ((kind === 'format') !== (question === '')) return undefined;
  if (course.length > 20 || question.length > 100 || !known(course, question)) return undefined;
  const text = cleanReportText(raw);
  if ([...text].length > REPORT_TEXT_MAX) return undefined;
  if ((kind === 'other' || kind === 'format') && !text) return undefined;
  return { course, question, kind, text };
}
