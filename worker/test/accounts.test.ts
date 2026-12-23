import { afterEach, describe, expect, it, vi } from 'vitest';
import { SIGN_IN_CODE } from '../../shared/account';
import { hmac, sha256 } from '../../shared/hash';
import { CODE_MS } from '../src/session';
import { call, env } from './client';

const count = (table: string): number =>
  Number(env.DB.raw.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get()?.n);

const b64 = (value: unknown) => Buffer.from(JSON.stringify(value)).toString('base64url');
const idToken = (claims: Record<string, unknown>) =>
  `${b64({ alg: 'RS256' })}.${b64({
    iss: 'https://accounts.google.com',
    aud: env.GOOGLE_CLIENT_ID,
    exp: Math.floor(Date.now() / 1000) + 600,
    sub: '1234567890',
    given_name: 'דנה',
    email: 'dana@example.com',
    ...claims,
  })}.sig`;

/** Google's token address, answering with an ID token of these claims. */
function google(claims: Record<string, unknown> = {}, status = 200) {
  const send = vi.fn<typeof fetch>(
    async () => new Response(JSON.stringify({ id_token: idToken(claims) }), { status }),
  );
  vi.stubGlobal('fetch', send);
  return send;
}
afterEach(() => vi.unstubAllGlobals());

const siteParams = (answer: Response) => {
  const to = answer.headers.get('Location') ?? '';
  expect(to.startsWith(`${env.SITE_URL}#/signed-in`)).toBe(true);
  return new URLSearchParams(to.split('?')[1] ?? '');
};

/** What the browser that signs in keeps, and the hash it starts with. */
const SECRET = 'a1'.repeat(32);
const start = async (back = '/') =>
  call('GET', `/auth/google?${new URLSearchParams({ back, device: await sha256(SECRET) })}`);

/** A whole sign-in, as the browser makes it: to Google and back. Returns the site's params. */
async function signIn(claims: Record<string, unknown> = {}, back = '/course/discrete') {
  const started = await start(back);
  expect(started.status).toBe(302);
  const to = new URL(started.headers.get('Location') ?? '');
  const send = google({ nonce: to.searchParams.get('nonce'), ...claims });
  const state = to.searchParams.get('state') ?? '';
  const answer = await call('GET', `/auth/google/callback?code=abc&state=${state}`);
  expect(answer.status).toBe(302);
  return { params: siteParams(answer), code: codeOf(answer), to, send };
}

/** The one-time code in the address a sign-in lands on, if it gave one. */
const codeOf = (answer: Response): string =>
  /#\/signed-in\/([^?]+)$/.exec(answer.headers.get('Location') ?? '')?.[1] ?? '';

const trade = (code: unknown, secret: unknown = SECRET) =>
  call('POST', '/auth/session', { body: { code, secret } });

/** A whole sign-in and the session it opens. */
async function session(claims: Record<string, unknown> = {}, back?: string) {
  const { code } = await signIn(claims, back);
  const answer = await trade(code);
  expect(answer.status).toBe(200);
  return (await answer.json()) as { token: string; name: string; back: string };
}

