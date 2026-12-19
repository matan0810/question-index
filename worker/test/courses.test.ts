import { DatabaseSync } from 'node:sqlite';
import { readdirSync, readFileSync } from 'node:fs';
import { beforeEach, describe, expect, it } from 'vitest';
import { courseSummary, parseCourseDoc, publicDoc, type CourseDoc } from '../../shared/courseDoc';
import { COURSE_DOCS } from '../../src/test/courses';
import { PIECE_CHARS, pieces, publishStatements, sqlFile } from '../publish';
import { isKnownQuestion } from '../src/courses';
import { call, env, publish } from './client';

const byId = (id: string): CourseDoc => {
  const doc = COURSE_DOCS.find((d) => d.id === id);
  if (!doc) throw new Error(id);
  return doc;
};
const count = (table: string) =>
  Number((env.DB.raw.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get() ?? {}).n);

describe('the courses', () => {
  beforeEach(() => publish(COURSE_DOCS));

  it('are listed in the home page order, as summaries', async () => {
    const answer = await call('GET', '/courses');
    expect(answer.status).toBe(200);
    expect(answer.headers.get('Cache-Control')).toBe('private, no-store');
    expect(await answer.json()).toEqual(COURSE_DOCS.map(courseSummary));
  });

  it.each(COURSE_DOCS.map((d) => [d.id]))('serve %s whole, without answers', async (id) => {
    const answer = await call('GET', `/courses/${id}`);
    expect(answer.status).toBe(200);
    const body = await answer.text();
    expect(body).not.toMatch(/"answer":|"check":/);
    expect(parseCourseDoc(JSON.parse(body))).toEqual(publicDoc(byId(id)));
  });

  it('answer an unchanged copy with 304 and nothing more', async () => {
    const etag = (await call('GET', '/courses/discrete')).headers.get('ETag') ?? '';
    expect(etag).toMatch(/^"[0-9a-f]{64}"$/);
    const again = await call('GET', '/courses/discrete', { etag });
    expect(again.status).toBe(304);
    expect(await again.text()).toBe('');
  });

  it('refuse a course that is not there, and any other path', async () => {
    for (const path of ['/courses/nope', '/courses/..%2Fx', '/courses/infi2/x', '/courses/'])
      expect((await call('GET', path)).status, path).toBe(404);
    expect((await call('POST', '/courses/infi2')).status).toBe(405);
  });

  it('switch to a new publish whole, leaving nothing of the old one', async () => {
    const [first, second] = COURSE_DOCS;
    if (!first || !second) throw new Error('two courses');
    const renamed = { ...first, course: { ...first.course, name: 'שם חדש' } };
    await publish([renamed], 'v2');
    const list: { id: string; course: { name: string } }[] = await (
      await call('GET', '/courses')
    ).json();
    expect(list.map((c) => [c.id, c.course.name])).toEqual([[first.id, 'שם חדש']]);
    expect((await call('GET', `/courses/${second.id}`)).status).toBe(404);
    expect(
      env.DB.raw.prepare("SELECT COUNT(*) AS n FROM course_pieces WHERE version = 'v1'").get(),
    ).toEqual({ n: 0 });
    expect(count('question_keys')).toBeGreaterThan(0);
  });
});

describe('a question a report may name', () => {
  beforeEach(() => publish(COURSE_DOCS));

  it('is known by its key', async () => {
    expect(await isKnownQuestion(env, 'algebra2', '2024w_א_I__Q1')).toBe(true);
  });

  it('is known by the old key of a renamed exam, which an older page still sends', async () => {
    expect(await isKnownQuestion(env, 'algebra2', '2024_א_I__Q1')).toBe(true);
  });

  it('is a course, for a message about it', async () => {
    expect(await isKnownQuestion(env, 'infi2', '')).toBe(true);
    expect(await isKnownQuestion(env, 'nope', '')).toBe(false);
  });

  it('is refused when it never was', async () => {
    expect(await isKnownQuestion(env, 'algebra2', '2024_א_I__Q99')).toBe(false);
    expect(await isKnownQuestion(env, 'nope', '2024w_א_I__Q1')).toBe(false);
    expect(await isKnownQuestion(env, 'BAD ID', '')).toBe(false);
  });
});

describe('a document in pieces', () => {
  it('splits under the statement limit and joins back', () => {
    const text = 'א'.repeat(PIECE_CHARS * 2 + 5);
    const parts = pieces(text);
    expect(parts).toHaveLength(3);
    expect(parts.join('')).toBe(text);
    for (const p of parts) expect(new TextEncoder().encode(p).length).toBeLessThan(100_000);
  });

  it('never cuts a character in two', () => {
    const text = 'x'.repeat(PIECE_CHARS - 1) + '𝔽' + 'y';
    const parts = pieces(text);
    expect(parts.join('')).toBe(text);
    for (const p of parts)
      expect(p).not.toMatch(
        /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/,
      );
  });

  it('is one empty piece for an empty text', () => expect(pieces('')).toEqual(['']));
});

describe('the SQL file the exam loader applies', () => {
  it('does what the statements do, quotes and all', async () => {
    const doc = byId('discrete');
    const tricky = { ...doc, course: { ...doc.course, name: "it's ; -- ok" } };
    const file = sqlFile(await publishStatements([tricky], 'v1', 5));
    const db = new DatabaseSync(':memory:');
    const dir = new URL('../migrations/', import.meta.url);
    for (const f of readdirSync(dir).sort()) db.exec(readFileSync(new URL(f, dir), 'utf8'));
    db.exec(file);
    const row = db.prepare('SELECT summary FROM courses').get();
    expect(JSON.parse(String(row?.summary)).course.name).toBe("it's ; -- ok");
    const text = db
      .prepare("SELECT text FROM course_pieces WHERE version = 'v1' ORDER BY n")
      .all()
      .map((r) => String(r.text))
      .join('');
    expect(JSON.parse(text)).toEqual(publicDoc(tricky));
  });
});
