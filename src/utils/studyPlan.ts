import type { Exam, Trap } from '../courses/types';
import { questionKey } from './keys';
import { examsNewestFirst } from './examTime';
import { questionKeysByTopic } from './insights';
import { courseLadders, type Rung } from './ladder';
import { examOfKey } from './reserved';

/**
 * The study plan: the course's topics spread over the days left before the exam, the most
 * asked first. It asks for nothing but the date and is recomputed from today on every visit,
 * so a missed day is spread over the days left instead of piling up.
 */

/** The last days before the exam go to review: what was marked hard, and one full exam. */
export const REVIEW_DAYS = 2;
/** How far ahead an exam date may be. */
export const MAX_DAYS_AHEAD = 365;
/** At most this many topics are remembered for a day. */
export const MAX_TODAY = 20;

/** A calendar day on the device's clock, as YYYY-MM-DD. */
export type Day = string;

/** What is saved on the device: the exam's day, and the topics given for the day they were. */
export interface SavedPlan {
  exam: Day;
  /** Today's topics stay today's when one of them is done, so the day has an end. */
  day: Day;
  today: string[];
}

const DAY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

const dayNumber = (day: Day): number | null => {
  const m = DAY_PATTERN.exec(day);
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const ms = Date.UTC(y, mo - 1, d);
  const back = new Date(ms);
  // Rejects days that do not exist, such as 2026-02-30.
  if (back.getUTCFullYear() !== y || back.getUTCMonth() !== mo - 1 || back.getUTCDate() !== d)
    return null;
  return ms / 86_400_000;
};

export const isDay = (value: unknown): value is Day =>
  typeof value === 'string' && dayNumber(value) !== null;

