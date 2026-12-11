import { useCallback, useState } from 'react';
import { readStored } from './storage';
import { SAVED } from '../utils/savedKeys';

const storageKey = SAVED.progress;

export const parseDone = (value: unknown): Set<string> | undefined =>
  Array.isArray(value)
    ? new Set(value.filter((key): key is string => typeof key === 'string'))
    : undefined;

const loadDone = (courseId: string) =>
  readStored(localStorage.getItem(storageKey(courseId)), new Set<string>(), parseDone);

export function useProgress(courseId: string) {
  const [done, setDone] = useState(() => loadDone(courseId));

  const isDone = useCallback((key: string) => done.has(key), [done]);

  const save = useCallback(
    (next: Set<string>) => {
      setDone(next);
      if (next.size) localStorage.setItem(storageKey(courseId), JSON.stringify([...next]));
      else localStorage.removeItem(storageKey(courseId));
    },
    [courseId],
  );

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
