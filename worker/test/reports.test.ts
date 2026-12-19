import { beforeEach, describe, expect, it } from 'vitest';
import { COURSE_DOCS, COURSE_REGISTRY } from '../../src/test/courses';
import { questionKey } from '../../src/utils/keys';
import { REPORTS_PER_HOUR, REPORT_TEXT_MAX } from '../../shared/report';
import { hmac, sha256 } from '../../shared/hash';
import { call, env, publish } from './client';

// Reports name questions of the published courses.
beforeEach(() => publish(COURSE_DOCS));

const course = COURSE_REGISTRY.discrete;
const exam = course?.EXAMS[0];
const first = exam?.questions[0];
if (!course || !exam || !first) throw new Error('no discrete question');
const good = {
  course: 'discrete',
  question: questionKey(exam, first),
  kind: 'wording',
  text: 'חסר סוגר בסעיף ב',
};

const stored = () => env.DB.raw.prepare('SELECT course, question, kind, text FROM reports').all();

describe('the Worker', () => {
  it('answers on its health address', async () => {
    const answer = await call('GET', '/health');
    expect(answer.status).toBe(200);
    expect(await answer.json()).toEqual({ ok: true, service: 'pastpaper-api' });
  });

  it('refuses any other address or method', async () => {
    expect((await call('GET', '/groups')).status).toBe(404);
    expect((await call('GET', '/reports')).status).toBe(405);
    expect((await call('DELETE', '/reports')).status).toBe(405);
  });

  it('allows the site, and no other origin', async () => {
    const mine = await call('OPTIONS', '/reports', { origin: 'https://matan0810.github.io' });
    expect(mine.headers.get('Access-Control-Allow-Origin')).toBe('https://matan0810.github.io');
    const other = await call('OPTIONS', '/reports', { origin: 'https://evil.example' });
    expect(other.headers.get('Access-Control-Allow-Origin')).toBeNull();
  });
});

describe('reports', () => {
  it('keeps a report of a real question', async () => {
    expect((await call('POST', '/reports', { body: good })).status).toBe(201);
    expect(stored()).toEqual([good]);
  });

  it('keeps a message, which names a course and no question', async () => {
    const body = {
      course: good.course,
      question: '',
      kind: 'message',
      text: 'המרצה שלי לא ברשימה',
    };
    expect((await call('POST', '/reports', { body })).status).toBe(201);
    expect(stored()).toEqual([body]);
  });

  it('keeps it clean of hidden characters', async () => {
    const body = { ...good, text: ' a‮b\u0000c\n\n\n\nd ' };
    expect((await call('POST', '/reports', { body })).status).toBe(201);
    expect(stored()).toEqual([{ ...good, text: 'abc\n\nd' }]);
  });

  it.each([
    ['an unknown course', { ...good, course: 'nope' }],
    ['an unknown question', { ...good, question: 'nope__1' }],
    ['a question of another course', { ...good, course: 'algebra2' }],
    ['an unknown kind', { ...good, kind: 'rude' }],
    ['an unknown field', { ...good, name: 'x' }],
    ['text too long', { ...good, text: 'א'.repeat(REPORT_TEXT_MAX + 1) }],
    ['"other" with no words', { ...good, kind: 'other', text: '  ' }],
    ['no question for a question kind', { ...good, question: '' }],
    ['a question with a message', { ...good, kind: 'message', text: 'x' }],
    ['a message with no words', { ...good, question: '', kind: 'message', text: '' }],
    [
      'a message about an unknown course',
      { course: 'nope', question: '', kind: 'message', text: 'x' },
    ],
    ['text that is not text', { ...good, text: 5 }],
    ['not an object', [good]],
  ])('refuses %s', async (_, body) => {
    expect((await call('POST', '/reports', { body })).status).toBe(400);
    expect(stored()).toEqual([]);
  });

  it('refuses what is not JSON, and a body too big', async () => {
    expect((await call('POST', '/reports', { body: '{' })).status).toBe(400);
    const big = { ...good, text: 'x'.repeat(5000) };
    expect((await call('POST', '/reports', { body: big })).status).toBe(413);
  });

  it('limits one address an hour, not another', async () => {
    for (let i = 0; i < REPORTS_PER_HOUR; i++)
      expect((await call('POST', '/reports', { body: good })).status).toBe(201);
    const over = await call('POST', '/reports', { body: good });
    expect(over.status).toBe(429);
    expect(Number(over.headers.get('Retry-After'))).toBeGreaterThan(0);
    expect((await call('POST', '/reports', { body: good, from: '10.0.0.2' })).status).toBe(201);
  });

  it('keeps no address, nor its bare SHA-256: only an HMAC under the secret key', async () => {
    await call('POST', '/reports', { body: good, from: '203.0.113.7' });
    const keys = JSON.stringify(env.DB.raw.prepare('SELECT key FROM counters').all());
    expect(keys).not.toContain('203.0.113.7');
    expect(keys).not.toContain(await sha256('203.0.113.7'));
    expect(keys).toContain(await hmac(env.ACCOUNT_PEPPER ?? '', '203.0.113.7'));
  });

  it('takes no report without the secret key, rather than hash an address weakly', async () => {
    const pepper = env.ACCOUNT_PEPPER;
    env.ACCOUNT_PEPPER = undefined;
    try {
      expect((await call('POST', '/reports', { body: good })).status).toBe(503);
      expect(env.DB.raw.prepare('SELECT COUNT(*) AS n FROM counters').get()).toEqual({ n: 0 });
    } finally {
      env.ACCOUNT_PEPPER = pepper;
    }
  });
});
