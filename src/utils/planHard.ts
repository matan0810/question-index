import { addDays, daysBetween, isDay, type Day } from './days';

/**
 * Questions marked hard come back in the plan, spaced out (the owner left the rules to the
 * student's comfort): 1, 3, 7 and 14 days after they were last given, a few a day, never on or
 * after the last days, which give every hard question anyway. A question stops coming back
 * when the student takes the mark off, or after its last return.
 */

/** Days from the mark, or from the last return, to the next return. */
export const HARD_GAPS = [1, 3, 7, 14] as const;
/** At most this many come back on one day; the rest wait for the next, first come first. */
export const MAX_HARD_A_DAY = 3;
/** At most this many hard questions are followed; no student marks nearly as many. */
const MAX_HARD = 300;

export interface HardRecord {
  /** The day it was first seen marked, or last given. */
  since: Day;
  /** How many times it came back. */
  times: number;
}
export type HardRecords = Record<string, HardRecord>;

/** Reads saved records back, dropping anything that is not one. */
export function parseHard(value: unknown): HardRecords {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return {};
  const records: HardRecords = {};
  for (const [key, record] of Object.entries(value).slice(0, MAX_HARD)) {
    if (typeof record !== 'object' || record === null || key.length > 100) continue;
    const since: unknown = Reflect.get(record, 'since');
    const times: unknown = Reflect.get(record, 'times');
    if (
      isDay(since) &&
      typeof times === 'number' &&
      Number.isInteger(times) &&
      times >= 0 &&
      times <= HARD_GAPS.length
    )
      records[key] = { since, times };
  }
  return records;
}

/**
 * The records as of `today`: a mark taken off drops its record, a new mark starts one today,
 * and on a new day those given on `shownOn` count one more return, from that day.
 */
export function hardRecords(
  records: HardRecords,
  hardKeys: readonly string[],
  shown: readonly string[],
  shownOn: Day,
  today: Day,
): HardRecords {
  const counted = new Set(shownOn && shownOn !== today ? shown : []);
  const next: HardRecords = {};
  for (const key of hardKeys.slice(0, MAX_HARD)) {
    const record = records[key];
    if (!record) next[key] = { since: today, times: 0 };
    else if (counted.has(key)) next[key] = { since: shownOn, times: record.times + 1 };
    else next[key] = record;
  }
  return next;
}

/**
 * The hard questions that come back today: those due by today, the longest waiting first. A
 * return that would fall after `lastDay`, the last day of study, comes on it instead.
 */
export function hardDue(
  records: HardRecords,
  today: Day,
  lastDay: Day,
  allowed: (key: string) => boolean,
): string[] {
  const due: { key: string; on: Day; since: Day }[] = [];
  for (const [key, { since, times }] of Object.entries(records)) {
    const gap = HARD_GAPS[times];
    if (gap === undefined || !allowed(key)) continue;
    let on = addDays(since, gap);
    if (daysBetween(lastDay, on) > 0) on = lastDay;
    if (daysBetween(since, on) >= 1 && daysBetween(on, today) >= 0) due.push({ key, on, since });
  }
  return due
    .sort((a, b) => daysBetween(b.on, a.on) || daysBetween(b.since, a.since))
    .slice(0, MAX_HARD_A_DAY)
    .map((d) => d.key);
}
