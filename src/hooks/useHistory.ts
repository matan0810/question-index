import { useCallback } from 'react';
import { SAVED } from '../utils/savedKeys';
import {
  NO_HISTORY,
  joinHistories,
  parseHistory,
  planId,
  withoutEntry,
  type History,
  type PastPlan,
} from '../utils/history';
import type { RunningSim } from '../utils/simulation';
import { useStored } from './storage';

const toSaved = (h: History) => (h.sims.length || h.plans.length ? h : undefined);

/** The course's finished simulations and past plans, until the student deletes them. */
export function useHistory(course: string) {
  const [history, store] = useStored(SAVED.history(course), NO_HISTORY, parseHistory, toSaved);
  const remove = useCallback((id: string) => store((h) => withoutEntry(h, id)), [store]);
  const addSim = useCallback(
    (sim: RunningSim) => store((h) => joinHistories(h, { sims: [sim], plans: [] })),
    [store],
  );
  /** Returns what takes it out again: deleting a plan can be undone. */
  const addPlan = useCallback(
    (plan: PastPlan) => {
      store((h) => joinHistories(h, { sims: [], plans: [plan] }));
      return () => remove(planId(plan));
    },
    [store, remove],
  );
  return { history, addSim, addPlan, remove };
}

export type HistoryState = ReturnType<typeof useHistory>;
