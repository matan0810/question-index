import { beforeEach, describe, expect, it } from 'vitest';
import { accountCode } from '../../shared/access';
import { parseAdminOverview } from '../../shared/admin';
import { USES_PER_DAY, USES_PER_HOUR, dayOfUse } from '../../shared/usage';
import { COURSE_DOCS } from '../../src/test/courses';
import { listUses } from '../src/uses';
import { account, call, env, publish } from './client';

const COURSE = COURSE_DOCS[0]?.id ?? '';
const send = (uses: unknown, from?: string) => call('POST', '/uses', { body: { uses }, from });

describe('counting use', () => {
  beforeEach(() => publish(COURSE_DOCS));

  it('adds each device to the sums, and the admin reads them', async () => {
    expect((await send(['visit', `${COURSE}/open`])).status).toBe(201);
    await send(['visit', 'account'], '10.0.0.2');
    const me = await account('owner');
    env.ADMIN_USERS = accountCode(me.user);
    const answer = await call('GET', '/admin', { token: me.token });
    expect(parseAdminOverview(await answer.json()).uses).toEqual([
      { event: 'account', week: 1, month: 1 },
      { event: `${COURSE}/open`, week: 1, month: 1 },
      { event: 'visit', week: 2, month: 2 },
    ]);
  });

  it('sums the last seven days and the last thirty, today in both', async () => {
    const now = Date.UTC(2026, 11, 23, 12);
    const add = (daysAgo: number, devices: number) =>
      env.DB.raw
        .prepare("INSERT INTO uses VALUES (?, 'visit', ?)")
        .run(dayOfUse(now - daysAgo * 86_400_000), devices);
    add(0, 1);
    add(6, 10);
    add(7, 100);
    add(29, 1000);
    add(30, 10_000);
    expect(await listUses(env, now)).toEqual([{ event: 'visit', week: 11, month: 1111 }]);
  });

  it('keeps nothing of who sent it, and counts no course that does not exist', async () => {
    await send(['visit', 'nosuch/open'], '203.0.113.7');
    const rows = env.DB.raw.prepare('SELECT event, devices FROM uses').all();
    expect(JSON.stringify(rows)).toBe('[{"event":"visit","devices":1}]');
  });

  it('refuses anything that is not a use, and a flood', async () => {
    expect((await send(['x'])).status).toBe(400);
    env.DB.raw.exec('UPDATE counters SET count = 100000');
    expect((await send(['visit'])).status).toBe(429);
    expect(USES_PER_HOUR).toBeLessThan(USES_PER_DAY);
  });
});
