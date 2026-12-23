// The simulations a student finished and the plans they left behind (DESIGN.md, "History").
// All are kept: one simulation is about 1,300 characters at most, and only what would not fit
// in an account's value (shared/account.ts) drops off, the oldest first.
import { MAX_VALUE_CHARS } from '../../shared/account';
import { isDay, type Day } from './days';
import { topicList } from './planSaved';
import { parseRunning, type RunningSim } from './simulation';

/** A plan deleted, or replaced after its exam. */
export interface PastPlan {
  /** When it ended, in milliseconds since 1970. */
  endedAt: number;
  exam: Day;
  /** The day it was made; '' for a plan of releases before the history. */
  since: Day;
  /** The topics it was to cover, and those of them marked finished. */
  topics: string[];
  finished: string[];
}

/** Each list from the newest to the oldest. */
export interface History {
  sims: RunningSim[];
  plans: PastPlan[];
}

export const NO_HISTORY: History = { sims: [], plans: [] };
const MAX_TOPICS = 300;

/** An entry's name in the address and among the others: its kind and its time. */
export const simId = (sim: RunningSim): string => `s${sim.startedAt}`;
export const planId = (plan: PastPlan): string => `p${plan.endedAt}`;

function parsePastPlan(value: unknown): PastPlan[] {
  if (typeof value !== 'object' || value === null) return [];
  const get = (k: string): unknown => Reflect.get(value, k);
  const endedAt = get('endedAt');
  const exam = get('exam');
  const since = get('since');
  const topics = topicList(get('topics'), MAX_TOPICS);
  if (typeof endedAt !== 'number' || !Number.isSafeInteger(endedAt) || endedAt < 0) return [];
  if (!isDay(exam) || !topics.length) return [];
  const finished = topicList(get('finished'), MAX_TOPICS).filter((t) => topics.includes(t));
  return [{ endedAt, exam, since: isDay(since) ? since : '', topics, finished }];
}

const byNewest = <T>(list: readonly T[], id: (one: T) => string, time: (one: T) => number): T[] =>
  [...new Map(list.map((one) => [id(one), one])).values()].sort((a, b) => time(b) - time(a));

/** In order, each entry once, and no longer than an account takes. */
function tidy({ sims, plans }: History): History {
  const kept = {
    sims: byNewest(sims, simId, (s) => s.startedAt),
    plans: byNewest(plans, planId, (p) => p.endedAt),
  };
  while (JSON.stringify(kept).length > MAX_VALUE_CHARS) {
    const [sim, plan] = [kept.sims.at(-1), kept.plans.at(-1)];
    if (plan && (!sim || plan.endedAt < sim.startedAt)) kept.plans.pop();
    else kept.sims.pop();
  }
  return kept;
}

/** The history saved, read back; an entry that does not read is left out. */
export function parseHistory(value: unknown): History | undefined {
  if (typeof value !== 'object' || value === null) return undefined;
  const list = (k: string): unknown[] => {
    const raw: unknown = Reflect.get(value, k);
    return Array.isArray(raw) ? raw : [];
  };
  return tidy({
    sims: list('sims').flatMap((s) => {
      const sim = parseRunning(s);
      return sim?.endedAt ? [sim] : [];
    }),
    plans: list('plans').flatMap(parsePastPlan),
  });
}

/** Two histories as one, each entry once. */
export const joinHistories = (a: History, b: History): History =>
  tidy({ sims: [...a.sims, ...b.sims], plans: [...a.plans, ...b.plans] });

export const withoutEntry = (history: History, id: string): History => ({
  sims: history.sims.filter((s) => simId(s) !== id),
  plans: history.plans.filter((p) => planId(p) !== id),
});
