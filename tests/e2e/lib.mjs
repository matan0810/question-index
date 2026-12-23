// What every step of the browser test shares: the site's facts, the tabs, and the harness
// that opens a checked browser context.

import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { pulledCourses } from '../../scripts/pulledCourses.ts';
import { courseSummary, publicDoc } from '../../shared/courseDoc.ts';
const readJson = async (path) => JSON.parse(await readFile(new URL(path, import.meta.url)));
export const { version, homepage, api } = await readJson('../../package.json');
export const brand = await readJson('../../brand.json');

/** The server the build talks to; the test answers for it, so nothing leaves the machine. */
export const API = new URL(api).origin;
export const DOCS = pulledCourses();
export const COURSES = DOCS.map((d) => d.id);

/**
 * Answers the server's calls in a browser context, as the Worker would, from the pulled
 * courses (`npm run data:pull`). `report` answers a report with a status; taken by default.
 */
// `account`, when given, stands in for Google and the account: { site, data } signs in at once
// and keeps the student's data in the Map `data`; `admin: true` makes it the admin, and the
// courses in `granted` (a Set) are open to it. `access` maps a course id to `signed-in` or
// `invited`, as the admin screen sets it; any other course is open to everyone.
export const ACCOUNT_TOKEN = 'e2e-session-token-0123456789abcdef';
const SIGN_IN_CODE = `${'c'.repeat(43)}.${'n'.repeat(30)}`;
export const ACCOUNT_CODE = 'e2e0-0000-c0de';

