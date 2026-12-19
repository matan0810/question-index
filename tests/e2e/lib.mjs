// What every step of the browser test shares: the site's facts, the tabs, and the harness
// that opens a checked browser context.

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { pulledCourses } from '../../scripts/pulledCourses.ts';
import { courseSummary, publicDoc } from '../../shared/courseDoc.ts';
const readJson = async (path) => JSON.parse(await readFile(new URL(path, import.meta.url)));
export const { version, homepage, api } = await readJson('../../package.json');
export const brand = await readJson('../../brand.json');

/** The server the build talks to; the test answers for it, so nothing leaves the machine. */
export const API = new URL(api).origin;
const DOCS = pulledCourses();
export const COURSES = DOCS.filter((d) => !d.course.hidden).map((d) => d.id);

/**
 * Answers the server's calls in a browser context, as the Worker would, from the pulled
 * courses (`npm run data:pull`). `report` answers a report with a status; taken by default.
 */
// `account`, when given, stands in for Google and the account: { site, data } signs in at once
// and keeps the student's data in the Map `data`.
export const ACCOUNT_TOKEN = 'e2e-session-token-0123456789abcdef';

export async function serveApi(
  context,
  { report = () => 201, down = () => false, account = undefined } = {},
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
    if (account && pathname === '/auth/google') {
      const back = new URL(request.url()).searchParams.get('back') ?? '/';
      const query = new URLSearchParams({ token: ACCOUNT_TOKEN, name: 'דנה', back });
      return route.fulfill({
        status: 302,
        headers: { Location: `${account.site}#/signed-in?${query}` },
      });
    }
    if (account && pathname === '/auth/signout') return route.fulfill({ status: 204, headers });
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
    if (pathname === '/courses')
      return route.fulfill({ headers, body: json(DOCS.map(courseSummary)) });
    const doc = DOCS.find((d) => pathname === `/courses/${d.id}`);
    return doc
      ? route.fulfill({ headers, body: json(publicDoc(doc)) })
      : route.fulfill({ status: 404, headers, body: '{}' });
  });
}
// What every tab shows first: a card, or the note that there is nothing to show.
export const TAB_CONTENT = '.insight-card, .exams-aside, .search-bar, .practice-card, .empty-state';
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
  await scope.getByLabel(label).click();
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
    await serveApi(context, api);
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
    // The reports step meets the hourly limit, and another step finds the server down, on
    // purpose; the browser logs those answers itself.
    const expected = (text) =>
      (tag === 'reports' && /status of 429/.test(text)) ||
      (tag === 'server down' && /status of 503/.test(text));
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
