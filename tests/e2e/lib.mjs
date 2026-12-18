// What every step of the browser test shares: the site's facts, the tabs, and the harness
// that opens a checked browser context.

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const readJson = async (path) => JSON.parse(await readFile(new URL(path, import.meta.url)));
export const { version, homepage } = await readJson('../../package.json');
export const brand = await readJson('../../brand.json');

export const COURSES = ['infi2', 'algebra2', 'discrete'];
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
  const open = async (options, tag, hour = 10) => {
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
    // The reports step meets the hourly limit on purpose; the browser logs that 429 itself.
    const expected = (text) => tag === 'reports' && /status of 429/.test(text);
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