describe('signing in with Google', () => {
  it('sends the student to Google with PKCE, asking only for a name', async () => {
    const { to } = await signIn();
    expect(to.origin + to.pathname).toBe('https://accounts.google.com/o/oauth2/v2/auth');
    expect(to.searchParams.get('scope')).toBe('openid profile');
    expect(to.searchParams.get('code_challenge_method')).toBe('S256');
    expect(to.searchParams.get('redirect_uri')).toBe('https://api.test/auth/google/callback');
  });

  it('comes back with a code alone, which opens the session, and keeps no name or email', async () => {
    const { params, code, send } = await signIn();
    expect(code).toMatch(SIGN_IN_CODE);
    expect([...params.keys()]).toEqual([]);
    const kept = JSON.stringify(env.DB.raw.prepare('SELECT * FROM sign_in_codes').all());
    expect(kept).not.toMatch(/דנה|dana|1234567890/);
    expect(kept).not.toContain(code.split('.')[0]);
    const opened = (await (await trade(code)).json()) as { token: string };
    expect(opened).toEqual({
      token: expect.stringMatching(/^[\w-]{40,}$/),
      name: 'דנה',
      back: '/course/discrete',
    });
    const sent = String(send.mock.calls[0]?.[1]?.body);
    expect(sent).toContain('code_verifier=');
    expect(sent).toContain('client_secret=secret');
    const stored = JSON.stringify([
      env.DB.raw.prepare('SELECT * FROM users').all(),
      env.DB.raw.prepare('SELECT * FROM sessions').all(),
    ]);
    expect(stored).not.toMatch(/דנה|dana|1234567890/);
    expect(stored).not.toContain(opened.token);
  });

  it('takes a code once, within two minutes, and never one it did not give', async () => {
    const { code } = await signIn();
    expect((await trade(code)).status).toBe(200);
    expect((await trade(code)).status).toBe(401);
    const { code: late } = await signIn();
    env.DB.raw.prepare('UPDATE sign_in_codes SET created_at = ?').run(Date.now() - CODE_MS - 1);
    expect((await trade(late)).status).toBe(401);
    expect((await trade(`${'x'.repeat(43)}.${'y'.repeat(30)}`)).status).toBe(401);
    for (const bad of [undefined, 7, '', 'short', `${late}!`])
      expect((await trade(bad)).status).toBe(400);
    expect(count('sessions')).toBe(1);
  });

  it('opens a session only in the browser that began the sign-in', async () => {
    const { code } = await signIn();
    expect((await trade(code, 'b2'.repeat(32))).status).toBe(401);
    expect((await trade(code, undefined)).status).toBe(200);
    for (const bad of [null, '', 'short']) expect((await trade(code, bad)).status).toBe(400);
    const started = await call('GET', '/auth/google?back=/');
    expect(siteParams(started).get('error')).toBe('expired');
    expect(count('sign_ins')).toBe(0);
  });

  it('shows no name when the name sealed in the code was changed', async () => {
    const [mine] = (await signIn()).code.split('.');
    const [, other] = (await signIn({ given_name: 'נועם' })).code.split('.');
    expect(await (await trade(`${mine}.${other}`)).json()).toMatchObject({ name: '' });
  });

  it('refuses too many tries from one address', async () => {
    const code = `${'x'.repeat(43)}.${'y'.repeat(30)}`;
    for (let i = 0; i < 60; i++) await trade(code);
    expect((await trade(code)).status).toBe(429);
  });

  it('gives the same account to the same Google id, and another to another', async () => {
    await signIn();
    await signIn();
    await signIn({ sub: '999' });
    expect(env.DB.raw.prepare('SELECT COUNT(*) AS n FROM users').get()).toEqual({ n: 2 });
  });

  it('refuses a state it did not give, or one used already', async () => {
    const started = await start();
    const asked = new URL(started.headers.get('Location') ?? '').searchParams;
    const state = asked.get('state');
    google({ nonce: asked.get('nonce') });
    expect(
      siteParams(await call('GET', '/auth/google/callback?code=a&state=forged')).get('error'),
    ).toBe('expired');
    expect(codeOf(await call('GET', `/auth/google/callback?code=a&state=${state}`))).toMatch(
      SIGN_IN_CODE,
    );
    expect(
      siteParams(await call('GET', `/auth/google/callback?code=a&state=${state}`)).get('error'),
    ).toBe('expired');
  });

  it.each([
    ['another audience', { aud: 'someone-else' }],
    ['another issuer', { iss: 'https://evil.example' }],
    ['an expired token', { exp: 1 }],
    ['a token of another sign-in', { nonce: 'other' }],
    ['no id', { sub: '' }],
  ])('refuses %s', async (_name, claims) => {
    const { params, code } = await signIn(claims);
    expect(params.get('error')).toBe('failed');
    expect(code).toBe('');
  });

  it('goes back to the site when the student cancels at Google', async () => {
    const started = await start('/course/infi2');
    const state = new URL(started.headers.get('Location') ?? '').searchParams.get('state');
    const params = siteParams(
      await call('GET', `/auth/google/callback?error=access_denied&state=${state}`),
    );
    expect(params.get('error')).toBe('cancelled');
    expect(params.get('back')).toBe('/course/infi2');
  });

  it('lands only on a path of the site', async () => {
    expect((await session({}, '//evil.example')).back).toBe('/');
  });

  it('is off, and says so, without the secret key', async () => {
    const pepper = env.ACCOUNT_PEPPER;
    env.ACCOUNT_PEPPER = 'too-short';
    try {
      expect(siteParams(await start()).get('error')).toBe('unavailable');
      expect(count('sign_ins')).toBe(0);
    } finally {
      env.ACCOUNT_PEPPER = pepper;
    }
  });

  it('is off, and says so, until the Google client is set', async () => {
    const secret = env.GOOGLE_CLIENT_SECRET;
    env.GOOGLE_CLIENT_SECRET = '';
    try {
      expect(siteParams(await start()).get('error')).toBe('unavailable');
    } finally {
      env.GOOGLE_CLIENT_SECRET = secret;
    }
  });
});

