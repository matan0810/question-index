// A course opens with the files of the tab its address names, and a file that does not come
// costs that tab alone (src/pages/tabFiles.ts).

import assert from 'node:assert/strict';
import { ACCOUNT_TOKEN, API, serveApi } from '../lib.mjs';

export async function run(ctx) {
  const { browser, url, step } = ctx;
  // Not `open`: a file held back or cut off is a console error, which `open` fails on.
  const context = await browser.newContext({ locale: 'he-IL', serviceWorkers: 'block' });
  context.setDefaultTimeout(15_000);
  await serveApi(context);
  let release = () => undefined;
  const held = new Promise((resolve) => (release = resolve));
  await context.route(/\/assets\/katex-[\w-]+\.js$/, (route) => held.then(() => route.continue()));
  await context.route(/\/assets\/Exams-[\w-]+\.js$/, (route) => route.abort());
  const page = await context.newPage();
  await page.addInitScript(() => {
    localStorage.setItem('pastpaper:guideSeen', '1');
    // Whether the loading line ever showed inside a course that is already open.
    window.lines = 0;
    new MutationObserver(() => {
      if (document.querySelector('.course-page .load-state')) window.lines += 1;
    }).observe(document, { childList: true, subtree: true });
  });
  await page.goto(`${url}#/course/infi2`);
  await page.locator('.overview').waitFor();
  assert.equal(await page.evaluate(() => window.lines), 0, 'the tab comes with the course');
  assert.equal(
    await page.locator('link[rel="preload"][as="font"]').count(),
    1,
    'the Hebrew typeface is asked for with the page',
  );

  await page.getByRole('tab', { name: 'שאלות' }).click();
  release();
  await page.locator('.question-row .katex').first().waitFor();
  step('loading: a course shows before KaTeX is here, and formulas once it is');

  await page.getByRole('tab', { name: 'מבחנים' }).click();
  await page.locator('.course-page').getByRole('button', { name: 'לנסות שוב' }).waitFor();
  await page.getByRole('tab', { name: 'סקירה' }).click();
  await page.locator('.overview').waitFor();
  step('loading: a tab whose file does not come says so, and the others stay');
  await context.close();
  await refreshing(ctx);
  await counting(ctx);
}

// A refresh draws what the device has, with no loading screen and whatever the server does; and a
// course the student is no longer let into goes once the server says so.
async function refreshing({ browser, url, problems, step }) {
  const context = await browser.newContext({
    locale: 'he-IL',
    viewport: { width: 390, height: 800 },
  });
  context.setDefaultTimeout(15_000);
  const granted = new Set(['infi2']);
  await serveApi(context, {
    account: { site: url, data: new Map(), granted },
    access: { infi2: 'invited' },
  });
  const page = await context.newPage();
  page.on('pageerror', (error) => problems.push(`refreshing: ${error.message}`));
  await page.addInitScript(
    (account) => {
      localStorage.setItem('pastpaper:guideSeen', '1');
      localStorage.setItem('pastpaper:account', JSON.stringify(account));
      window.waited = 0;
      new MutationObserver(() => {
        if (document.querySelector('.load-state, .skeleton')) window.waited += 1;
      }).observe(document, { childList: true, subtree: true });
    },
    { token: ACCOUNT_TOKEN, name: 'דנה' },
  );
  await page.goto(`${url}#/course/infi2`);
  await page.locator('.overview').waitFor();
  // The page is the service worker's from now on, and the course has a copy here.
  await page.waitForFunction(async () => {
    const page = await caches.match(location.pathname, { cacheName: 'question-index-v2' });
    const own = (await caches.keys()).some((n) => n.startsWith('pastpaper-courses-'));
    return page && own && navigator.serviceWorker.controller;
  });

  const silent = () => undefined;
  await context.route(`${API}/**`, silent);
  for (const [hash, shown] of [
    ['#/course/infi2', '.overview'],
    ['#/course/infi2?tab=exams', '.exam-cell'],
    ['#/', '.course-card'],
  ]) {
    await page.goto(`${url}${hash}`);
    await page.reload();
    await page.locator(shown).first().waitFor();
    assert.equal(await page.evaluate(() => window.waited), 0, `${hash}: no loading screen`);
  }
  await context.unroute(`${API}/**`, silent);
  step('refreshing: the home page and a course come at once, with a server that never answers');

  granted.delete('infi2');
  // The hardest moment for the refusal: the course is drawn, and React has not yet run the effects
  // that listen. Its scheduler (a MessageChannel) is held for a moment after the first drawing.
  await page.addInitScript(() => {
    let held = false;
    const post = MessagePort.prototype.postMessage;
    MessagePort.prototype.postMessage = function (...message) {
      if (held) setTimeout(() => post.apply(this, message), 1000);
      else post.apply(this, message);
    };
    const drawn = new Promise((resolve) => {
      const append = Node.prototype.appendChild;
      Node.prototype.appendChild = function (child) {
        if (this.id === 'root') {
          Node.prototype.appendChild = append;
          held = true;
          setTimeout(() => (held = false), 500);
          resolve();
        }
        return append.call(this, child);
      };
    });
    const ask = window.fetch;
    window.fetch = async (...request) => {
      const answer = await ask(...request);
      if (answer.status === 403) await drawn;
      return answer;
    };
  });
  await page.goto(`${url}#/course/infi2`);
  await page.reload();
  await page.getByRole('heading', { name: 'נדרשת הרשאה' }).waitFor();
  assert.equal(await page.locator('.overview').count(), 0);
  await context.close();
  step('refreshing: a course no longer open to the student goes when the server says so');
}

// What a visit counts: each thing once a day for the device, with nothing of the student.
async function counting({ open, url, step }) {
  const counted = [];
  const account = { site: url, data: new Map() };
  const { context, page } = await open(
    { viewport: { width: 1280, height: 800 }, locale: 'he-IL' },
    'counting use',
    10,
    {
      account,
      uses: ({ uses }, headers) => {
        assert.equal(headers.authorization, undefined, 'no session goes with a count');
        counted.push(...uses);
      },
    },
  );
  await page.addInitScript(() => localStorage.setItem('pastpaper:guideSeen', '1'));
  const until = (use) => expectSoon(() => counted.includes(use), `${use} counted`);
  await page.goto(`${url}#/course/infi2`);
  await until('infi2/open');
  await page.getByRole('tab', { name: 'תובנות' }).click();
  await until('infi2/insights');
  await page.reload();
  await page.locator('.insight-card').first().waitFor();
  await page.getByRole('tab', { name: 'מבחנים' }).click();
  await until('infi2/exams');
  assert.deepEqual(
    [...counted].sort(),
    ['infi2/exams', 'infi2/insights', 'infi2/open', 'visit'],
    'each once, a reload adds nothing',
  );
  await context.close();
  step('counting use: each thing once a day, with no session');
}

async function expectSoon(met, what) {
  const end = Date.now() + 10_000;
  while (!met()) {
    assert.ok(Date.now() < end, what);
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
}
