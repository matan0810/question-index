import { beforeEach, vi } from 'vitest';
import { handle } from '../src/app';
import type { Env } from '../src/env';
import { testDatabase } from './sqlite';

/** The Worker as the tests call it: a fresh database for every test, quiet logs. */
export const env: Env & { DB: ReturnType<typeof testDatabase> } = {
  ALLOWED_ORIGINS: 'https://matan0810.github.io',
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
  { body, from = '10.0.0.1', origin }: { body?: unknown; from?: string; origin?: string } = {},
) {
  const headers: Record<string, string> = { 'CF-Connecting-IP': from };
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
