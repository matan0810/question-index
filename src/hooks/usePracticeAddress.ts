import { useCallback, useState } from 'react';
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
/** With the simulation: a short exam asked for, on a topic by its key or the hard ones. */
export const SIM_ON = 'simOn';
/** The questions the student marked hard, to practise again. */
export const HARD = 'hard';
/** Practice by choice: the topics chosen (comma-separated keys) and the marks to take. */
export const MIX = 'mix';
export const MIX_ON = 'mixOn';
/** The choice of topics, before anything opens. */
export const PICK = 'pick';
/** The history: `1` for its list, or the id of the simulation or plan open (`history.ts`). */
export const HISTORY = 'history';
/** In a ladder or the hard questions: the key of the question shown, or `end`. */
const AT = 'at';

/** The Practice tab's own address keys: what is open in it. With none, its home. */
export const PRACTICE_KEYS = [
  LADDER,
  REVIEW,
  WALK,
  SIM,
  SIM_ON,
  HARD,
  MIX,
  MIX_ON,
  PICK,
  HISTORY,
  AT,
];

/** Whether an address opens something of Practice: also how old addresses on other tabs read. */
export const opensPractice = (params: Params): boolean => PRACTICE_KEYS.some((k) => params.has(k));

// What the Practice tab has open, in the address, so the back button leaves it and a reload
// keeps it.
export function usePracticeAddress(params: Params, setParams: SetParams) {
  const [walk, setWalk] = useUrlParam(params, setParams, WALK);
  const [at, setAt] = useUrlParam(params, setParams, AT);
  // The question each session last showed, by its source, while the course stays open: a
  // session left by Back or by another tab opens again where it stopped.
  const [last, setLast] = useState<ReadonlyMap<string, string>>(() => new Map());
  const remember = useCallback(
    (source: string, key: string) =>
      setLast((m) => (m.get(source) === key ? m : new Map(m).set(source, key))),
    [],
  );
  return {
    ladder: params.get(LADDER) ?? '',
    review: params.get(REVIEW) ?? '',
    walk,
    setWalk,
    sim: params.get(SIM) === '1',
    simOn: params.get(SIM_ON) ?? '',
    hard: params.get(HARD) === '1',
    mix: params.get(MIX) ?? '',
    mixOn: params.get(MIX_ON) ?? '',
    pick: params.get(PICK) === '1',
    history: params.get(HISTORY) ?? '',
    at,
    setAt,
    /** Where a session by this source stopped, or nothing. */
    lastAt: (source: string) => last.get(source) ?? '',
    remember,
  };
}

export type PracticeAddress = ReturnType<typeof usePracticeAddress>;
