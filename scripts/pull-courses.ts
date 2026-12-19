/**
 * The courses the tests run on, in `.data/courses.json`: the dummy courses committed in
 * `tests/fixtures/` (the real ones' shape without their text: no course is open to a guest,
 * and CI holds no key), or, with COURSES_FILE, a file the exam loader built (its
 * `out/courses.json`, checked by these tests before it is published). Each is read by the
 * shared rules.
 *
 *   node scripts/pull-courses.ts               take them again
 *   node scripts/pull-courses.ts --if-missing  only when there are none yet (npm test)
 */
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { parseCourseDoc, type CourseDoc } from '../shared/courseDoc.ts';
import { FIXTURE, PULLED as OUT } from './pulledCourses.ts';

if (process.argv.includes('--if-missing') && existsSync(OUT) && !process.env.COURSES_FILE)
  process.exit(0);

const file = process.env.COURSES_FILE ?? fileURLToPath(FIXTURE);
const raw: unknown = JSON.parse(await readFile(file, 'utf8'));
if (!Array.isArray(raw)) throw new Error(`${file}: not a list of courses`);
const docs: CourseDoc[] = raw.map((value: unknown) => parseCourseDoc(value));
await mkdir(new URL('.', OUT), { recursive: true });
await writeFile(OUT, JSON.stringify(docs));
console.log(`.data/courses.json: ${docs.map((d) => d.id).join(', ')} (from ${file})`);
