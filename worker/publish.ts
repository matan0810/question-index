// Publishing the courses: from their documents to the statements that put them in the
// database (`migrations/0003_courses.sql`). The exam loader (paperfetch) runs it through
// `scripts/publish-courses.ts`; the Worker's tests run the same statements on SQLite.

import {
  courseSummary,
  hasWording,
  publicDoc,
  reportableKeys,
  withoutWording,
  type CourseDoc,
} from '../shared/courseDoc.ts';
import { sha256 } from '../shared/hash.ts';

export type SqlValue = string | number;
export interface SqlStatement {
  sql: string;
  values: SqlValue[];
}

/** A piece of a document, in characters: well under D1's 100 KB a statement, in UTF-8. */
export const PIECE_CHARS = 30_000;
/** The version of a course's copy without the papers' own wording (`withoutWording`). */
export const summaryVersion = (version: string): string => `${version}-summary`;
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
 * version first (with its copy without wording, when it has any), then each course switched
 * to it, then the old versions and any course no longer published removed. The course's
 * access and wording settings are the admin screen's: a publish never writes them. Run in order; until a course's switch, readers see its old one.
 */
export async function publishStatements(
  docs: readonly CourseDoc[],
  version: string,
  now: number,
): Promise<SqlStatement[]> {
  const statements: SqlStatement[] = [];
  const switches: SqlStatement[] = [];
  const write = (id: string, at: string, slices: string[]) =>
    slices.forEach((slice, n) =>
      statements.push({
        sql: 'INSERT INTO course_pieces (course, version, n, text) VALUES (?1, ?2, ?3, ?4)',
        values: [id, at, n, slice],
      }),
    );
  for (const doc of docs) {
    const shown = publicDoc(doc);
    const text = JSON.stringify(shown);
    const slices = pieces(text);
    write(doc.id, version, slices);
    // A course without any wording is its own summary copy: nothing more is written.
    const short = hasWording(shown) ? JSON.stringify(withoutWording(shown)) : text;
    const shortSlices = short === text ? slices : pieces(short);
    if (short !== text) write(doc.id, summaryVersion(version), shortSlices);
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
        // A new course opens to signed-in students (the owner, 2026-12-19); the upsert below
        // never sets `access`, so the admin's later choice stays.
        'INSERT INTO courses (id, position, summary, version, pieces, hash, summary_pieces, ' +
        "summary_hash, updated_at, access) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, 'signed-in') " +
        'ON CONFLICT (id) DO UPDATE SET position = excluded.position, ' +
        'summary = excluded.summary, version = excluded.version, pieces = excluded.pieces, ' +
        'hash = excluded.hash, summary_pieces = excluded.summary_pieces, ' +
        'summary_hash = excluded.summary_hash, updated_at = excluded.updated_at',
      values: [
        doc.id,
        doc.position,
        JSON.stringify(courseSummary(doc)),
        version,
        slices.length,
        await sha256(text),
        // 0: the summary copy is the whole one (`summary_pieces` is null before any publish).
        short === text ? 0 : shortSlices.length,
        await sha256(short),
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
      sql: "DELETE FROM course_pieces WHERE NOT EXISTS (SELECT 1 FROM courses c WHERE c.id = course AND course_pieces.version IN (c.version, c.version || '-summary'))",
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
