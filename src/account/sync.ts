import { MAX_CHANGES, parseData, type DataChanges } from '../../shared/account';
import { ACCOUNT_CODE } from '../../shared/access';
import { isRecord } from '../../shared/check';
import { sha256 } from '../../shared/hash';
import { forgetCourses } from '../api/courses';
import { API_ORIGIN } from '../api/server';
import { onSaved, readSaved, readStored, rereadAll, writeStored } from '../hooks/storage';
import { accountName, SAVED, SAVED_PREFIX } from '../utils/savedKeys';
import { afterSend, mergeWithAccount } from './merge';
import { dropCopies } from './courseCopy';
import { parseAccount, readAccount, saveAccount } from './session';

// A signed-in student's progress lives in their account (DESIGN.md, "Account"). The device
// keeps a working copy, so the site opens at once and works offline: every save is sent on,
// and what the account holds is read back when the site opens and whenever it comes back to
// the screen. A send that fails waits, saved, for the next chance; the student is never told.

const ACCOUNT_EVENT = 'pastpaper-account';
const SEND_AFTER_MS = 1500;

/** Tells the page the account changed (signed in, out); the courses are asked for again. */
const announce = () => {
  forgetCourses();
  window.dispatchEvent(new Event(ACCOUNT_EVENT));
};
export function onAccount(listener: () => void): () => void {
  window.addEventListener(ACCOUNT_EVENT, listener);
  return () => window.removeEventListener(ACCOUNT_EVENT, listener);
}

const readPending = (): DataChanges =>
  readStored(readSaved(SAVED.pending), {}, (v) =>
    typeof v === 'object' && v !== null && !Array.isArray(v)
      ? Object.fromEntries(
          Object.entries(v).filter(
            (e): e is [string, string | null] =>
              accountName(SAVED_PREFIX + e[0]) !== undefined &&
              (e[1] === null || typeof e[1] === 'string'),
          ),
        )
      : undefined,
  );
const writePending = (changes: DataChanges) =>
  writeStored(SAVED.pending, Object.keys(changes).length ? changes : undefined);

/** What this device saved under the names an account keeps. */
function localData(): Record<string, string> {
  const data: Record<string, string> = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i) ?? '';
      const name = accountName(key);
      const value = name ? localStorage.getItem(key) : null;
      if (name && value !== null) data[name] = value;
    }
  } catch {
    // Storage blocked: nothing saved here.
  }
  return data;
}

/** Writes the account's text on the device, without sending it back. */
function writeLocal(changes: DataChanges): void {
  try {
    for (const [name, value] of Object.entries(changes))
      if (value === null) localStorage.removeItem(SAVED_PREFIX + name);
      else localStorage.setItem(SAVED_PREFIX + name, value);
  } catch {
    // Storage blocked: the page keeps what it has in memory.
  }
}

/** This device is no longer signed in, and keeps no course only the account could open. */
async function endSession(): Promise<void> {
  saveAccount(undefined);
  await dropCopies();
}

async function call(method: string, path: string, body?: unknown): Promise<Response | undefined> {
  const account = readAccount();
  if (!account) return undefined;
  const answer = await fetch(`${API_ORIGIN}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${account.token}`,
      ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
  }).catch(() => undefined);
  // The session ended elsewhere: this device is signed out, and keeps what it has.
  if (answer?.status === 401) {
    await endSession();
    announce();
  }
  return answer;
}

let sending: Promise<void> | undefined;

/** Sends what waits, a few names at a time. */
export function flush(): Promise<void> {
  sending ??= (async () => {
    for (;;) {
      const batch = Object.fromEntries(Object.entries(readPending()).slice(0, MAX_CHANGES));
      if (!Object.keys(batch).length) return;
      const answer = await call('POST', '/me/data', { changes: batch });
      if (answer?.status !== 204) return;
      writePending(afterSend(readPending(), batch));
    }
  })().finally(() => (sending = undefined));
  return sending;
}

let timer: ReturnType<typeof setTimeout> | undefined;
function noteSaved(key: string, text: string | null): void {
  const name = accountName(key);
  if (!name || !readAccount()) return;
  writePending({ ...readPending(), [name]: text });
  clearTimeout(timer);
  timer = setTimeout(() => void flush(), SEND_AFTER_MS);
}

/** The account's code and whether it is an admin, as the server says; kept with the session. */
async function readMe(): Promise<void> {
  const answer = await call('GET', '/me');
  const body: unknown = answer?.ok ? await answer.json().catch(() => null) : null;
  const account = readAccount();
  if (!account || !isRecord(body) || typeof body.code !== 'string' || !ACCOUNT_CODE.test(body.code))
    return;
  const admin = body.admin === true;
  if (account.code === body.code && Boolean(account.admin) === admin) return;
  saveAccount({
    token: account.token,
    name: account.name,
    code: body.code,
    ...(admin ? { admin } : {}),
  });
  announce();
}

