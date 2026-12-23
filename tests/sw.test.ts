// The service worker (public/sw.js), run in a sandbox with a fake network and a fake
// cache, so its choices can be checked without a browser.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { describe, expect, it } from 'vitest';
import { OPEN_STORE } from '../src/account/courseCopy';

const ORIGIN = 'https://site.test';
const SCOPE = '/question-index/';
const SOURCE = readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8');
const EXTRAS = [
  'favicon.svg',
  'manifest.webmanifest',
  'theme-init.js',
  'apple-touch-icon.png',
  'brand/icon-192.png',
  'brand/icon-512.png',
].map((f) => SCOPE + f);

const sitePage = (asset: string) =>
  `<!doctype html><html><head><script type="module" crossorigin src="${SCOPE}assets/${asset}.js"></script></head><body><div id="root"></div></body></html>`;
const ERROR_PAGE = '<!doctype html><html><body><h1>Site not found</h1></body></html>';

type Handler = (event: Record<string, unknown>) => void;
type Req = string | { url: string };
type Answer = string | { body: string; status?: number; cacheControl?: string };
const API = 'https://api.test';

function sandbox() {
  const routes = new Map<string, Answer>();
  const store = new Map<string, Response>();
  const handlers: Record<string, Handler> = {};
  const abs = (r: Req) => new URL(typeof r === 'string' ? r : r.url, ORIGIN).href;
  let hung = false;
  const asked: string[] = [];
  const fetch = async (r: Req) => {
    asked.push(new URL(abs(r)).pathname);
    if (hung) return new Promise<Response>(() => undefined);
    const answer = routes.get(new URL(abs(r)).pathname);
    if (answer === undefined) throw new TypeError('network down');
    if (typeof answer === 'string') return new Response(answer, { status: 200 });
    const headers = answer.cacheControl ? { 'Cache-Control': answer.cacheControl } : undefined;
    return new Response(answer.body, { status: answer.status ?? 200, headers });
  };
  const cache = {
    put: async (r: Req, res: Response) => void store.set(abs(r), res),
    addAll: async (list: string[]) => {
      for (const r of list) store.set(abs(r), await fetch(r));
    },
    keys: async () => [...store.keys()].map((url) => ({ url })),
    delete: async (r: Req) => store.delete(abs(r)),
    match: async (r: Req) => store.get(abs(r))?.clone(),
  };
  const others = new Map<string, Response>();
  const names = ['question-index-v1', 'question-index-v2', 'pastpaper-courses-1', 'another-site'];
  const caches = {
    open: async () => cache,
    keys: async () => [...names],
    delete: async (name: string) => names.splice(names.indexOf(name), 1).length > 0,
    // Without a name the browser looks in every cache of the origin, in the order they came.
    match: async (r: Req, options?: { cacheName?: string }) =>
      (options?.cacheName ? undefined : others.get(abs(r)))?.clone() ?? store.get(abs(r))?.clone(),
  };
  const self = {
    location: new URL(`${ORIGIN}${SCOPE}sw.js?api=${encodeURIComponent(API)}`),
    registration: { scope: ORIGIN + SCOPE },
    addEventListener: (type: string, fn: Handler) => (handlers[type] = fn),
    skipWaiting: () => undefined,
    clients: { claim: async () => undefined },
  };
  vm.runInNewContext(SOURCE, { self, caches, fetch, URL, Response, RegExp, setTimeout, Promise });
  for (const path of EXTRAS) routes.set(path, 'file');

  const respond = async (path: string, mode: string, headers = {}) => {
    let answer: Promise<Response> | undefined;
    const later: Promise<unknown>[] = [];
    handlers.fetch?.({
      request: {
        method: 'GET',
        url: path.startsWith('http') ? path : ORIGIN + path,
        mode,
        headers: new Headers(headers),
      },
      respondWith: (p: Promise<Response>) => (answer = p),
      waitUntil: (p: Promise<unknown>) => void later.push(p),
    });
    if (!answer) return undefined;
    const res = await answer;
    await new Promise((r) => setTimeout(r, 10)); // let background saves finish
    if (!hung) await Promise.all(later);
    return res.text();
  };

  return {
    routes,
    hang: () => (hung = true),
    stored: () => [...store.keys()].map((u) => new URL(u).pathname).sort(),
    names,
    others,
    activate() {
      let done: Promise<unknown> = Promise.resolve();
      handlers.activate?.({ waitUntil: (p: Promise<unknown>) => (done = p) });
      return done;
    },
    install() {
      let done: Promise<unknown> = Promise.resolve();
      handlers.install?.({ waitUntil: (p: Promise<unknown>) => (done = p) });
      return done;
    },
    open: (path = SCOPE) => respond(path, 'navigate'),
    get: (path: string) => respond(path, 'no-cors'),
    api: (path: string, headers = {}) => respond(API + path, 'cors', headers),
    asked,
    saved: () => [...store.keys()].filter((u) => u.startsWith(API)).map((u) => u.slice(API.length)),
  };
}