describe("an account's progress", () => {
  const token = async (claims: Record<string, unknown> = {}) => (await session(claims)).token;

  it('refuses every call without a valid session', async () => {
    for (const [method, body] of [
      ['GET', undefined],
      ['POST', { changes: { progress_80181: '[]' } }],
      ['DELETE', undefined],
    ] as const) {
      expect((await call(method, '/me/data', { body })).status).toBe(401);
      expect((await call(method, '/me/data', { body, token: 'x'.repeat(43) })).status).toBe(401);
    }
    expect((await call('DELETE', '/me')).status).toBe(401);
    expect((await call('DELETE', '/me', { token: 'x'.repeat(43) })).status).toBe(401);
  });

  it('keeps what is sent, changes and removes it, and gives it back whole', async () => {
    const t = await token();
    const set = { progress_80181: '["a__1"]', 'yearFrom:80181': '2015', plan_80181: '{}' };
    expect((await call('POST', '/me/data', { token: t, body: { changes: set } })).status).toBe(204);
    const change = { progress_80181: '["a__1","a__2"]', plan_80181: null };
    expect((await call('POST', '/me/data', { token: t, body: { changes: change } })).status).toBe(
      204,
    );
    expect(await (await call('GET', '/me/data', { token: t })).json()).toEqual({
      data: { progress_80181: '["a__1","a__2"]', 'yearFrom:80181': '2015' },
    });
  });

  it("keeps each account's own, and a second sign-in sees the first one's", async () => {
    const first = await token();
    await call('POST', '/me/data', { token: first, body: { changes: { labels_1: '{}' } } });
    const other = await token({ sub: '999' });
    expect(await (await call('GET', '/me/data', { token: other })).json()).toEqual({ data: {} });
    const again = await token();
    expect(await (await call('GET', '/me/data', { token: again })).json()).toEqual({
      data: { labels_1: '{}' },
    });
  });

  it.each([
    ['a name it does not keep', { theme: 'dark' }],
    ['a name with a prefix', { 'pastpaper:progress_1': '[]' }],
    ['a value that is not text', { progress_1: 5 }],
    ['a value too long', { progress_1: 'x'.repeat(100_001) }],
    ['no change at all', {}],
  ])('refuses %s', async (_name, changes) => {
    const t = await token();
    expect((await call('POST', '/me/data', { token: t, body: { changes } })).status).toBe(400);
  });

  it('refuses more than an account may keep', async () => {
    const t = await token();
    const big = 'x'.repeat(100_000);
    for (let i = 0; i < 19; i++)
      await call('POST', '/me/data', { token: t, body: { changes: { [`progress_${i}`]: big } } });
    const over = await call('POST', '/me/data', {
      token: t,
      body: { changes: { progress_a: big, progress_b: big } },
    });
    expect(over.status).toBe(413);
  });

  it('erases the progress on request, on every device, and the account stays', async () => {
    const t = await token();
    const onPhone = await token();
    await call('POST', '/me/data', { token: t, body: { changes: { progress_1: '[]' } } });
    expect((await call('DELETE', '/me/data', { token: t })).status).toBe(204);
    expect(await (await call('GET', '/me/data', { token: onPhone })).json()).toEqual({ data: {} });
    expect([count('users'), count('sessions')]).toEqual([1, 2]);
  });

  it('still signs out under the old name, for pages open from before', async () => {
    const t = await token();
    expect((await call('POST', '/auth/signout', { token: t })).status).toBe(204);
    expect(count('sessions')).toBe(0);
  });

  it('a signed-out session reads nothing, and the account stays', async () => {
    const t = await token();
    expect((await call('DELETE', '/auth/session', { token: t })).status).toBe(204);
    expect((await call('GET', '/me/data', { token: t })).status).toBe(401);
    expect(count('users')).toBe(1);
  });

  it('deletes the account, its progress and every session of it, and only it', async () => {
    const t = await token();
    const onPhone = await token();
    const other = await token({ sub: '999' });
    await call('POST', '/me/data', { token: t, body: { changes: { progress_1: '[]' } } });
    await call('POST', '/me/data', { token: other, body: { changes: { progress_2: '[]' } } });
    expect((await call('DELETE', '/me', { token: t })).status).toBe(204);
    expect((await call('GET', '/me/data', { token: onPhone })).status).toBe(401);
    expect([count('users'), count('sessions'), count('user_data')]).toEqual([1, 1, 1]);
    expect(await (await call('GET', '/me/data', { token: other })).json()).toEqual({
      data: { progress_2: '[]' },
    });
    // Signing in again is a new, empty account.
    expect(await (await call('GET', '/me/data', { token: await token() })).json()).toEqual({
      data: {},
    });
  });

  it('marks the account as seen on every signed-in call', async () => {
    const t = await token();
    env.DB.raw.prepare('UPDATE users SET last_seen_at = 5').run();
    await call('GET', '/me/data', { token: t });
    const seen = env.DB.raw.prepare('SELECT last_seen_at AS at FROM users').get();
    expect(Number(seen?.at)).toBeGreaterThan(Date.now() - 60_000);
  });

  it('keeps the Google id and the token only as HMACs under the secret key', async () => {
    const { token } = await session();
    const pepper = env.ACCOUNT_PEPPER ?? '';
    const user = env.DB.raw.prepare('SELECT id FROM users').get();
    const row = env.DB.raw.prepare('SELECT token_hash AS hash FROM sessions').get();
    expect(user?.id).toBe(await hmac(pepper, 'google:1234567890'));
    expect(user?.id).not.toBe(await sha256('google:1234567890'));
    expect(row?.hash).toBe(await hmac(pepper, token));
  });

  it('lets the site send its token across origins', async () => {
    const pre = await call('OPTIONS', '/me/data', { origin: 'https://matan0810.github.io' });
    expect(pre.headers.get('Access-Control-Allow-Headers')).toContain('Authorization');
    // A course is asked for again by its tag (src/api/courses.ts).
    expect(pre.headers.get('Access-Control-Allow-Headers')).toContain('If-None-Match');
    expect(pre.headers.get('Access-Control-Expose-Headers')).toBe('ETag');
    expect(pre.headers.get('Access-Control-Allow-Methods')).toContain('DELETE');
  });
});
