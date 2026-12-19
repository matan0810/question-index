// Publishing the courses: from their documents to the statements that put them in the
// database (`migrations/0003_courses.sql`). The exam loader (paperfetch) runs it through
// `scripts/publish-courses.ts`; the Worker's tests run the same statements on SQLite.

import { courseSummary, publicDoc, reportableKeys, type CourseDoc } from '../shared/courseDoc.ts';
import { sha256 } from '../shared/hash.ts';

export type SqlValue = string | number;
export interface SqlStatement {
  sql: string;
  values: SqlValue[];
}

/** A piece of a document, in characters: well under D1's 100 KB a statement, in UTF-8. */
export const PIECE_CHARS = 30_000;
/** Question keys written by one statement. */
const KEYS_PER_STATEMENT = 200;

/** The text in slices of at most `PIECE_CHARS`, never splitting a character in two. */
export function pieces(text: string): string[] {
  const out: string[] = [];
  for (let at = 0; at < text.length || !out.length;) {
    let end = Math.min(at + PIECE_CHARS, text.length);
    const code = text.charCodeAt(end - 1);
    if (end < text.length && code >= 0xd800 && code <= 0xdbff) end -= 1;
    out.push(text.slice(at, end));
    at = end;
  }
  return out;
}

const placeholders = (rows: number, columns: number): string =>
  Array.from(
    { length: rows },
    (_, r) =>
      `(${Array.from({ length: columns }, (_, c) => `?${r * columns + c + 1}`).join(', ')})`,
  ).join(', ');

/**
 * The statements that publish these courses as `version`: every piece and key of the new
 * version first, then each course switched to it, then the old versions and any course no
 * longer published removed. Run in order; until a course's switch, readers see its old one.
 */
export async function publishStatements(
  docs: readonly CourseDoc[],
  version: string,
  now: number,
): Promise<SqlStatement[]> {
  const statements: SqlStatement[] = [];
  const switches: SqlStatement[] = [];
  for (const doc of docs) {
    const text = JSON.stringify(publicDoc(doc));
    const slices = pieces(text);
    slices.forEach((slice, n) =>
      statements.push({
        sql: 'INSERT INTO course_pieces (course, version, n, text) VALUES (?1, ?2, ?3, ?4)',
        values: [doc.id, version, n, slice],
      }),
    );
    const keys = reportableKeys(doc);
    for (let i = 0; i < keys.length; i += KEYS_PER_STATEMENT) {
      const some = keys.slice(i, i + KEYS_PER_STATEMENT);
      statements.push({
        sql: `INSERT INTO question_keys (course, version, key) VALUES ${placeholders(some.length, 3)}`,
        values: some.flatMap((k) => [doc.id, version, k]),
      });
    }
    switches.push({
      sql:
        'INSERT INTO courses (id, position, summary, version, pieces, hash, updated_at) ' +
        'VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7) ON CONFLICT (id) DO UPDATE SET ' +
        'position = excluded.position, summary = excluded.summary, version = excluded.version, ' +
        'pieces = excluded.pieces, hash = excluded.hash, updated_at = excluded.updated_at',
      values: [
        doc.id,
        doc.position,
        JSON.stringify(courseSummary(doc)),
        version,
        slices.length,
        await sha256(text),
        now,
      ],
    });
  }
  const ids = docs.map((d) => d.id);
  const keep = ids.length ? `id NOT IN (${ids.map((_, i) => `?${i + 1}`).join(', ')})` : '1';
  return [
    ...statements,
    ...switches,
    { sql: `DELETE FROM courses WHERE ${keep}`, values: ids },
    {
      sql: 'DELETE FROM course_pieces WHERE NOT EXISTS (SELECT 1 FROM courses c WHERE c.id = course AND c.version = course_pieces.version)',
      values: [],
    },
    {
      sql: 'DELETE FROM question_keys WHERE NOT EXISTS (SELECT 1 FROM courses c WHERE c.id = course AND c.version = question_keys.version)',
      values: [],
    },
  ];
}

const literal = (value: SqlValue): string =>
  typeof value === 'number' ? String(value) : `'${value.replaceAll("'", "''")}'`;

/** The statements as one SQL file, values written in, for `wrangler d1 execute --file`. */
export function sqlFile(statements: readonly SqlStatement[]): string {
  return statements
    .map(
      ({ sql, values }) =>
        `${sql.replace(/\?(\d+)/g, (_, i: string) => {
          const value = values[Number(i) - 1];
          if (value === undefined) throw new Error(`no value ?${i}`);
          return literal(value);
        })};\n`,
    )
    .join('');
}
