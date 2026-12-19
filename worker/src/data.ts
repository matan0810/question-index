import { MAX_NAMES, MAX_TOTAL_CHARS, parseChanges } from '../../shared/account';
import { userOf } from './auth';
import type { Env } from './env';
import { HttpError, json, readJson } from './http';
import { hit } from './rate';
import { rows } from './sql';

// A signed-in student's progress (SERVER.md, "Accounts"): read whole, changed by name,
// erased whole. Only the names of shared/account.ts, each capped, the whole capped too.

/** GET /me/data: everything the account keeps. */
export async function readData(request: Request, env: Env): Promise<Response> {
  const user = await userOf(request, env.DB);
  const saved = await rows(
    env.DB.prepare('SELECT name, value FROM user_data WHERE user = ?1').bind(user),
  );
  const data = Object.fromEntries(saved.map((r) => [String(r.name), String(r.value)]));
  return json({ data });
}

/** POST /me/data {changes}: each name set to its text, or removed for null; all or none. */
export async function changeData(request: Request, env: Env): Promise<Response> {
  const user = await userOf(request, env.DB);
  await hit(env.DB, 'data', user, 1_000, 60 * 60);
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
  const user = await userOf(request, env.DB);
  await env.DB.prepare('DELETE FROM user_data WHERE user = ?1').bind(user).run();
  return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
}
