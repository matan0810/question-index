import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';

/**
 * The text saved under `key`, or null. A browser that refuses storage (cookies blocked)
 * throws on any touch of it: then nothing is saved, and the site still opens.
 */
export function readSaved(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

/**
 * Saves `text` under `key`, or removes the key when it is null. A full or blocked storage
 * (a private window, a quota) loses the save, never the page: the value still lives for the visit.
 */
export function writeSaved(key: string, text: string | null): void {
  try {
    if (text === null) localStorage.removeItem(key);
    else localStorage.setItem(key, text);
  } catch {
    // Nothing to do: the state in memory is the truth until the page closes.
  }
}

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

/** Saves a value as JSON, or removes the key when it is `undefined` (`writeSaved`). */
export function writeStored(key: string, value: unknown): void {
  writeSaved(key, value === undefined ? null : JSON.stringify(value));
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
  const [value, setValue] = useState(() => readStored(readSaved(key), fallback, parse));
  useEffect(() => writeStored(key, toSaved(value)), [key, value, toSaved]);
  useEffect(() => {
    // Fired only in the other tabs, and only when the saved text changed (null: all cleared).
    const onStorage = (e: StorageEvent) => {
      if (e.key === key || e.key === null) setValue(readStored(readSaved(key), fallback, parse));
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [key, fallback, parse]);
  return [value, setValue];
}
