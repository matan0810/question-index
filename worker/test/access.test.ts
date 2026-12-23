import { beforeEach, describe, expect, it } from 'vitest';
import { accountCode, type Access, type WordingAccess } from '../../shared/access';
import { parseAdminOverview } from '../../shared/admin';
import { hasWording, parseCourseList, publicDoc, withoutWording } from '../../shared/courseDoc';
import { COURSE_DOCS } from '../../src/test/courses';
import { cleanUp } from '../src/cleanup';
import { account, call, env, publish } from './client';

const [doc] = COURSE_DOCS.filter(hasWording);
if (!doc) throw new Error('a course with wording');
const ID = doc.id;

const set = (access: Access, wording: WordingAccess = 'full') =>
  env.DB.raw
    .prepare('UPDATE courses SET access = ?, wording = ? WHERE id = ?')
    .run(access, wording, ID);
const grant = (user: string) =>
  env.DB.raw
    .prepare('INSERT INTO course_grants (user, course, created_at) VALUES (?, ?, 1)')
    .run(user, ID);
const count = (sql: string) => Number(env.DB.raw.prepare(sql).get()?.n);

beforeEach(async () => {
  await publish(COURSE_DOCS);
  env.ADMIN_USERS = '';
});

describe('who may open a course', () => {
  it('opens a new course to signed-in students only', async () => {
    env.DB.raw.prepare('DELETE FROM courses').run();
    await publish(COURSE_DOCS, 'v2', { open: false });
    const list = parseCourseList(await (await call('GET', '/courses')).json());
    expect(list.every((c) => c.lock === 'sign-in')).toBe(true);
    expect((await call('GET', `/courses/${ID}`)).status).toBe(401);
    const { token } = await account();
    expect((await call('GET', `/courses/${ID}`, { token })).status).toBe(200);
  });

  it('keeps the settings when the course is published again', async () => {
    set('invited', 'summary');
    await publish(COURSE_DOCS, 'v2', { open: false });
    const row = env.DB.raw.prepare('SELECT access, wording FROM courses WHERE id = ?').get(ID);
    expect(row).toEqual({ access: 'invited', wording: 'summary' });
  });

  const table: [Access, string, number][] = [
    ['public', 'guest', 200],
    ['public', 'student', 200],
    ['signed-in', 'guest', 401],
    ['signed-in', 'student', 200],
    ['invited', 'guest', 401],
    ['invited', 'student', 403],
    ['invited', 'granted', 200],
    ['invited', 'admin', 200],
    ['closed', 'guest', 404],
    ['closed', 'granted', 404],
    ['closed', 'admin', 200],
  ];
  it.each(table)('%s, asked by a %s: %i', async (access, who, status) => {
    set(access);
    const { user, token } = await account(who);
    if (who === 'granted') grant(user);
    if (who === 'admin') env.ADMIN_USERS = `other-code, ${accountCode(user)}`;
    const answer = await call('GET', `/courses/${ID}`, who === 'guest' ? {} : { token });
    expect(answer.status).toBe(status);
    const body = await answer.text();
    if (status !== 200) expect(body).not.toContain(doc.exams[0]?.questions[0]?.id ?? '§');
    if (access !== 'public') expect(answer.headers.get('Cache-Control')).toContain('no-store');
    if (status === 401 || status === 403 || (status === 200 && access !== 'public')) {
      expect(answer.headers.get('Cache-Control')).toBe('private, no-store');
      expect(answer.headers.get('Vary')).toBe('Authorization');
    }
  });

  it('lists a locked course by its name only, and a closed one not at all', async () => {
    set('invited');
    const other = COURSE_DOCS.find((d) => d.id !== ID);
    if (!other) throw new Error('two courses');
    env.DB.raw.prepare("UPDATE courses SET access = 'closed' WHERE id = ?").run(other.id);
    const answer = await call('GET', '/courses');
    expect(answer.headers.get('Cache-Control')).toBe('private, no-store');
    const list = parseCourseList(await answer.json());
    expect(list.map((c) => c.id)).not.toContain(other.id);
    expect(list.find((c) => c.id === ID)).toEqual({
      id: ID,
      course: doc.course,
      color: doc.chapters[0]?.color,
      lock: 'sign-in',
    });
    const { token } = await account();
    const signed = parseCourseList(await (await call('GET', '/courses', { token })).json());
    expect(signed.find((c) => c.id === ID)?.lock).toBe('grant');
  });

  it('treats a session that is no longer valid as a guest', async () => {
    const answer = await call('GET', '/courses', { token: 'not-a-session-0123456789' });
    expect(answer.status).toBe(200);
    expect(
      (await call('GET', `/courses/${ID}`, { token: 'not-a-session-0123456789' })).status,
    ).toBe(200);
  });

  it('checks access before answering an unchanged copy with 304', async () => {
    const etag = (await call('GET', `/courses/${ID}`)).headers.get('ETag') ?? '';
    set('invited');
    expect((await call('GET', `/courses/${ID}`, { etag })).status).toBe(401);
  });
});

