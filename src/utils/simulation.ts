// A practice exam in real time: composed from past exams to the course's shape, or one kept
// clean for it. Pure, so the screens only display. Rules: DESIGN.md, "Simulation".
import { bump } from './aggregate';
import type { Exam, ExamShape, FullQuestion, ShapePart } from '../courses/types';
import { paperSections } from './examPaper';
import { examsNewestFirst } from './examTime';
import { questionKey } from './keys';
import { topicPriority } from './priority';
import { questionInSyllabus, questionTopics, questionTypes } from './questions';
import { presentQuestions, questionFormat } from './questionSearch';

export interface SimQuestion {
  key: string;
  points: number;
}

export interface SimPart {
  /** How many of its questions count; all of them when unset. */
  choose?: number;
  questions: SimQuestion[];
}

export type SimResult = 'full' | 'part' | 'none';
const SIM_RESULTS: readonly SimResult[] = ['full', 'part', 'none'];
const GAIN: Record<SimResult, number> = { full: 1, part: 0.5, none: 0 };

/** The most questions a simulation holds, and the longest it may run. */
const MAX_SIM_QUESTIONS = 60;
export const MAX_SIM_MINUTES = 600;

/** What a question of a part is worth: the part's points over those answered. */
export const pointsEach = (part: ExamShape['parts'][number]): number =>
  part.points / (part.choose ?? part.chapters.reduce((n, c) => n + c.questions, 0));

/**
 * The shape with the student's own counts of questions, chapter by chapter in each part. A
 * question keeps its worth; a part answers no more than it has, and a part left empty goes.
 */
export function withCounts(shape: ExamShape, counts: readonly (readonly number[])[]): ExamShape {
  const parts = shape.parts.flatMap((part, i) => {
    const each = pointsEach(part);
    const chapters = part.chapters
      .map((c, j) => ({
        chapter: c.chapter,
        questions: Math.max(0, counts[i]?.[j] ?? c.questions),
      }))
      .filter((c) => c.questions > 0);
    const total = chapters.reduce((n, c) => n + c.questions, 0);
    if (!total) return [];
    const choose = part.choose === undefined ? undefined : Math.min(part.choose, total);
    // What the part asks of its questions stays: changing a count changes only the count.
    const { types, form, topics } = part;
    return [
      {
        ...(choose === undefined ? {} : { choose }),
        points: each * (choose ?? total),
        chapters,
        ...(types ? { types } : {}),
        ...(form ? { form } : {}),
        ...(topics ? { topics } : {}),
      },
    ];
  });
  return { hours: shape.hours, parts };
}

/** The questions a simulation may draw from a chapter: whole, in one chapter, in no reserved exam. */
function drawable(exams: readonly Exam[], reserved: ReadonlySet<string>) {
  const open = examsNewestFirst(exams).filter((e) => !reserved.has(e.code));
  return presentQuestions(open).filter((f) => !f.question.chapters);
}

/** What a part asks of its questions besides their chapter: their types, form and topics. */
export type PartFilter = Pick<ShapePart, 'types' | 'form' | 'topics'>;

/** Whether a question may stand in a part. */
export const fitsPart = (part: PartFilter, q: FullQuestion): boolean =>
  (!part.types || questionTypes(q).some((t) => part.types?.includes(t))) &&
  (!part.form || part.form === questionFormat(q)) &&
  (!part.topics || questionTopics(q).some((t) => part.topics?.includes(t)));

/** How many questions each chapter can give a simulation, of those a part may ask. */
export function chapterSupply(
  exams: readonly Exam[],
  reserved: ReadonlySet<string>,
  filter: PartFilter = {},
): Map<string, number> {
  const supply = new Map<string, number>();
  for (const f of drawable(exams, reserved))
    if (fitsPart(filter, f.question)) bump(supply, f.question.chapter);
  return supply;
}

/**
 * An exam to the shape from past exams the student may see: in each chapter the topic most
 * likely to be asked that this exam has not asked yet, and of it the newest question. First
 * a question not solved and not in an earlier simulation, then one not solved, then any; within
 * each, a topic not asked yet before a topic again.
 */
