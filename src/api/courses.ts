import type { Lock } from '../../shared/access';
import { isRecord } from '../../shared/check';
import { parseCourseDoc, parseCourseList, type CourseListing } from '../../shared/courseDoc';
import {
  dropCopies,
  dropCopy,
  keepOnly,
  readCopy,
  saveCopy,
  type Copy,
} from '../account/courseCopy';
import { readAccount } from '../account/session';
import { courseFromDoc } from '../courses/fromDoc';
import type { CourseData } from '../courses/types';
import { readSaved, readStored, writeStored } from '../hooks/storage';
import { SAVED } from '../utils/savedKeys';
import { API_ORIGIN } from './server';

// The courses come from the server (SERVER.md, "The courses"), each read by the shared strict
// reader before the site uses it. A signed-in student's session goes with each request, so
// the server can open the courses it let them into (issue #26). What the device already has is
// shown at once, and the server is asked meanwhile: a refresh never waits for it. A request is
// made once per page and account; a failed one is forgotten, so trying again asks again.

/** What the server answered: the body, a lock (401: sign in, 403: no access), or nothing. */
type Answer = (Copy & { keep: boolean }) | { lock: Lock } | 'same' | undefined;

async function getJson(
  path: string,
  origin: string,
  send: typeof fetch,
  etag?: string,
): Promise<Answer> {
  const token = readAccount()?.token;
  const answer = await send(`${origin}${path}`, {
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    ...(token
      ? {
          headers: { Authorization: `Bearer ${token}`, ...(etag ? { 'If-None-Match': etag } : {}) },
        }
      : {}),
  });
  if (etag && answer.status === 304) return 'same';
  if (answer.status === 404) return undefined;
  if (answer.status === 401) return { lock: 'sign-in' };
  if (answer.status === 403) return { lock: 'grant' };
  if (!answer.ok) throw new Error(`HTTP ${answer.status}`);
  const body: unknown = await answer.json();
  const tag = answer.headers.get('ETag');
  // What any cache may keep, the service worker keeps; the rest is this student's own copy.
  const keep = /no-store/.test(answer.headers.get('Cache-Control') ?? '');
  return { body, keep, ...(tag ? { etag: tag } : {}) };
}

/** Asks the server for a course, and brings the session's own copy of it up to date. */
async function askCourse(
  path: string,
  origin: string,
  send: typeof fetch,
  etag?: string,
): Promise<Answer> {
  const url = `${origin}${path}`;
  const token = readAccount()?.token;
  const answer = await getJson(path, origin, send, etag);
  if (!token || answer === 'same') return answer;
  if (!answer) await dropCopy(token, url);
  else if ('body' in answer) await (answer.keep ? saveCopy(token, url, answer) : undefined);
  // A 401 to a session is the session refused: nothing of it stays.
  else await (answer.lock === 'sign-in' ? dropCopies() : dropCopy(token, url));
  return answer;
}

/** The session a request is made for: another account's answer is never this one's. */
const mine = (id: string) => `${readAccount()?.token ?? ''}/${id}`;

const once = <T>(cache: Map<string, Promise<T>>, key: string, load: () => Promise<T>) => {
  const known = cache.get(key);
  if (known) return known;
  const loading = load();
  cache.set(key, loading);
  loading.catch(() => cache.delete(key));
  return loading;
};

/** A course as it opened: whole, or locked and why. */
export type CourseLoad = { course: CourseData } | { lock: Lock };

const lists = new Map<string, Promise<CourseListing[]>>();
const courses = new Map<string, Promise<CourseLoad | undefined>>();

const refusals = new Set<() => void>();
let refused = 0;
/**
 * How many times the server refused a course already shown from its copy. Counted, not only
 * told: a refusal that comes while the page is being drawn, before anyone listens, is seen in
 * the count.
 */
export const refusalCount = (): number => refused;
/** Hears that the count went up; `loadCourse` then says why the course was refused. */
export function onRefused(listener: () => void): () => void {
  refusals.add(listener);
  return () => refusals.delete(listener);
}

/**
 * The course list as it last came to this device, for a first drawing with no wait; undefined
 * when there is none, or it is a guest's and this is a student's (or the other way round).
 */
export const savedCourseList = (): CourseListing[] | undefined =>
  readStored<CourseListing[] | undefined>(readSaved(SAVED.courses), undefined, (value) =>
    isRecord(value) && value.signedIn === (readAccount() !== undefined)
      ? parseCourseList(value.list)
      : undefined,
  );

/** Every course, as the home page shows it, in its order: the locked ones by name only. */
export const loadCourseList = (
  origin: string = API_ORIGIN,
  send: typeof fetch = fetch,
): Promise<CourseListing[]> =>
  once(lists, mine(''), async () => {
    const token = readAccount()?.token;
    const answer = await getJson('/courses', origin, send);
    const body = typeof answer === 'object' && 'body' in answer ? answer.body : [];
    const list = parseCourseList(body);
    // A list that asks this session to sign in is a guest's, saved before: it says nothing.
    if (token && list.some((c) => c.lock === 'sign-in')) return list;
    if (readAccount()?.token === token)
      writeStored(SAVED.courses, { signedIn: token !== undefined, list: body });
    // A course the list locks or leaves out is no longer this student's to keep.
    if (token) {
      const open = list.filter((c) => !c.lock).map((c) => `${origin}/courses/${c.id}`);
      void keepOnly(token, new Set(open));
    }
    return list;
  });

const asCourse = (body: unknown): CourseLoad => ({ course: courseFromDoc(parseCourseDoc(body)) });

/** The saved copy as a course; undefined when there is none, or an older release's shape. */
function fromCopy(copy: Copy | undefined): CourseLoad | undefined {
  try {
    return copy && asCourse(copy.body);
  } catch {
    return undefined;
  }
}

/**
 * One course, whole or locked; undefined when the server has no such course. A saved copy is
 * given at once and the server's answer brings the copy up to date for the next opening; only
 * a refusal takes the course off the screen (`onRefused`).
 */
export const loadCourse = (
  id: string,
  origin: string = API_ORIGIN,
  send: typeof fetch = fetch,
): Promise<CourseLoad | undefined> => {
  const key = mine(id);
  return once(courses, key, async () => {
    const path = `/courses/${encodeURIComponent(id)}`;
    const copy = await readCopy(readAccount()?.token, `${origin}${path}`);
    const shown = fromCopy(copy);
    const asked = askCourse(path, origin, send, shown && copy?.etag);
    const refusal = (answer: Answer): answer is { lock: Lock } | undefined =>
      answer === undefined || (typeof answer === 'object' && 'lock' in answer);
    if (!shown) {
      const answer = await asked;
      if (refusal(answer)) return answer;
      if (answer === 'same') throw new Error('nothing saved to be the same as');
      return asCourse(answer.body);
    }
    asked
      .then((answer) => {
        // Signed in or out meanwhile: the answer is no longer about what is on the screen.
        if (!refusal(answer) || key !== mine(id)) return;
        courses.set(key, Promise.resolve(answer));
        refused += 1;
        for (const listener of refusals) listener();
      })
      .catch(() => undefined);
    return shown;
  });
};

/** Forgets what was loaded: when the account changes, and for tests. */
export function forgetCourses(): void {
  lists.clear();
  courses.clear();
}
