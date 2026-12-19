import { accountCode, isAccess, isWordingAccess, readAccountCode } from '../../shared/access.ts';
import { isRecord } from '../../shared/check.ts';
import { COURSE_ID } from '../../shared/courseDoc.ts';
import {
  ADMIN_REPORTS_MAX,
  GRANTS_MAX,
  type AdminCourse,
  type AdminOverview,
  type AdminReport,
} from '../../shared/admin.ts';
import { REPORT_KINDS } from '../../shared/report.ts';
import { adminOf } from './admins';
import type { Env } from './env';
import { HttpError, json, readJson } from './http';
import { first, int, rows, type Row } from './sql';

// The admin screen's routes (SERVER.md, "Admin"). Each one checks the caller is an admin
// before it reads anything (`adminOf`), and answers with no-store like every JSON answer.

const MONTH_MS = 30 * 24 * 60 * 60 * 1000;
const done = (): Response =>
  new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });

const str = (row: Row, key: string): string => {
  const value = row[key];
  if (typeof value !== 'string') throw new HttpError(500, 'Bad stored data');
  return value;
};

const count = async (env: Env, sql: string, ...values: (number | string)[]): Promise<number> =>
  int((await first(env.DB.prepare(sql).bind(...values))) ?? {}, 'n');

function courseOf(row: Row, grants: Map<string, string[]>): AdminCourse {
  const { access, wording } = row;
  if (!isAccess(access) || !isWordingAccess(wording)) throw new HttpError(500, 'Bad stored data');
  const summary: unknown = JSON.parse(str(row, 'summary'));
  const named = isRecord(summary) && isRecord(summary.course) ? summary.course.name : undefined;
  const id = str(row, 'id');
  return { id, name: String(named ?? id), access, wording, grants: grants.get(id) ?? [] };
}

function reportOf(row: Row): AdminReport {
  const kind = REPORT_KINDS.find((k) => k === row.kind);
  if (!kind) throw new HttpError(500, 'Bad stored data');
  return {
    id: int(row, 'id'),
    course: str(row, 'course'),
    question: str(row, 'question'),
    kind,
    text: str(row, 'text'),
    createdAt: int(row, 'created_at'),
    handled: row.delivered_at !== null,
  };
}

/** GET /admin: the counts, every course with its settings and grants, the newest reports. */
export async function readAdmin(request: Request, env: Env): Promise<Response> {
  await adminOf(request, env);
  const grants = new Map<string, string[]>();
  for (const row of await rows(
    env.DB.prepare('SELECT course, user FROM course_grants ORDER BY created_at'),
  ))
    grants.set(str(row, 'course'), [
      ...(grants.get(str(row, 'course')) ?? []),
      accountCode(str(row, 'user')),
    ]);
  const courses = await rows(
    env.DB.prepare('SELECT id, summary, access, wording FROM courses ORDER BY position, id'),
  );
  const reports = await rows(
    env.DB.prepare(
      'SELECT id, course, question, kind, text, created_at, delivered_at FROM reports ORDER BY created_at DESC, id DESC LIMIT ?1',
    ).bind(ADMIN_REPORTS_MAX),
  );
  const overview: AdminOverview = {
    counts: {
      accounts: await count(env, 'SELECT COUNT(*) AS n FROM users'),
      active: await count(
        env,
        'SELECT COUNT(*) AS n FROM users WHERE last_seen_at >= ?1',
        Date.now() - MONTH_MS,
      ),
      waiting: await count(env, 'SELECT COUNT(*) AS n FROM reports WHERE delivered_at IS NULL'),
    },
    courses: courses.map((row) => courseOf(row, grants)),
    reports: reports.map(reportOf),
  };
  return json(overview);
}

/** A course that exists, by the id of an address; a 404 for any other. */
async function knownCourse(env: Env, id: string): Promise<string> {
  const found = COURSE_ID.test(id)
    ? await first(env.DB.prepare('SELECT id FROM courses WHERE id = ?1').bind(id))
    : undefined;
  if (!found) throw new HttpError(404, 'No such course');
  return id;
}

