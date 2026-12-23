import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SIGN_IN_SECRET } from '../../../shared/account';
import { sha256 } from '../../../shared/hash';
import { API_ORIGIN } from '../../api/server';
import {
  deleteAccount,
  eraseProgress,
  flush,
  pull,
  savedForExport,
  signIn,
  signOut,
  startSignIn,
} from '../sync';

// The device's storage and the account on the server, both in memory.
const store = new Map<string, string>();
let account: Record<string, string> = {};
let calls: { method: string; path: string; body?: unknown }[] = [];
let down = false;
let deleted = false;

const token = 't'.repeat(43);
type Row = Record<string, string>;
const CODE = 'one-time-code';
const SECRET = 'a1'.repeat(32);
const beginning = () => store.set('pastpaper:signIn', JSON.stringify(SECRET));
const signedIn = () => store.set('pastpaper:account', JSON.stringify({ token, name: 'דנה' }));

beforeEach(() => {
  store.clear();
  account = {};
  calls = [];
  down = false;
  deleted = false;
  vi.stubGlobal('localStorage', {
    get length() {
      return store.size;
    },
    key: (i: number) => [...store.keys()][i] ?? null,
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
  });
  vi.stubGlobal('window', new EventTarget());
  vi.stubGlobal('StorageEvent', class extends Event {});
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string, init: RequestInit) => {
      if (down) throw new TypeError('offline');
      const path = url.slice(API_ORIGIN.length);
      const method = init.method ?? 'GET';
      const body: unknown = typeof init.body === 'string' ? JSON.parse(init.body) : undefined;
      calls.push({ method, path, body });
      if (path === '/auth/session' && method === 'POST')
        return (body as Row).code === CODE && (body as Row).secret === SECRET
          ? Response.json({ token, name: 'דנה', back: '/course/x' })
          : new Response(null, { status: 401 });
      if (new Headers(init.headers).get('Authorization') !== `Bearer ${token}`)
        return new Response(null, { status: 401 });
      if (path === '/me' && method === 'GET')
        return Response.json({ code: '0123-4567-89ab', admin: true });
      if (path === '/me/data' && method === 'GET') return Response.json({ data: account });
      if (path === '/me/data' && method === 'POST') {
        const { changes } = body as { changes: Record<string, string | null> };
        const next = { ...account, ...changes };
        account = Object.fromEntries(
          Object.entries(next).filter((e): e is [string, string] => e[1] !== null),
        );
        return new Response(null, { status: 204 });
      }
      if (path === '/me/data' && method === 'DELETE') {
        account = {};
        return new Response(null, { status: 204 });
      }
      if (path === '/me' && method === 'DELETE') {
        account = {};
        deleted = true;
        return new Response(null, { status: 204 });
      }
      return new Response(null, { status: 204 });
    }),
  );
});
afterEach(() => vi.unstubAllGlobals());

describe('signing in', () => {
  it('trades the code for the session and says where to go back to', async () => {
    beginning();
    expect(await signIn(CODE)).toBe('/course/x');
    expect(store.has('pastpaper:account')).toBe(true);
  });

  it('changes nothing when the code is refused or the server is out of reach', async () => {
    store.set('pastpaper:progress_1', 'p');
    expect(await signIn(CODE), 'a code this browser did not ask for').toBeUndefined();
    beginning();
    expect(await signIn('used')).toBeUndefined();
    down = true;
    beginning();
    expect(await signIn(CODE)).toBeUndefined();
    expect(store.has('pastpaper:account')).toBe(false);
    expect(store.get('pastpaper:progress_1')).toBe('p');
  });

  it('starts with the hash of a secret this browser keeps until it is back', async () => {
    const to = new URL(await startSignIn('/course/x?tab=exams'));
    const secret = JSON.parse(store.get('pastpaper:signIn') ?? '') as string;
    expect(secret).toMatch(SIGN_IN_SECRET);
    expect(to.searchParams.get('device')).toBe(await sha256(secret));
    expect(to.searchParams.get('back')).toBe('/course/x?tab=exams');
    expect(to.href).not.toContain(secret);
    beginning();
    await signIn(CODE);
    expect(store.has('pastpaper:signIn')).toBe(false);
  });

  it('keeps the account code and whether it is an admin, as the server says', async () => {
    beginning();
    await signIn(CODE);
    expect(JSON.parse(store.get('pastpaper:account') ?? '')).toEqual({
      token,
      name: 'דנה',
      code: '0123-4567-89ab',
      admin: true,
    });
  });

  it('moves the guest progress into the account and takes what it holds', async () => {
    store.set('pastpaper:progress_1', 'guest');
    store.set('pastpaper:theme', '"dark"');
    account = { labels_2: 'from another device' };
    beginning();
    await signIn(CODE);
    expect(account).toEqual({ progress_1: 'guest', labels_2: 'from another device' });
    expect(store.get('pastpaper:labels_2')).toBe('from another device');
    expect(store.has('pastpaper:pending')).toBe(false);
    expect(calls.some((c) => JSON.stringify(c.body ?? '').includes('theme'))).toBe(false);
  });

  it('on a later pull, drops what the account no longer holds', async () => {
    signedIn();
    store.set('pastpaper:progress_1', 'erased elsewhere');
    await pull();
    expect(store.has('pastpaper:progress_1')).toBe(false);
  });
});

