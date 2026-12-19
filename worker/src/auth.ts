import { displayName, SIGN_IN_BACK as BACK } from '../../shared/account';
import type { Env } from './env';
import { HttpError } from './http';
import { hasPepper, keyed } from './pepper';
import { address, hit } from './rate';
import { first } from './sql';

// Sign-in with Google (SERVER.md, "Accounts"): the authorization-code flow with PKCE, run
// by the Worker, so the site loads nothing of Google's. The Worker keeps no name and no
// email: a user is the HMAC of Google's id for them under the Worker's secret key, and the
// first name goes back to the site in the address, for the device alone.

const GOOGLE_AUTH = 'https://accounts.google.com/o/oauth2/v2/auth';
const GOOGLE_TOKEN = 'https://oauth2.googleapis.com/token';
const GOOGLE_ISSUERS = ['https://accounts.google.com', 'accounts.google.com'];
export const SIGN_IN_MS = 10 * 60 * 1000;
const SESSION_MS = 365 * 24 * 60 * 60 * 1000;

const base64url = (bytes: Uint8Array): string =>
  btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

const randomToken = (): string => base64url(crypto.getRandomValues(new Uint8Array(32)));

async function challenge(verifier: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
  return base64url(new Uint8Array(digest));
}

function redirect(to: string): Response {
  return new Response(null, {
    status: 302,
    headers: { Location: to, 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' },
  });
}

/** The site's address for a hash path, with a query of its own. */
function toSite(env: Env, path: string, params: Record<string, string> = {}): string {
  const query = new URLSearchParams(params).toString();
  return `${env.SITE_URL}#${path}${query ? `${path.includes('?') ? '&' : '?'}${query}` : ''}`;
}

const callbackUrl = (request: Request): string =>
  `${new URL(request.url).origin}/auth/google/callback`;

/** GET /auth/google?back=<path>: off to Google, to come back to `back` on the site. */
export async function startSignIn(request: Request, env: Env): Promise<Response> {
  const asked = new URL(request.url).searchParams.get('back') ?? '/';
  const back = BACK.test(asked) ? asked : '/';
  if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET || !hasPepper(env))
    return redirect(toSite(env, '/signed-in', { error: 'unavailable', back }));
  await hit(env, 'sign-in', address(request), 30, 60 * 60);
  const state = randomToken();
  const verifier = randomToken();
  const now = Date.now();
  await env.DB.prepare(
    'INSERT INTO sign_ins (state_hash, verifier, back, created_at) VALUES (?1, ?2, ?3, ?4)',
  )
    .bind(await keyed(env, state), verifier, back, now)
    .run();
  const query = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID,
    redirect_uri: callbackUrl(request),
    response_type: 'code',
    scope: 'openid profile',
    state,
    code_challenge: await challenge(verifier),
    code_challenge_method: 'S256',
    prompt: 'select_account',
  });
  return redirect(`${GOOGLE_AUTH}?${query}`);
}

/** The claims of Google's ID token that matter here, checked. */
function readIdToken(token: unknown, clientId: string, now: number) {
  const payload = typeof token === 'string' ? token.split('.')[1] : undefined;
  if (!payload) return undefined;
  let claims: unknown;
  try {
    const text = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    claims = JSON.parse(new TextDecoder().decode(Uint8Array.from(text, (c) => c.charCodeAt(0))));
  } catch {
    return undefined;
  }
  if (typeof claims !== 'object' || claims === null) return undefined;
  const get = (key: string): unknown => (key in claims ? Reflect.get(claims, key) : undefined);
  const sub = get('sub');
  const exp = get('exp');
  if (typeof sub !== 'string' || !sub || sub.length > 255) return undefined;
  if (!GOOGLE_ISSUERS.includes(String(get('iss'))) || get('aud') !== clientId) return undefined;
  if (typeof exp !== 'number' || exp * 1000 < now) return undefined;
  return { sub, name: displayName(get('given_name') ?? get('name')) };
}

