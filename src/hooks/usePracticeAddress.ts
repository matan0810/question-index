import { useUrlParam } from './useUrlParam';
import type { Params, SetParams } from './params';

/** A topic's ladder (`src/utils/ladder.ts`), opened by the study plan or picked in Practice. */
export const LADDER = 'ladder';
/** With a ladder: one review question of its topic in place of the ladder (`planReview.ts`). */
export const REVIEW = 'review';
/** The walk through today's questions: the key of the question shown, or `end`. */
export const WALK = 'walk';
/** The simulation of an exam. */
export const SIM = 'sim';
/** The questions the student marked hard, to practise again. */
export const HARD = 'hard';

/** The Practice tab's own address keys: what is open in it. With none, its home. */
export const PRACTICE_KEYS = [LADDER, REVIEW, WALK, SIM, HARD];

/** Whether an address opens something of Practice: also how old addresses on other tabs read. */
export const opensPractice = (params: Params): boolean => PRACTICE_KEYS.some((k) => params.has(k));

// What the Practice tab has open, in the address, so the back button leaves it and a reload
// keeps it.
export function usePracticeAddress(params: Params, setParams: SetParams) {
  const [walk, setWalk] = useUrlParam(params, setParams, WALK);
  return {
    ladder: params.get(LADDER) ?? '',
    review: params.get(REVIEW) ?? '',
    walk,
    setWalk,
    sim: params.get(SIM) === '1',
    hard: params.get(HARD) === '1',
  };
}

export type PracticeAddress = ReturnType<typeof usePracticeAddress>;
