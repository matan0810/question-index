import { COURSE_DATA_KINDS, dataName, isDataName } from '../../shared/account.ts';

/**
 * The names the site saves under on the device. Every one starts with the site's own name:
 * all of the owner's projects share one origin (matan0810.github.io) and so one storage, and
 * a bare name like `theme` could be another project's.
 */
export const SAVED_PREFIX = 'pastpaper:';

const saved = (name: string) => `${SAVED_PREFIX}${name}`;

export const SAVED = {
  theme: saved('theme'),
  wording: saved('wording'),
  lastCourse: saved('lastCourse'),
  guideSeen: saved('guideSeen'),
  /** The course list as it last came, so the site opens with it (`src/api/courses.ts`). */
  courses: saved('courses'),
  /** The signed-in account on this device: its session and first name (DESIGN.md, "Account"). */
  account: saved('account'),
  /** A sign-in under way: the secret that proves it began in this browser. */
  signIn: saved('signIn'),
  /** The errors this device already reported, so each is counted once. */
  errorsSent: saved('errorsSent'),
  /** What this device already counted today (`src/api/uses.ts`), so each is counted once. */
  counted: saved('counted'),
  /** Changes of a signed-in student not yet taken by the server. */
  pending: saved('pending'),
  progress: (course: string) => saved(dataName('progress', course)),
  labels: (course: string) => saved(dataName('labels', course)),
  plan: (course: string) => saved(dataName('plan', course)),
  sim: (course: string) => saved(dataName('sim', course)),
  history: (course: string) => saved(dataName('history', course)),
  reserved: (course: string) => saved(dataName('reserved', course)),
  format: (course: string) => saved(dataName('format', course)),
  yearFrom: (course: string) => saved(dataName('yearFrom', course)),
  yearTo: (course: string) => saved(dataName('yearTo', course)),
};

/**
 * The name an account keeps a saved name under (shared/account.ts), or undefined for one it
 * does not keep (the theme, the wording, the guide).
 */
export function accountName(key: string): string | undefined {
  if (!key.startsWith(SAVED_PREFIX)) return undefined;
  const name = key.slice(SAVED_PREFIX.length);
  return isDataName(name) ? name : undefined;
}

// What a course saved under in releases up to 1.9, when the names were bare.
const PER_COURSE_1_9 = [
  'progress',
  'labels',
  'plan',
  'sim',
  'reserved',
  'yearFrom',
  'yearTo',
] as const;

/** The names a course saves under, by its number. */
export const courseSavedKeys = (course: string): string[] =>
  COURSE_DATA_KINDS.map((kind) => SAVED[kind](course));

/**
 * Each name releases up to 1.9 saved under (the bare name), with the name it has now. Saved
 * per course under the course's number (`COURSE.number`), as the hooks do.
 */
export function legacyKeys(courses: readonly string[]): [old: string, now: string][] {
  const bare = (now: string) => now.slice(SAVED_PREFIX.length);
  const fixed = [SAVED.theme, SAVED.lastCourse, SAVED.guideSeen];
  const perCourse = courses.flatMap((course) => PER_COURSE_1_9.map((kind) => SAVED[kind](course)));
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
