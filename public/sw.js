// Service worker: keeps a copy of the site on the device, so it opens at once and works
// with no connection. It also lets the browser offer "install app" (no button of ours).
//
// - The page itself is the saved copy, at once, so a refresh never waits for the network. A
//   fresh one is asked for meanwhile; a release is saved whole, and shows the next time the
//   site opens.
// - Files in assets/ carry a hash of their content in the name and never change, so the
//   saved copy is always right. Those of the release before stay until the next one, for a
//   page still open on them. Of the fonts, only the woff2 files are saved: every browser that
//   runs a service worker reads woff2, and the older formats would triple the download.
// - The courses come from the server (`?api=` in this script's address names it): taken
//   fresh when it answers within 2.5 seconds, else the saved copy (the site shows its saved
//   one first, src/api/courses.ts). Each time a guest's list comes in, every open course it
//   names is saved too, so all of them open offline; the browser asks the server again only
//   for what changed (ETag). A signed-in student's list only takes away: this worker asks as
//   a guest, and would be refused every course that is not public.
// - A course that is not open to everyone is never saved (issue #26): the server marks it
//   `no-store`, and a course the server refuses (401, 403, 404) or the list locks or leaves
//   out is deleted from the saved copy. The list holds names only, so it is always saved.
// - A page is saved only if it really is the site (it has the app's root element and
//   script), so an error page from the host never replaces it.

// Every name of this site's, old or new; the origin is shared with the owner's other sites.
const CACHES = 'question-index-';
// v2: drops every course saved before some became private.
const CACHE = 'question-index-v2';
const SCOPE = new URL(self.registration.scope).pathname; // e.g. /fantazy-statistics/
const PAGE = SCOPE;
const EXTRAS = [
  'favicon.svg',
  'manifest.webmanifest',
  'theme-init.js',
  'apple-touch-icon.png',
  'brand/icon-192.png',
  'brand/icon-512.png',
].map((file) => SCOPE + file);
const SERVER_WAIT_MS = 2500;
const API = new URL(self.location.href).searchParams.get('api') ?? '';
const COURSE_ID = /^[a-z][a-z0-9_-]{0,31}$/;
// Servers mark files as varying by headers such as Origin or Accept-Encoding, which differ
// between how a file was saved and how the page asks for it (a module script sends an
// Origin). The saved files never change, so the stored copy is always right.
// This cache alone: a look in all of them would find a signed-in student's own courses.
const MATCH = { ignoreVary: true, cacheName: CACHE };

function assetsOf(html) {
  const pattern = new RegExp(`(?:src|href)="(${SCOPE}assets/[^"]+)"`, 'g');
  return [...html.matchAll(pattern)].map((m) => m[1]);
}

// Fonts and images a stylesheet points at, so the saved copy keeps its look offline.
function urlsInCss(css) {
  const pattern = new RegExp(`url\\(["']?(${SCOPE}assets/[^"')]+)["']?\\)`, 'g');
  return [...new Set([...css.matchAll(pattern)].map((m) => m[1]))].filter(
    (url) => !/\.(woff|ttf)$/.test(url),
  );
}

function isSitePage(html) {
  return html.includes('<div id="root">') && assetsOf(html).length > 0;
}

// The files a page needs, those its style sheets name too, as far as they are saved.
async function filesOf(html, cache) {
  const files = assetsOf(html);
  for (const sheet of files.filter((a) => a.endsWith('.css'))) {
    const saved = await cache.match(sheet, MATCH);
    if (saved) files.push(...urlsInCss(await saved.text()));
  }
  return files;
}

// Save a fresh page with everything it needs. A page that did not change has it all already;
// a new one downloads only the files that are new, and drops those older than the last page.
async function savePage(response, html) {
  const cache = await caches.open(CACHE);
  const before = await (await cache.match(PAGE, MATCH))?.text();
  const add = async (files) => {
    const saved = await Promise.all(files.map((file) => cache.match(file, MATCH)));
    await cache.addAll(files.filter((_, i) => !saved[i]));
  };
  // Again each time, though nothing changed: a file the browser dropped comes back.
  await add(assetsOf(html));
  const files = await filesOf(html, cache);
  await add(files);
  if (before === html) return;
  await cache.addAll(EXTRAS);
  await cache.put(PAGE, response);
  const keep = new Set([...files, ...(before ? await filesOf(before, cache) : [])]);
  for (const request of await cache.keys()) {
    const path = new URL(request.url).pathname;
    if (path.startsWith(`${SCOPE}assets/`) && !keep.has(path)) await cache.delete(request);
  }
}

