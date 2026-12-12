import { useCallback, useMemo } from 'react';
import type { Day } from '../utils/days';
import { LADDER_SIZE, sizedLadder, type Candidate, type Rung } from '../utils/ladder';
import { addQuestion, type SavedPlan } from '../utils/planSaved';
import { spreadsBefore } from '../utils/planSpread';
import type { Plan } from '../utils/studyPlan';

interface Inputs {
  saved: SavedPlan | null;
  plan: Plan | null;
  today: Day;
  ladders: ReadonlyMap<string, readonly Rung[]>;
  questions: ReadonlyMap<string, readonly Candidate[]>;
  count: (topic: string) => number;
  edit: (change: (plan: SavedPlan) => SavedPlan) => void;
}

/**
 * Each topic's questions, as many as its share of the days, with those the student added. A
 * topic over several days goes on from the questions its earlier days gave (`shown`).
 */
export function usePlanLadders({ saved, plan, today, ladders, questions, count, edit }: Inputs) {
  const more = saved?.more;
  const perTopic = plan?.kind === 'study' ? plan.perTopic : LADDER_SIZE;
  const spreads = useMemo(
    () => (saved ? spreadsBefore(saved, today, saved.size, count) : {}),
    [saved, today, count],
  );
  const shownBefore = useCallback((t: string) => spreads[t]?.shown ?? 0, [spreads]);
  const ladder = useCallback(
    (key: string) =>
      sizedLadder(
        ladders.get(key) ?? [],
        questions.get(key) ?? [],
        shownBefore(key) + perTopic + (more?.[key] ?? 0),
        0,
      ),
    [ladders, questions, more, perTopic, shownBefore],
  );
  const moreQuestion = useCallback(
    (topic: string) =>
      plan && plan.kind !== 'over' && ladder(topic).length < (questions.get(topic)?.length ?? 0)
        ? () => {
            const all = questions.get(topic) ?? [];
            const next = ladder(topic).length + 1;
            edit((s) => addQuestion(s, topic));
            // The question the longer ladder ends with: the one the student is taken to.
            return sizedLadder(ladders.get(topic) ?? [], all, next, 0).at(-1)?.key ?? null;
          }
        : null,
    [plan, ladder, questions, ladders, edit],
  );
  return { spreads, shownBefore, ladder, moreQuestion };
}
