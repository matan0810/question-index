import { useCallback } from 'react';
import { useStored } from './storage';
import { SAVED } from '../utils/savedKeys';

const storageKey = SAVED.progress;

/** The questions marked done, as saved (`progress_<course>`). */
export const parseDone = (value: unknown): Set<string> | undefined =>
  Array.isArray(value)
    ? new Set(value.filter((key): key is string => typeof key === 'string'))
    : undefined;

const NONE_DONE = new Set<string>();
const toSaved = (done: Set<string>) => (done.size ? [...done] : undefined);

export function useProgress(courseId: string) {
  const [done, save] = useStored(storageKey(courseId), NONE_DONE, parseDone, toSaved);

  const isDone = useCallback((key: string) => done.has(key), [done]);

  const toggleDone = useCallback(
    (key: string) => {
      const next = new Set(done);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      save(next);
    },
    [done, save],
  );

  const resetProgress = useCallback(() => save(new Set()), [save]);
  const markDone = useCallback(
    (keys: readonly string[]) => {
      if (keys.some((k) => !done.has(k))) save(new Set([...done, ...keys]));
    },
    [done, save],
  );

  return {
    isDone,
    toggleDone,
    resetProgress,
    /** Marks these questions done, as a simulation checked them. */
    markDone,
    doneCount: done.size,
  };
}
