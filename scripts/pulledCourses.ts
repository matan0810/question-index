import { readFileSync } from 'node:fs';
import { parseCourseDoc, type CourseDoc } from '../shared/courseDoc.ts';

/** Where `npm run data:pull` keeps the courses as the server serves them; never committed. */
export const PULLED = new URL('../.data/courses.json', import.meta.url);

/** The pulled courses, read by the shared rules, in the home page's order. */
export function pulledCourses(): CourseDoc[] {
  const raw: unknown = JSON.parse(readFileSync(PULLED, 'utf8'));
  if (!Array.isArray(raw)) throw new Error('.data/courses.json: not a list; run npm run data:pull');
  return raw.map((value: unknown) => parseCourseDoc(value)).sort((a, b) => a.position - b.position);
}