/** Reads what the account holds and makes the device match it (`mergeWithAccount`). */
export async function pull(moving = false): Promise<void> {
  await readMe();
  const answer = await call('GET', '/me/data');
  const server = answer?.ok ? parseData(await answer.json().catch(() => null)) : undefined;
  if (!server) return;
  const { write, send } = mergeWithAccount(localData(), server, readPending(), moving);
  writeLocal(write);
  writePending(send);
  if (Object.keys(write).length) rereadAll();
  await flush();
}

/**
 * Back from Google with a one-time code: it is traded for the session, the account is this
 * device's, and its guest progress moves into it. Gives the page the student came from, or
 * undefined when the code did not work (used, late, or of a sign-in begun elsewhere): nothing changed, and they can sign in again.
 */
export async function signIn(code: string): Promise<string | undefined> {
  const secret = readStored(readSaved(SAVED.signIn), undefined, (v) =>
    typeof v === 'string' ? v : undefined,
  );
  if (!secret) return undefined;
  const body: unknown = await fetch(`${API_ORIGIN}/auth/session`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, secret }),
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
  })
    .then((answer) => (answer.ok ? answer.json() : undefined))
    .catch(() => undefined);
  const account = parseAccount(body);
  if (!account || !isRecord(body)) return undefined;
  writeStored(SAVED.signIn, undefined);
  saveAccount({ token: account.token, name: account.name });
  announce();
  await pull(true).catch(() => undefined);
  return typeof body.back === 'string' ? body.back : undefined;
}

/** Removes the account's progress from this device, and what waited to be sent. */
function clearDevice(): void {
  writeLocal(Object.fromEntries(Object.keys(localData()).map((name) => [name, null])));
  writePending({});
  rereadAll();
}

/**
 * Signs out: what waits is sent first, then the device keeps nothing of the account. False,
 * and still signed in, when what waits could not be sent: clearing the device then would lose
 * it (the owner, 2026-12-20).
 */
export async function signOut(): Promise<boolean> {
  await flush();
  // The session had ended elsewhere: signed out already, and the device keeps what it has.
  if (!readAccount()) return true;
  if (Object.keys(readPending()).length) return false;
  await call('DELETE', '/auth/session');
  await endSession();
  clearDevice();
  announce();
  return true;
}

/**
 * "מחיקת ההתקדמות שלי": signed in, from the account and so every device, and the account
 * stays; else from this browser. False when the account could not be reached: nothing was
 * erased.
 */
export async function eraseProgress(): Promise<boolean> {
  if (readAccount()) {
    const answer = await call('DELETE', '/me/data');
    if (answer?.status !== 204) return false;
  }
  clearDevice();
  return true;
}

/**
 * "מחיקת החשבון וההתקדמות שלי": the account, its progress and every session of it are deleted
 * on the server, then this device is signed out and cleared. False when the server could not
 * be reached: nothing was deleted.
 */
export async function deleteAccount(): Promise<boolean> {
  const answer = await call('DELETE', '/me');
  if (answer?.status !== 204) return false;
  await endSession();
  clearDevice();
  announce();
  return true;
}

/**
 * Everything the site keeps of this student, for "הורדת הנתונים שלי": signed in, read from
 * the account first, so the copy is the account's.
 */
export async function savedForExport(): Promise<Record<string, string>> {
  if (readAccount()) await pull();
  const saved: Record<string, string> = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i) ?? '';
      const value = key.startsWith(SAVED_PREFIX) ? localStorage.getItem(key) : null;
      if (value !== null) saved[key.slice(SAVED_PREFIX.length)] = value;
    }
  } catch {
    // Storage blocked: nothing saved here.
  }
  return saved;
}

/** The link of a sign-in button: the site's own step on the way to Google (pages/SignIn.tsx). */
export const signInPath = (back: string): string => `/sign-in?back=${encodeURIComponent(back)}`;

/**
 * The address that signs in with Google and comes back to `back` (a hash path). It carries the
 * hash of a secret kept in this browser, which `signIn` must show: a link with someone else's
 * code opens nothing here.
 */
export async function startSignIn(back: string): Promise<string> {
  const secret = [...crypto.getRandomValues(new Uint8Array(32))]
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  writeStored(SAVED.signIn, secret);
  const query = new URLSearchParams({ back, device: await sha256(secret) });
  return `${API_ORIGIN}/auth/google?${query}`;
}

/** Starts syncing: on every save, on opening, and whenever the site comes back to view. */
export function startSync(): void {
  onSaved(noteSaved);
  // Signed out some other way (the browser's storage cleared): no copy outlives the session.
  if (!readAccount()) void dropCopies();
  const refresh = () => {
    if (readAccount() && document.visibilityState === 'visible') void pull();
  };
  refresh();
  window.addEventListener('online', refresh);
  document.addEventListener('visibilitychange', refresh);
}
