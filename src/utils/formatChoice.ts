import { isJson } from '../../shared/json';
import { cleanReportText } from '../../shared/report';
import type { Exam, ExamFormat, FormatBadge, ShapePart } from '../courses/types';
import { latestExam, pickExamFormat } from './examFormat';
import type { PartFilter } from './simulation';

// The student's own answer to "who sets your exam?": one of the formats the course knows, or
// an exam they build themselves when theirs is not listed. Until they answer, the format is
// the latest exam's lecturer's. A choice holds while the latest exam it was made against is
// still the latest: a new exam on the site is news that may change the answer.
//
// An own exam is built simply and refined only on request: one part of a few questions, then
// as many parts as the paper has, each with its points and, when the student opens it, the
// chapters, types, form and topics it asks (empty means any).

/** Which questions a part asks: any, only open ones, or only multiple choice. */
export type PartForm = 'any' | 'open' | 'choice';
const FORMS: readonly PartForm[] = ['any', 'open', 'choice'];

export interface OwnPart {
  questions: number;
  answer: number;
  points: number;
  /** The chapters it asks (`Chapter.key`); any when empty. */
  chapters: string[];
  /** The question types it asks (`QUESTION_TYPES` keys); any when empty. */
  types: string[];
  form: PartForm;
  /** The topics it asks (`TOPIC_HE` keys); any when empty. */
  topics: string[];
}

/** An exam the student builds: its parts and length, and the lecturer's name if they gave it. */
/** What the exam lets the student bring: not said, allowed, or nothing. */
export const MATERIALS = ['unknown', 'allowed', 'none'] as const;
export type Material = (typeof MATERIALS)[number];

export interface OwnFormat {
  name: string;
  hours: number;
  parts: OwnPart[];
  material: Material;
}

export type FormatChoice = { asOf: string; lecturer: string } | { asOf: string; own: OwnFormat };

/** The names a part may ask for: the course's own, so nothing else is kept. */
export interface CourseVocab {
  chapters: readonly string[];
  types: readonly string[];
  topics: readonly string[];
}

export const OWN_LIMITS = {
  parts: 5,
  questions: { min: 1, max: 20 },
  /** Questions in all parts together, so a simulation stays one exam. */
  total: 40,
  points: { min: 1, max: 200 },
  hours: { min: 1, max: 6, step: 0.5 },
  name: 40,
} as const;

/** A part as it is added: one question asked of anything, worth `points`. */
export const newPart = (points: number, questions = 1): OwnPart => ({
  questions,
  answer: questions,
  points,
  chapters: [],
  types: [],
  form: 'any',
  topics: [],
});

/** What a new own exam starts from before the student changes it: one part, as most exams. */
export const OWN_DEFAULT: OwnFormat = {
  name: '',
  hours: 3,
  parts: [newPart(100, 5)],
  material: 'unknown',
};

const whole = (n: unknown, min: number, max: number): n is number =>
  typeof n === 'number' && Number.isInteger(n) && n >= min && n <= max;

/** The name as it is kept: no hidden characters, one line, capped. */
export const cleanName = (raw: string): string =>
  [...cleanReportText(raw).replace(/\s+/g, ' ')].slice(0, OWN_LIMITS.name).join('');

/** Names from a closed list, each once, or undefined when any is not on it. */
function known(value: unknown, list: readonly string[]): string[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const names: string[] = [];
  for (const name of value) {
    if (typeof name !== 'string' || !list.includes(name)) return undefined;
    if (!names.includes(name)) names.push(name);
  }
  return names;
}

function parsePart(value: unknown, vocab: CourseVocab): OwnPart | undefined {
  if (!isJson(value)) return undefined;
  const { questions, answer, points, form } = value;
  const q = OWN_LIMITS.questions;
  const p = OWN_LIMITS.points;
  if (!whole(questions, q.min, q.max) || !whole(answer, 1, questions)) return undefined;
  if (!whole(points, p.min, p.max)) return undefined;
  const chapters = known(value.chapters, vocab.chapters);
  const types = known(value.types, vocab.types);
  const topics = known(value.topics, vocab.topics);
  const kind = FORMS.find((f) => f === form);
  if (!chapters || !types || !topics || !kind) return undefined;
  return { questions, answer, points, chapters, types, form: kind, topics };
}

/** An own exam from saved values, or undefined when anything is out of bounds or unknown. */
export function parseOwnFormat(value: unknown, vocab: CourseVocab): OwnFormat | undefined {
  if (!isJson(value) || typeof value.name !== 'string') return undefined;
  const { hours, parts } = value;
  const h = OWN_LIMITS.hours;
  if (typeof hours !== 'number' || hours < h.min || hours > h.max) return undefined;
  if (!Number.isInteger(hours / h.step)) return undefined;
  if (!Array.isArray(parts) || parts.length < 1 || parts.length > OWN_LIMITS.parts)
    return undefined;
  const kept: OwnPart[] = [];
  for (const raw of parts) {
    const part = parsePart(raw, vocab);
    if (!part) return undefined;
    kept.push(part);
  }
  if (kept.reduce((n, p) => n + p.questions, 0) > OWN_LIMITS.total) return undefined;
  // Saved before the material was asked, or unknown: not said.
  const material = MATERIALS.find((m) => m === value.material) ?? 'unknown';
  return { name: cleanName(value.name), hours, parts: kept, material };
}

