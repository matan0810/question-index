import { useCallback, useEffect, useState, type Dispatch, type SetStateAction } from 'react';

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
    if (localStorage.getItem(key) === text) return;
    if (text === null) localStorage.removeItem(key);
    else localStorage.setItem(key, text);
  } catch {
    // Nothing to do: the state in memory is the truth until the page closes.
    return;
  }
  for (const listener of listeners) listener(key, text);
}

type SavedListener = (key: string, text: string | null) => void;
const listeners = new Set<SavedListener>();

/**
 * Hears every save this page makes that changed what was saved: the account's sync sends
 * them on (src/account/sync.ts). Returns the way to stop.
 */
export function onSaved(listener: SavedListener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Tells every part of the page to read what is saved again, as another tab's save would. */
export function rereadAll(): void {
  window.dispatchEvent(new StorageEvent('storage', { key: null }));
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
 * Runs `reread` when another tab of the site saves one of `keys` (or clears everything), so
 * each tab shows, and saves on top of, what the others saved. `reread` keeps its identity.
 */
export function useOtherTabs(keys: readonly string[], reread: () => void): void {
  const watched = keys.join('\n');
  useEffect(() => {
    const names = watched.split('\n');
    // Fired only in the other tabs, and only when the saved text changed (null: all cleared).
    const onStorage = (e: StorageEvent) => {
      if (e.key === null || names.includes(e.key)) reread();
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [watched, reread]);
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
  const reread = useCallback(
    () => setValue(readStored(readSaved(key), fallback, parse)),
    [key, fallback, parse],
  );
  useOtherTabs([key], reread);
  return [value, setValue];
}