describe('the papers own wording', () => {
  const served = async (token?: string) =>
    JSON.parse(await (await call('GET', `/courses/${ID}`, token ? { token } : {})).text());

  it('is served whole when the course allows it', async () => {
    expect(await served()).toEqual(publicDoc(doc));
  });

  it('is never served for a summary-only course, not even signed in', async () => {
    set('public', 'summary');
    const { token } = await account();
    for (const got of [await served(), await served(token)]) {
      expect(got).toEqual(withoutWording(publicDoc(doc)));
      expect(JSON.stringify(got)).not.toContain('"wording"');
    }
  });

  it('is served to signed-in students only when set so', async () => {
    set('public', 'signed-in');
    const { token } = await account();
    expect(JSON.stringify(await served())).not.toContain('"wording"');
    expect(await served(token)).toEqual(publicDoc(doc));
  });

  it('is withheld, not served, when the course was published before its summary copy', async () => {
    set('public', 'summary');
    env.DB.raw.prepare('UPDATE courses SET summary_pieces = NULL WHERE id = ?').run(ID);
    expect((await call('GET', `/courses/${ID}`)).status).toBe(503);
  });
});

describe('the account code', () => {
  it('is shown to the student, with whether they are an admin', async () => {
    const { user, token } = await account();
    expect(await (await call('GET', '/me', { token })).json()).toEqual({
      code: accountCode(user),
      admin: false,
    });
    expect(accountCode(user)).toMatch(/^[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}$/);
    expect((await call('GET', '/me')).status).toBe(401);
  });
});

