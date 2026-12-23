// A course opens with the files of the tab its address names, and a file that does not come
// costs that tab alone (src/pages/tabFiles.ts).

import assert from 'node:assert/strict';
import { serveApi } from '../lib.mjs';

export async function run({ browser, url, step }) {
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
}
