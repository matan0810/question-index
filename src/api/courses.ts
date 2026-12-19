import type { Lock } from '../../shared/access';
import { parseCourseDoc, parseCourseList, type CourseListing } from '../../shared/courseDoc';
import { readAccount } from '../account/session';
import { courseFromDoc } from '../courses/fromDoc';
import type { CourseData } from '../courses/types';
import { API_ORIGIN } from './server';

// The courses come from the server (SERVER.md, "The courses"), each read by the shared strict
// reader before the site uses it. A signed-in student's session goes with each request, so
// the server can open the courses it let them into (issue #26). A request is made once per
// page and account; a failed one is forgotten, so trying again asks again.

/** What the server answered: the body, a lock (401: sign in, 403: no access), or nothing. */
type Answer = { body: unknown } | { lock: Lock } | undefined;

async function getJson(path: string, origin: string, send: typeof fetch): Promise<Answer> {
  const token = readAccount()?.token;
  const answer = await send(`${origin}${path}`, {
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    ...(token ? { headers: { Authorization: `Bearer ${token}` } } : {}),
  });
  if (answer.status === 404) return undefined;
  if (answer.status === 401) return { lock: 'sign-in' };
  if (answer.status === 403) return { lock: 'grant' };
  if (!answer.ok) throw new Error(`HTTP ${answer.status}`);
  const body: unknown = await answer.json();
  return { body };
}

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

/** Every course, as the home page shows it, in its order: the locked ones by name only. */
export const loadCourseList = (
  origin: string = API_ORIGIN,
  send: typeof fetch = fetch,
): Promise<CourseListing[]> =>
  once(lists, '', async () => {
    const answer = await getJson('/courses', origin, send);
    return parseCourseList(answer && 'body' in answer ? answer.body : []);
  });

/** One course, whole or locked; undefined when the server has no such course. */
export const loadCourse = (
  id: string,
  origin: string = API_ORIGIN,
  send: typeof fetch = fetch,
): Promise<CourseLoad | undefined> =>
  once(courses, id, async () => {
    const answer = await getJson(`/courses/${encodeURIComponent(id)}`, origin, send);
    if (!answer || 'lock' in answer) return answer;
    return { course: courseFromDoc(parseCourseDoc(answer.body)) };
  });

/** Forgets what was loaded: when the account changes, and for tests. */
export function forgetCourses(): void {
  lists.clear();
  courses.clear();
}
