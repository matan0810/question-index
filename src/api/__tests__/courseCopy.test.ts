import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { courseSummary, publicDoc } from '../../../shared/courseDoc';
import { dropCopies, OPEN_STORE } from '../../account/courseCopy';
import { saveAccount } from '../../account/session';
import { COURSE_DOCS } from '../../test/courses';
import {
  forgetCourses,
  loadCourse,
  loadCourseList,
  onRefused,
  refusalCount,
  savedCourseList,
} from '../courses';

const ORIGIN = 'https://api.test';
const [doc] = COURSE_DOCS;
if (!doc) throw new Error('no course');
const account = { token: 'session-token-0123456789abcdef', name: 'דנה' };
const other = { token: 'other-token-0123456789abcdefgh', name: 'נועם' };

/** The browser's cache storage, in memory. */
let stores = new Map<string, Map<string, Response>>();
const cacheStorage = {
  has: async (name: string) => stores.has(name),
  keys: async () => [...stores.keys()],
  delete: async (name: string) => stores.delete(name),
  open: async (name: string) => {
    const store = stores.get(name) ?? new Map<string, Response>();
    stores.set(name, store);
    return {
      match: async (url: string) => store.get(url)?.clone(),
      put: async (url: string, answer: Response) => void store.set(url, answer),
      delete: async (url: string) => store.delete(url),
      keys: async () => [...store.keys()].map((url) => ({ url })),
    };
  },
};
const url = `${ORIGIN}/courses/${doc.id}`;
const saved = () => [...stores.values()].flatMap((store) => [...store.keys()]);

const gives = (cacheControl = 'private, no-store') =>
  vi.fn<typeof fetch>(
    async () =>
      new Response(JSON.stringify(publicDoc(doc)), { headers: { 'Cache-Control': cacheControl } }),
  );
const answers = (status: number) => vi.fn<typeof fetch>(async () => new Response(null, { status }));
const noNetwork = vi.fn<typeof fetch>(async () => {
  throw new TypeError('offline');
});
const open = (send: typeof fetch) => {
  forgetCourses();
  return loadCourse(doc.id, ORIGIN, send);
};
const number = async (send: typeof fetch) => {
  const loaded = await open(send);
  return loaded && 'course' in loaded ? loaded.course.COURSE.number : loaded;
};

beforeEach(() => {
  const store = new Map<string, string>();
  stores = new Map();
  vi.stubGlobal('caches', cacheStorage);
  vi.stubGlobal('window', new EventTarget());
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
  });
  saveAccount(account);
});
afterEach(() => {
  vi.unstubAllGlobals();
});

