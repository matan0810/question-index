import { useEffect } from 'react';

// The course the student last opened, so the home page can offer to go back to it. Saved on
// the device as a course id; read back only if the course still exists (SECURITY.md).
const KEY = 'lastCourse';

export const parseLastCourse = (raw: string | null, known: ReadonlySet<string>): string | null =>
  raw !== null && known.has(raw) ? raw : null;

export const readLastCourse = (known: ReadonlySet<string>) =>
  parseLastCourse(localStorage.getItem(KEY), known);

/** Remembers the course on the page as the last one opened. */
export function useRememberCourse(id: string) {
  useEffect(() => localStorage.setItem(KEY, id), [id]);
}
