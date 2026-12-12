// A topic over several days: on its first day it is given like any other, and on the next
// days of study it comes back with its next questions, until its days are done. Pure; the
// plan places it in `studyPlan.ts`. DESIGN.md, "A topic over several days".
import type { Day } from './days';

/** A topic takes at most this many days. */
export const MAX_SPREAD_DAYS = 4;

export interface Spread {
  /** The days the topic takes, 2 or more. */
  days: number;
  /** The days it was given on before the plan's day. */
  done: number;
  /** How many of its questions, in ladder order, those days gave. */
  shown: number;
}

export type Spreads = Record<string, Spread>;

const isCount = (value: unknown, max: number): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= max;

/** The spreads read back from the device; anything else is left out. */
export function parseSpreads(value: unknown, isName: (v: unknown) => v is string): Spreads {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return {};
  const out: Spreads = {};
  for (const [topic, s] of Object.entries(value).slice(0, 300)) {
    if (!isName(topic) || typeof s !== 'object' || s === null) continue;
    const days: unknown = Reflect.get(s, 'days');
    const done: unknown = Reflect.get(s, 'done');
    const shown: unknown = Reflect.get(s, 'shown');
    if (!isCount(days, MAX_SPREAD_DAYS) || days < 2) continue;
    out[topic] = {
      days,
      done: isCount(done, MAX_SPREAD_DAYS) ? done : 0,
      shown: isCount(shown, 1000) ? shown : 0,
    };
  }
  return out;
}

/** The days a spread topic was given on before `today`: the last day's counts on a new day. */
export function doneBefore(
  plan: { day: Day; today: readonly string[]; spread: Spreads },
  today: Day,
  topic: string,
): number {
  const s = plan.spread[topic];
  if (!s) return 0;
  return plan.day && plan.day !== today && plan.today.includes(topic)
    ? Math.min(s.days, s.done + 1)
    : s.done;
}

/** How many days a topic takes: 1 unless it is spread. */
export const daysOf = (spreads: Spreads, topic: string): number => spreads[topic]?.days ?? 1;

/**
 * The spreads as they stand on `today`: on a new day, each spread topic of the last day counts
 * that day as done, and the questions it gave (its share `size`, and those added) as shown.
 */
export function spreadsBefore(
  plan: { day: Day; today: readonly string[]; spread: Spreads; more: Record<string, number> },
  today: Day,
  size: number,
  /** How many questions a topic has in all. */
  count: (topic: string) => number,
): Spreads {
  if (plan.day === today || !plan.day) return plan.spread;
  const out: Spreads = { ...plan.spread };
  for (const topic of plan.today) {
    const s = out[topic];
    if (!s) continue;
    out[topic] = {
      days: s.days,
      done: Math.min(s.days, s.done + 1),
      shown: Math.min(count(topic), s.shown + size + (plan.more[topic] ?? 0)),
    };
  }
  return out;
}

/** One day more or less for a topic, from 1 (not spread) to the most; what was done stays. */
export function changeDays(spreads: Spreads, topic: string, by: 1 | -1): Spreads {
  const now = spreads[topic];
  const days = Math.max(1, Math.min(MAX_SPREAD_DAYS, (now?.days ?? 1) + by));
  const rest = Object.fromEntries(Object.entries(spreads).filter(([t]) => t !== topic));
  if (days < 2) return rest;
  return { ...rest, [topic]: { days, done: now?.done ?? 0, shown: now?.shown ?? 0 } };
}

/**
 * Days to spare spread the most asked topics: with more days of study than topics, each of the
 * first topics (most asked first) that has questions enough takes one more day, as many as
 * there are days to spare.
 */
export function autoSpreads(
  topics: readonly string[],
  days: number,
  /** Whether a topic has questions enough for a second day. */
  enough: (topic: string) => boolean,
): Spreads {
  let spare = days - topics.length;
  const out: Spreads = {};
  for (const topic of topics) {
    if (spare <= 0) break;
    if (!enough(topic)) continue;
    out[topic] = { days: 2, done: 0, shown: 0 };
    spare -= 1;
  }
  return out;
}