/** POST /admin/courses/<id> {access?, wording?}: a course's settings, each from its list. */
export async function changeCourse(request: Request, env: Env, id: string): Promise<Response> {
  await adminOf(request, env);
  const course = await knownCourse(env, id);
  const body = await readJson(request, 1_000);
  if (!isRecord(body) || Object.keys(body).some((k) => k !== 'access' && k !== 'wording'))
    throw new HttpError(400, 'Invalid settings');
  const { access, wording } = body;
  if (
    (access !== undefined && !isAccess(access)) ||
    (wording !== undefined && !isWordingAccess(wording))
  )
    throw new HttpError(400, 'Invalid settings');
  await env.DB.prepare(
    'UPDATE courses SET access = COALESCE(?2, access), wording = COALESCE(?3, wording) WHERE id = ?1',
  )
    .bind(course, access ?? null, wording ?? null)
    .run();
  return done();
}

/** The course and the account a grant names, both checked; the account found by its code. */
async function grantOf(request: Request, env: Env): Promise<{ course: string; user: string }> {
  const body = await readJson(request, 1_000);
  if (!isRecord(body) || typeof body.course !== 'string') throw new HttpError(400, 'Invalid grant');
  const course = await knownCourse(env, body.course);
  const code = readAccountCode(body.code);
  if (!code) throw new HttpError(400, 'Invalid account code');
  const found = await rows(
    env.DB.prepare('SELECT id FROM users WHERE substr(id, 1, 12) = ?1 LIMIT 2').bind(
      code.replaceAll('-', ''),
    ),
  );
  const [user] = found;
  if (!user) throw new HttpError(404, 'No such account');
  if (found.length > 1) throw new HttpError(409, 'Ambiguous account code');
  return { course, user: str(user, 'id') };
}

/** POST /admin/grants {course, code}: lets an account into a course. */
export async function addGrant(request: Request, env: Env): Promise<Response> {
  await adminOf(request, env);
  const { course, user } = await grantOf(request, env);
  const many = await count(
    env,
    'SELECT COUNT(*) AS n FROM course_grants WHERE course = ?1',
    course,
  );
  if (many >= GRANTS_MAX) throw new HttpError(413, 'Too many grants');
  await env.DB.prepare(
    'INSERT INTO course_grants (user, course, created_at) VALUES (?1, ?2, ?3) ON CONFLICT DO NOTHING',
  )
    .bind(user, course, Date.now())
    .run();
  return done();
}

/** DELETE /admin/grants {course, code}: takes the access back. */
export async function removeGrant(request: Request, env: Env): Promise<Response> {
  await adminOf(request, env);
  const { course, user } = await grantOf(request, env);
  await env.DB.prepare('DELETE FROM course_grants WHERE user = ?1 AND course = ?2')
    .bind(user, course)
    .run();
  return done();
}

const reportId = (id: string): number => {
  if (!/^[1-9]\d{0,15}$/.test(id)) throw new HttpError(404, 'No such report');
  return Number(id);
};

/** POST /admin/reports/<id> {handled}: marks a report as handled, or as waiting again. */
export async function markReport(request: Request, env: Env, id: string): Promise<Response> {
  await adminOf(request, env);
  const body = await readJson(request, 200);
  if (!isRecord(body) || typeof body.handled !== 'boolean' || Object.keys(body).length !== 1)
    throw new HttpError(400, 'Invalid change');
  const changed = await first(
    env.DB.prepare('UPDATE reports SET delivered_at = ?2 WHERE id = ?1 RETURNING id').bind(
      reportId(id),
      body.handled ? Date.now() : null,
    ),
  );
  if (!changed) throw new HttpError(404, 'No such report');
  return done();
}

/** DELETE /admin/reports/<id>: a report deleted for good. */
export async function deleteReport(request: Request, env: Env, id: string): Promise<Response> {
  await adminOf(request, env);
  await env.DB.prepare('DELETE FROM reports WHERE id = ?1').bind(reportId(id)).run();
  return done();
}
