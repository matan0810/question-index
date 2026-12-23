import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { courseSummary, publicDoc } from '../../../shared/courseDoc';
import { dropCopies } from '../../account/courseCopy';
import { saveAccount } from '../../account/session';
import { COURSE_DOCS } from '../../test/courses';
import { forgetCourses, loadCourse, loadCourseList } from '../courses';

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
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("a signed-in student's copy of a course", () => {
  it('opens a course they opened before with no connection, or when the server fails', async () => {
    await open(gives());
    expect(await number(noNetwork)).toBe(doc.course.number);
    expect(await number(answers(503))).toBe(doc.course.number);
  });

  it('opens it when the server is slow to answer', async () => {
    await open(gives());
    vi.useFakeTimers({ toFake: ['setTimeout'] });
    const loading = number(vi.fn<typeof fetch>(() => new Promise<Response>(() => undefined)));
    while (!vi.getTimerCount()) await new Promise((done) => setImmediate(done));
    await vi.advanceTimersByTimeAsync(3000);
    expect(await loading).toBe(doc.course.number);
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
    await open(answers(status));
    expect(saved()).toEqual([]);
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
    expect(await read({ ...locked, lock: 'grant' })).toBe(0);
  });

  it('is not written after signing out, and signing out leaves none', async () => {
    let answer: (r: Response) => void = () => undefined;
    const loading = open(vi.fn<typeof fetch>(() => new Promise((done) => (answer = done))));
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
