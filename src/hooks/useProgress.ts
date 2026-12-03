import { useCallback, useState } from 'react';
import { readStored } from './storage';

const storageKey = (courseId: string) => `progress_${courseId}`;
const modeKey = (courseId: string) => `studyMode_${courseId}`;

export const parseDone = (value: unknown): Set<string> | undefined =>
  Array.isArray(value)
    ? new Set(value.filter((key): key is string => typeof key === 'string'))
    : undefined;

const loadDone = (courseId: string) =>
  readStored(localStorage.getItem(storageKey(courseId)), new Set<string>(), parseDone);

export function useProgress(courseId: string) {
  const [done, setDone] = useState(() => loadDone(courseId));
  const [studyMode, setStudyMode] = useState(() => localStorage.getItem(modeKey(courseId)) === '1');
  const [doneVersion, setDoneVersion] = useState(0);

  const isDone = useCallback((key: string) => done.has(key), [done]);

  const save = useCallback(
    (next: Set<string>) => {
      setDone(next);
      setDoneVersion((v) => v + 1);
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

  const toggleStudyMode = useCallback(() => {
    setStudyMode((prev) => {
      const next = !prev;
      if (next) localStorage.setItem(modeKey(courseId), '1');
      else localStorage.removeItem(modeKey(courseId));
      return next;
    });
  }, [courseId]);

  return {
    isDone,
    toggleDone,
    resetProgress,
    doneCount: done.size,
    doneVersion,
    studyMode,
    toggleStudyMode,
  };
}