describe('service worker', () => {
  it('names its store as the site looks for it', () => {
    expect(SOURCE).toContain(`const CACHE = '${OPEN_STORE}';`);
  });

  it('installing saves the page, its script and the icons', async () => {
    const sw = sandbox();
    sw.routes.set(SCOPE, sitePage('one'));
    sw.routes.set(`${SCOPE}assets/one.js`, 'code');
    await sw.install();
    expect(sw.stored()).toEqual([SCOPE, `${SCOPE}assets/one.js`, ...EXTRAS].sort());
  });

  it("drops its own old caches, never the student's courses or another site's", async () => {
    const sw = sandbox();
    await sw.activate();
    expect(sw.names).toEqual(['question-index-v2', 'pastpaper-courses-1', 'another-site']);
  });

  it("never answers from a student's own copy of a course", async () => {
    const sw = sandbox();
    sw.others.set(`${API}/courses/infi2`, new Response('a course of the signed-in'));
    await expect(sw.api('/courses/infi2')).rejects.toThrow();
  });

  it('saves the woff2 fonts the stylesheet uses, not the older formats, and drops them two releases on', async () => {
    const sw = sandbox();
    const page = sitePage('one').replace(
      '</head>',
      `<link rel="stylesheet" href="${SCOPE}assets/one.css"></head>`,
    );
    sw.routes.set(SCOPE, page);
    sw.routes.set(`${SCOPE}assets/one.js`, 'code');
    sw.routes.set(
      `${SCOPE}assets/one.css`,
      `@font-face{src:url(${SCOPE}assets/font-a.woff2) format("woff2"),url(${SCOPE}assets/font-a.woff) format("woff"),url(${SCOPE}assets/font-a.ttf)}`,
    );
    sw.routes.set(`${SCOPE}assets/font-a.woff2`, 'font');
    await sw.install();
    expect(sw.stored()).toContain(`${SCOPE}assets/font-a.woff2`);
    expect(sw.stored()).not.toContain(`${SCOPE}assets/font-a.woff`);
    expect(sw.stored()).not.toContain(`${SCOPE}assets/font-a.ttf`);
    sw.routes.set(SCOPE, sitePage('two'));
    sw.routes.set(`${SCOPE}assets/two.js`, 'new');
    await sw.open();
    expect(sw.stored()).toContain(`${SCOPE}assets/font-a.woff2`);
    sw.routes.set(SCOPE, sitePage('three'));
    sw.routes.set(`${SCOPE}assets/three.js`, 'newer');
    await sw.open();
    expect(sw.stored()).not.toContain(`${SCOPE}assets/font-a.woff2`);
  });

  it('saves the files the page names for later, so a course opens offline', async () => {
    const sw = sandbox();
    const late = `<link rel="lazy-file" crossorigin href="${SCOPE}assets/course.js"></head>`;
    sw.routes.set(SCOPE, sitePage('one').replace('</head>', late));
    sw.routes.set(`${SCOPE}assets/one.js`, 'code');
    sw.routes.set(`${SCOPE}assets/course.js`, 'code');
    await sw.install();
    expect(sw.stored()).toContain(`${SCOPE}assets/course.js`);
  });

  it('an error page from the host never replaces the saved site', async () => {
    const sw = sandbox();
    sw.routes.set(SCOPE, sitePage('one'));
    sw.routes.set(`${SCOPE}assets/one.js`, 'code');
    await sw.install();
    sw.routes.set(SCOPE, ERROR_PAGE);
    expect(await sw.open()).toBe(sitePage('one'));
  });

  it('a refresh never waits for the network, and downloads nothing it has', async () => {
    const sw = sandbox();
    sw.routes.set(SCOPE, sitePage('one'));
    sw.routes.set(`${SCOPE}assets/one.js`, 'code');
    await sw.install();
    sw.asked.length = 0;
    expect(await sw.open()).toBe(sitePage('one'));
    expect(sw.asked).toEqual([SCOPE]);
    sw.hang();
    expect(await sw.open()).toBe(sitePage('one'));
  });

  it('a new release shows on the next opening, and the one before keeps its files', async () => {
    const sw = sandbox();
    sw.routes.set(SCOPE, sitePage('one'));
    sw.routes.set(`${SCOPE}assets/one.js`, 'old');
    await sw.install();
    sw.routes.set(SCOPE, sitePage('two'));
    sw.routes.set(`${SCOPE}assets/two.js`, 'new');
    expect(await sw.open()).toBe(sitePage('one'));
    expect(sw.stored()).toContain(`${SCOPE}assets/two.js`);
    // A page still open on the old release finds its files.
    expect(sw.stored()).toContain(`${SCOPE}assets/one.js`);
    expect(await sw.open()).toBe(sitePage('two'));
    sw.routes.set(SCOPE, sitePage('three'));
    sw.routes.set(`${SCOPE}assets/three.js`, 'newer');
    await sw.open();
    expect(await sw.open()).toBe(sitePage('three'));
    expect(sw.stored()).not.toContain(`${SCOPE}assets/one.js`);
    expect(sw.stored()).toContain(`${SCOPE}assets/two.js`);
  });

  it('with no network at all, the saved site opens', async () => {
    const sw = sandbox();
    sw.routes.set(SCOPE, sitePage('one'));
    sw.routes.set(`${SCOPE}assets/one.js`, 'code');
    await sw.install();
    sw.routes.clear();
    expect(await sw.open()).toBe(sitePage('one'));
  });

  it('leaves other sites alone', async () => {
    // the worker does not answer, so the browser fetches it as usual
    expect(await sandbox().get('https://fonts.example/font.woff2')).toBeUndefined();
  });

  describe('courses (issue #26)', () => {
    const list = (...entries: object[]) => JSON.stringify(entries);
    const open = (id: string) => ({ id, course: id, color: '#000' });

    it('the list saves every open course, and skips one the list locks', async () => {
      const sw = sandbox();
      sw.routes.set('/courses', list(open('alpha'), { ...open('beta'), lock: 'sign-in' }));
      sw.routes.set('/courses/alpha', '{"a":1}');
      sw.routes.set('/courses/beta', '{"b":1}');
      await sw.api('/courses');
      expect(sw.saved().sort()).toEqual(['/courses', '/courses/alpha']);
    });

    it("a signed-in student's list asks for no course, and still takes the locked ones away", async () => {
      const sw = sandbox();
      sw.routes.set('/courses', list(open('alpha'), open('beta')));
      sw.routes.set('/courses/alpha', '{"a":1}');
      sw.routes.set('/courses/beta', '{"b":1}');
      await sw.api('/courses/alpha');
      sw.asked.length = 0;
      const signedIn = { Authorization: 'Bearer x' };
      await sw.api('/courses', signedIn);
      expect(sw.asked).toEqual(['/courses']);
      expect(sw.saved().sort()).toEqual(['/courses', '/courses/alpha']);
      sw.routes.set('/courses', list(open('beta')));
      await sw.api('/courses', signedIn);
      expect(sw.saved()).toEqual(['/courses']);
    });

    it('a course the server marks no-store is never saved', async () => {
      const sw = sandbox();
      sw.routes.set('/courses/alpha', { body: '{"a":1}', cacheControl: 'private, no-store' });
      expect(await sw.api('/courses/alpha')).toBe('{"a":1}');
      expect(sw.saved()).toEqual([]);
    });

    it('a refusal is passed on and deletes the saved copy', async () => {
      const sw = sandbox();
      sw.routes.set('/courses/alpha', '{"a":1}');
      await sw.api('/courses/alpha');
      expect(sw.saved()).toEqual(['/courses/alpha']);
      for (const status of [401, 403, 404]) {
        sw.routes.set('/courses/alpha', '{"a":1}');
        await sw.api('/courses/alpha');
        sw.routes.set('/courses/alpha', { body: '{}', status, cacheControl: 'private, no-store' });
        expect(await sw.api('/courses/alpha')).toBe('{}');
        expect(sw.saved()).toEqual([]);
      }
    });

    it('a course the list later locks or leaves out is deleted', async () => {
      const sw = sandbox();
      sw.routes.set('/courses', list(open('alpha'), open('beta')));
      sw.routes.set('/courses/alpha', '{"a":1}');
      sw.routes.set('/courses/beta', '{"b":1}');
      await sw.api('/courses');
      expect(sw.saved().sort()).toEqual(['/courses', '/courses/alpha', '/courses/beta']);
      sw.routes.set('/courses', list({ ...open('alpha'), lock: 'grant' }));
      await sw.api('/courses');
      expect(sw.saved()).toEqual(['/courses']);
    });

    it('with no network, a saved open course still opens', async () => {
      const sw = sandbox();
      sw.routes.set('/courses/alpha', '{"a":1}');
      await sw.api('/courses/alpha');
      sw.routes.clear();
      expect(await sw.api('/courses/alpha')).toBe('{"a":1}');
    });
  });
});
