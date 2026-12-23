// Apart from history.ts, which the account's sync brings with the first screen: this needs the
// whole study plan.
import { dayOf } from './days';
import type { PastPlan } from './history';
import { givenBefore, type SavedPlan } from './planSaved';
import { aimedTopics } from './studyPlan';

/**
 * What a plan leaves behind, given the topics its exam covers; null for one that was never
 * followed, such as a plan made and deleted the same day.
 */
export function pastPlan(saved: SavedPlan, covered: readonly string[], now: Date): PastPlan | null {
  if (!saved.finished.length && !givenBefore(saved, dayOf(now)).length) return null;
  const topics = [...new Set([...aimedTopics(saved, covered), ...saved.finished])];
  if (!topics.length) return null;
  return {
    endedAt: now.getTime(),
    exam: saved.exam,
    since: saved.since ?? '',
    topics,
    finished: saved.finished,
  };
}