describe("a signed-in student's copy of a course", () => {
  it('opens a course they opened before with no connection, or when the server fails', async () => {
    await open(gives());
    expect(await number(noNetwork)).toBe(doc.course.number);
    expect(await number(answers(503))).toBe(doc.course.number);
  });

  it('opens it at once, however slow the server is', async () => {
    await open(gives());
    const never = vi.fn<typeof fetch>(() => new Promise<Response>(() => undefined));
    expect(await number(never)).toBe(doc.course.number);
  });

  it('asks the server only for what changed, and keeps the new copy for the next time', async () => {
    const tagged = (tag: string, name: string) =>
      vi.fn<typeof fetch>(async (_url, init) => {
        const same = new Headers(init?.headers).get('If-None-Match') === tag;
        const body = { ...publicDoc(doc), course: { ...doc.course, name } };
        return new Response(same ? null : JSON.stringify(body), {
          status: same ? 304 : 200,
          headers: { 'Cache-Control': 'private, no-store', ETag: tag },
        });
      });
    const name = async (send: typeof fetch) => {
      const loaded = await open(send);
      return loaded && 'course' in loaded ? loaded.course.COURSE.name : undefined;
    };
    expect(await name(tagged('"1"', 'one'))).toBe('one');
    const same = tagged('"1"', 'one');
    expect(await name(same)).toBe('one');
    expect((await same.mock.results[0]?.value)?.status).toBe(304);
    // What is on the screen stays as it is; the change shows the next time.
    expect(await name(tagged('"2"', 'two'))).toBe('one');
    await vi.waitFor(async () => {
      const copies = [...stores.values()].flatMap((store) => [...store.values()]);
      expect(await copies[0]?.clone().text()).toContain('two');
    });
    expect(await name(noNetwork)).toBe('two');
  });

  it('asks again from the start when the copy is of a shape this release cannot read', async () => {
    await open(gives());
    for (const store of stores.values()) store.set(url, new Response('{"old":1}'));
    expect(await number(gives())).toBe(doc.course.number);
  });

  it("opens a public course for a guest from the service worker's copy", async () => {
    saveAccount(undefined);
    stores.set(OPEN_STORE, new Map([[url, new Response(JSON.stringify(publicDoc(doc)))]]));
    expect(await number(noNetwork)).toBe(doc.course.number);
  });

  it('keeps nothing for a guest, nor a course any cache may keep', async () => {
    await open(gives('public, max-age=0'));
    saveAccount(undefined);
    await open(gives());
    expect(saved()).toEqual([]);
    await expect(open(noNetwork)).rejects.toThrow();
  });

  it('is never read by another account', async () => {
    await open(gives());
    saveAccount(other);
    await expect(open(noNetwork)).rejects.toThrow();
  });

  it.each([
    ['no longer granted', 403],
    ['no longer there', 404],
    ['refused with the session', 401],
  ])('goes when the course is %s', async (_why, status) => {
    await open(gives());
    expect(saved()).toHaveLength(1);
    const refused = vi.fn();
    const before = refusalCount();
    const stop = onRefused(refused);
    await open(answers(status));
    // It was on the screen from its copy: the page is told, once the copy is gone.
    await vi.waitFor(() => expect(refused).toHaveBeenCalledTimes(1));
    stop();
    expect(saved()).toEqual([]);
    expect(refusalCount()).toBe(before + 1);
    const now = await loadCourse(doc.id, ORIGIN, noNetwork);
    expect(now).toEqual(
      status === 404 ? undefined : { lock: status === 403 ? 'grant' : 'sign-in' },
    );
  });

  it('goes when the list locks the course, and stays with an old list of a guest', async () => {
    const list = (entry: unknown) =>
      vi.fn<typeof fetch>(async () => new Response(JSON.stringify([entry])));
    const locked = { id: doc.id, course: doc.course, color: '#123456' };
    const read = async (entry: unknown) => {
      forgetCourses();
      await loadCourseList(ORIGIN, list(entry));
      await new Promise((done) => setTimeout(done, 5));
      return saved().length;
    };
    await open(gives());
    expect(await read(courseSummary(doc))).toBe(1);
    expect(await read({ ...locked, lock: 'sign-in' })).toBe(1);
    await read({ ...locked, lock: 'grant' });
    await vi.waitFor(() => expect(saved()).toEqual([]));
  });

  it('is not written after signing out, and signing out leaves none', async () => {
    let answer: (r: Response) => void = () => undefined;
    const slow = vi.fn<typeof fetch>(() => new Promise((done) => (answer = done)));
    const loading = open(slow);
    await vi.waitFor(() => expect(slow).toHaveBeenCalled());
    saveAccount(undefined);
    answer(await gives()(''));
    await loading;
    expect(saved()).toEqual([]);
    saveAccount(account);
    await open(gives());
    stores.set('another-site', new Map());
    await dropCopies();
    expect([...stores.keys()]).toEqual(['another-site']);
  });
});

describe('the course list this device has', () => {
  const list = (entries: unknown[]) =>
    vi.fn<typeof fetch>(async () => new Response(JSON.stringify(entries)));

  it('is here for the next opening, only for the one it came to', async () => {
    expect(savedCourseList()).toBeUndefined();
    await loadCourseList(ORIGIN, list([courseSummary(doc)]));
    expect(savedCourseList()?.map((c) => c.id)).toEqual([doc.id]);
    saveAccount(undefined);
    expect(savedCourseList()).toBeUndefined();
  });

  it("is not replaced by a guest's old list, nor read when it is not a list", async () => {
    await loadCourseList(ORIGIN, list([courseSummary(doc)]));
    forgetCourses();
    const { id, course } = doc;
    await loadCourseList(ORIGIN, list([{ id, course, color: '#123456', lock: 'sign-in' }]));
    expect(savedCourseList()?.[0]?.lock).toBeUndefined();
    localStorage.setItem('pastpaper:courses', '{"signedIn":true,"list":[{"id":"../x"}]}');
    expect(savedCourseList()).toBeUndefined();
  });
});
