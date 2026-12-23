import { MAX_NAMES, MAX_TOTAL_CHARS, parseChanges } from '../../shared/account';
import { accountCode } from '../../shared/access.ts';
import { isAdmin } from './admins';
import { userOf } from './session';
import type { Env } from './env';
import { HttpError, json, readJson } from './http';
import { hit } from './rate';
import { rows, type Sql, type Statement, type Value } from './sql';

// A signed-in student's progress (SERVER.md, "Accounts"): read whole, changed by name,
// erased whole, or deleted with the account. Only the names of shared/account.ts, each capped, the whole capped too.

/** GET /me: the account's code, which the student sends to be let into a course, and whether it is an admin. */
export async function readMe(request: Request, env: Env): Promise<Response> {
  const user = await userOf(request, env);
  return json({ code: accountCode(user), admin: isAdmin(env, user) });
}

/** GET /me/data: everything the account keeps. */
export async function readData(request: Request, env: Env): Promise<Response> {
  const user = await userOf(request, env);
  const saved = await rows(
    env.DB.prepare('SELECT name, value FROM user_data WHERE user = ?1').bind(user),
  );
  const data = Object.fromEntries(saved.map((r) => [String(r.name), String(r.value)]));
  return json({ data });
}

/** POST /me/data {changes}: each name set to its text, or removed for null; all or none. */
export async function changeData(request: Request, env: Env): Promise<Response> {
  const user = await userOf(request, env);
  await hit(env, 'data', user, 1_000, 60 * 60);
  const changes = parseChanges(await readJson(request, 1_200_000));
  if (!changes) throw new HttpError(400, 'Invalid changes');
  const now = Date.now();
  const sizes = new Map(
    (
      await rows(
        env.DB.prepare('SELECT name, LENGTH(value) AS size FROM user_data WHERE user = ?1').bind(
          user,
        ),
      )
    ).map((r) => [String(r.name), Number(r.size)]),
  );
  for (const [name, value] of Object.entries(changes))
    if (value === null) sizes.delete(name);
    else sizes.set(name, value.length);
  const total = [...sizes.values()].reduce((a, b) => a + b, 0);
  if (sizes.size > MAX_NAMES || total > MAX_TOTAL_CHARS) throw new HttpError(413, 'Too much saved');
  await env.DB.batch(
    Object.entries(changes).map(([name, value]) =>
      value === null
        ? env.DB.prepare('DELETE FROM user_data WHERE user = ?1 AND name = ?2').bind(user, name)
        : env.DB.prepare(
            `INSERT INTO user_data (user, name, value, updated_at) VALUES (?1, ?2, ?3, ?4)
             ON CONFLICT (user, name) DO UPDATE SET value = ?3, updated_at = ?4`,
          ).bind(user, name, value, now),
    ),
  );
  return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
}

/** DELETE /me/data: the account's progress erased, on every device; the account stays. */
export async function eraseData(request: Request, env: Env): Promise<Response> {
  const user = await userOf(request, env);
  await env.DB.prepare('DELETE FROM user_data WHERE user = ?1').bind(user).run();
  return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
}

/**
 * DELETE /me: the account itself, its progress, its course grants and every session of it, on every device, in
 * one batch. Each table is named rather than left to the foreign keys' cascade.
 */
export async function deleteAccount(request: Request, env: Env): Promise<Response> {
  const user = await userOf(request, env);
  await env.DB.batch(forgetUsers(env.DB, 'id = ?1', user));
  return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
}

/** The statements that delete the users a condition on `users` picks, and all they own. */
export function forgetUsers(sql: Sql, where: string, ...values: Value[]): Statement[] {
  const picked = `SELECT id FROM users WHERE ${where}`;
  return [
    sql.prepare(`DELETE FROM user_data WHERE user IN (${picked})`).bind(...values),
    sql.prepare(`DELETE FROM course_grants WHERE user IN (${picked})`).bind(...values),
    sql.prepare(`DELETE FROM sign_in_codes WHERE user IN (${picked})`).bind(...values),
    sql.prepare(`DELETE FROM sessions WHERE user IN (${picked})`).bind(...values),
    sql.prepare(`DELETE FROM users WHERE ${where}`).bind(...values),
  ];
}
