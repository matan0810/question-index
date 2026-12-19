import { beforeEach, vi } from 'vitest';
import type { CourseDoc } from '../../shared/courseDoc';
import { hmac } from '../../shared/hash';
import { publishStatements } from '../publish';
import { handle } from '../src/app';
import type { Env } from '../src/env';
import { testDatabase } from './sqlite';

/** The Worker as the tests call it: a fresh database for every test, quiet logs. */
export const env: Env & { DB: ReturnType<typeof testDatabase> } = {
  ALLOWED_ORIGINS: 'https://matan0810.github.io',
  SITE_URL: 'https://site.test/question-index/',
  GOOGLE_CLIENT_ID: 'client.apps.googleusercontent.com',
  GOOGLE_CLIENT_SECRET: 'secret',
  ACCOUNT_PEPPER: 'test-pepper-0123456789abcdef0123456789',
  DB: testDatabase(),
};

beforeEach(() => {
  env.DB = testDatabase();
  vi.spyOn(console, 'log').mockImplementation(() => undefined);
  vi.spyOn(console, 'error').mockImplementation(() => undefined);
});

export function call(
  method: string,
  path: string,
  {
    body,
    from = '10.0.0.1',
    origin,
    etag,
    token,
  }: { body?: unknown; from?: string; origin?: string; etag?: string; token?: string } = {},
) {
  const headers: Record<string, string> = { 'CF-Connecting-IP': from };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (etag) headers['If-None-Match'] = etag;
  if (origin) headers.Origin = origin;
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  return handle(
    new Request(`https://api.test${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body),
    }),
    env,
  );
}

/**
 * Publishes courses into the test database, as the exam loader does. A new course is
 * private, as in production; `open` makes every course public afterwards, as the courses
 * already on the site were made by their migration.
 */
export async function publish(
  docs: readonly CourseDoc[],
  version = 'v1',
  { open = true }: { open?: boolean } = {},
): Promise<void> {
  for (const { sql, values } of await publishStatements(docs, version, 1_000))
    await env.DB.prepare(sql)
      .bind(...values)
      .run();
  if (open) env.DB.raw.prepare("UPDATE courses SET access = 'public'").run();
}

/**
 * A signed-in account made straight in the database, as a finished sign-in leaves it: its
 * stored id, and the token the site would send. An admin when `ADMIN_USERS` names its code.
 */
export async function account(sub = 'student'): Promise<{ user: string; token: string }> {
  const pepper = env.ACCOUNT_PEPPER ?? '';
  const user = await hmac(pepper, `google:${sub}`);
  const token = `token-${sub}-0123456789abcdef`;
  const now = Date.now();
  env.DB.raw
    .prepare('INSERT OR IGNORE INTO users (id, created_at, last_seen_at) VALUES (?, ?, ?)')
    .run(user, now, now);
  env.DB.raw
    .prepare('INSERT INTO sessions (token_hash, user, created_at, expires_at) VALUES (?, ?, ?, ?)')
    .run(await hmac(pepper, token), user, now, now + 60_000);
  return { user, token };
}
