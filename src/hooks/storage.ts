import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';

/**
 * Reads a value saved in `localStorage`. Anything stored there may have been written by an
 * older release, edited by hand or by another page on the same origin (every project of
 * this GitHub account shares matan0810.github.io), so it is parsed and checked, never cast.
 */
export function readStored<T>(
  raw: string | null,
  fallback: T,
  parse: (value: unknown) => T | undefined,
): T {
  if (raw === null) return fallback;
  try {
    return parse(JSON.parse(raw)) ?? fallback;
  } catch {
    return fallback;
  }
}

/**
 * Saves a value as JSON, or removes the key when it is `undefined`. A full or blocked storage
 * (a private window, a quota) loses the save, never the page: the value still lives for the visit.
 */
export function writeStored(key: string, value: unknown): void {
  try {
    if (value === undefined) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Nothing to do: the state in memory is the truth until the page closes.
  }
}

/**
 * State kept on the device under `key`: read once and checked with `parse`, saved after every
 * change as `toSaved` gives it (`undefined` removes the key, so an empty value leaves nothing).
 * `fallback`, `parse` and `toSaved` are module-level constants, so they never change between
 * renders.
 * Another tab of the site that saves the same key updates this one, so neither tab's save
 * erases what the other did.
 */
export function useStored<T>(
  key: string,
  fallback: T,
  parse: (value: unknown) => T | undefined,
  toSaved: (value: T) => unknown,
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState(() => readStored(localStorage.getItem(key), fallback, parse));
  useEffect(() => writeStored(key, toSaved(value)), [key, value, toSaved]);
  useEffect(() => {
    // Fired only in the other tabs, and only when the saved text changed (null: all cleared).
    const onStorage = (e: StorageEvent) => {
      if (e.key === key || e.key === null)
        setValue(readStored(localStorage.getItem(key), fallback, parse));
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [key, fallback, parse]);
  return [value, setValue];
}