function fetchPage() {
  const network = fetch(PAGE, { cache: 'no-store' });
  const saved = network.then(async (response) => {
    const html = response.ok ? await response.clone().text() : '';
    if (!isSitePage(html)) throw new Error('not the site page');
    await savePage(response.clone(), html);
    return response;
  });
  return { network, saved };
}

// The saved page, with a fresh one saved for the next time; the network's when none is saved.
async function page(event) {
  const saved = await caches.match(PAGE, MATCH);
  const { network, saved: fresh } = fetchPage();
  if (!saved) return fresh.catch(() => network);
  event.waitUntil(fresh.catch(() => undefined));
  return saved;
}

async function savedFirst(request, keep) {
  const hit = await caches.match(request, MATCH);
  if (hit) return hit;
  const response = await fetch(request);
  if (keep && response.ok) {
    const cache = await caches.open(CACHE);
    await cache.put(request, response.clone());
  }
  return response;
}

const isCourses = (url) =>
  url.origin === API && /^\/courses(\/[a-z][a-z0-9_-]{0,31})?$/.test(url.pathname);
const isList = (url) => new URL(url).pathname === '/courses';
const REFUSED = [401, 403, 404];

// What may be kept: the list, and a course the server lets any cache keep.
const keepable = (url, response) =>
  response.ok && (isList(url) || !/no-store/.test(response.headers.get('Cache-Control') ?? ''));

// Deletes the saved copy of any course the list locks or no longer names, and, for a guest,
// saves every open course it names, so each opens offline.
async function saveCourses(list, guest) {
  const entries = await list.json().catch(() => []);
  const open = new Set(
    (Array.isArray(entries) ? entries : [])
      .filter((c) => c && typeof c.id === 'string' && COURSE_ID.test(c.id) && c.lock === undefined)
      .map((c) => c.id),
  );
  const cache = await caches.open(CACHE);
  for (const request of await cache.keys()) {
    const url = new URL(request.url);
    const id = url.pathname.split('/')[2];
    if (url.origin === API && id && !open.has(id)) await cache.delete(request);
  }
  if (!guest) return;
  await Promise.all(
    [...open].map(async (id) => {
      const url = `${API}/courses/${id}`;
      const response = await fetch(url, { credentials: 'omit', referrerPolicy: 'no-referrer' });
      if (keepable(url, response)) await cache.put(url, response);
      else if (REFUSED.includes(response.status)) await cache.delete(url);
    }),
  );
}

// A course or the list: fresh if the server answers in time, the saved copy otherwise. A
// refusal is passed on at once, and the saved copy deleted.
async function fromServer(event) {
  const { request } = event;
  const network = fetch(request).then(async (response) => {
    const cache = await caches.open(CACHE);
    if (keepable(request.url, response)) {
      await cache.put(request.url, response.clone());
      if (isList(request.url))
        event.waitUntil(
          saveCourses(response.clone(), !request.headers.has('Authorization')).catch(
            () => undefined,
          ),
        );
    } else if (REFUSED.includes(response.status) || response.ok) await cache.delete(request.url);
    return response;
  });
  const saved = await caches.match(request.url, MATCH);
  if (!saved) return network;
  const answered = network
    .then((r) => (r.ok || REFUSED.includes(r.status) ? r : saved))
    .catch(() => saved);
  const late = new Promise((resolve) => setTimeout(() => resolve(saved), SERVER_WAIT_MS));
  return Promise.race([answered, late]);
}

self.addEventListener('install', (event) => {
  event.waitUntil(fetchPage().saved.then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(
          names.filter((n) => n.startsWith(CACHES) && n !== CACHE).map((n) => caches.delete(n)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET') return;
  if (API && isCourses(url)) return event.respondWith(fromServer(event));
  if (url.origin !== self.location.origin) return;
  if (request.mode === 'navigate' || url.pathname === PAGE) event.respondWith(page(event));
  else if (url.pathname.startsWith(`${SCOPE}assets/`) || EXTRAS.includes(url.pathname))
    event.respondWith(savedFirst(request, false));
});