/** A saved choice, checked against the course's formats and names; anything else is none. */
export function parseFormatChoice(
  value: unknown,
  keys: readonly string[],
  vocab: CourseVocab,
): FormatChoice | undefined {
  if (!isJson(value) || typeof value.asOf !== 'string' || value.asOf.length > 40) return undefined;
  const { asOf } = value;
  if (typeof value.lecturer === 'string' && keys.includes(value.lecturer)) {
    return { asOf, lecturer: value.lecturer };
  }
  const own = parseOwnFormat(value.own, vocab);
  return own ? { asOf, own } : undefined;
}

/** A format the student may choose: a lecturer's from a year, or the course's only one. */
export interface LecturerOption {
  key: string;
  name: string;
  summary: string;
  format: ExamFormat;
}

/** The key of the course's format when it has only one. */
export const COURSE_FORMAT = 'course';

/** A format's key: its lecturer and first year, so one lecturer may have two formats. */
export const formatKey = (format: ExamFormat): string =>
  format.lecturerMatch === undefined
    ? COURSE_FORMAT
    : `${format.lecturerMatch}@${format.fromYear ?? 0}`;

/**
 * Every format the course offers: its own default first, unless it is a lecturer's, then each
 * lecturer's, the newest first; the course's own alone when it lists none.
 */
export function lecturerOptions(
  formats: readonly ExamFormat[] | undefined,
  fallback: ExamFormat,
): LecturerOption[] {
  const listed = [...(formats ?? [])]
    .filter((f) => f.lecturerMatch !== undefined)
    .sort((a, b) => (b.fromYear ?? 0) - (a.fromYear ?? 0));
  const all = listed.includes(fallback) ? listed : [fallback, ...listed];
  return all.map((format) => ({
    key: formatKey(format),
    name: format.lecturer ?? '',
    summary: format.summary ?? '',
    format,
  }));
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

/** What a part asks of its questions, as a simulation reads it. */
export function partFilter(part: OwnPart): PartFilter {
  return {
    ...(part.types.length ? { types: part.types } : {}),
    ...(part.form === 'any' ? {} : { multipleChoice: part.form === 'choice' }),
    ...(part.topics.length ? { topics: part.topics } : {}),
  };
}

/** How the card names a part and says what it asks; the strings are the caller's. */
export interface OwnText {
  row: (part: OwnPart, index: number, only: boolean) => { label: string; description: string };
  badges: (own: OwnFormat) => FormatBadge[];
}

/**
 * The format of an exam the student built. Each part's questions are spread over its chapters
 * (all of the course's when it names none) as the past exams ask such questions, by `supply`;
 * where none fit, evenly, so the part keeps its size and a simulation gives what there is.
 */
export function ownExamFormat(
  own: OwnFormat,
  chapterKeys: readonly string[],
  supply: (filter: PartFilter) => ReadonlyMap<string, number>,
  text: OwnText,
): ExamFormat {
  const only = own.parts.length === 1;
  const parts: ShapePart[] = own.parts.map((part) => {
    const filter = partFilter(part);
    const keys = part.chapters.length
      ? chapterKeys.filter((k) => part.chapters.includes(k))
      : chapterKeys;
    const have = supply(filter);
    const weights = keys.map((k) => have.get(k) ?? 0);
    const counts = spread(part.questions, weights.some((w) => w > 0) ? weights : keys.map(() => 1));
    const chapters = keys.flatMap((chapter, i) => {
      const questions = counts[i] ?? 0;
      return questions > 0 ? [{ chapter, questions }] : [];
    });
    return {
      points: part.points,
      chapters,
      ...(part.answer < part.questions ? { choose: part.answer } : {}),
      ...filter,
    };
  });
  return {
    lecturer: own.name,
    chapters: own.parts.map((part, i) => ({
      key: `own-${i}`,
      points: part.points,
      ...text.row(part, i, only),
    })),
    badges: text.badges(own),
    shape: { hours: own.hours, parts },
  };
}

/** Where the shown format comes from: the latest exam, a format chosen, or the student's own. */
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
    const option = lecturerOptions(formats, fallback).find((o) => o.key === live.lecturer);
    if (option) return { format: option.format, source: 'lecturer' };
  }
  return { format: pickExamFormat(fallback, formats, latestExam(exams)), source: 'latest' };
}

/** The key of the format the latest exam was set in, unless its lecturer has none listed. */
export function latestKey(
  fallback: ExamFormat,
  formats: readonly ExamFormat[] | undefined,
  exams: readonly Exam[],
): string | undefined {
  if (!formats?.length) return COURSE_FORMAT;
  const latest = latestExam(exams);
  const picked = pickExamFormat(fallback, formats, latest);
  // The course's own default, when the latest exam's lecturer has no format of theirs.
  if (picked.lecturerMatch === undefined) return COURSE_FORMAT;
  const names = latest?.lecturers ?? [];
  const match = picked.lecturerMatch;
  return names.some((n) => n.includes(match)) ? formatKey(picked) : undefined;
}
