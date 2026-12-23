import {
  ADMIN_USES_MAX,
  MONTH_DAYS,
  USE_BODY_MAX,
  USES_PER_DAY,
  USES_PER_HOUR,
  WEEK_DAYS,
  parseUses,
  dayOfUse,
  type AdminUse,
} from '../../shared/usage';
import type { Env } from './env';
import { HttpError, json, readJson } from './http';
import { address, hit } from './rate';
import { int, rows, text } from './sql';

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * POST /uses: what a device did today for the first time, added to the day's sums. Anonymous
 * and never tied to a session, so limited like a report. A course that does not exist adds
 * nothing.
 */
export async function countUses(request: Request, env: Env): Promise<Response> {
  const now = Date.now();
  await hit(env, 'use', address(request), USES_PER_HOUR, 60 * 60, now);
  await hit(env, 'uses', 'everyone', USES_PER_DAY, 24 * 60 * 60, now);
  const uses = parseUses(await readJson(request, USE_BODY_MAX));
  if (!uses) throw new HttpError(400, 'Not a use');
  await env.DB.batch(
    uses.map((event) =>
      env.DB.prepare(
        `INSERT INTO uses (day, event, devices)
           SELECT ?1, ?2, 1 WHERE ?3 = '' OR EXISTS (SELECT 1 FROM courses WHERE id = ?3)
           ON CONFLICT (day, event) DO UPDATE SET devices = uses.devices + 1`,
      ).bind(dayOfUse(now), event, event.includes('/') ? (event.split('/')[0] ?? '') : ''),
    ),
  );
  return json({ ok: true }, 201);
}

/** The sums for `GET /admin`: the last week and the last month, today in both. */
export async function listUses(env: Env, now: number = Date.now()): Promise<AdminUse[]> {
  const since = (days: number) => dayOfUse(now - (days - 1) * DAY_MS);
  const found = await rows(
    env.DB.prepare(
      `SELECT event, SUM(CASE WHEN day >= ?1 THEN devices ELSE 0 END) AS week,
              SUM(devices) AS month
         FROM uses WHERE day >= ?2 GROUP BY event ORDER BY event LIMIT ?3`,
    ).bind(since(WEEK_DAYS), since(MONTH_DAYS), ADMIN_USES_MAX),
  );
  return found.map((row) => ({
    event: text(row, 'event'),
    week: int(row, 'week'),
    month: int(row, 'month'),
  }));
}