export function composeExam(
  shape: ExamShape,
  exams: readonly Exam[],
  reserved: ReadonlySet<string>,
  isExcluded: (topic: string) => boolean,
  isDone: (key: string) => boolean,
  used: ReadonlySet<string>,
): SimPart[] {
  const ranked = new Map(topicPriority(exams, isExcluded).map((t, i) => [t.topic, i]));
  const rank = (topic: string) => ranked.get(topic) ?? ranked.size;
  // A question's likeliest topic ranks it; one with any topic in the syllabus may be drawn.
  const best = (q: FullQuestion) => Math.min(...questionTopics(q).map(rank));
  const pool = drawable(exams, reserved).filter((f) => questionInSyllabus(f.question, isExcluded));
  const tiers = [(k: string) => !isDone(k) && !used.has(k), (k: string) => !isDone(k), () => true];
  const taken = new Set<string>();
  const asked = new Set<string>();
  const pick = (chapter: string, fits: (q: FullQuestion) => boolean) => {
    const open = pool
      .filter((f) => f.question.chapter === chapter && !taken.has(f.key) && fits(f.question))
      // The most likely topic first; within it the newest, as the pool already runs.
      .sort((a, b) => best(a.question) - best(b.question));
    // A question of an earlier simulation only when the chapter has no other: asking a topic
    // twice is better than asking the same question again.
    for (const tier of tiers)
      for (const fresh of [true, false]) {
        const found = open.find(
          (f) => tier(f.key) && (!fresh || !questionTopics(f.question).some((t) => asked.has(t))),
        );
        if (found) return found;
      }
    return null;
  };
  return shape.parts.map((part) => {
    const points = pointsEach(part);
    const questions: SimQuestion[] = [];
    const fits = (q: FullQuestion) => fitsPart(part, q);
    for (const { chapter, questions: count } of part.chapters)
      for (let i = 0; i < count; i++) {
        const found = pick(chapter, fits);
        if (!found) break;
        taken.add(found.key);
        questionTopics(found.question).forEach((t) => asked.add(t));
        questions.push({ key: found.key, points });
      }
    // A chapter short of questions leaves fewer to choose from.
    const choose = part.choose === undefined ? undefined : Math.min(part.choose, questions.length);
    return { ...(choose === undefined ? {} : { choose }), questions };
  });
}

/** An exam kept clean for a simulation, as it was set: its parts, choices and points. */
export function examSim(exam: Exam): SimPart[] {
  const sections = paperSections(exam);
  const all = sections.reduce((n, s) => n + s.questions.filter((q) => !q.missing).length, 0);
  return sections.flatMap((s) => {
    const whole = s.questions.filter((q) => !q.missing);
    if (!whole.length) return [];
    const share =
      s.points !== undefined ? s.points / (s.choose ?? whole.length) : 100 / Math.max(1, all);
    return [
      {
        ...(s.choose === undefined ? {} : { choose: Math.min(s.choose, whole.length) }),
        questions: whole.map((q) => ({ key: questionKey(exam, q), points: q.points ?? share })),
      },
    ];
  });
}

/**
 * The estimated grade: a question solved is worth its points, half solved half; a part that
 * asks for some of its questions counts the best of them. Out of 100, or out of what the
 * shape can give when the student made it smaller.
 */
export function simScore(parts: readonly SimPart[], results: Readonly<Record<string, SimResult>>) {
  let got = 0;
  let possible = 0;
  for (const part of parts) {
    const n = part.choose ?? part.questions.length;
    const gains = part.questions
      .map((q) => q.points * GAIN[results[q.key] ?? 'none'])
      .sort((a, b) => b - a);
    got += gains.slice(0, n).reduce((a, b) => a + b, 0);
    possible += [...part.questions]
      .map((q) => q.points)
      .sort((a, b) => b - a)
      .slice(0, n)
      .reduce((a, b) => a + b, 0);
  }
  const out = Math.min(100, possible);
  return out > 0 ? Math.round(Math.min(100, (got * 100) / out)) : 0;
}

/** How long the simulation has run, in seconds, and whether its time is up; untimed, never. */
export function simClock(startedAt: number, now: number, minutes: number) {
  const elapsed = Math.max(0, Math.floor((now - startedAt) / 1000));
  return { elapsed, over: minutes > 0 && elapsed >= minutes * 60 };
}

export interface RunningSim {
  /** 'mix' for an exam composed from past ones, 'quiz' for a quiz, else the code of a reserved exam. */
  source: string;
  parts: SimPart[];
  /** The time set; 0 for none, as a quiz is by default. */
  minutes: number;
  /** Milliseconds since 1970, on the device's clock. */
  startedAt: number;
  /** When the student moved to checking; 0 while the exam runs. */
  endedAt: number;
  /** The student chose to go on past the time. */
  overtime: boolean;
  results: Record<string, SimResult>;
}

