import { COURSE_ID } from '../../shared/courseDoc.ts';
import type { Env } from './env';
import { HttpError } from './http';
import { first, int, rows, type Row } from './sql';

/** Courses change when the exam loader publishes: a browser asks again after a minute. */
const CACHE = 'public, max-age=60';

const text = (row: Row, key: string): string => {
  const value = row[key];
  if (typeof value !== 'string') throw new HttpError(500, 'Bad stored data');
  return value;
};

/** Every course's summary, in the home page's order: one JSON list. */
export async function listCourses(_request: Request, env: Env): Promise<Response> {
  const listed = await rows(env.DB.prepare('SELECT summary FROM courses ORDER BY position, id'));
  // Each summary was written by the publish step as JSON; it is passed on as it is.
  const body = `[${listed.map((row) => text(row, 'summary')).join(',')}]`;
  return new Response(body, {
    headers: { ...JSON_HEADERS, 'Cache-Control': CACHE },
  });
}

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
};

/**
 * One course, whole (`GET /courses/<id>`): its pieces joined in order. Its hash is its ETag,
 * so a browser that has it gets a 304 and nothing more.
 */
export async function getCourse(request: Request, env: Env, id: string): Promise<Response> {
  if (!COURSE_ID.test(id)) throw new HttpError(404, 'Not found');
  const course = await first(
    env.DB.prepare('SELECT version, pieces, hash FROM courses WHERE id = ?1').bind(id),
  );
  if (!course) throw new HttpError(404, 'Not found');
  const etag = `"${text(course, 'hash')}"`;
  const headers = { ...JSON_HEADERS, 'Cache-Control': CACHE, ETag: etag };
  if (request.headers.get('If-None-Match') === etag)
    return new Response(null, { status: 304, headers });
  const slices = await rows(
    env.DB.prepare(
      'SELECT text FROM course_pieces WHERE course = ?1 AND version = ?2 ORDER BY n',
    ).bind(id, text(course, 'version')),
  );
  if (slices.length !== int(course, 'pieces')) throw new HttpError(500, 'Bad stored data');
  return new Response(slices.map((row) => text(row, 'text')).join(''), { headers });
}

/** Whether a report may name this question; for an empty question, whether the course is. */
export async function isKnownQuestion(
  env: Env,
  course: string,
  question: string,
): Promise<boolean> {
  if (!COURSE_ID.test(course)) return false;
  const found =
    question === ''
      ? await first(env.DB.prepare('SELECT 1 AS yes FROM courses WHERE id = ?1').bind(course))
      : await first(
          env.DB.prepare(
            'SELECT 1 AS yes FROM question_keys k JOIN courses c ON c.id = k.course AND c.version = k.version WHERE k.course = ?1 AND k.key = ?2',
          ).bind(course, question),
        );
  return found !== undefined;
}
