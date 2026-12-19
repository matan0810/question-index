/**
 * The courses the tests run on, in `.data/courses.json`: pulled from the server (package.json's
 * `api`) as a guest, so the courses open to everyone, or, with COURSES_FILE, taken from a file the exam loader built (its
 * `out/courses.json`, checked before it is published). Each is read by the shared rules.
 *
 *   node scripts/pull-courses.ts               pull again
 *   node scripts/pull-courses.ts --if-missing  only when there is none yet (npm test)
 */
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { parseCourseDoc, parseCourseList, type CourseDoc } from '../shared/courseDoc.ts';
import { serverOrigin } from '../shared/origin.ts';
import { PULLED as OUT } from './pulledCourses.ts';

if (process.argv.includes('--if-missing') && existsSync(OUT) && !process.env.COURSES_FILE)
  process.exit(0);

async function fromServer(): Promise<unknown[]> {
  const pkg: unknown = JSON.parse(
    await readFile(new URL('../package.json', import.meta.url), 'utf8'),
  );
  const raw = typeof pkg === 'object' && pkg !== null && 'api' in pkg ? pkg.api : undefined;
  const origin = serverOrigin(process.env.API_URL ?? raw);
  if (!origin) throw new Error('package.json: no api address');
  const get = async (path: string): Promise<unknown> => {
    const answer = await fetch(`${origin}${path}`);
    if (!answer.ok) throw new Error(`${origin}${path}: HTTP ${answer.status}`);
    return answer.json();
  };
  // Asked as a guest: the courses open to everyone, and nothing of a private one.
  const list = parseCourseList(await get('/courses')).filter((c) => !c.lock);
  if (!list.length) throw new Error(`${origin}: no courses published yet`);
  return Promise.all(list.map((c) => get(`/courses/${c.id}`)));
}

const file = process.env.COURSES_FILE;
const raw: unknown = file ? JSON.parse(await readFile(file, 'utf8')) : await fromServer();
if (!Array.isArray(raw)) throw new Error('not a list of courses');
const docs: CourseDoc[] = raw.map((value: unknown) => parseCourseDoc(value));
await mkdir(new URL('.', OUT), { recursive: true });
await writeFile(OUT, JSON.stringify(docs));
console.log(
  `.data/courses.json: ${docs.map((d) => d.id).join(', ')}${file ? ` (from ${file})` : ''}`,
);