describe('sending', () => {
  it('keeps changes while offline and sends them later', async () => {
    signedIn();
    store.set('pastpaper:pending', JSON.stringify({ progress_1: 'x' }));
    down = true;
    await flush();
    expect(store.get('pastpaper:pending')).toBe('{"progress_1":"x"}');
    down = false;
    await flush();
    expect(account).toEqual({ progress_1: 'x' });
    expect(store.has('pastpaper:pending')).toBe(false);
  });

  it('ignores pending names an account does not keep', async () => {
    signedIn();
    store.set('pastpaper:pending', JSON.stringify({ theme: 'x', progress_1: 'y' }));
    await flush();
    expect(account).toEqual({ progress_1: 'y' });
  });

  it('signs the device out when the session has ended', async () => {
    store.set('pastpaper:account', JSON.stringify({ token: 'x'.repeat(43), name: 'a' }));
    store.set('pastpaper:pending', JSON.stringify({ progress_1: 'y' }));
    await flush();
    expect(store.has('pastpaper:account')).toBe(false);
  });
});

describe('signing out', () => {
  it('sends what waits, then leaves nothing of the account on the device', async () => {
    signedIn();
    store.set('pastpaper:progress_1', 'p');
    store.set('pastpaper:theme', '"dark"');
    store.set('pastpaper:pending', JSON.stringify({ progress_1: 'p' }));
    expect(await signOut()).toBe(true);
    expect(account).toEqual({ progress_1: 'p' });
    expect([...store.keys()]).toEqual(['pastpaper:theme']);
    expect(calls.at(-1)).toMatchObject({ method: 'DELETE', path: '/auth/session' });
  });

  it('offline, with changes not yet sent: stays signed in and keeps them', async () => {
    signedIn();
    store.set('pastpaper:progress_1', 'p');
    store.set('pastpaper:pending', JSON.stringify({ progress_1: 'p' }));
    down = true;
    expect(await signOut()).toBe(false);
    expect(store.has('pastpaper:account')).toBe(true);
    expect(store.get('pastpaper:progress_1')).toBe('p');
    expect(store.has('pastpaper:pending')).toBe(true);
  });
});

describe('erasing my progress', () => {
  it("signed in: erases the account's progress and this device's, and stays signed in", async () => {
    signedIn();
    account = { progress_1: 'p' };
    store.set('pastpaper:progress_1', 'p');
    store.set('pastpaper:theme', '"dark"');
    expect(await eraseProgress()).toBe(true);
    expect(account).toEqual({});
    expect(deleted).toBe(false);
    expect(store.has('pastpaper:progress_1')).toBe(false);
    expect(store.has('pastpaper:theme')).toBe(true);
    expect(store.has('pastpaper:account')).toBe(true);
  });

  it('deleting the account: deleted on the server, this device signed out and cleared, the settings kept', async () => {
    signedIn();
    account = { progress_1: 'p' };
    store.set('pastpaper:progress_1', 'p');
    store.set('pastpaper:theme', '"dark"');
    store.set('pastpaper:pending', JSON.stringify({ progress_1: 'p' }));
    expect(await deleteAccount()).toBe(true);
    expect(deleted).toBe(true);
    expect([...store.keys()]).toEqual(['pastpaper:theme']);
  });

  it('deleting the account offline: deletes nothing and says so', async () => {
    signedIn();
    store.set('pastpaper:progress_1', 'p');
    down = true;
    expect(await deleteAccount()).toBe(false);
    expect(store.has('pastpaper:account')).toBe(true);
    expect(store.get('pastpaper:progress_1')).toBe('p');
  });

  it('signed in but offline: erases nothing and says so', async () => {
    signedIn();
    store.set('pastpaper:progress_1', 'p');
    down = true;
    expect(await eraseProgress()).toBe(false);
    expect(store.get('pastpaper:progress_1')).toBe('p');
    expect(store.has('pastpaper:account')).toBe(true);
  });

  it('as a guest: erases this device only, without a call', async () => {
    store.set('pastpaper:progress_1', 'p');
    expect(await eraseProgress()).toBe(true);
    expect(store.has('pastpaper:progress_1')).toBe(false);
    expect(calls).toEqual([]);
  });
});

describe('my data, for download', () => {
  it("signed in: is the account's, read first, under the site's names only", async () => {
    signedIn();
    account = { progress_1: 'from the account' };
    store.set('other-project:x', '1');
    const saved = await savedForExport();
    expect(saved.progress_1).toBe('from the account');
    expect(saved).not.toHaveProperty('other-project:x');
    expect(calls.map((c) => c.path).slice(0, 2)).toEqual(['/me', '/me/data']);
  });

  it("as a guest: is this browser's, without a call", async () => {
    store.set('pastpaper:progress_1', 'p');
    expect(await savedForExport()).toEqual({ progress_1: 'p' });
    expect(calls).toEqual([]);
  });
});
