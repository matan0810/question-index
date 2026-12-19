/**
 * Turns the courses' documents into the SQL that publishes them to the database, checking
 * each one first by the shared rules (`shared/courseDoc.ts`). The exam loader (paperfetch)
 * writes the documents and applies the file:
 *
 *   node scripts/publish-courses.ts <courses.json> <out.sql>
 *   npx wrangler d1 execute DB --remote --file <out.sql> --config worker/wrangler.jsonc
 *
 * `courses.json` is a list of course documents, every course that should be on the site: a
 * course left out is taken off it.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { parseCourseDoc } from '../shared/courseDoc.ts';
import { publishStatements, sqlFile } from '../worker/publish.ts';

const [input, output] = process.argv.slice(2);
if (!input || !output)
  throw new Error('Usage: node scripts/publish-courses.ts <in.json> <out.sql>');

const list: unknown = JSON.parse(await readFile(input, 'utf8'));
if (!Array.isArray(list) || list.length === 0) throw new Error(`${input}: not a list of courses`);
const docs = list.map((value: unknown) => parseCourseDoc(value));
const ids = docs.map((d) => d.id);
if (new Set(ids).size !== ids.length) throw new Error(`${input}: a course appears twice`);

const now = Date.now();
await writeFile(output, sqlFile(await publishStatements(docs, String(now), now)));
console.log(`${output}: ${docs.length} courses (${ids.join(', ')}), version ${now}`);
