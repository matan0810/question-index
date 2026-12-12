import { useCallback, useMemo, useState, type Dispatch, type SetStateAction } from 'react';
import {
  addTopic,
  dropTopic,
  moveTopic,
  restoreTopic,
  toggleFinished,
  walkAt,
  type SavedPlan,
} from '../utils/planSaved';
import { changeDays } from '../utils/planSpread';
import { dayOf, type Day } from '../utils/days';
import { STRINGS } from '../strings';

type SetPlan = Dispatch<SetStateAction<SavedPlan | null>>;

/**
 * The student's changes to a saved plan. Each can be taken back, the last one at a time; where
 * the walk stopped is not a change and stays.
 */
export function usePlanEdits(saved: SavedPlan | null, setSaved: SetPlan) {
  const edit = useCallback(
    (change: (plan: SavedPlan) => SavedPlan) => setSaved((s) => s && change(s)),
    [setSaved],
  );
  // The student's own changes can be taken back, the last one at a time; where the walk
  // stopped is not a change and stays.
  const [last, setLast] = useState<{ message: string; before: SavedPlan } | null>(null);
  const change = useCallback(
    (message: string, apply: (plan: SavedPlan) => SavedPlan) => {
      if (!saved) return;
      setLast({ message, before: saved });
      edit(apply);
    },
    [saved, edit],
  );
  const lastChange = useMemo(
    () =>
      last && {
        message: last.message,
        undo: () => {
          setSaved((s) => s && { ...last.before, at: s.at });
          setLast(null);
        },
      },
    [last, setSaved],
  );
  const setWalkAt = useCallback(
    (key: string) => edit((s) => walkAt(s, key, dayOf(new Date()))),
    [edit],
  );
  const clearPlan = useCallback(() => {
    const before = saved;
    setLast(null);
    setSaved(null);
    return () => setSaved(before);
  }, [saved, setSaved]);
  const bringTopic = useCallback(
    (topic: string) =>
      change(STRINGS.planChangedAdded, (s) => addTopic(s, topic, dayOf(new Date()))),
    [change],
  );
  const move = useCallback(
    (topic: string, day: Day) =>
      change(STRINGS.planChangedMoved, (s) => moveTopic(s, topic, day, dayOf(new Date()))),
    [change],
  );
  const spreadTopic = useCallback(
    (topic: string, by: 1 | -1) =>
      change(by > 0 ? STRINGS.planChangedLonger : STRINGS.planChangedShorter, (s) => ({
        ...s,
        spread: changeDays(s.spread, topic, by),
      })),
    [change],
  );
  const drop = useCallback(
    (topic: string) => change(STRINGS.planChangedDropped, (s) => dropTopic(s, topic)),
    [change],
  );
  const restore = useCallback(
    (topic: string) => change(STRINGS.planChangedRestored, (s) => restoreTopic(s, topic)),
    [change],
  );
  const toggle = useCallback(
    (topic: string) =>
      change(
        saved?.finished.includes(topic)
          ? STRINGS.planChangedUnfinished
          : STRINGS.planChangedFinished,
        (s) => toggleFinished(s, topic),
      ),
    [change, saved],
  );
  return {
    edit,
    forget: useCallback(() => setLast(null), []),
    /** What the plan's state offers the screens. */
    offered: {
      lastChange,
      setWalkAt,
      clearPlan,
      addTopic: bringTopic,
      moveTopic: move,
      spreadTopic,
      dropTopic: drop,
      restoreTopic: restore,
      toggleFinished: toggle,
    },
  };
}