export async function serveApi(
  context,
  {
    report = () => 201,
    error = undefined,
    uses = () => undefined,
    down = () => false,
    unexpected = () => undefined,
    account = undefined,
    access = {},
  } = {},
) {
  const json = (body) => JSON.stringify(body);
  await context.route(`${API}/**`, (route) => {
    const request = route.request();
    const headers = {
      'Access-Control-Allow-Origin': new URL(request.headers().origin ?? API).origin,
      'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Content-Type': 'application/json',
    };
    const { pathname } = new URL(request.url());
    if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
    if (down()) return route.fulfill({ status: 503, headers });
    if (request.method() === 'POST' && pathname === '/reports') {
      const status = report(JSON.parse(request.postData() ?? 'null'));
      return route.fulfill({ status, headers, body: '{}' });
    }
    if (request.method() === 'POST' && pathname === '/errors') {
      const body = JSON.parse(request.postData() ?? 'null');
      // Any step that makes the site report an error it did not expect has found one.
      if (error) error(body);
      else unexpected(`the site reported an error: ${body?.message}`);
      return route.fulfill({ status: 201, headers, body: '{}' });
    }
    if (request.method() === 'POST' && pathname === '/uses') {
      uses(JSON.parse(request.postData() ?? 'null'), request.headers());
      return route.fulfill({ status: 201, headers, body: '{}' });
    }
    if (account && pathname === '/auth/google') {
      account.device = new URL(request.url()).searchParams.get('device');
      account.back = new URL(request.url()).searchParams.get('back') ?? '/';
      return route.fulfill({
        status: 302,
        headers: { Location: `${account.site}#/signed-in/${SIGN_IN_CODE}` },
      });
    }
    if (account && pathname === '/auth/session') {
      if (request.method() === 'DELETE') return route.fulfill({ status: 204, headers });
      // Once: the code leaves with the first answer.
      const { back } = account;
      account.back = undefined;
      const given = JSON.parse(request.postData() ?? '{}');
      const ours = createHash('sha256').update(String(given.secret)).digest('hex');
      return back && given.code === SIGN_IN_CODE && ours === account.device
        ? route.fulfill({ headers, body: json({ token: ACCOUNT_TOKEN, name: 'דנה', back }) })
        : route.fulfill({ status: 401, headers, body: '{}' });
    }
    if (account && pathname === '/me' && request.method() === 'DELETE') {
      if (request.headers().authorization !== `Bearer ${ACCOUNT_TOKEN}`)
        return route.fulfill({ status: 401, headers, body: '{}' });
      account.data.clear();
      account.deleted = true;
      return route.fulfill({ status: 204, headers });
    }
    if (account && pathname === '/me/data') {
      if (request.headers().authorization !== `Bearer ${ACCOUNT_TOKEN}`)
        return route.fulfill({ status: 401, headers, body: '{}' });
      if (request.method() === 'GET')
        return route.fulfill({ headers, body: json({ data: Object.fromEntries(account.data) }) });
      if (request.method() === 'DELETE') {
        account.data.clear();
        return route.fulfill({ status: 204, headers });
      }
      const { changes } = JSON.parse(request.postData() ?? '{}');
      for (const [name, value] of Object.entries(changes))
        if (value === null) account.data.delete(name);
        else account.data.set(name, value);
      return route.fulfill({ status: 204, headers });
    }
    const signedIn =
      account !== undefined && request.headers().authorization === `Bearer ${ACCOUNT_TOKEN}`;
    // The Worker's rule (shared/access.ts): a guest signs in first, then asks for access.
    const lock = (id) => {
      const needs = access[id];
      if (!needs || (account?.admin && signedIn)) return undefined;
      if (!signedIn) return 'sign-in';
      return needs === 'invited' && !account.granted?.has(id) ? 'grant' : undefined;
    };
    if (pathname === '/me' && request.method() === 'GET')
      return signedIn
        ? route.fulfill({ headers, body: json({ code: ACCOUNT_CODE, admin: !!account.admin }) })
        : route.fulfill({ status: 401, headers, body: '{}' });
    if (pathname.startsWith('/admin'))
      return adminRoute(route, { headers, signedIn, account, access });
    if (pathname === '/courses')
      return route.fulfill({
        headers,
        body: json(
          DOCS.map((d) => {
            const locked = lock(d.id);
            const summary = courseSummary(d);
            return locked
              ? { id: d.id, course: d.course, color: summary.color, lock: locked }
              : summary;
          }),
        ),
      });
    const doc = DOCS.find((d) => pathname === `/courses/${d.id}`);
    const locked = doc && lock(doc.id);
    if (locked)
      return route.fulfill({ status: locked === 'sign-in' ? 401 : 403, headers, body: '{}' });
    // As the Worker marks a course that is not open to everyone, and lets the site read it.
    const kept = doc && access[doc.id] ? { 'Cache-Control': 'private, no-store' } : {};
    return doc
      ? route.fulfill({ headers: { ...headers, ...kept }, body: json(publicDoc(doc)) })
      : route.fulfill({ status: 404, headers, body: '{}' });
  });
}
// The admin routes, as the Worker answers them (worker/src/admin.ts), over the same state.
function adminRoute(route, { headers, signedIn, account, access }) {
  const request = route.request();
  const { pathname } = new URL(request.url());
  if (!signedIn) return route.fulfill({ status: 401, headers, body: '{}' });
  if (!account.admin) return route.fulfill({ status: 403, headers, body: '{}' });
  const body = JSON.parse(request.postData() ?? '{}');
  if (pathname === '/admin' && request.method() === 'GET')
    return route.fulfill({
      headers,
      body: JSON.stringify({
        counts: { accounts: 1, active: 1, waiting: 0 },
        courses: DOCS.map((d) => ({
          id: d.id,
          name: d.course.name,
          access: access[d.id] ?? 'public',
          wording: 'full',
          grants: account.granted?.has(d.id) ? [ACCOUNT_CODE] : [],
        })),
        reports: [],
        errors: account.errors ?? [],
        uses: account.uses ?? [],
      }),
    });
  const gone = pathname.match(/^\/admin\/errors\/(\d+)$/)?.[1];
  if (gone) account.errors = account.errors?.filter((e) => String(e.id) !== gone);
  if (pathname === '/admin/grants') {
    if (body.code !== ACCOUNT_CODE) return route.fulfill({ status: 404, headers, body: '{}' });
    account.granted ??= new Set();
    if (request.method() === 'POST') account.granted.add(body.course);
    else account.granted.delete(body.course);
    return route.fulfill({ status: 204, headers });
  }
  const course = pathname.match(/^\/admin\/courses\/(.+)$/)?.[1];
  if (course && body.access) access[course] = body.access === 'public' ? undefined : body.access;
  return route.fulfill({ status: 204, headers });
}

// What every tab shows first: a card, or the note that there is nothing to show.
const AXE = await readFile(
  new URL('../../node_modules/axe-core/axe.min.js', import.meta.url),
  'utf8',
);

/** What a screen reader, a keyboard or weak eyes would trip on, by axe-core's rules. */
export async function accessible(page, where) {
  await page.evaluate(AXE);
  const found = await page.evaluate(async () => {
    const { violations } = await window.axe.run(document, {
      resultTypes: ['violations'],
      // The name of a row that is one button is its title; the line under it is its description.
      rules: { 'label-content-name-mismatch': { enabled: false } },
    });
    return violations.flatMap((v) => v.nodes.map((n) => `${v.id}: ${n.target.join(' ')}`));
  });
  assert.deepEqual(found, [], `${where}: not accessible`);
}

export const TAB_CONTENT = '.insight-card, .exams-aside, .search-bar, .practice-home, .empty-state';
export const TABS = [
  ['overview', 'סקירה'],
  ['practice', 'תרגול'],
  ['exams', 'מבחנים'],
  ['search', 'שאלות'],
  ['insights', 'תובנות'],
];