/**
 * GET /auth/google/callback: Google's answer. The code is exchanged for an ID token straight
 * from Google over TLS, which OpenID Connect lets a server trust without checking its
 * signature; its issuer, audience and expiry are checked all the same.
 */
export async function finishSignIn(request: Request, env: Env): Promise<Response> {
  const params = new URL(request.url).searchParams;
  const state = params.get('state') ?? '';
  const now = Date.now();
  const started =
    state && hasPepper(env)
      ? await first(
          env.DB.prepare(
            'DELETE FROM sign_ins WHERE state_hash = ?1 AND created_at >= ?2 RETURNING verifier, back',
          ).bind(await keyed(env, state), now - SIGN_IN_MS),
        )
      : undefined;
  if (!started) return redirect(toSite(env, '/signed-in', { error: 'expired' }));
  const back = String(started.back);
  const code = params.get('code');
  if (!code || !env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET)
    return redirect(toSite(env, '/signed-in', { error: 'cancelled', back }));
  const answer = await fetch(GOOGLE_TOKEN, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: env.GOOGLE_CLIENT_ID,
      client_secret: env.GOOGLE_CLIENT_SECRET,
      redirect_uri: callbackUrl(request),
      grant_type: 'authorization_code',
      code_verifier: String(started.verifier),
    }),
  });
  const body: unknown = answer.ok ? await answer.json().catch(() => null) : null;
  const idToken =
    typeof body === 'object' && body !== null && 'id_token' in body ? body.id_token : undefined;
  const who = readIdToken(idToken, env.GOOGLE_CLIENT_ID, now);
  if (!who) return redirect(toSite(env, '/signed-in', { error: 'failed', back }));
  const user = await keyed(env, `google:${who.sub}`);
  const token = randomToken();
  await env.DB.batch([
    env.DB.prepare(
      `INSERT INTO users (id, created_at, last_seen_at) VALUES (?1, ?2, ?2)
       ON CONFLICT (id) DO UPDATE SET last_seen_at = ?2`,
    ).bind(user, now),
    env.DB.prepare(
      'INSERT INTO sessions (token_hash, user, created_at, expires_at) VALUES (?1, ?2, ?3, ?4)',
    ).bind(await keyed(env, token), user, now, now + SESSION_MS),
  ]);
  return redirect(toSite(env, '/signed-in', { token, name: who.name, back }));
}

const bearer = (request: Request): string | undefined =>
  /^Bearer ([\w-]{20,100})$/.exec(request.headers.get('Authorization') ?? '')?.[1];

/**
 * The user a request's session token names; a 401 without a valid one. The same statement
 * marks the account as seen now, which keeps it from the deletion of idle accounts.
 */
export async function userOf(request: Request, env: Env): Promise<string> {
  const token = bearer(request);
  const row =
    token && hasPepper(env)
      ? await first(
          env.DB.prepare(
            `UPDATE users SET last_seen_at = ?2 WHERE id = (
               SELECT user FROM sessions WHERE token_hash = ?1 AND expires_at > ?2
             ) RETURNING id`,
          ).bind(await keyed(env, token), Date.now()),
        )
      : undefined;
  if (typeof row?.id !== 'string') throw new HttpError(401, 'Not signed in');
  return row.id;
}

/**
 * The user of a request that may come from a guest: undefined without a session, or with one
 * that is no longer valid (the site learns of that from its own account calls).
 */
export async function maybeUserOf(request: Request, env: Env): Promise<string | undefined> {
  if (!bearer(request)) return undefined;
  try {
    return await userOf(request, env);
  } catch (error) {
    if (error instanceof HttpError && error.status === 401) return undefined;
    throw error;
  }
}

/** POST /auth/signout: the session ends; the account and its data stay. */
export async function signOut(request: Request, env: Env): Promise<Response> {
  const token = bearer(request);
  if (token && hasPepper(env))
    await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?1')
      .bind(await keyed(env, token))
      .run();
  return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
}
