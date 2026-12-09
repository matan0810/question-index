import type { Exam } from '../courses/types';
import { examsNewestFirst } from './examTime';

/**
 * Exams kept for a simulation, a real practice exam at the end: the study plan never picks a
 * question from them, and the rest of the site lists them tagged, their questions covered
 * until the student shows them, or leaves them out when the student asks. By default the
 * newest few; the student may choose how many, or which.
 */

/** How many of the newest exams are kept by default. */
export const RESERVED_DEFAULT = 2;
/** The counts offered in the settings ("none" to 3). */
export const RESERVED_CHOICES = [0, 1, 2, 3] as const;
/** A hand-picked list holds at most this many exams. */
export const MAX_RESERVED = 50;

/** What is saved; nothing set means the default. */
export interface ReservedSetting {
  /** How many of the newest. */
  count?: number;
  /** The exams chosen by hand, in place of the newest. */
  codes?: string[];
  /** Leave them out of the exams and the questions, not only covered. */
  hide?: boolean;
}

/** The codes kept clean under a setting; codes the course no longer has are dropped. */
export function reservedCodes(exams: readonly Exam[], setting: ReservedSetting | null): string[] {
  if (setting?.codes) {
    const known = new Set(exams.map((e) => e.code));
    return setting.codes.filter((c) => known.has(c));
  }
  const count = setting?.count ?? RESERVED_DEFAULT;
  return examsNewestFirst(exams)
    .slice(0, count)
    .map((e) => e.code);
}

const isChoice = (value: unknown): value is number =>
  typeof value === 'number' && (RESERVED_CHOICES as readonly number[]).includes(value);

/** Reads a saved setting back; anything else means the default. */
export function parseReservedSetting(value: unknown): ReservedSetting | undefined {
  if (typeof value !== 'object' || value === null) return undefined;
  const hide = Reflect.get(value, 'hide') === true ? { hide: true } : {};
  const count: unknown = Reflect.get(value, 'count');
  if (isChoice(count)) return { count, ...hide };
  const codes: unknown = Reflect.get(value, 'codes');
  if (Array.isArray(codes)) {
    const valid = codes.filter((c): c is string => typeof c === 'string' && c.length <= 64);
    return { codes: [...new Set(valid)].slice(0, MAX_RESERVED), ...hide };
  }
  return 'hide' in hide ? hide : undefined;
}

/** The exam code a question key starts with (`<exam code>__<question id>`). */
export function examOfKey(key: string): string {
  const end = key.indexOf('__');
  return end < 0 ? key : key.slice(0, end);
}