// Chooses a day in the site's date picker: opens it, turns the months on until the day shows,
// and taps it.
export async function pickDay(scope, label, day) {
  // Before there is a plan, its card first asks for the date, which opens the form's month.
  const ask = scope.locator('.plan-open');
  await ask.or(scope.getByLabel(label)).first().waitFor();
  if (await ask.count()) await ask.click();
  else await scope.getByLabel(label).click();
  const panel = scope.locator('.date-panel');
  const cell = panel.locator(`[data-day="${day}"]`);
  for (let i = 0; i < 13 && !(await cell.count()); i++)
    await panel.getByRole('button', { name: 'החודש הבא' }).click();
  await cell.click();
  await panel.waitFor({ state: 'detached', timeout: 3000 });
}

// The harness of one run: a context opener that records every problem, and the checks every
// screen gets.
export function harness(browser, problems) {
  // Each context starts at an hour of today's, and time runs on from there: a plan built in
  // the evening starts tomorrow, so the test may not depend on when it runs.
  const open = async (options, tag, hour = 10, api = {}) => {
    const context = await browser.newContext(options);
    const start = new Date();
    start.setHours(hour, 0, 0, 0);
    await context.clock.install({ time: start });
    // A broken step fails in seconds, not after Playwright's half-minute wait.
    context.setDefaultTimeout(15_000);
    await context.route(
      (target) => target.hostname !== 'localhost',
      (route) => {
        problems.push(`${tag}: request to another host ${route.request().url()}`);
        return route.abort();
      },
    );
    // Routes added later win: the server's calls are answered, every other host refused.
    await serveApi(context, { unexpected: (what) => problems.push(`${tag}: ${what}`), ...api });
    await context.exposeFunction('__cspViolation', (what) =>
      problems.push(`${tag}: blocked by the CSP: ${what}`),
    );
    await context.addInitScript(() =>
      document.addEventListener('securitypolicyviolation', (e) =>
        window.__cspViolation(`${e.violatedDirective} ${e.blockedURI}`),
      ),
    );
    // The steps below start from the summary; the default (full) has its own step.
    if (tag !== 'wording default')
      await context.addInitScript(() => {
        if (sessionStorage.getItem('wordingSeeded')) return;
        sessionStorage.setItem('wordingSeeded', '1');
        localStorage.setItem('pastpaper:wording', 'short');
      });
    const page = await context.newPage();
    page.on('pageerror', (error) => problems.push(`${tag}: ${error.message}`));
    // The reports step meets the hourly limit, another step finds the server down, and the
    // access step is refused a locked course and an unknown code, the account step signs out
    // with the server out of reach, on purpose; the browser logs those answers itself.
    const expected = (text) =>
      (tag === 'reports' && /status of 429/.test(text)) ||
      (tag === 'access' && /status of 40[134]/.test(text)) ||
      (tag === 'server down' && /status of 503/.test(text)) ||
      (tag === 'account' && /net::ERR_FAILED/.test(text));
    page.on(
      'console',
      (m) =>
        m.type() === 'error' && !expected(m.text()) && problems.push(`${tag}: console ${m.text()}`),
    );
    return { context, page };
  };
  const noOverflow = async (page, where) => {
    const extra = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    assert.ok(extra <= 0, `${where}: the page is ${extra}px wider than the screen`);
    // A card wider than the screen is cut, not scrolled, so the width alone does not show it.
    const wide = await page.evaluate(() =>
      [...document.querySelectorAll('main section, main article')]
        .filter((e) => {
          const r = e.getBoundingClientRect();
          return r.width > 0 && (r.left < -1 || r.right > window.innerWidth + 1);
        })
        .map((e) => e.className || e.tagName),
    );
    assert.deepEqual(wide, [], `${where}: cut at the screen's edge`);
  };
  const tab = (page, label) => page.getByRole('tab', { name: label });

  return { open, noOverflow, tab };
}

/**
 * Opens the settings as a visitor would: the gear for a guest, the account menu's "הגדרות"
 * when signed in; then, if named, one of its parts from the list beside it.
 */
export async function openSettings(page, part) {
  const circle = page.getByRole('button', { name: 'החשבון וההגדרות' });
  if (await circle.count()) {
    await circle.click();
    await page.locator('.account-menu').getByRole('button', { name: 'הגדרות' }).click();
  } else await page.getByRole('button', { name: 'הגדרות', exact: true }).click();
  return part ? openSettingsPart(page, part) : page.getByRole('dialog', { name: 'הגדרות' });
}

/** In the settings already open, one of their parts from the list. */
export async function openSettingsPart(page, part) {
  const sheet = page.getByRole('dialog', { name: 'הגדרות' });
  await sheet
    .getByRole('navigation', { name: 'חלקי ההגדרות' })
    .getByRole('button', { name: part })
    .click();
  return sheet;
}
