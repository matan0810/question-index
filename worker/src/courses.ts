import {
  courseAccess,
  fullWording,
  isAccess,
  isWordingAccess,
  type Access,
  type Caller,
  type WordingAccess,
} from '../../shared/access.ts';
import { isRecord } from '../../shared/check.ts';
import { COURSE_ID } from '../../shared/courseDoc.ts';
import { summaryVersion } from '../publish.ts';
import { isAdmin } from './admins';
import { maybeUserOf } from './session';
import type { Env } from './env';
import { HttpError } from './http';
import { first, int, rows, type Row } from './sql';

/** An open course changes when the exam loader publishes: a browser asks again after a minute. */
const PUBLIC_CACHE = 'public, max-age=60';
/** Anything that depends on who asks is kept by no cache, shared or not (issue #26). */
const PRIVATE = { 'Cache-Control': 'private, no-store', Vary: 'Authorization' };

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
};

const text = (row: Row, key: string): string => {
  const value = row[key];
  if (typeof value !== 'string') throw new HttpError(500, 'Bad stored data');
  return value;
};

/** A course's settings as stored; a value the database should never hold is a server error. */
function settings(row: Row): { access: Access; wording: WordingAccess } {
  const { access, wording } = row;
  if (!isAccess(access) || !isWordingAccess(wording)) throw new HttpError(500, 'Bad stored data');
  return { access, wording };
}

/** Who is asking, and the private courses the owner let them into. */
async function callerOf(request: Request, env: Env) {
  const user = await maybeUserOf(request, env);
  const granted = user
    ? new Set(
        (
          await rows(env.DB.prepare('SELECT course FROM course_grants WHERE user = ?1').bind(user))
        ).map((row) => text(row, 'course')),
      )
    : new Set<string>();
  const as = (course: string): Caller => ({
    signedIn: user !== undefined,
    granted: granted.has(course),
    admin: isAdmin(env, user),
  });
  return as;
}

/**
 * Every course the caller may see, in the home page's order: an open one as its summary, a
 * locked one as its name, colour and lock only (`LockedCourse`), a closed one not at all.
 */
export async function listCourses(request: Request, env: Env): Promise<Response> {
  const as = await callerOf(request, env);
  const listed = await rows(
    env.DB.prepare('SELECT id, summary, access FROM courses ORDER BY position, id'),
  );
  const entries = listed.flatMap((row): string[] => {
    const id = text(row, 'id');
    const access = row.access;
    if (!isAccess(access)) throw new HttpError(500, 'Bad stored data');
    const got = courseAccess(access, as(id));
    if (got === 'hidden') return [];
    // Each summary was written by the publish step as JSON; an open one is passed on as it is.
    if (got === 'open') return [text(row, 'summary')];
    const summary: unknown = JSON.parse(text(row, 'summary'));
    if (!isRecord(summary)) throw new HttpError(500, 'Bad stored data');
    return [JSON.stringify({ id, course: summary.course, color: summary.color, lock: got })];
  });
  return new Response(`[${entries.join(',')}]`, { headers: { ...JSON_HEADERS, ...PRIVATE } });
}

/**
 * One course, whole (`GET /courses/<id>`): its pieces joined in order, or its copy without
 * the papers' wording for a caller not allowed it. A caller who may not open it gets 401 (sign
 * in) or 403 (no access) and nothing else; a closed course is a 404 like a missing one. The
 * copy's hash is its ETag, so a browser that has it gets a 304 and nothing more.
 */
export async function getCourse(request: Request, env: Env, id: string): Promise<Response> {
  if (!COURSE_ID.test(id)) throw new HttpError(404, 'Not found');
  const course = await first(
    env.DB.prepare(
      'SELECT version, pieces, hash, summary_pieces, summary_hash, access, wording FROM courses WHERE id = ?1',
    ).bind(id),
  );
  if (!course) throw new HttpError(404, 'Not found');
  const { access, wording } = settings(course);
  const caller = (await callerOf(request, env))(id);
  const got = courseAccess(access, caller);
  if (got === 'hidden') throw new HttpError(404, 'Not found');
  if (got === 'sign-in') throw new HttpError(401, 'Sign in to open this course', PRIVATE);
  if (got === 'grant') throw new HttpError(403, 'No access to this course', PRIVATE);
  const whole = fullWording(wording, caller) || course.summary_pieces === 0;
  if (!whole && course.summary_pieces === null)
    // Published before the copy without wording existed: better nothing than the wording.
    throw new HttpError(503, 'Not published yet', PRIVATE);
  const [version, count, hash] = whole
    ? [text(course, 'version'), int(course, 'pieces'), text(course, 'hash')]
    : [
        summaryVersion(text(course, 'version')),
        int(course, 'summary_pieces'),
        text(course, 'summary_hash'),
      ];
  const etag = `"${hash}"`;
  const cache =
    access === 'public' && wording === 'full' ? { 'Cache-Control': PUBLIC_CACHE } : PRIVATE;
  const headers = { ...JSON_HEADERS, ...cache, ETag: etag };
  if (request.headers.get('If-None-Match') === etag)
    return new Response(null, { status: 304, headers });
  const slices = await rows(
    env.DB.prepare(
      'SELECT text FROM course_pieces WHERE course = ?1 AND version = ?2 ORDER BY n',
    ).bind(id, version),
  );
  if (slices.length !== count) throw new HttpError(500, 'Bad stored data');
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
