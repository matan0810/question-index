// Service worker: keeps a copy of the site on the device, so it opens at once and works
// with no connection. It also lets the browser offer "install app" (no button of ours).
//
// - The page itself is taken from the network when it answers within 2.5 seconds, so a
//   release shows on the next visit; otherwise the saved copy is used.
// - Files in assets/ carry a hash of their content in the name and never change, so the
//   saved copy is always right. Of the fonts, only the woff2 files are saved: every browser that runs a service
//   worker reads woff2, and the older formats would triple the download.
// - The courses come from the server (`?api=` in this script's address names it): taken
//   fresh when it answers within 2.5 seconds, else the saved copy. Each time the list comes
//   in, every course it names is saved too, so all of them open offline; the browser asks
//   the server again only for what changed (ETag).
// - A page is saved only if it really is the site (it has the app's root element and
//   script), so an error page from the host never replaces it.

const CACHE = 'question-index-v1';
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
const PAGE_WAIT_MS = 2500;
const API = new URL(self.location.href).searchParams.get('api') ?? '';
const COURSE_ID = /^[a-z][a-z0-9_-]{0,31}$/;
// Servers mark files as varying by headers such as Origin or Accept-Encoding, which differ
// between how a file was saved and how the page asks for it (a module script sends an
// Origin). The saved files never change, so the stored copy is always right.
const MATCH = { ignoreVary: true };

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

// Save a fresh page with everything it needs, and drop assets no page uses any more.
async function savePage(response, html) {
  const cache = await caches.open(CACHE);
  const assets = assetsOf(html);
  await cache.addAll([...EXTRAS, ...assets]);
  for (const sheet of assets.filter((a) => a.endsWith('.css'))) {
    const saved = await cache.match(sheet, MATCH);
    const extra = saved ? urlsInCss(await saved.text()) : [];
    await cache.addAll(extra);
    assets.push(...extra);
  }
  await cache.put(PAGE, response);
  for (const request of await cache.keys()) {
    const path = new URL(request.url).pathname;
    if (path.startsWith(`${SCOPE}assets/`) && !assets.includes(path)) await cache.delete(request);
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

// The fresh page if it comes in time, the saved one otherwise.
async function page() {
  const { network, saved: fresh } = fetchPage();
  const saved = await caches.match(PAGE, MATCH);
  if (!saved) return fresh.catch(() => network);
  fresh.catch(() => undefined);
  const late = new Promise((resolve) => setTimeout(() => resolve(saved), PAGE_WAIT_MS));
  return Promise.race([fresh.catch(() => saved), late]);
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

// Saves every course the list names, so each opens offline.
async function saveCourses(list) {
  const ids = (await list.json().catch(() => []))
    .map((c) => c?.id)
    .filter((id) => typeof id === 'string' && COURSE_ID.test(id));
  const cache = await caches.open(CACHE);
  await Promise.all(
    ids.map(async (id) => {
      const url = `${API}/courses/${id}`;
      const response = await fetch(url, { credentials: 'omit', referrerPolicy: 'no-referrer' });
      if (response.ok) await cache.put(url, response);
    }),
  );
}

// A course or the list: fresh if the server answers in time, the saved copy otherwise.
async function fromServer(event) {
  const { request } = event;
  const network = fetch(request).then(async (response) => {
    if (response.ok) {
      await (await caches.open(CACHE)).put(request.url, response.clone());
      if (new URL(request.url).pathname === '/courses')
        event.waitUntil(saveCourses(response.clone()).catch(() => undefined));
    }
    return response;
  });
  const saved = await caches.match(request.url, MATCH);
  if (!saved) return network;
  const answered = network.then((r) => (r.ok || r.status === 404 ? r : saved)).catch(() => saved);
  const late = new Promise((resolve) => setTimeout(() => resolve(saved), PAGE_WAIT_MS));
  return Promise.race([answered, late]);
}

self.addEventListener('install', (event) => {
  event.waitUntil(fetchPage().saved.then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET') return;
  if (API && isCourses(url)) return event.respondWith(fromServer(event));
  if (url.origin !== self.location.origin) return;
  if (request.mode === 'navigate' || url.pathname === PAGE) event.respondWith(page());
  else if (url.pathname.startsWith(`${SCOPE}assets/`) || EXTRAS.includes(url.pathname))
    event.respondWith(savedFirst(request, false));
});
