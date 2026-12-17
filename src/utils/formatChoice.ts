import { isJson } from '../../shared/json';
import { cleanReportText } from '../../shared/report';
import type { Exam, ExamFormat, ShapePart } from '../courses/types';
import { latestExam, pickExamFormat } from './examFormat';

// The student's own answer to "who sets your exam?": one of the lecturers the course knows, or
// an exam they describe themselves when theirs is not listed. Until they answer, the format is
// the latest exam's lecturer's. A choice holds while the latest exam it was made against is
// still the latest: a new exam on the site is news that may change the answer.

/** An exam the student describes: how many questions, how many to answer, how long. */
export interface OwnFormat {
  /** The lecturer's name as the student wrote it; may be empty. */
  name: string;
  questions: number;
  answer: number;
  hours: number;
}

export type FormatChoice = { asOf: string; lecturer: string } | { asOf: string; own: OwnFormat };

export const OWN_LIMITS = {
  questions: { min: 1, max: 20 },
  hours: { min: 1, max: 6, step: 0.5 },
  name: 40,
} as const;

/** What a new own exam starts from before the student changes it. */
export const OWN_DEFAULT: OwnFormat = { name: '', questions: 5, answer: 5, hours: 3 };

const inRange = (n: unknown, min: number, max: number): n is number =>
  typeof n === 'number' && Number.isFinite(n) && n >= min && n <= max;

/** The name as it is kept: no hidden characters, one line, capped. */
export const cleanName = (raw: string): string =>
  [...cleanReportText(raw).replace(/\s+/g, ' ')].slice(0, OWN_LIMITS.name).join('');

/** An own exam from saved or typed values, or undefined when any number is out of bounds. */
export function parseOwnFormat(value: unknown): OwnFormat | undefined {
  if (!isJson(value)) return undefined;
  const { name, questions, answer, hours } = value;
  const q = OWN_LIMITS.questions;
  const h = OWN_LIMITS.hours;
  if (typeof name !== 'string') return undefined;
  if (!inRange(questions, q.min, q.max) || !Number.isInteger(questions)) return undefined;
  if (!inRange(answer, 1, questions) || !Number.isInteger(answer)) return undefined;
  if (!inRange(hours, h.min, h.max) || !Number.isInteger(hours / h.step)) return undefined;
  return { name: cleanName(name), questions, answer, hours };
}

/** A saved choice, checked against the course's lecturers; anything else is none. */
export function parseFormatChoice(
  value: unknown,
  lecturers: readonly string[],
): FormatChoice | undefined {
  if (!isJson(value) || typeof value.asOf !== 'string' || value.asOf.length > 40) return undefined;
  const { asOf } = value;
  if (typeof value.lecturer === 'string' && lecturers.includes(value.lecturer)) {
    return { asOf, lecturer: value.lecturer };
  }
  const own = parseOwnFormat(value.own);
  return own ? { asOf, own } : undefined;
}

/** A lecturer the student may choose: the newest format of each, the newest first. */
export interface LecturerOption {
  key: string;
  name: string;
  summary: string;
  format: ExamFormat;
}

export function lecturerOptions(formats: readonly ExamFormat[] | undefined): LecturerOption[] {
  const newest = [...(formats ?? [])].sort((a, b) => (b.fromYear ?? 0) - (a.fromYear ?? 0));
  const seen = new Set<string>();
  const options: LecturerOption[] = [];
  for (const format of newest) {
    const key = format.lecturerMatch;
    if (key === undefined || seen.has(key)) continue;
    seen.add(key);
    options.push({ key, name: format.lecturer ?? key, summary: format.summary ?? '', format });
  }
  return options;
}

/**
 * `total` split by `weights` in whole numbers (largest remainder), in the weights' order; a
 * weight of zero gets nothing.
 */
export function spread(total: number, weights: readonly number[]): number[] {
  const sum = weights.reduce((a, b) => a + b, 0);
  if (sum <= 0) return weights.map(() => 0);
  const exact = weights.map((w) => (total * w) / sum);
  const counts = exact.map(Math.floor);
  const order = exact
    .map((x, i) => ({ i, rest: x - Math.floor(x) }))
    .sort((a, b) => b.rest - a.rest || a.i - b.i);
  for (let k = 0, left = total - counts.reduce((a, b) => a + b, 0); k < left; k++) {
    const at = order[k % order.length]?.i ?? 0;
    counts[at] = (counts[at] ?? 0) + 1;
  }
  return counts;
}

/**
 * The format of an exam the student described: its questions spread over the chapters as the
 * course's exams ask them, every question worth the same, and `answer` of them to answer.
 */
export function ownExamFormat(
  own: OwnFormat,
  supply: ReadonlyMap<string, number>,
  text: { row: string; rowLabel: string; perQuestion: string },
): ExamFormat {
  const keys = [...supply.keys()];
  const counts = spread(
    own.questions,
    keys.map((k) => supply.get(k) ?? 0),
  );
  const chapters = keys.flatMap((chapter, i) => {
    const questions = counts[i] ?? 0;
    return questions > 0 ? [{ chapter, questions }] : [];
  });
  const part: ShapePart = {
    chapters,
    points: 100,
    ...(own.answer < own.questions ? { choose: own.answer } : {}),
  };
  return {
    lecturer: own.name,
    chapters: [{ key: 'own', label: text.rowLabel, points: 100, description: text.row }],
    badges: [{ label: text.perQuestion, variant: 'neutral' }],
    shape: { hours: own.hours, parts: [part] },
  };
}

/** Where the shown format comes from: the latest exam, a lecturer chosen, or the student's own. */
export type FormatSource = 'latest' | 'lecturer' | 'own';

/** The choice if it still holds: made against the exam that is still the latest. */
export function liveChoice(
  choice: FormatChoice | undefined,
  exams: readonly Exam[],
): FormatChoice | undefined {
  const latest = latestExam(exams);
  return choice && latest && choice.asOf === latest.code ? choice : undefined;
}

/** The format to show and simulate, and where it came from. */
export function resolveFormat(
  fallback: ExamFormat,
  formats: readonly ExamFormat[] | undefined,
  exams: readonly Exam[],
  choice: FormatChoice | undefined,
  own: (own: OwnFormat) => ExamFormat,
): { format: ExamFormat; source: FormatSource } {
  const live = liveChoice(choice, exams);
  if (live && 'own' in live) return { format: own(live.own), source: 'own' };
  if (live) {
    const option = lecturerOptions(formats).find((o) => o.key === live.lecturer);
    if (option) return { format: option.format, source: 'lecturer' };
  }
  return { format: pickExamFormat(fallback, formats, latestExam(exams)), source: 'latest' };
}

/** The latest exam's lecturers when the course knows no format of theirs, else empty. */
export function unknownLecturer(
  formats: readonly ExamFormat[] | undefined,
  exams: readonly Exam[],
): string {
  const latest = latestExam(exams);
  const names = latest?.lecturers ?? [];
  if (!formats?.length || !names.length) return '';
  const known = formats.some((f) => {
    const match = f.lecturerMatch;
    return match !== undefined && names.some((n) => n.includes(match));
  });
  return known ? '' : names.join(' · ');
}