/** The day a date falls on, on the device's clock. */
export function dayOf(date: Date): Day {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Days from `from` to `to`; negative when `to` is earlier, 0 for bad input. */
export function daysBetween(from: Day, to: Day): number {
  const a = dayNumber(from);
  const b = dayNumber(to);
  return a === null || b === null ? 0 : b - a;
}

/** The day `n` days after `day`. */
export function addDays(day: Day, n: number): Day {
  const base = dayNumber(day) ?? 0;
  const d = new Date((base + n) * 86_400_000);
  const pad = (v: number) => String(v).padStart(2, '0');
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

/** The weekday of a day, 0 for Sunday. */
export const weekday = (day: Day): number =>
  new Date((dayNumber(day) ?? 0) * 86_400_000).getUTCDay();

/** Whether `exam` is a date the plan can be built for, seen from `today`. */
export function examDayValid(exam: Day, today: Day): boolean {
  const left = daysBetween(today, exam);
  return isDay(exam) && left >= 1 && left <= MAX_DAYS_AHEAD;
}

/** Reads a saved plan back; anything else means no plan. */
export function parsePlan(value: unknown): SavedPlan | undefined {
  if (typeof value !== 'object' || value === null) return undefined;
  const exam: unknown = Reflect.get(value, 'exam');
  const day: unknown = Reflect.get(value, 'day');
  const today: unknown = Reflect.get(value, 'today');
  if (!isDay(exam)) return undefined;
  return {
    exam,
    day: isDay(day) ? day : '',
    today: Array.isArray(today)
      ? today.filter((t): t is string => typeof t === 'string').slice(0, MAX_TODAY)
      : [],
  };
}

/** How many of a topic's ladder questions are solved, and how many make it done. */
export interface TopicStanding {
  solved: number;
  needed: number;
}

/** A topic is done when every question of its ladder (`src/utils/ladder.ts`) is solved. */
export function topicStanding(
  ladder: readonly string[],
  isDone: (key: string) => boolean,
): TopicStanding {
  return { solved: ladder.filter(isDone).length, needed: ladder.length };
}

export interface PlanDay {
  day: Day;
  topics: string[];
}

export type Plan =
  | { kind: 'over' }
  | {
      kind: 'study';
      daysLeft: number;
      /** Today's topics, done ones included. */
      today: string[];
      /** The days after today that still have topics. */
      next: PlanDay[];
      /** The first review day, or null when there is no time for one. */
      reviewFrom: Day | null;
      done: number;
      total: number;
    }
  | { kind: 'review'; daysLeft: number; done: number; total: number };

export interface PlanInput {
  saved: SavedPlan;
  today: Day;
  /** Every topic of the syllabus, the most asked first. */
  topics: readonly string[];
  isTopicDone: (topic: string) => boolean;
}

/**
 * The plan from today: the topics not done yet, in order, split evenly over the days before
 * the review days. Today's topics are the saved ones when they were saved today.
 */
export function buildPlan({ saved, today, topics, isTopicDone }: PlanInput): Plan {
  const daysLeft = daysBetween(today, saved.exam);
  const done = topics.filter(isTopicDone).length;
  const total = topics.length;
  if (daysLeft < 1) return { kind: 'over' };
  const left = topics.filter((t) => !isTopicDone(t));
  // The last days are review, unless nothing was started: then every day goes to topics.
  const inReview = daysLeft <= REVIEW_DAYS && done > 0;
  if (inReview || !left.length) return { kind: 'review', daysLeft, done, total };
  const studyDays = Math.max(1, daysLeft - REVIEW_DAYS);
  const review = daysLeft > REVIEW_DAYS;

  const known = new Set(topics);
  const kept = saved.day === today ? saved.today.filter((t) => known.has(t)) : [];
  const perDay = Math.ceil(left.length / studyDays);
  // On the last study day everything left is today's.
  const fresh = studyDays === 1 ? left : left.slice(0, perDay);
  const todays = kept.length
    ? [...kept, ...(studyDays === 1 ? left.filter((t) => !kept.includes(t)) : [])]
    : fresh;
  const rest = left.filter((t) => !todays.includes(t));
  const restPerDay = studyDays > 1 ? Math.ceil(rest.length / (studyDays - 1)) : 0;
  const next: PlanDay[] = [];
  for (let i = 1; i < studyDays && rest.length > (i - 1) * restPerDay; i++)
    next.push({ day: addDays(today, i), topics: rest.slice((i - 1) * restPerDay, i * restPerDay) });
  return {
    kind: 'study',
    daysLeft,
    today: todays,
    next,
    reviewFrom: review ? addDays(today, studyDays) : null,
    done,
    total,
  };
}

/**
 * The plan's topics and the questions it may give for each: none from the exams kept clean
 * for a practice exam. A topic left with no question to practise leaves the plan, or it
 * would wait there forever with nothing to open.
 */
export function practiceTopics(
  ranked: readonly string[],
  keys: ReadonlyMap<string, readonly string[]>,
  reserved: ReadonlySet<string>,
): { topics: string[]; keys: Map<string, string[]> } {
  const practice = new Map<string, string[]>();
  for (const topic of ranked) {
    const left = (keys.get(topic) ?? []).filter((k) => !reserved.has(examOfKey(k)));
    if (left.length) practice.set(topic, left);
  }
  return { topics: [...practice.keys()], keys: practice };
}

/**
 * The plan's topics, in order, and the ladder each one gives (`src/utils/ladder.ts`), never
 * from a reserved exam. A topic left with no question to give drops out.
 */
export function planLadders(
  ranked: readonly string[],
  exams: readonly Exam[],
  traps: readonly Trap[],
  reserved: ReadonlySet<string>,
): { topics: string[]; ladders: Map<string, Rung[]> } {
  const { keys } = practiceTopics(ranked, questionKeysByTopic(exams), reserved);
  const ladders = courseLadders(exams, traps, keys);
  return { topics: ranked.filter((t) => ladders.has(t)), ladders };
}

/**
 * The full exam for the last days: one kept clean for it if one is still untouched, else the
 * newest with nothing solved in it, else the newest.
 */
export function examForReview(
  exams: readonly Exam[],
  isDone: (key: string) => boolean,
  reserved: ReadonlySet<string> = new Set(),
): Exam | null {
  const newest = examsNewestFirst(exams);
  const untouched = (e: Exam) => !e.questions.some((q) => isDone(questionKey(e, q)));
  return (
    newest.find((e) => reserved.has(e.code) && untouched(e)) ??
    newest.find(untouched) ??
    newest[0] ??
    null
  );
}