export interface SavedSim {
  current: RunningSim | null;
  /** Every question an earlier simulation gave, so the next one gives others. */
  used: string[];
}

export const NO_SIM: SavedSim = { current: null, used: [] };
const MAX_USED = 300;
const MAX_KEY = 100;

const isKey = (v: unknown): v is string =>
  typeof v === 'string' && v.length > 0 && v.length <= MAX_KEY;
const isTime = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0;

function parsePart(value: unknown): SimPart | null {
  if (typeof value !== 'object' || value === null) return null;
  const qs: unknown = Reflect.get(value, 'questions');
  const choose: unknown = Reflect.get(value, 'choose');
  if (!Array.isArray(qs)) return null;
  const questions = qs.flatMap((q: unknown) => {
    if (typeof q !== 'object' || q === null) return [];
    const key: unknown = Reflect.get(q, 'key');
    const points: unknown = Reflect.get(q, 'points');
    return isKey(key) && isTime(points) && points <= 100 ? [{ key, points }] : [];
  });
  if (!questions.length) return null;
  const n = Number.isInteger(choose) && typeof choose === 'number' ? choose : undefined;
  return {
    ...(n !== undefined && n >= 1 ? { choose: Math.min(n, questions.length) } : {}),
    questions,
  };
}

export function parseRunning(value: unknown): RunningSim | null {
  if (typeof value !== 'object' || value === null) return null;
  const get = (k: string): unknown => Reflect.get(value, k);
  const source = get('source');
  const minutes = get('minutes');
  const startedAt = get('startedAt');
  const endedAt = get('endedAt');
  const rawParts = get('parts');
  const rawResults = get('results');
  if (!isKey(source) || !isTime(startedAt) || !Array.isArray(rawParts)) return null;
  if (typeof minutes !== 'number' || !Number.isInteger(minutes)) return null;
  if (minutes < 0 || minutes > MAX_SIM_MINUTES) return null;
  const parts = rawParts.flatMap((p: unknown) => parsePart(p) ?? []);
  const keys = new Set(parts.flatMap((p) => p.questions.map((q) => q.key)));
  if (!keys.size || keys.size > MAX_SIM_QUESTIONS) return null;
  const results: Record<string, SimResult> = {};
  if (typeof rawResults === 'object' && rawResults !== null)
    for (const key of keys) {
      const r: unknown = Reflect.get(rawResults, key);
      const known = SIM_RESULTS.find((s) => s === r);
      if (known) results[key] = known;
    }
  return {
    source,
    parts,
    minutes,
    startedAt,
    endedAt: isTime(endedAt) ? endedAt : 0,
    overtime: get('overtime') === true,
    results,
  };
}

/** A saved simulation, read back; anything else means none. */
export function parseSim(value: unknown): SavedSim | undefined {
  if (typeof value !== 'object' || value === null) return undefined;
  const used: unknown = Reflect.get(value, 'used');
  return {
    current: parseRunning(Reflect.get(value, 'current')),
    used: Array.isArray(used) ? [...new Set(used.filter(isKey))].slice(-MAX_USED) : [],
  };
}

/** The questions of a simulation, in order. */
/**
 * A saved simulation's parts, without the questions the course no longer has (`has`): a part
 * left empty goes, and a part asks to choose no more than it still holds.
 */
export function presentParts(parts: readonly SimPart[], has: (key: string) => boolean): SimPart[] {
  return parts.flatMap((part) => {
    const questions = part.questions.filter((q) => has(q.key));
    if (!questions.length) return [];
    const choose = part.choose === undefined ? undefined : Math.min(part.choose, questions.length);
    return [{ ...(choose === undefined ? {} : { choose }), questions }];
  });
}

export const simKeys = (parts: readonly SimPart[]): string[] =>
  parts.flatMap((p) => p.questions.map((q) => q.key));

/** Questions given join those used, the oldest dropping off past the cap. */
export const withUsed = (used: readonly string[], keys: readonly string[]): string[] =>
  [...used.filter((k) => !keys.includes(k)), ...keys].slice(-MAX_USED);

/** The questions used, less those of a simulation cancelled, so the next one may draw them. */
export const withoutUsed = (used: readonly string[], keys: readonly string[]): string[] =>
  used.filter((k) => !keys.includes(k));
