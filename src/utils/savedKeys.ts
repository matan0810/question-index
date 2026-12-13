/**
 * The names the site saves under on the device. Every one starts with the site's own name:
 * all of the owner's projects share one origin (matan0810.github.io) and so one storage, and
 * a bare name like `theme` could be another project's.
 */
export const SAVED_PREFIX = 'pastpaper:';

const saved = (name: string) => `${SAVED_PREFIX}${name}`;

export const SAVED = {
  theme: saved('theme'),
  lastCourse: saved('lastCourse'),
  guideSeen: saved('guideSeen'),
  progress: (course: string) => saved(`progress_${course}`),
  labels: (course: string) => saved(`labels_${course}`),
  plan: (course: string) => saved(`plan_${course}`),
  sim: (course: string) => saved(`sim_${course}`),
  reserved: (course: string) => saved(`reserved_${course}`),
  yearFrom: (course: string) => saved(`yearFrom:${course}`),
  yearTo: (course: string) => saved(`yearTo:${course}`),
};

const PER_COURSE = ['progress', 'labels', 'plan', 'sim', 'reserved', 'yearFrom', 'yearTo'] as const;

/** The names a course saves under, by its number. */
export const courseSavedKeys = (course: string): string[] =>
  PER_COURSE.map((kind) => SAVED[kind](course));

/**
 * Each name releases up to 1.9 saved under (the bare name), with the name it has now. Saved
 * per course under the course's number (`COURSE.number`), as the hooks do.
 */
export function legacyKeys(courses: readonly string[]): [old: string, now: string][] {
  const bare = (now: string) => now.slice(SAVED_PREFIX.length);
  const fixed = [SAVED.theme, SAVED.lastCourse, SAVED.guideSeen];
  const perCourse = courses.flatMap(courseSavedKeys);
  return [...fixed, ...perCourse].map((now) => [bare(now), now]);
}

export interface KeyStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

/**
 * Moves what was saved under an old name to its new one, so no student loses their progress.
 * A value already under the new name is newer and wins. Runs on every start; once moved, an
 * old name is gone and there is nothing left to do.
 */
export function moveLegacyKeys(store: KeyStore, courses: readonly string[]): void {
  for (const [old, now] of legacyKeys(courses)) {
    const value = store.getItem(old);
    if (value === null) continue;
    if (store.getItem(now) === null) store.setItem(now, value);
    store.removeItem(old);
  }
}