describe('the admin routes', () => {
  const routes: [string, string, unknown?][] = [
    ['GET', '/admin'],
    ['POST', `/admin/courses/${ID}`, { access: 'public' }],
    ['POST', '/admin/grants', { course: ID, code: '0000-0000-0000' }],
    ['DELETE', '/admin/grants', { course: ID, code: '0000-0000-0000' }],
    ['POST', '/admin/reports/1', { handled: true }],
    ['DELETE', '/admin/reports/1'],
    ['DELETE', '/admin/errors/1'],
  ];

  it.each(routes)('%s %s refuses a guest and anyone but an admin', async (method, path, body) => {
    expect((await call(method, path, { body })).status).toBe(401);
    const { token } = await account();
    env.ADMIN_USERS = '';
    expect((await call(method, path, { body, token })).status).toBe(403);
    env.ADMIN_USERS = '0000-0000-0000';
    expect((await call(method, path, { body, token })).status).toBe(403);
  });

  async function admin() {
    const me = await account('owner');
    env.ADMIN_USERS = accountCode(me.user);
    return me.token;
  }

  it('changes a course settings, each only to a value of its list', async () => {
    const token = await admin();
    const to = (body: unknown) => call('POST', `/admin/courses/${ID}`, { body, token });
    expect((await to({ access: 'signed-in', wording: 'summary' })).status).toBe(204);
    expect(env.DB.raw.prepare('SELECT access, wording FROM courses WHERE id = ?').get(ID)).toEqual({
      access: 'signed-in',
      wording: 'summary',
    });
    for (const bad of [{ access: 'all' }, { wording: 1 }, { other: 1 }, [], 'x'])
      expect((await to(bad)).status, JSON.stringify(bad)).toBe(400);
    expect((await call('POST', '/admin/courses/nope', { body: {}, token })).status).toBe(404);
  });

  it('lets an account into a course by its code, and takes it back', async () => {
    const token = await admin();
    set('invited');
    const student = await account('student');
    const code = accountCode(student.user).toUpperCase().replaceAll('-', ' ');
    const body = { course: ID, code };
    expect((await call('POST', '/admin/grants', { body, token })).status).toBe(204);
    expect((await call('POST', '/admin/grants', { body, token })).status).toBe(204);
    expect((await call('GET', `/courses/${ID}`, { token: student.token })).status).toBe(200);
    const overview = parseAdminOverview(await (await call('GET', '/admin', { token })).json());
    expect(overview.courses.find((c) => c.id === ID)?.grants).toEqual([accountCode(student.user)]);
    expect((await call('DELETE', '/admin/grants', { body, token })).status).toBe(204);
    expect((await call('GET', `/courses/${ID}`, { token: student.token })).status).toBe(403);
    const unknown = { course: ID, code: 'ffff-ffff-ffff' };
    expect((await call('POST', '/admin/grants', { body: unknown, token })).status).toBe(404);
    for (const bad of [{ course: ID, code: 'x' }, { course: 'nope', code }, { code }])
      expect((await call('POST', '/admin/grants', { body: bad, token })).status).not.toBe(204);
  });

  it('lists the reports, marks them handled and deletes them; counts only', async () => {
    const token = await admin();
    await account('student');
    const question = env.DB.raw
      .prepare('SELECT key FROM question_keys WHERE course = ? LIMIT 1')
      .get(ID)?.key;
    const sent = await call('POST', '/reports', {
      body: { course: ID, question, kind: 'other', text: 'טעות בניסוח' },
    });
    expect(sent.status).toBe(201);
    const read = async () =>
      parseAdminOverview(await (await call('GET', '/admin', { token })).json());
    const first = await read();
    expect(first.counts).toEqual({ accounts: 2, active: 2, waiting: 1 });
    const [report] = first.reports;
    expect(report).toMatchObject({ course: ID, text: 'טעות בניסוח', handled: false });
    const at = `/admin/reports/${report?.id}`;
    expect((await call('POST', at, { body: { handled: true }, token })).status).toBe(204);
    expect((await read()).counts.waiting).toBe(0);
    expect((await call('POST', at, { body: { handled: 'yes' }, token })).status).toBe(400);
    expect((await call('DELETE', at, { token })).status).toBe(204);
    expect((await read()).reports).toEqual([]);
    expect(
      (await call('POST', '/admin/reports/999', { body: { handled: true }, token })).status,
    ).toBe(404);
  });
});

describe('the grants', () => {
  it('go with the account, and with a course no longer published', async () => {
    set('invited');
    const one = await account('one');
    const two = await account('two');
    grant(one.user);
    grant(two.user);
    expect((await call('DELETE', '/me', { token: one.token })).status).toBe(204);
    expect(count('SELECT COUNT(*) AS n FROM course_grants')).toBe(1);
    env.DB.raw.prepare('DELETE FROM courses WHERE id = ?').run(ID);
    await cleanUp(env.DB);
    expect(count('SELECT COUNT(*) AS n FROM course_grants')).toBe(0);
  });
});
