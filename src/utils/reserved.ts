import type { Exam } from '../courses/types';

/**
 * Exams kept clean for a real practice exam: the study plan never picks a question from them,
 * and the rest of the site shows them as always, tagged, hidden only when the student asks.
 * By default the newest few; the student may choose how many, or which.
 */

/** How many of the newest exams are kept by default. */
export const RESERVED_DEFAULT = 2;
/** The counts offered in the settings ("none" to 3). */
export const RESERVED_CHOICES = [0, 1, 2, 3] as const;
/** A hand-picked list holds at most this many exams. */
export const MAX_RESERVED = 50;

/** What is saved: how many of the newest, or the exams chosen by hand. */
export type ReservedSetting = { count: number } | { codes: string[] };

const DATE = /^(\d{1,2})\.(\d{1,2})\.(\d{2})$/;

/** When an exam sat, as a number that sorts: its date (dd.mm.yy), else the start of its year. */
function sitting(exam: Exam): number {
  const m = DATE.exec(exam.date ?? '');
  if (!m) return exam.year * 10_000;
  return (2000 + Number(m[3])) * 10_000 + Number(m[2]) * 100 + Number(m[1]);
}

/** The exams from the newest: by date, else by year, then the later in the course's list. */
export function examsNewestFirst(exams: readonly Exam[]): Exam[] {
  return exams
    .map((exam, i) => ({ exam, i, at: sitting(exam) }))
    .sort((a, b) => b.at - a.at || b.i - a.i)
    .map((e) => e.exam);
}

/** The codes kept clean under a setting; codes the course no longer has are dropped. */
export function reservedCodes(exams: readonly Exam[], setting: ReservedSetting | null): string[] {
  if (setting && 'codes' in setting) {
    const known = new Set(exams.map((e) => e.code));
    return setting.codes.filter((c) => known.has(c));
  }
  const count = setting ? setting.count : RESERVED_DEFAULT;
  return examsNewestFirst(exams)
    .slice(0, count)
    .map((e) => e.code);
}

const isChoice = (value: unknown): value is number =>
  typeof value === 'number' && (RESERVED_CHOICES as readonly number[]).includes(value);

/** Reads a saved setting back; anything else means the default. */
export function parseReservedSetting(value: unknown): ReservedSetting | undefined {
  if (typeof value !== 'object' || value === null) return undefined;
  const count: unknown = Reflect.get(value, 'count');
  if (isChoice(count)) return { count };
  const codes: unknown = Reflect.get(value, 'codes');
  if (!Array.isArray(codes)) return undefined;
  const valid = codes.filter((c): c is string => typeof c === 'string' && c.length <= 64);
  return { codes: [...new Set(valid)].slice(0, MAX_RESERVED) };
}

/** The exam code a question key starts with (`<exam code>__<question id>`). */
export function examOfKey(key: string): string {
  const end = key.indexOf('__');
  return end < 0 ? key : key.slice(0, end);
}
