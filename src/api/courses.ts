import { parseCourseDoc, parseCourseList, type CourseSummary } from '../../shared/courseDoc';
import { courseFromDoc } from '../courses/fromDoc';
import type { CourseData } from '../courses/types';
import { API_ORIGIN } from './server';

// The courses come from the server (SERVER.md, "The courses"), each read by the shared strict
// reader before the site uses it. A request is made once per page; a failed one is forgotten,
// so trying again asks again.

async function getJson(path: string, origin: string, send: typeof fetch) {
  const answer = await send(`${origin}${path}`, {
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
  });
  if (answer.status === 404) return undefined;
  if (!answer.ok) throw new Error(`HTTP ${answer.status}`);
  const body: unknown = await answer.json();
  return body;
}

const once = <T>(cache: Map<string, Promise<T>>, key: string, load: () => Promise<T>) => {
  const known = cache.get(key);
  if (known) return known;
  const loading = load();
  cache.set(key, loading);
  loading.catch(() => cache.delete(key));
  return loading;
};

const lists = new Map<string, Promise<CourseSummary[]>>();
const courses = new Map<string, Promise<CourseData | undefined>>();

/** Every course, as the home page shows it, in its order. */
export const loadCourseList = (
  origin: string = API_ORIGIN,
  send: typeof fetch = fetch,
): Promise<CourseSummary[]> =>
  once(lists, '', async () => parseCourseList((await getJson('/courses', origin, send)) ?? []));

/** One course, whole; undefined when the server has no such course. */
export const loadCourse = (
  id: string,
  origin: string = API_ORIGIN,
  send: typeof fetch = fetch,
): Promise<CourseData | undefined> =>
  once(courses, id, async () => {
    const body = await getJson(`/courses/${encodeURIComponent(id)}`, origin, send);
    return body === undefined ? undefined : courseFromDoc(parseCourseDoc(body));
  });

/** Forgets what was loaded: for tests. */
export function forgetCourses(): void {
  lists.clear();
  courses.clear();
}
