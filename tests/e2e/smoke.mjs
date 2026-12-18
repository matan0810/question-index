// Browser smoke test: drives the built site in a real Chromium, on a desktop and on an
// emulated phone.
//
//   npm run build && npm run e2e
//
// It fails on any page error, console error or Content Security Policy violation, on any
// request that leaves the site's own address, and on sideways scroll. Extend it with a step
// for every new screen or flow.

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium, devices } from 'playwright';
import { build, preview } from 'vite';

const readJson = async (path) => JSON.parse(await readFile(new URL(path, import.meta.url)));
const { version, homepage } = await readJson('../../package.json');
const brand = await readJson('../../brand.json');

const COURSES = ['infi2', 'algebra2', 'discrete'];
// What every tab shows first: a card, or the note that there is nothing to show.
const TAB_CONTENT = '.insight-card, .exams-aside, .search-bar, .practice-card, .empty-state';
const TABS = [
  ['overview', 'סקירה'],
  ['practice', 'תרגול'],
  ['exams', 'מבחנים'],
  ['search', 'שאלות'],
  ['insights', 'תובנות'],
];

// Chooses a day in the site's date picker: opens it, turns the months on until the day shows,
// and taps it.
async function pickDay(scope, label, day) {
  await scope.getByLabel(label).click();
  const panel = scope.locator('.date-panel');
  const cell = panel.locator(`[data-day="${day}"]`);
  for (let i = 0; i < 13 && !(await cell.count()); i++)
    await panel.getByRole('button', { name: 'החודש הבא' }).click();
  await cell.click();
  await panel.waitFor({ state: 'detached', timeout: 3000 });
}

async function main() {
  const server = await preview({ preview: { port: 0 }, logLevel: 'silent' });
  const url = server.resolvedUrls.local[0];
  const browser = await chromium.launch();
  const problems = [];
  const step = (name) => console.log(`ok  ${name}`);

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

  // ---------- Desktop ----------
  const { context: desk, page } = await open(
    {
      viewport: { width: 1280, height: 800 },
      locale: 'he-IL',
      permissions: ['clipboard-read', 'clipboard-write'],
    },
    'desktop',
  );
  await page.goto(url);
  assert.equal(await page.evaluate(() => document.documentElement.dir), 'rtl');
  await page.getByRole('heading', { level: 1 }).waitFor();
  await page.getByText(`v${version}`, { exact: true }).waitFor();
  const policy = await page
    .locator('meta[http-equiv="Content-Security-Policy"]')
    .getAttribute('content');
  assert.match(policy ?? '', /default-src 'none'/, 'the page carries its CSP');
  step('home: Hebrew, right to left, with the version and the CSP');

  assert.equal(await page.title(), brand.name, 'the tab is titled with the brand');
  const card = await page.locator('meta[property="og:image"]').getAttribute('content');
  assert.equal(card, `${homepage.replace(/\/$/, '')}/brand/card.jpg`, 'the link card is absolute');
  for (const file of ['brand/card.jpg', 'apple-touch-icon.png', 'manifest.webmanifest'])
    assert.equal((await page.request.get(`${url}${file}`)).status(), 200, `${file} is served`);
  step('brand: the title, the icons and the link card a chat shows for the address');

  // A course's shared page carries its own card for chats, and opens the course.
  const shared = await (await page.request.get(`${url}c/discrete/`)).text();
  assert.match(shared, /property="og:image" content="[^"]*\/brand\/course-discrete\.jpg"/);
  assert.equal((await page.request.get(`${url}brand/course-discrete.jpg`)).status(), 200);
  await page.goto(`${url}c/discrete/`);
  await page.waitForFunction(() => location.hash.startsWith('#/course/discrete'));
  await page.getByRole('heading', { level: 1, name: 'מתמטיקה דיסקרטית' }).waitFor();
  // The first course a student opens shows the guide, once.
  for (const [title, lit] of [
    ['כל שאלה מכל מבחן', '#course-tabs'],
    ['מסננים פעם אחת', '#course-filters'],
    ['תוכנית עד המבחן', '#practice-tab'],
    ['מסמנים תוך כדי', null],
  ]) {
    const guide = page.getByRole('dialog', { name: title });
    await guide.waitFor();
    if (!lit) assert.equal(await page.locator('.guide-hole').count(), 0, `${title}: all dimmed`);
    else
      await page.waitForFunction(
        (sel) => {
          const hole = document.querySelector('.guide-hole')?.getBoundingClientRect();
          const part = document.querySelector(sel)?.getBoundingClientRect();
          return (
            hole && part && part.top >= 0 && hole.top <= part.top && hole.bottom >= part.bottom
          );
        },
        lit,
        { timeout: 3000 },
      );
    await guide.getByRole('button', { name: lit ? 'הבא' : 'מתחילים' }).click();
  }
  await page.locator('.guide').waitFor({ state: 'detached' });
  assert.equal(await page.evaluate(() => localStorage.getItem('pastpaper:guideSeen')), '1');
  await page.reload();
  await page.getByRole('heading', { level: 1 }).waitFor();
  assert.equal(await page.locator('.guide').count(), 0, 'the guide does not come back');
  await page.getByRole('button', { name: 'הגדרות', exact: true }).click();
  await page.getByRole('button', { name: 'הצגת המדריך שוב' }).click();
  await page.getByRole('dialog', { name: 'כל שאלה מכל מבחן' }).waitFor();
  assert.match(page.url(), /guide=1/, 'the guide has an address');
  assert.doesNotMatch(page.url(), /settings=1/, 'and the settings closed');
  await page.keyboard.press('Escape');
  await page.locator('.guide').waitFor({ state: 'detached' });
  assert.doesNotMatch(page.url(), /guide=1/, 'Escape closes it and its address');
  step('guide: four steps on a first visit, never again, back from the settings');

  // What releases up to 1.9 saved under bare names moves to the site's own names.
  await page.evaluate(() => {
    localStorage.removeItem('pastpaper:theme');
    localStorage.setItem('theme', 'dark');
    localStorage.setItem('progress_80181', '["old__1"]');
  });
  await page.reload();
  await page.getByRole('heading', { level: 1 }).waitFor();
  assert.deepEqual(
    await page.evaluate(() => [
      document.documentElement.hasAttribute('data-dark'),
      localStorage.getItem('pastpaper:theme'),
      localStorage.getItem('pastpaper:progress_80181'),
      localStorage.getItem('theme'),
      localStorage.getItem('progress_80181'),
    ]),
    [true, 'dark', '["old__1"]', null, null],
  );
  await page.evaluate(() => {
    localStorage.removeItem('pastpaper:theme');
    localStorage.removeItem('pastpaper:progress_80181');
  });
  await page.reload();
  await page.getByRole('heading', { level: 1 }).waitFor();
  step('saved data: the names of older releases move to the new ones, nothing lost');

  // A renamed exam: a saved mark and a shared address that use its old code still work.
  const beforeRename = page.url();
  // The mark moves when the site starts; the address also when it changes in an open tab.
  await page.evaluate(() => localStorage.setItem('pastpaper:progress_80135', '["2024_א_I__Q1"]'));
  await page.reload();
  await page.getByRole('heading', { level: 1 }).waitFor();
  await page.goto(`${url}#/course/algebra2?tab=exams&exam=${encodeURIComponent('2024_א_I')}`);
  await page.locator('.paper-nav').waitFor();
  assert.equal(
    new URL(page.url()).hash.includes(encodeURIComponent('2024w_א_I')),
    true,
    'the old address opens the exam under its new code',
  );
  assert.equal(
    await page.evaluate(() => localStorage.getItem('pastpaper:progress_80135')),
    '["2024w_א_I__Q1"]',
  );
  await page.evaluate(() => localStorage.removeItem('pastpaper:progress_80135'));
  await page.goto(beforeRename);
  await page.reload();
  await page.getByRole('heading', { level: 1 }).waitFor();
  step('renamed exams: an old address and an old saved mark move to the new code');

  await page.getByRole('button', { name: 'שיתוף הקורס' }).click();
  await page.getByRole('status').filter({ hasText: 'הקישור הועתק' }).waitFor();
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    `${url}c/discrete/`,
    'sharing copies the course page',
  );
  step('course card: its page carries the card and opens the course; sharing copies it');

  for (const course of COURSES) {
    await page.goto(`${url}#/course/${course}`);
    await page.getByRole('heading', { level: 1 }).waitFor();
    for (const [id, label] of TABS) {
      await tab(page, label).click();
      await page.waitForFunction((t) => location.hash.includes(`tab=${t}`) || t === 'overview', id);
      await page.locator(TAB_CONTENT).first().waitFor();
    }
    step(`${course}: every tab opens`);
  }

  await page.goto(`${url}#/course/discrete?tab=search`);
  await page.locator('.katex').first().waitFor();
  await page.goto(`${url}#/course/discrete`);
  step('math: KaTeX renders under the CSP and Trusted Types');

  await tab(page, 'סקירה').click();
  const pigeonhole = page.locator('.topic-bar', { hasText: 'עקרון שובך היונים' });
  const promisedRows = Number(await pigeonhole.locator('.topic-bar-count').innerText());
  await pigeonhole.click();
  await page.waitForFunction(() => location.hash.includes('tab=search'));
  assert.match(page.url(), /topic=pigeonhole/, 'a topic opens the search filtered by it');
  await page.waitForFunction(
    (n) => document.querySelectorAll('.question-row').length === n,
    promisedRows,
    { timeout: 3000 },
  );
  step('overview → questions: a topic opens as many questions as it counts');

  // A piece of the chapters' bar opens its chapter, as its row does.
  await page.goto(`${url}#/course/discrete`);
  const piece = page.locator('.chapter-split button').first();
  await piece.hover();
  await page.locator('.chapter-list button.is-hot').waitFor({ timeout: 3000 });
  await piece.click();
  await page.waitForFunction(
    () => /tab=search.*chapter=|chapter=.*tab=search/.test(location.hash),
    null,
    {
      timeout: 3000,
    },
  );
  step('overview: a piece of the chapters bar lights its row and opens its chapter');

  await page.goto(url);
  await page.locator('.home-hero.is-continue', { hasText: 'מתמטיקה דיסקרטית' }).waitFor();
  await page.locator('.home-go').click();
  await page.waitForFunction(() => location.hash.startsWith('#/course/discrete'));
  step('home: the course last opened is one step away');

  await page.goto(`${url}#/course/discrete?tab=insights`);
  // The first family stands open; folding and opening it again works the same.
  const firstFamily = page.locator('.recurring-row').first();
  const openAll = page.locator('.recurring-open');
  await openAll.waitFor();
  await firstFamily.click();
  await openAll.waitFor({ state: 'detached' });
  await firstFamily.click();
  const promised = Number(/(\d+)/.exec(await openAll.innerText())?.[1]);
  await openAll.click();
  await page.waitForFunction(() => /[?&]family=/.test(location.hash));
  await page.locator('.family-banner').waitFor();
  await page.locator('.question-row').first().waitFor();
  assert.ok(promised >= 3, 'a family has at least three questions');
  assert.equal(
    await page.locator('.question-row').count(),
    promised,
    'the search shows exactly the family',
  );
  await page.locator('.question-row .family-link').first().waitFor();
  await page.locator('.family-banner-clear').click();
  await page.locator('.family-banner').waitFor({ state: 'detached' });
  assert.doesNotMatch(page.url(), /[?&]family=/, 'clearing drops the family from the address');
  await page.goto(`${url}#/course/discrete?tab=search&family=no-such-family`);
  await page.locator('.question-row').first().waitFor();
  assert.equal(await page.locator('.family-banner').count(), 0, 'an unknown family is ignored');
  step('recurring questions: a family opens its questions, the address keeps it, clear undoes it');

  await page.goto(`${url}#/course/discrete?tab=insights`);
  await page.getByRole('button', { name: 'שינוי' }).click();
  await page.waitForFunction(() => document.activeElement?.id === 'course-filters');
  await page.locator('.top-topic').first().click();
  await page.waitForFunction(() => /tab=search.*topic=|topic=.*tab=search/.test(location.hash));
  await page.locator('.question-row').first().waitFor();
  step('insights: "change" leads to the filters, a top topic opens its questions');

  // The coverage curve: a marked point opens exactly its topics' questions.
  await page.goto(`${url}#/course/discrete?tab=insights`);
  await page.locator('.coverage-point').first().click();
  await page.waitForFunction(
    () => (location.hash.match(/topic=([^&]*)/)?.[1] ?? '').split('%2C').length === 10,
  );
  await page.locator('.question-row').first().waitFor();
  // How questions are asked: a segment opens its type in its years; hover dims the others.
  await page.goto(`${url}#/course/discrete?tab=insights`);
  const segment = page.locator('button.ask-part').first();
  await segment.hover();
  await page.locator('.ask-part.is-dim').first().waitFor();
  await segment.click();
  await page.waitForFunction(
    () => /[?&]type=/.test(location.hash) && /[?&]year=/.test(location.hash),
  );
  await page.locator('.question-row').first().waitFor();
  step('insights: a coverage point opens its topics, a question type opens its questions');

  // Years chosen from 2023 on leave too few exams before 2021: the card says so and widens.
  await page.evaluate(() => localStorage.setItem('pastpaper:yearFrom:80135', '2023'));
  await page.goto(`${url}#/course/algebra2?tab=insights`);
  await page.reload();
  await page.locator('.changes-short button').click({ timeout: 3000 });
  await page.locator('.changes').waitFor({ timeout: 3000 });
  step('insights: when the years are too few to compare, one click shows them all');

  await page.goto(`${url}#/course/discrete?tab=exams`);
  const firstTitle = await page.locator('.exam-paper h2').evaluate((h) => h.textContent ?? '');
  // Newest first, the first exam is the latest: next is held in its place, previous is older.
  const pager = page.getByRole('navigation', { name: 'מעבר בין מבחנים' });
  assert.ok(await pager.locator('.paper-pager-next').isDisabled(), 'no newer exam');
  await pager.getByRole('button', { name: /^מבחן קודם: / }).click();
  await page.waitForFunction(() => /[?&]exam=/.test(location.hash));
  await page.waitForFunction(
    (t) => document.querySelector('.exam-paper h2')?.textContent !== t,
    firstTitle,
    { timeout: 3000 },
  );
  const year = async () => Number((await page.locator('.exam-paper h2').innerText()).slice(0, 4));
  assert.ok((await year()) <= Number(firstTitle.slice(0, 4)), 'previous is older');
  // Next, from the card at the paper's end, goes back to the newer one.
  await page.locator('.paper-pager:not(.is-compact) button.paper-pager-next').click();
  await page.waitForFunction(
    (t) => document.querySelector('.exam-paper h2')?.textContent === t,
    firstTitle,
    { timeout: 3000 },
  );
  assert.equal(
    await page.locator('.exam-item[aria-current="page"]').count(),
    1,
    'the list marks it',
  );
  await page.locator('.exams-search input').fill('zzzz-no-such-exam');
  await page.locator('.exams-aside .empty-state').waitFor();
  await page.locator('.exams-search input').fill('');
  step(
    'exams: the paper opens, previous and next go back and forward in time, the list marks it and searches',
  );

  // The heat map lives in Insights; its old address opens it there.
  await page.goto(`${url}#/course/discrete?tab=heatmap`);
  await page.locator('.insights table.heat').waitFor();
  assert.equal(
    await page.getByRole('tab', { name: 'תובנות' }).getAttribute('aria-selected'),
    'true',
    'the old heat map address opens Insights',
  );
  const chapters = page.locator('.heat-chapter th button');
  await chapters.nth(1).click();
  await page.locator('.heat-chapter th button[aria-expanded="true"]').nth(1).waitFor();
  const years = await page.locator('.heat-year').count();
  await page.locator('.heat-year button').first().click();
  await page.waitForFunction((n) => document.querySelectorAll('.heat-year').length > n, years, {
    timeout: 3000,
  });
  await page.locator('.heat-year button').first().click();
  const cell = page.locator('.heat-topic button.heat-cell').first();
  const count = Number(await cell.innerText());
  await cell.click();
  await page.waitForFunction(() => /tab=search/.test(location.hash) && /year=/.test(location.hash));
  await page.waitForFunction(
    (n) => document.querySelectorAll('.question-row').length === n,
    count,
    { timeout: 3000 },
  );
  step(
    'heat map: in Insights, a chapter opens, a year opens into its sessions, a cell shows its questions',
  );

  // A choice in the filters never moves the others: what was under the pointer stays there.
  await page.goto(`${url}#/course/discrete?tab=search`);
  await page.locator('.question-row').first().waitFor();
  const chips = page.locator('.facet-chip');
  const chipCount = await chips.count();
  const boxes = await page.locator('.facet-check').count();
  const top = () => chips.first().evaluate((el) => el.getBoundingClientRect().top);
  await chips.first().scrollIntoViewIfNeeded();
  const chipTop = await top();
  await chips.first().click();
  await page.waitForFunction(() => /[?&]type=/.test(location.hash));
  assert.equal(await top(), chipTop, 'the chip stays under the pointer: nothing appears above it');
  assert.equal(await chips.count(), chipCount, 'every chip stays after a choice');
  assert.equal(await page.locator('.facet-check').count(), boxes, 'every topic stays too');
  await page.locator('.facet-check.is-whole').first().click();
  await page.waitForFunction(() => /[?&]chapter=/.test(location.hash));
  step('filters: a choice keeps every value in place; a chapter is picked from its first box');

  // The answer format is a facet of its own, explained behind an "i"; a closed question says
  // which form it is on its card.
  await page.goto(`${url}#/course/discrete?tab=search`);
  await page.locator('.question-row').first().waitFor();
  const formatFacet = page.locator('.facet', { hasText: 'צורת שאלה' });
  await formatFacet.locator('.facet-info-button').click();
  await formatFacet.locator('.facet-info', { hasText: 'אמריקאית' }).waitFor();
  await formatFacet.locator('.facet-chip', { hasText: 'אמריקאית' }).click();
  await page.waitForFunction(() => /[?&]format=american/.test(location.hash));
  // The list redraws after the choice: wait until every row shown carries the tag.
  await page.waitForFunction(
    () => {
      const rows = document.querySelectorAll('.question-row');
      return (
        rows.length > 0 &&
        [...rows].every((row) => row.querySelector('.question-format')?.textContent === 'אמריקאית')
      );
    },
    null,
    { timeout: 3000 },
  );
  // An address of an old release that filtered by the type, or by the one closed format it
  // had, opens filtered by both closed forms.
  await page.goto(`${url}#/course/discrete?tab=search&type=multiple_choice`);
  await page.waitForFunction(
    () => /[?&]format=american(,|%2C)multi/.test(location.hash) && !/type=/.test(location.hash),
    null,
    { timeout: 3000 },
  );
  step('questions: filtered by answer form, explained, tagged; old format links follow');

  // A question whose parts differ in topic names each topic's parts beside it, with nothing
  // between its parts; filtered by a type, the parts of other types step back.
  await page.goto(`${url}#/course/infi2?tab=search&type=counterexample`);
  await page.locator('.question-row').first().waitFor();
  assert.ok(await page.locator('.question-topic-parts').count(), 'a topic names its parts');
  const mixed = page.locator('.question-row', { has: page.locator('.question-part.is-dimmed') });
  await mixed.first().waitFor({ timeout: 3000 });
  assert.ok(
    await mixed.first().locator('.question-part:not(.is-dimmed)').count(),
    'the part of the chosen type stands out',
  );
  step('questions: each topic names its parts; a filter dims the parts it does not choose');

  // A question whose paper was copied swaps its summary for the full wording and back.
  await page.goto(`${url}#/course/infi2?tab=exams&exam=${encodeURIComponent('2025s_ב_I')}`);
  await page.locator('.paper-question').first().waitFor();
  const coveredOver = page.locator('.covered-over');
  for (let i = 0; i < 6 && (await coveredOver.count()); i++) await coveredOver.first().click();
  // Turned from the card's own menu; the card starts as the seeded setting says (the summary).
  const paperQuestion = page
    .locator('.paper-question', { has: page.locator('[data-wording]') })
    .first();
  await paperQuestion.locator('[data-wording]').waitFor();
  const wordingOf = () =>
    paperQuestion.locator('[data-wording]').first().getAttribute('data-wording');
  const turnWording = async (to) => {
    await paperQuestion.locator('.study-menu-button').click();
    await page.getByRole('menuitem', { name: to === 'full' ? 'לנוסח המלא' : 'לתקציר' }).click();
  };
  assert.equal(await wordingOf(), 'short', 'the seeded setting is the summary');
  const short = await paperQuestion.locator('.question-text').first().innerText();
  await turnWording('full');
  await page.waitForFunction(
    (before) =>
      document.querySelector('.paper-question .question-text')?.textContent.length > before.length,
    short,
    { timeout: 3000 },
  );
  assert.equal(await wordingOf(), 'full');
  await turnWording('short');
  assert.equal(
    await paperQuestion.locator('.question-text').first().innerText(),
    short,
    'back to it',
  );
  step('questions: the full wording of the paper, and back to the summary');

  // A drawing of the paper is redrawn in the wording, as a picture with a description.
  await page.goto(`${url}#/course/discrete?tab=exams&exam=${encodeURIComponent('2017w_א_I')}`);
  await page.locator('.paper-question').first().waitFor();
  for (let i = 0; i < 6 && (await coveredOver.count()); i++) await coveredOver.first().click();
  await page.locator('.paper-question .study-menu-button').first().click();
  await page.getByRole('menuitem', { name: 'לנוסח המלא' }).click();
  const figure = page.locator('.paper-question .question-figure svg[role="img"]').first();
  await figure.waitFor({ timeout: 3000 });
  assert.ok((await figure.getAttribute('aria-label'))?.trim(), 'the figure is described');
  assert.ok(await figure.locator('circle').count(), 'the figure is drawn');
  step('questions: a figure of the paper, redrawn');

  // The paper has no whole-exam wording button (the owner, 2026-12-18): a card turns by itself.
  assert.equal(await page.locator('.paper-wording').count(), 0, 'no whole-exam wording button');
  assert.ok(
    await page.locator('.paper-question .print-only .question-figure svg').count(),
    'printing always carries the paper wording',
  );
  step('exams: print always full, no whole-exam wording button');

  // A part cancelled on the exam day stays, struck, with a quiet note behind an info button.
  await page.goto(`${url}#/course/infi2?tab=exams&exam=${encodeURIComponent('2016s_א_I')}`);
  const cancelledPart = page.locator('.question-part.is-cancelled').first();
  await cancelledPart.waitFor({ timeout: 3000 });
  for (let i = 0; i < 6 && (await coveredOver.count()); i++) await coveredOver.first().click();
  await cancelledPart.locator('.part-cancelled-button').click({ timeout: 3000 });
  await cancelledPart.locator('.part-cancelled-note').waitFor({ timeout: 3000 });
  step('questions: a part cancelled on the exam day');
  // A stem or part scrolls sideways when it must, never up and down.
  assert.equal(
    await page.evaluate(
      () =>
        [...document.querySelectorAll('.question-stem, .question-part')].filter(
          (el) =>
            getComputedStyle(el).overflowY === 'auto' ||
            getComputedStyle(el).overflowY === 'scroll',
        ).length,
    ),
    0,
    'no vertical scrollbars inside a question',
  );

  // A filter that drops the open exam from the list swaps the paper for one that is listed.
  const openedCode = new URL(page.url()).hash.match(/exam=([^&]+)/)?.[1];
  const keepYear = decodeURIComponent(openedCode ?? '').slice(0, 4);
  await page.evaluate((year) => {
    const [path, query = ''] = location.hash.split('?');
    const q = new URLSearchParams(query);
    q.set('examYear', String(Number(year) - 1));
    location.hash = `${path}?${q}`;
  }, keepYear);
  await page.waitForFunction((before) => !location.hash.includes(`exam=${before}`), openedCode, {
    timeout: 3000,
  });
  step('exams: a filter that drops the open exam opens the first one listed');

  // Who sets the exam: the lecturer's name on the card opens the choice, at its own address;
  // a lecturer chosen changes the card, and so does an exam the student describes.
  await page.goto(`${url}#/course/infi2`);
  const formatPill = page.locator('.format-lecturer');
  const latestName = await formatPill.innerText();
  await formatPill.click();
  await page.waitForFunction(() => /[?&]format=1/.test(location.hash));
  const options = page.locator('.format-option');
  await options.first().waitFor();
  assert.ok((await options.count()) > 1, 'several lecturers to choose from');
  assert.match(await options.first().innerText(), /המבחן האחרון/, 'the latest exam first');
  await page.keyboard.press('Escape');
  await page.locator('.format-picker').waitFor({ state: 'detached' });
  await formatPill.click();
  const other = options.nth(1);
  const otherName = (await other.locator('b').innerText()).trim();
  await other.click();
  await page.locator('.format-picker').waitFor({ state: 'detached' });
  assert.equal((await formatPill.innerText()).trim(), otherName, 'the card names the choice');
  assert.doesNotMatch(page.url(), /format=1/, 'and the choice closed');
  await formatPill.click();
  await page.locator('.format-add').click();
  await page.locator('.format-own-name').fill('ד"ר בדיקה');
  // The material is folded away until asked for.
  await page.locator('.format-material').click();
  await page.locator('.format-own .plan-chip', { hasText: 'ללא חומר עזר' }).click();
  // A second part, worth 2 points more than the 100 left, asking for one chapter only.
  await page.locator('.format-add').click();
  const second = page.locator('.format-part').nth(1);
  // The points can be cleared to type a new number, and stepped by the buttons beside them.
  const pointsField = second.locator('.format-step input');
  await pointsField.fill('');
  assert.equal(await pointsField.inputValue(), '', 'the field can be emptied while typing');
  await pointsField.fill('2');
  await pointsField.blur();
  const pointsStep = second.locator('.format-step:has(input)');
  await pointsStep.getByRole('button', { name: /פחות/ }).click();
  assert.equal(await pointsField.inputValue(), '1', 'a step less');
  await pointsStep.getByRole('button', { name: /יותר/ }).click();
  assert.equal(await pointsField.inputValue(), '2', 'a step more');
  await second.locator('.format-what').click();
  await second.locator('.format-ask').first().locator('.plan-chip').nth(1).click();
  await page.locator('.format-total').getByText(/102/).waitFor();
  await page.locator('.format-own-save').click();
  await page.locator('.format-picker').waitFor({ state: 'detached' });
  assert.equal((await formatPill.innerText()).trim(), 'ד"ר בדיקה', 'the own exam on the card');
  assert.equal(await page.locator('.format-card .format-row').count(), 2, 'a row for each part');
  await page.locator('.format-card').getByText(/102/).first().waitFor();
  await page.locator('.format-rules').getByText('ללא חומר עזר').waitFor();
  const savedFormat = await page.evaluate(() => {
    const key = Object.keys(localStorage).find((k) => k.startsWith('pastpaper:format_'));
    return key ? JSON.parse(localStorage.getItem(key) ?? 'null') : null;
  });
  assert.equal(savedFormat.own.material, 'none', 'the material saved');
  assert.equal(savedFormat?.own?.parts?.length, 2, 'two parts saved');
  assert.equal(savedFormat.own.parts[1].points, 2);
  assert.equal(savedFormat.own.parts[1].chapters.length, 1, 'the second part asks for one chapter');
  // A choice made before a newer exam reached the site is forgotten.
  await page.evaluate(() => {
    const key = Object.keys(localStorage).find((k) => k.startsWith('pastpaper:format_'));
    if (key) localStorage.setItem(key, JSON.stringify({ asOf: 'older', lecturer: 'לסט' }));
  });
  await page.reload();
  assert.equal((await formatPill.innerText()).trim(), latestName.trim(), 'back to the latest');
  step('exam format: the lecturer chosen, or an own exam of parts, and forgotten on a newer exam');

  // The year range: "from" and "until" menus open from the chip; Escape closes the innermost.
  await page.goto(`${url}#/course/discrete`);
  await page.locator('.format-card .format-row').first().waitFor();
  assert.equal(await page.locator('.format-lecturer').count(), 1, 'every course offers the choice');
  const yearButton = page.locator('.year-filter-button');
  await yearButton.click();
  const fromMenu = page.getByRole('button', { name: /^משנת/ });
  await fromMenu.click();
  const fromYears = (await page.getByRole('listbox').getByRole('option').allInnerTexts()).map(
    Number,
  );
  assert.equal(new Set(fromYears).size, fromYears.length, 'each year once in the menu');
  await page.keyboard.press('Escape');
  await page.getByRole('listbox').waitFor({ state: 'detached' });
  assert.ok(await page.locator('.year-panel').isVisible(), 'Escape in the menu keeps the panel');
  const [, newer, older] = fromYears.map(String);
  await fromMenu.click();
  await page.getByRole('option', { name: older, exact: true }).click();
  await page.getByRole('button', { name: /^עד שנת/ }).click();
  await page.getByRole('option', { name: newer, exact: true }).click();
  assert.equal(
    (await yearButton.locator('b').innerText()).replace(/\s/g, ''),
    `${older}–${newer}`,
    'the two ends make the range',
  );
  await page.keyboard.press('Escape');
  await page.locator('.year-panel').waitFor({ state: 'detached' });
  await page.getByRole('button', { name: 'הסרת סינון השנים' }).click();
  step(
    'header: the exam format card, the years picked from and until, Escape closes the innermost',
  );

  // Another course opens on the same tab; the menu closes on a tap outside it.
  await page.goto(`${url}#/course/discrete?tab=insights`);
  await page.locator('table.heat').waitFor();
  const switcher = page.locator('.course-switcher-button');
  await switcher.click();
  await page.locator('.course-switcher-menu').waitFor();
  await page.mouse.click(5, 400);
  await page.locator('.course-switcher-menu').waitFor({ state: 'detached' });
  await switcher.click();
  await page.locator('.course-switcher-menu a', { hasText: 'אלגברה' }).click();
  await page.waitForFunction(() => /course\/algebra2\?tab=insights/.test(location.hash));
  await page.locator('table.heat').waitFor();
  step('course switcher: closes on a tap outside, another course opens on the same tab');

  // The exams' order is one control apart from the filters, and sets both keys at once.
  await page.goto(`${url}#/course/discrete?tab=exams`);
  await page.locator('.exams-order .sort-button').click();
  await page.locator('.select-menu-list li').nth(1).click();
  await page.waitForFunction(
    () => /examSort=date/.test(location.hash) && /examDir=asc/.test(location.hash),
  );
  await page.locator('.exams-order .sort-button', { hasText: 'מהישן' }).waitFor({ timeout: 3000 });
  step('exams: the order is its own control and changes in one step');

  // The lecturer: the site's own menu, worked by keyboard. It opens on the choice it holds.
  const lecturer = page.locator('.course-hero-filters [aria-haspopup="listbox"]');
  await lecturer.click();
  await page.locator('.select-menu-list [aria-selected="true"]:focus').waitFor();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => /[?&]activeLecturer=/.test(location.hash));
  await page.locator('.select-menu-list').waitFor({ state: 'detached' });
  assert.equal(await lecturer.evaluate((b) => b === document.activeElement), true, 'focus returns');
  await lecturer.click();
  await page.keyboard.press('Escape');
  await page.locator('.select-menu-list').waitFor({ state: 'detached' });
  await lecturer.click();
  await page.locator('.select-menu-list li').first().click();
  await page.waitForFunction(() => !/[?&]activeLecturer=/.test(location.hash));
  step('lecturer: a menu of the site, chosen by keyboard or tap, closed by Escape');

  // The student's progress is the most valuable thing the site keeps: it must survive a reload.
  await page.goto(`${url}#/course/discrete?tab=search&topic=pigeonhole`);
  await page.locator('.question-row').first().waitFor();
  // The marks sit behind one small button per question, and nothing needs switching on.
  assert.equal(await page.getByRole('switch').count(), 0, 'no study-mode switch');
  const firstRow = page.locator('.question-row').first();
  await firstRow.getByRole('button', { name: 'סימון השאלה' }).click();
  await page.getByRole('menuitemcheckbox', { name: 'פתרתי' }).click();
  await page.getByRole('menu').waitFor({ state: 'detached' });
  await page.reload();
  await page.locator('.study-progress').waitFor();
  await firstRow.getByRole('button', { name: 'סימון השאלה' }).click();
  await page.getByRole('menuitemcheckbox', { name: 'פתרתי', checked: true }).waitFor();
  await page.keyboard.press('Escape');
  await page.getByRole('menu').waitFor({ state: 'detached' });
  await page.goto(`${url}#/course/discrete?tab=search&topic=pigeonhole&progress=done`);
  await page.locator('.question-row').first().waitFor();
  assert.equal(
    await page.locator('.question-row').count(),
    1,
    'the done filter shows the one question',
  );
  // The same mark shows on the exam's paper, and the exam's marks count in the list.
  await page.goto(`${url}#/course/discrete?tab=exams`);
  await page.locator('.exam-paper').getByRole('button', { name: 'סימון השאלה' }).first().click();
  await page.getByRole('menuitemcheckbox', { name: 'פתרתי' }).click();
  await page.locator('.exam-paper .paper-question.is-done').first().waitFor();
  await page.locator('.exam-item[aria-current="page"] .exam-item-done').waitFor();
  // Printed, the exam is a clean paper: its title, questions and points, nothing else.
  await page.evaluate(() => {
    window.printed = 0;
    window.print = () => window.printed++;
  });
  // The newest exams are kept for a simulation and left out of the list by default.
  assert.equal(
    await page.locator('.exam-item .reserved-tag').count(),
    0,
    'the exams kept for a simulation are not listed',
  );
  await page.locator('.exam-item').nth(4).click();
  await page.locator('.exam-paper').getByRole('button', { name: 'סימון השאלה' }).first().click();
  await page.getByRole('menuitemcheckbox', { name: 'פתרתי' }).click();
  await page.locator('.exam-paper').getByRole('button', { name: 'להדפסה' }).click();
  assert.equal(await page.evaluate(() => window.printed), 1, 'the button prints');
  await page.emulateMedia({ media: 'print' });
  for (const hidden of ['.top-bar', '.tab-bar', '.exam-item', '.site-footer', '.question-tags'])
    assert.equal(await page.locator(hidden).first().isVisible(), false, `${hidden} not printed`);
  assert.equal(await page.locator('.exam-paper button:visible').count(), 0, 'no control printed');
  assert.ok(await page.locator('.exam-paper h2').isVisible(), 'the title printed');
  assert.ok(
    /\d/.test(await page.locator('.paper-question.is-done .paper-number').first().innerText()),
    'a question solved prints its number',
  );
  await page.emulateMedia({ media: 'screen' });
  // Erasing is in the settings, which have an address of their own; Escape keeps the sheet
  // open while the question is asked, then closes it.
  await page.getByRole('button', { name: 'הגדרות', exact: true }).click();
  await page.waitForFunction(() => /[?&]settings=1/.test(location.hash));
  const sheet = page.getByRole('dialog', { name: 'הגדרות' });
  await sheet.getByRole('button', { name: 'איפוס ההתקדמות' }).click();
  await page.keyboard.press('Escape');
  await page.getByRole('alertdialog').waitFor({ state: 'detached' });
  assert.ok(await sheet.isVisible(), 'Escape in the question leaves the settings open');
  await sheet.getByRole('button', { name: 'איפוס ההתקדמות' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'איפוס', exact: true }).click();
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => !/[?&]settings=/.test(location.hash));
  await page.waitForFunction(() => !document.querySelector('.exam-paper .paper-question.is-done'));
  // With nothing marked, the progress line goes away until the next mark.
  await page.locator('.study-progress').waitFor({ state: 'detached' });
  step(
    'progress: a question marked from its menu survives a reload, the filter finds it, the exams show it, the settings reset it',
  );

  // Nothing marked: the header offers topics to start from. Something set aside: a way back.
  await page.goto(`${url}#/course/discrete`);
  const start = page.locator('.start-here .topic-link').first();
  await start.click();
  await page.waitForFunction(() => /[?&]ladder=/.test(location.hash));
  const row = page.locator('.question-row').first();
  await row.getByRole('button', { name: 'סימון השאלה' }).click();
  await page.getByRole('menuitemcheckbox', { name: 'קשה' }).click();
  await page.locator('.start-here').waitFor({ state: 'detached' });
  await page.locator('.study-progress .mark-link.is-hard').click();
  await page.waitForFunction(() => location.hash.includes('progress=hard'));
  await page.waitForFunction(() => document.querySelectorAll('.question-row').length === 1, null, {
    timeout: 3000,
  });
  await page.goto(`${url}#/course/discrete?tab=practice`);
  await page
    .getByRole('region', { name: 'שאלות קשות' })
    .getByRole('button', { name: 'לתרגל' })
    .click();
  await page.waitForFunction(() => /[?&]hard=1/.test(location.hash));
  await page.waitForFunction(() => document.querySelectorAll('.question-row').length === 1, null, {
    timeout: 3000,
  });
  await page.getByRole('button', { name: 'הגדרות', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'ניקוי הסימונים' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'ניקוי', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'סגירת ההגדרות' }).click();
  await page.locator('.start-here').waitFor();
  step(
    'guide: a new student starts from a topic; a question marked hard is one tap away, and practised from Practice',
  );

  // The study plan: one date, then today's topics, in Practice and in the header.
  await page.goto(`${url}#/course/discrete?tab=practice`);
  const plan = page.getByRole('region', { name: 'התוכנית שלי' });
  const examDay = await page.evaluate(() => {
    const d = new Date();
    d.setDate(d.getDate() + 12);
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  });
  // The site's own date picker: the past is out of reach, Escape closes it, a tap chooses.
  await plan.getByLabel('תאריך המבחן').click();
  assert.ok(
    await plan.locator('.date-day:disabled').first().isVisible(),
    'today and the past cannot be chosen',
  );
  await page.keyboard.press('Escape');
  await plan.locator('.date-panel').waitFor({ state: 'detached' });
  await pickDay(plan, 'תאריך המבחן', examDay);
  await plan.locator('.date-note', { hasText: 'עוד 12 ימים למבחן' }).waitFor();
  await plan.getByRole('button', { name: 'בניית התוכנית' }).click();
  await plan.locator('.plan-topic').first().waitFor();
  await page.locator('.plan-countdown').getByText('עוד 12 ימים למבחן').waitFor();
  assert.equal(await page.locator('.start-here').count(), 0, 'the plan replaces where to start');
  await page.reload();
  const todayTopic = plan.locator('button.plan-topic').first();
  await todayTopic.waitFor();
  // A topic opens its ladder as a session: its name, one question at a time, then its end.
  const topicName = await todayTopic.locator('.plan-topic-name').innerText();
  await todayTopic.click();
  await page.waitForFunction(() => /[?&]ladder=/.test(location.hash));
  await page.locator('.session-head h2').getByText(topicName, { exact: true }).waitFor();
  const sessionCount = page.locator('.walk-count');
  const stepCount = Number(/מתוך (\d+)/.exec(await sessionCount.innerText())?.[1]);
  assert.ok(stepCount >= 1 && stepCount <= 3, `a ladder of 1 to 3 questions, not ${stepCount}`);
  assert.equal(await page.locator('.question-row').count(), 1, 'one question at a time');
  assert.equal(
    await page.locator('.search-bar, .facet-panel').count(),
    0,
    'no search and no filters on a ladder',
  );
  await page.locator('.question-row').getByRole('button', { name: 'סימון השאלה' }).click();
  await page.getByRole('menuitemcheckbox', { name: 'פתרתי' }).click();
  await page.locator('.question-row.is-done').waitFor();
  for (let i = 0; i < stepCount; i++) {
    assert.equal(
      await page.locator('.question-row .reserved-tag').count(),
      0,
      'the plan never opens a question kept for a simulation',
    );
    await page.locator('.walk-next').click();
  }
  // Its end sums the session up by the marks, and offers what is next.
  const end = page.locator('.session-end');
  await end.getByText('נפתרו 1').waitFor();
  // More, as the student asks: one more question of the topic, shown at once.
  await end.getByRole('button', { name: 'עוד שאלה בנושא' }).click();
  await sessionCount
    .getByText(`שאלה ${stepCount + 1} מתוך ${stepCount + 1}`, { exact: true })
    .waitFor();
  await page.locator('.walk-next').click();
  // Only the student says a topic is finished, at its end; a second tap takes it back.
  await end.getByRole('button', { name: 'סיימתי את הנושא' }).click();
  await page.waitForFunction(
    () => document.querySelector('.ladder-finish button')?.getAttribute('aria-pressed') === 'true',
  );
  await end.getByRole('button', { name: 'לכל השאלות בנושא' }).click();
  await page.waitForFunction(
    () =>
      /[?&]topic=/.test(location.hash) &&
      /[?&]reserved=hidden/.test(location.hash) &&
      !/[?&]ladder=/.test(location.hash),
  );
  await page.locator('.questions-count').getByText('בלי מבחני הסימולציה').waitFor();
  // A finished topic stays in today's topics, checked: the mark never moves the plan.
  await page.goto(`${url}#/course/discrete?tab=practice`);
  await plan
    .locator('button.plan-topic.is-finished')
    .getByText(topicName, { exact: true })
    .waitFor();
  // More topics today: the next one in a tap, or one picked from those to come.
  const todayCount = await plan.locator('button.plan-topic').count();
  await plan.getByRole('button', { name: 'עוד נושא להיום' }).click();
  await plan.locator('button.plan-topic').nth(todayCount).waitFor();
  await plan.getByRole('button', { name: 'בחירת נושא' }).click();
  await plan.locator('.plan-more-list .topic-link').last().click();
  await plan
    .locator('button.plan-topic')
    .nth(todayCount + 1)
    .waitFor();
  assert.equal(await plan.locator('.plan-more-list').count(), 0, 'the list closes once picked');
  await page.getByRole('button', { name: 'הגדרות', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'איפוס ההתקדמות' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'איפוס', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'מחיקת התוכנית' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'סגירת ההגדרות' }).click();
  await page.locator('.plan-countdown').waitFor({ state: 'detached' });
  await page.goto(`${url}#/course/discrete?tab=practice`);
  await plan.getByRole('button', { name: 'בניית התוכנית' }).waitFor();
  step(
    'plan: a date builds it, it survives a reload, a topic opens its ladder, takes more questions and stays when marked finished, more topics join today, the settings delete it',
  );

  // From the middle of the plan, a finished topic brings one review question a day. An exam in
  // 4 days gives half the topics today; seen from tomorrow, half were given.
  const inDays = (n) =>
    page.evaluate((n) => {
      const d = new Date();
      d.setDate(d.getDate() + n);
      const pad = (v) => String(v).padStart(2, '0');
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    }, n);
  await pickDay(plan, 'תאריך המבחן', await inDays(4));
  await plan.getByRole('button', { name: 'בניית התוכנית' }).click();
  assert.equal(await plan.locator('.plan-review').count(), 0, 'no review on the first day');
  await plan.locator('button.plan-topic').first().click();
  await page.waitForFunction(() => /[?&]ladder=/.test(location.hash));
  await page.evaluate(() => (location.hash += '&at=end'));
  await page.locator('.session-end').getByRole('button', { name: 'סיימתי את הנושא' }).click();
  await page.waitForFunction(
    () => document.querySelector('.ladder-finish button')?.getAttribute('aria-pressed') === 'true',
  );
  const yesterday = await inDays(-1);
  await page.evaluate((day) => {
    const saved = JSON.parse(localStorage.getItem('pastpaper:plan_80181') ?? '{}');
    localStorage.setItem('pastpaper:plan_80181', JSON.stringify({ ...saved, day }));
  }, yesterday);
  // A new hash alone keeps the page; the plan is read again only on a load.
  await page.goto(`${url}#/course/discrete?tab=practice`);
  await page.reload();
  await plan.locator('.plan-review button').click();
  await page.waitForFunction(
    () => /[?&]review=/.test(location.hash) && /[?&]ladder=/.test(location.hash),
  );
  await page.locator('.question-row').first().waitFor();
  assert.equal(await page.locator('.question-row').count(), 1, 'a review is one question');
  await page.locator('.session-kicker').getByText('שאלת חזרה').waitFor();
  await page.locator('.walk-next').click();
  assert.equal(await page.locator('.ladder-finish').count(), 0, 'no finishing from a review');
  step('plan: from its middle, a finished topic brings one review question, alone on its screen');

  // The day's questions one at a time: next and back, on to the next topic, resumed where it
  // stopped, and at the end the topics to mark finished and more.
  await page.goto(`${url}#/course/discrete?tab=practice`);
  await plan.getByRole('button', { name: 'להתחיל את היום' }).click();
  await page.waitForFunction(() => /[?&]walk=/.test(location.hash));
  const walkCount = page.locator('.walk-count');
  let total = Number(/מתוך (\d+)/.exec(await walkCount.innerText())?.[1]);
  assert.ok(total > 3, `a day of several questions, not ${total}`);
  assert.equal(await page.locator('.question-row').count(), 1, 'one question at a time');
  assert.equal(await page.getByRole('button', { name: 'הקודמת' }).count(), 0, 'no back at first');
  const nextTopic = page.getByRole('button', { name: 'לנושא הבא' });
  for (let i = 0; i < 6 && !(await nextTopic.count()); i++) {
    await page.locator('.walk-next').click();
    await walkCount.getByText(`שאלה ${i + 2} מתוך`).waitFor();
  }
  // At a topic's last question it may give one more before the next topic.
  const lastOfTopic = Number(/שאלה (\d+)/.exec(await walkCount.innerText())?.[1]);
  await page.getByRole('button', { name: 'עוד שאלה בנושא' }).click();
  await walkCount.getByText(`שאלה ${lastOfTopic + 1} מתוך ${total + 1}`, { exact: true }).waitFor();
  total += 1;
  // Each question has its step in the head, to go straight to it.
  const steps = page.locator('.session-steps button');
  assert.equal(await steps.count(), total, 'a step for each question');
  await steps.first().click();
  await walkCount.getByText(`שאלה 1 מתוך ${total}`, { exact: true }).waitFor();
  await steps.nth(lastOfTopic).click();
  await walkCount.getByText(`שאלה ${lastOfTopic + 1} מתוך`).waitFor();
  const at = await walkCount.innerText();
  await nextTopic.click();
  await page.getByRole('button', { name: 'הקודמת' }).click();
  await walkCount.getByText(at, { exact: true }).waitFor();
  await page.locator('.session-head').getByRole('button', { name: 'לתרגול' }).click();
  await plan.getByText(at, { exact: true }).waitFor();
  await plan.getByRole('button', { name: 'להמשיך' }).click();
  await walkCount.getByText(at, { exact: true }).waitFor();
  await page.goto(`${url}#/course/discrete?tab=search&walk=end`);
  await page.getByRole('heading', { name: `סיימתם ${total} שאלות` }).waitFor();
  // The end goes back to the last question too.
  await page.locator('.session-end + .walk-nav').getByRole('button', { name: 'הקודמת' }).click();
  await walkCount.getByText(`שאלה ${total} מתוך ${total}`, { exact: true }).waitFor();
  await page.locator('.walk-next').click();
  const mark = page.locator('.walk-end-topics button').last();
  const marked = () =>
    page.waitForFunction(
      (on) =>
        [...document.querySelectorAll('.walk-end-topics button')]
          .at(-1)
          ?.getAttribute('aria-pressed') === on,
      String(on),
    );
  let on = true;
  await mark.click();
  await marked();
  // A mark made by mistake is taken back from the line that says it was made.
  await page.getByRole('status').getByText('סימנתם שסיימתם את הנושא.').waitFor();
  await page.getByRole('status').getByRole('button', { name: 'לבטל' }).click();
  on = false;
  await marked();
  await mark.click();
  on = true;
  await marked();
  await page.getByRole('button', { name: 'עוד נושא להיום' }).click();
  await walkCount.getByText(`מתוך`).waitFor();
  // It joins today before the review question, so the walk grows and goes on from there.
  const [, now, of] = /שאלה (\d+) מתוך (\d+)/.exec(await walkCount.innerText()) ?? [];
  assert.ok(
    Number(of) > total && Number(now) >= total - 1,
    'a topic added at the end walks on to its questions',
  );

  await page.getByRole('button', { name: 'הגדרות', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'מחיקת התוכנית' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'סגירת ההגדרות' }).click();
  step(
    "plan: today's questions one at a time, on to the next topic, resumed, finished and more at the end",
  );

  // A question marked hard comes back the next day, as a row of today's list and in the walk.
  await page.goto(`${url}#/course/discrete?tab=practice`);
  await pickDay(plan, 'תאריך המבחן', await inDays(12));
  await plan.getByRole('button', { name: 'בניית התוכנית' }).click();
  await plan.locator('button.plan-topic').first().click();
  await page.locator('.question-row').first().getByRole('button', { name: 'סימון השאלה' }).click();
  await page.getByRole('menuitemcheckbox', { name: 'קשה' }).click();
  await page.goto(`${url}#/course/discrete?tab=practice`);
  await plan.locator('button.plan-topic').first().waitFor();
  assert.equal(await plan.locator('.plan-review-tag.is-hard').count(), 0, 'not on the day marked');
  await page.evaluate((day) => {
    const saved = JSON.parse(localStorage.getItem('pastpaper:plan_80181') ?? '{}');
    const hard = Object.fromEntries(
      Object.keys(saved.hard ?? {}).map((k) => [k, { since: day, times: 0 }]),
    );
    localStorage.setItem('pastpaper:plan_80181', JSON.stringify({ ...saved, day, hard }));
  }, yesterday);
  await page.reload();
  await plan.locator('.plan-review-tag.is-hard').waitFor();
  await plan.getByRole('button', { name: 'להתחיל את היום' }).click();
  await page.locator('.walk-next').waitFor();
  for (let i = 0; i < 40 && !(await page.locator('.walk-topic .is-hard').count()); i++) {
    const before = await page.locator('.walk-count').innerText();
    await page.locator('.walk-next').click();
    await page.waitForFunction(
      (b) => document.querySelector('.walk-count')?.textContent !== b,
      before,
      { timeout: 3000 },
    );
  }
  await page.locator('.walk-topic .is-hard').waitFor();
  // Taking the mark off stops it coming back; it is also how this test leaves no mark behind.
  await page.getByRole('button', { name: 'סימון השאלה' }).click();
  await page.getByRole('menuitemcheckbox', { name: 'קשה' }).click();
  await page.waitForFunction(() => !localStorage.getItem('pastpaper:labels_80181'));
  await page.getByRole('button', { name: 'הגדרות', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'מחיקת התוכנית' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'סגירת ההגדרות' }).click();
  step('plan: a question marked hard comes back the next day, in the list and in the walk');

  // Editing the plan: a topic to tomorrow, to another day, out of the plan and back, to today.
  await page.goto(`${url}#/course/discrete?tab=practice`);
  await pickDay(plan, 'תאריך המבחן', await inDays(12));
  await plan.getByRole('button', { name: 'בניית התוכנית' }).click();
  const todayNames = () =>
    plan.locator('.plan-topics > li.has-menu .plan-topic-name').allInnerTexts();
  const planned = await todayNames();
  const topicMenu = (name) => plan.getByRole('button', { name: `פעולות על הנושא: ${name}` });
  await topicMenu(planned[0]).click();
  await page.getByRole('menuitem', { name: 'להעביר למחר' }).click();
  await page.waitForFunction(
    (n) => document.querySelectorAll('.plan-topics > li.has-menu').length === n,
    planned.length - 1,
  );
  await plan.locator('.plan-days li').first().getByText(planned[0]).waitFor();
  await topicMenu(planned[1]).click();
  await page.getByRole('menuitem', { name: 'ליום אחר' }).click();
  await page.getByRole('menuitem').last().click();
  await page.waitForFunction(
    (n) => document.querySelectorAll('.plan-topics > li.has-menu').length === n,
    planned.length - 2,
  );
  await topicMenu(planned[2]).click();
  await page.getByRole('menuitem', { name: 'להוריד מהתוכנית' }).click();
  await plan.getByRole('button', { name: /^כל התוכנית/ }).click();
  await plan.getByRole('button', { name: `להחזיר: ${planned[2]}` }).click();
  await plan.locator('.plan-dropped').waitFor({ state: 'detached' });
  assert.ok(
    (await plan.locator('.plan-days-all').innerText()).includes(planned[2]),
    'a topic brought back is in the plan again',
  );
  await topicMenu(planned[0]).click();
  await page.getByRole('menuitem', { name: 'להעביר להיום' }).click();
  await plan
    .locator('.plan-topics .plan-topic-name')
    .getByText(planned[0], { exact: true })
    .waitFor();
  // A topic over two days: today its first, and the next day of study its second; undone.
  await topicMenu(planned[0]).click();
  await page.getByRole('menuitem', { name: 'עוד יום לנושא' }).click();
  await plan.locator('.plan-topics .plan-topic-meta').getByText('יום 1 מתוך 2').waitFor();
  await plan.locator('.plan-days-all').getByText(`${planned[0]} (יום 2 מתוך 2)`).waitFor();
  await plan.getByRole('status').getByText('הנושא יקבל עוד יום.').waitFor();
  await plan.getByRole('status').getByRole('button', { name: 'לבטל' }).click();
  await plan.locator('.plan-topics .plan-topic-meta').getByText('יום 1 מתוך 2').waitFor({
    state: 'detached',
  });
  // Kept this time: the next day goes on with the topic from the question its first day
  // stopped at, and the walk gives none of the first day's again.
  await topicMenu(planned[0]).click();
  await page.getByRole('menuitem', { name: 'עוד יום לנושא' }).click();
  await plan.locator('.plan-topics .plan-topic-meta').getByText('יום 1 מתוך 2').waitFor();
  const walkKeys = async (name) => {
    await plan.getByRole('button', { name: 'להתחיל את היום' }).click();
    await page.locator('.walk-next').waitFor();
    const keys = [];
    for (let i = 0; i < 80 && (await page.locator('.walk-next').count()); i++) {
      if ((await page.locator('.walk-topic').innerText()).includes(name))
        keys.push(new URLSearchParams(page.url().split('?')[1]).get('walk'));
      // On by the head's count, which the screen redraws, not by the address, which runs ahead.
      const before = await page.locator('.walk-count').innerText();
      await page.locator('.walk-next').click();
      await page.waitForFunction(
        (b) => document.querySelector('.walk-count')?.textContent !== b,
        before,
        { timeout: 3000 },
      );
    }
    await page.goto(`${url}#/course/discrete?tab=practice`);
    return keys;
  };
  const firstDay = await walkKeys(planned[0]);
  assert.ok(firstDay.length > 0, 'the first day gives the topic questions');
  await page.evaluate((day) => {
    const saved = JSON.parse(localStorage.getItem('pastpaper:plan_80181') ?? '{}');
    localStorage.setItem('pastpaper:plan_80181', JSON.stringify({ ...saved, day }));
  }, yesterday);
  await page.reload();
  await plan.locator('.plan-topics .plan-topic-meta').getByText('יום 2 מתוך 2').waitFor();
  const secondDay = await walkKeys(planned[0]);
  assert.ok(secondDay.length > 0, 'the second day gives the topic questions too');
  assert.ok(
    secondDay.every((k) => !firstDay.includes(k)),
    'none of them the first day gave',
  );
  // Its ladder, opened from its row, starts where the first day stopped.
  await plan.locator('button.plan-topic').filter({ hasText: planned[0] }).click();
  await page
    .locator('.walk-count')
    .getByText(new RegExp(`^שאלה ${firstDay.length + 1} מתוך`))
    .waitFor();
  await page.goto(`${url}#/course/discrete?tab=practice`);
  await page.getByRole('button', { name: 'הגדרות', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'מחיקת התוכנית' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'סגירת ההגדרות' }).click();
  step(
    'plan: a topic moves to tomorrow, to another day or back to today, leaves the plan and returns, takes two days going on the next, and each change is undone',
  );

  // Settings, folded under the date: today kept free, the goal to pass, a topic already known.
  await page.goto(`${url}#/course/discrete?tab=practice`);
  await pickDay(plan, 'תאריך המבחן', await inDays(12));
  await plan.getByText('להתאים את התוכנית', { exact: true }).click();
  const [todayName, todayCell, weekLater, examEve] = await page.evaluate(() => {
    const names = ['יום א׳', 'יום ב׳', 'יום ג׳', 'יום ד׳', 'יום ה׳', 'יום ו׳', 'שבת'];
    const label = (d) =>
      `${names[d.getDay()]} ${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}`;
    const now = new Date();
    const ahead = (n) => label(new Date(now.getTime() + n * 864e5));
    return [names[now.getDay()], label(now), ahead(7), ahead(11)];
  });
  const dayCell = (name) => plan.getByRole('button', { name, exact: true });
  const pressed = async (name) => (await dayCell(name).getAttribute('aria-pressed')) === 'true';
  // A weekday's name frees it every week; one of its days can come back to study.
  await dayCell(todayName).click();
  assert.ok((await pressed(todayCell)) && (await pressed(weekLater)), 'the weekday is free');
  await dayCell(weekLater).click();
  assert.ok((await pressed(todayCell)) && !(await pressed(weekLater)), 'one day came back');
  await plan.getByText(/^\d+ ימי לימוד ו־2 ימי חזרה עד המבחן$/).waitFor();
  // A day of the last review is freed by its own tap, and comes back.
  await dayCell(examEve).click();
  await plan.getByText(/^\d+ ימי לימוד ו־יום חזרה אחד עד המבחן$/).waitFor();
  await dayCell(examEve).click();
  await plan.getByText(/^\d+ ימי לימוד ו־2 ימי חזרה עד המבחן$/).waitFor();
  // The days of review are the student's to set, one at a time.
  await plan.getByRole('button', { name: 'עוד יום חזרה' }).click();
  await plan.getByText(/^\d+ ימי לימוד ו־3 ימי חזרה עד המבחן$/).waitFor();
  await plan.getByRole('button', { name: 'יום חזרה אחד פחות' }).click();
  await plan.getByText(/^\d+ ימי לימוד ו־2 ימי חזרה עד המבחן$/).waitFor();
  await plan.getByRole('radio', { name: /^לעבור את המבחן/ }).check();
  await plan.getByText(/במבחנים קודמים מה שנשאר כיסה בממוצע \d+%/).waitFor();
  // A midterm: the plan on the topics picked, here a chapter whole, and the simulation may
  // follow it.
  const scope = plan.getByRole('combobox', { name: 'על מה המבחן?' });
  await scope.selectOption('part');
  await plan
    .getByText('סמנו את הנושאים שייכללו במבחן. עד שתסמנו, התוכנית תהיה על כל הקורס.')
    .waitFor();
  const scopeSet = plan.locator('.plan-tuning fieldset').nth(1);
  await scopeSet
    .getByRole('button', { name: /^כל הפרק: / })
    .first()
    .click();
  const inScope = await scopeSet.locator('.plan-chips .plan-chip[aria-pressed=true]').count();
  assert.ok(inScope > 0, 'a chapter is picked whole');
  assert.equal(
    await plan.locator('.plan-reserved').count(),
    0,
    'the form says a midterm keeps no exam aside',
  );
  const knownSet = plan.locator('.plan-tuning fieldset').last();
  // A whole chapter is taken from its row, folded or not, and given back the same way.
  const whole = knownSet.getByRole('button', { name: /^כל הפרק: / }).first();
  await whole.click();
  assert.equal(await whole.getAttribute('aria-pressed'), 'true', 'the whole chapter is known');
  await whole.click();
  assert.equal(await whole.getAttribute('aria-pressed'), 'false', 'and given back');
  const known = knownSet.locator('.plan-chips .plan-chip').first();
  const knownName = await known.innerText();
  await known.click();
  await plan.getByRole('button', { name: 'בניית התוכנית' }).click();
  await plan.getByText('היום יום חופש').waitFor();
  assert.equal(
    await plan.locator('.plan-topics > li.has-menu').count(),
    0,
    'a free day has no topics',
  );
  await plan.getByRole('button', { name: /^כל התוכנית/ }).click();
  await plan.getByRole('button', { name: `להחזיר: ${knownName}` }).waitFor();
  // The settings open again as they were, and change.
  // The plan's menu opens its settings unfolded.
  await plan.getByRole('button', { name: 'ניהול התוכנית' }).click();
  await plan.getByRole('menuitem', { name: 'להתאים את התוכנית' }).click();
  const again = knownSet.getByRole('button', { name: knownName, exact: true });
  assert.equal(await again.getAttribute('aria-pressed'), 'true', 'the known topic stays ticked');
  assert.equal(await scope.inputValue(), 'part', 'the exam stays on the topics picked');
  assert.equal(
    await scopeSet.locator('.plan-chips .plan-chip[aria-pressed=true]').count(),
    inScope,
    'and on the same ones',
  );
  await again.click();
  await dayCell(todayName).click();
  assert.ok(!(await pressed(todayCell)) && !(await pressed(weekLater)), 'the weekday is back');
  await plan.getByRole('button', { name: 'שמירה' }).click();
  await plan.locator('.plan-topics > li.has-menu').first().waitFor();
  // Deleted from its own menu with no question asked, and back in a tap, as it was.
  const savedPlan = await page.evaluate(() => localStorage.getItem('pastpaper:plan_80181'));
  await plan.getByRole('button', { name: 'ניהול התוכנית' }).click();
  await plan.getByRole('menuitem', { name: 'מחיקת התוכנית' }).click();
  await plan.getByRole('button', { name: 'בניית התוכנית' }).waitFor();
  await plan.getByRole('status').getByRole('button', { name: 'לבטל' }).click();
  await plan.locator('.plan-topics > li.has-menu').first().waitFor();
  assert.equal(
    await page.evaluate(() => localStorage.getItem('pastpaper:plan_80181')),
    savedPlan,
    'the plan comes back whole',
  );
  await page.goto(`${url}#/course/discrete?tab=practice`);
  await page.getByRole('button', { name: 'להתחיל סימולציה' }).click();
  await page.getByRole('radio', { name: /^רק הנושאים של התוכנית \(\d+\)/ }).waitFor();
  assert.ok(
    await page.getByRole('radio', { name: 'כל הקורס' }).isChecked(),
    'the simulation is on the whole course unless asked',
  );
  await page.goto(`${url}#/course/discrete?tab=practice`);
  await page.getByRole('button', { name: 'הגדרות', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'מחיקת התוכנית' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'סגירת ההגדרות' }).click();
  // A plan for part of the course kept no exam aside, the student having chosen none; the
  // default comes back for the tests that follow.
  const keptAside = await page.evaluate(() => {
    const value = localStorage.getItem('pastpaper:reserved_80181');
    localStorage.removeItem('pastpaper:reserved_80181');
    return JSON.parse(value ?? 'null')?.count;
  });
  assert.equal(keptAside, 0, 'a midterm keeps no exam aside');
  await page.reload();
  step(
    'plan: its settings keep days free, cover the topics picked, aim to pass and leave out known topics, and change',
  );

  // The simulation: composed to the course's shape, which the student may change; the clock
  // runs from the saved start; only the questions show; checking marks them.
  await page.goto(`${url}#/course/discrete?tab=practice`);
  await page.getByRole('button', { name: 'להתחיל סימולציה' }).click();
  await page.getByText(/^9 שאלות במבנה של המבחן/).waitFor();
  await page.getByRole('button', { name: /^פחות שאלות: פרק ב/ }).click();
  await page.getByText(/^8 שאלות במבנה של המבחן/).waitFor();
  await page.getByLabel('שעות').fill('0');
  await page.getByLabel('דקות').fill('1');
  await page.locator('.sim-start').getByRole('button', { name: 'להתחיל' }).click();
  await page.locator('.sim-clock').waitFor();
  assert.match(page.url(), /sim=1/, 'the simulation has its own address');
  assert.equal(await page.locator('.sim-run .paper-question').count(), 8, 'the shape as changed');
  assert.equal(
    await page.locator('.sim-run :is(.question-tags, .question-topic-parts, .study-menu)').count(),
    0,
    'no topic, type or mark during the exam',
  );
  const simKeys = await page.evaluate(() => {
    const saved = JSON.parse(localStorage.getItem('pastpaper:sim_80181'));
    saved.current.startedAt -= 2 * 60 * 1000;
    localStorage.setItem('pastpaper:sim_80181', JSON.stringify(saved));
    return saved.current.parts.flatMap((p) => p.questions.map((q) => q.key));
  });
  await page.reload();
  await page.getByText('הזמן נגמר.').waitFor();
  await page.getByRole('button', { name: 'עוד קצת' }).click();
  await page.getByText('הזמן נגמר.').waitFor({ state: 'detached' });
  await page.getByRole('button', { name: 'סיימתי' }).click();
  // Back to the exam from the check, by mistake or not, and on to the check again.
  await page.getByRole('button', { name: 'חזרה למבחן' }).click();
  await page.locator('.sim-clock').waitFor();
  await page.getByRole('button', { name: 'סיימתי' }).click();
  const results = page.locator('.sim-result [role=group]');
  await results.nth(0).getByRole('button', { name: 'פתרתי' }).click();
  await results.nth(1).getByRole('button', { name: 'לא' }).click();
  await page.getByText('ציון משוער: 13', { exact: true }).waitFor();
  await page.getByRole('heading', { name: 'נושאים לחזור אליהם' }).waitFor();
  await page.getByRole('button', { name: 'לסיים' }).click();
  await page.locator('.practice-home').waitFor();
  const marks = await page.evaluate(() => [
    JSON.parse(localStorage.getItem('pastpaper:progress_80181') ?? '[]'),
    JSON.parse(localStorage.getItem('pastpaper:labels_80181') ?? '{}'),
  ]);
  assert.ok(marks[0].includes(simKeys[0]), 'solved is marked done');
  assert.ok(marks[1][simKeys[1]]?.includes('hard'), 'not solved is marked hard');
  assert.ok(marks[1][simKeys[2]]?.includes('hard'), 'not checked is marked hard');
  // Cancelled: asked once, nothing marked, and its questions free for the next one.
  await page.getByRole('button', { name: 'להתחיל סימולציה' }).click();
  await page.locator('.sim-start').getByRole('button', { name: 'להתחיל' }).click();
  await page.locator('.sim-clock').waitFor();
  await page.getByRole('button', { name: 'לבטל את הסימולציה' }).click();
  await page.getByRole('button', { name: 'לא', exact: true }).click();
  await page.getByRole('button', { name: 'לבטל את הסימולציה' }).click();
  await page.getByRole('button', { name: 'כן, לבטל' }).click();
  await page.locator('.practice-home').waitFor();
  const afterCancel = await page.evaluate(() => [
    JSON.parse(localStorage.getItem('pastpaper:sim_80181') ?? '{}'),
    JSON.parse(localStorage.getItem('pastpaper:progress_80181') ?? '[]'),
  ]);
  assert.equal(afterCancel[0].current, null, 'the cancelled simulation is gone');
  assert.deepEqual(afterCancel[0].used, simKeys, 'its questions are given back');
  assert.deepEqual(afterCancel[1], marks[0], 'nothing marked');
  // A quiz of the hard ones starts at once from their card: untimed, a few questions each worth
  // the same; one solved is no longer hard.
  const hardNow = Object.keys(marks[1]).filter((k) => marks[1][k].includes('hard'));
  await page
    .getByRole('region', { name: 'שאלות קשות' })
    .getByRole('button', { name: 'בוחן', exact: true })
    .click();
  await page.locator('.sim-clock').waitFor();
  assert.ok(!(await page.locator('.sim-clock').innerText()).includes('/'), 'a clock with no end');
  assert.equal(await page.locator('.sim-run .paper-question').count(), 4, 'four questions');
  await page.emulateMedia({ media: 'print' });
  assert.ok(await page.locator('.sim-run h2').isVisible(), 'a running simulation prints titled');
  assert.equal(await page.locator('.sim-clock').isVisible(), false, 'without its clock');
  assert.equal(await page.locator('.sim-run button:visible').count(), 0, 'or its controls');
  await page.emulateMedia({ media: 'screen' });
  const shortKeys = await page.evaluate(() =>
    JSON.parse(localStorage.getItem('pastpaper:sim_80181')).current.parts.flatMap((p) =>
      p.questions.map((q) => q.key),
    ),
  );
  assert.ok(
    shortKeys.every((k) => hardNow.includes(k)),
    'only questions marked hard',
  );
  await page.getByRole('button', { name: 'סיימתי' }).click();
  await page
    .locator('.sim-result [role=group]')
    .first()
    .getByRole('button', { name: 'פתרתי' })
    .click();
  await page.getByText('ציון משוער: 25', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'לסיים' }).click();
  await page.locator('.practice-home').waitFor();
  const afterShort = await page.evaluate(() =>
    JSON.parse(localStorage.getItem('pastpaper:labels_80181') ?? '{}'),
  );
  assert.ok(!afterShort[shortKeys[0]]?.includes('hard'), 'solved is no longer hard');
  assert.ok(afterShort[shortKeys[1]]?.includes('hard'), 'not solved stays hard');
  // The quiz card: a topic chosen already, and one tap to start.
  const quizCard = page.getByRole('region', { name: 'בוחן' });
  assert.ok(await quizCard.getByRole('combobox').inputValue(), 'a topic by default');
  await quizCard.getByRole('combobox').selectOption({ index: 3 });
  const quizTopic = await quizCard.locator('option:checked').innerText();
  await quizCard.getByRole('button', { name: 'להתחיל' }).click();
  await page.locator('.sim-clock').waitFor();
  await page.getByRole('button', { name: 'לבטל את הסימולציה' }).click();
  await page.getByRole('button', { name: 'כן, לבטל' }).click();
  await page.locator('.practice-home').waitFor();
  // More: its own screen, the topic picked, others by chapter, only the hard ones, a time.
  await quizCard.getByRole('combobox').selectOption({ label: quizTopic });
  await quizCard.getByRole('button', { name: 'להתאים את הבוחן' }).click();
  await page.getByRole('heading', { name: 'בוחן', exact: true }).waitFor();
  assert.equal(
    await page
      .locator('.sim-quiz')
      .getByRole('button', { name: quizTopic, exact: true })
      .getAttribute('aria-pressed'),
    'true',
    'the topic of the card',
  );
  assert.equal(await page.getByRole('radio').count(), 0, 'no exam to pick');
  await page.locator('.sim-quiz').getByRole('button', { name: quizTopic, exact: true }).click();
  await page.getByText('בלי נושא שנבחר, הבוחן מכל הנושאים, קודם הצפויים במבחן.').waitFor();
  await page.getByRole('button', { name: /^רק שאלות קשות · \d+$/ }).click();
  assert.equal(await page.getByLabel('דקות').count(), 0, 'no time by default');
  await page.getByLabel('עם זמן').check();
  await page.getByText(/^\d+ שאלות · [\d.]+ נק׳ כל אחת · \d+:\d\d שעות$/).waitFor();
  await page.getByLabel('עם זמן').uncheck();
  await page.getByText(/ · בלי זמן$/).waitFor();
  await page.locator('.sim-start').getByRole('button', { name: 'להתחיל' }).click();
  await page.locator('.sim-clock').waitFor();
  await page.getByRole('button', { name: 'לבטל את הסימולציה' }).click();
  await page.getByRole('button', { name: 'כן, לבטל' }).click();
  await page.locator('.practice-home').waitFor();
  // From the plan, in its last days.
  await page.goto(`${url}#/course/discrete?tab=practice`);
  await pickDay(plan, 'תאריך המבחן', await inDays(5));
  await plan.getByRole('button', { name: 'בניית התוכנית' }).click();
  await plan.locator('.plan-topics > li.has-menu').first().waitFor();
  const two = await inDays(2);
  const dayBefore = await inDays(-1);
  await page.evaluate(
    ([exam, day]) => {
      const saved = JSON.parse(localStorage.getItem('pastpaper:plan_80181'));
      localStorage.setItem('pastpaper:plan_80181', JSON.stringify({ ...saved, exam, day }));
    },
    [two, dayBefore],
  );
  await page.reload();
  await page
    .getByRole('region', { name: 'חזרה אחרונה' })
    .getByRole('button', { name: 'להתחיל סימולציה' })
    .click();
  await page.locator('.sim-start').waitFor();
  assert.match(
    page.url(),
    /tab=practice.*sim=1|sim=1.*tab=practice/,
    'the plan opens the simulation',
  );
  // An old address of the simulation, in Exams, opens it in Practice.
  await page.goto(`${url}#/course/discrete?tab=exams&sim=1`);
  await page.locator('.sim-start').waitFor();
  assert.equal(
    await page.getByRole('tab', { name: 'תרגול' }).getAttribute('aria-selected'),
    'true',
    'Practice is the tab',
  );
  // Practice's home: any topic of the student's choice opens its ladder, and back.
  await page.goto(`${url}#/course/discrete?tab=practice`);
  const mix = page.locator('.practice-mix');
  await mix.waitFor();
  assert.equal(
    await mix.locator('.mix-go').isDisabled(),
    true,
    'no topic chosen, nothing to start',
  );
  await mix.getByRole('button', { name: /^עוד \d+ נושאים$/ }).click();
  await mix.getByRole('button', { name: 'פחות נושאים' }).waitFor();
  await mix.locator('.mix-chip').nth(1).click();
  await mix.getByRole('button', { name: /^לתרגל · / }).waitFor();
  assert.equal(await mix.locator('.mix-go').isDisabled(), false, 'a topic chosen starts');
  await mix.locator('.mix-go').click();
  await page.locator('.session-head').waitFor();
  assert.equal(
    await page.locator('.year-filter, .lecturer-filter').count(),
    0,
    'the header filters, which Practice does not use, are left out of it',
  );
  // Left by Back, a session opens again where it stopped.
  await page.locator('.walk-next').click();
  await page.locator('.walk-count').getByText('שאלה 2 מתוך').waitFor();
  await page.goBack();
  await page.locator('.practice-home').waitFor();
  await page.locator('.practice-mix').waitFor();
  await page.goForward();
  await page.locator('.walk-count').getByText('שאלה 2 מתוך').waitFor();
  // A topic's end starts a quiz on it at once.
  const ladderKey = new URLSearchParams(page.url().split('?')[1]).get('mix')?.split(',')[0];
  await page.goto(`${url}#/course/discrete?tab=practice&ladder=${ladderKey}&at=end`);
  await page.getByRole('button', { name: 'בוחן על הנושא' }).click();
  await page.locator('.sim-clock').waitFor();
  await page.getByRole('button', { name: 'לבטל את הסימולציה' }).click();
  await page.getByRole('button', { name: 'כן, לבטל' }).click();
  await page.locator('.practice-home').waitFor();
  await page.goto(`${url}#/course/discrete?tab=practice&ladder=${ladderKey}`);
  await page.locator('.session-head').getByRole('button', { name: 'לתרגול' }).click();
  await page.locator('.practice-home').waitFor();
  await page.locator('.year-filter').waitFor({ state: 'detached' });
  await page.goto(`${url}#/course/discrete?tab=exams`);
  await page.locator('.exams-aside').waitFor();
  assert.equal(
    await page
      .locator('.exams-aside')
      .getByRole('button', { name: 'סימולציה', exact: true })
      .count(),
    0,
    'the simulation is no longer in Exams',
  );
  await page.evaluate(() =>
    [
      'pastpaper:plan_80181',
      'pastpaper:sim_80181',
      'pastpaper:progress_80181',
      'pastpaper:labels_80181',
    ].forEach((k) => localStorage.removeItem(k)),
  );
  step(
    'simulation: a shape to change, a clock that runs on, bare questions, a check that marks, quizzes',
  );

  // Exams kept for a simulation: the newest 2 by default, tagged in the lists, managed only in
  // the settings: how many, and whether to leave them out of the lists.
  const tags = (where) => page.locator(`${where} .reserved-tag`);
  await page.goto(`${url}#/course/discrete?tab=exams`);
  // Left out of the lists by default (the owner, 2026-12-12); the rest of this step covers them.
  await page.locator('.exam-item').first().waitFor();
  assert.equal(await tags('.exam-item').count(), 0, 'left out by default');
  await page.evaluate(() =>
    localStorage.setItem('pastpaper:reserved_80181', JSON.stringify({ cover: true })),
  );
  await page.reload();
  await tags('.exam-item').nth(1).waitFor();
  assert.equal(await tags('.exam-item').count(), 2, 'the newest two exams are kept');
  await page.goto(`${url}#/course/discrete?tab=search`);
  await tags('.question-row').first().waitFor();
  // Their questions are listed with the text covered, each shown by its own button.
  const kept = page.locator('.question-row', { has: page.locator('.reserved-tag') }).first();
  await kept.locator('.covered-text[inert]').waitFor();
  assert.equal(
    await page.locator('.question-row:not(:has(.reserved-tag)) .covered').count(),
    0,
    'only the kept questions are covered',
  );
  const covered = await page.locator('.question-row .covered').count();
  await kept.getByRole('button', { name: 'הצגת השאלה' }).click();
  // The eye beside it now covers it again, in the same place.
  await kept.locator('.covered').waitFor({ state: 'detached' });
  await kept.locator('.question-text').first().waitFor();
  assert.equal(
    await page.locator('.question-row .covered').count(),
    covered - 1,
    'showing one question shows only that one',
  );
  await kept.getByRole('button', { name: 'הסתרת השאלה' }).click();
  await kept.locator('.covered').waitFor();
  // The blurred text itself shows it too.
  await kept.getByRole('button', { name: 'לחיצה להצגה' }).click();
  await kept.locator('.covered').waitFor({ state: 'detached' });
  await kept.getByRole('button', { name: 'הסתרת השאלה' }).click();
  await kept.locator('.covered').waitFor();
  assert.equal(await page.locator('.question-row .covered').count(), covered, 'covered again');
  // Beside the questions, the settings' choice adjusted for this view alone: the default is
  // marked, a change is in the address, and the settings stay as they were.
  const view = page.locator('.facet-panel').getByRole('group', { name: 'מבחני סימולציה' });
  await view.getByRole('button', { name: 'מטושטשות (ברירת המחדל)', pressed: true }).waitFor();
  const savedView = await page.evaluate(() => localStorage.getItem('pastpaper:reserved_80181'));
  await view.getByRole('button', { name: 'גלויות' }).click();
  await page.waitForFunction(() => /[?&]reserved=open/.test(location.hash));
  await page.locator('.question-row .covered').first().waitFor({ state: 'detached' });
  assert.equal((await tags('.question-row').count()) > 0, true, 'open, they keep their tag');
  await view.getByRole('button', { name: 'מוסתרות' }).click();
  await tags('.question-row').first().waitFor({ state: 'detached' });
  assert.equal(
    await page.evaluate(() => localStorage.getItem('pastpaper:reserved_80181')),
    savedView,
    'the filter never changes the settings',
  );
  await page.reload();
  await view.getByRole('button', { name: 'מוסתרות', pressed: true }).waitFor();
  // Back to the default, which leaves the address.
  await view.getByRole('button', { name: 'מטושטשות (ברירת המחדל)' }).click();
  await page.waitForFunction(() => !/[?&]reserved=/.test(location.hash));
  await kept.locator('.covered').waitFor();
  // The topics outside the syllabus, chips like every filter: hidden by default, shown on a tap.
  const outside = page.locator('.facet-panel').getByRole('group', { name: 'נושאים שלא בחומר' });
  await outside.getByRole('button', { name: 'מוסתרים (ברירת המחדל)', pressed: true }).waitFor();
  await outside.getByRole('button', { name: 'מוצגים' }).click();
  await page.waitForFunction(() => /[?&]showExcl=1/.test(location.hash));
  await outside.getByRole('button', { name: 'מוסתרים (ברירת המחדל)' }).click();
  await page.waitForFunction(() => !/[?&]showExcl=/.test(location.hash));
  await page.evaluate(() => localStorage.removeItem('pastpaper:reserved_80181'));
  await page.goto(`${url}#/course/discrete?tab=exams`);
  const settings = page.getByRole('dialog');
  const openSettings = () => page.getByRole('button', { name: 'הגדרות', exact: true }).click();
  const closeSettings = async () => {
    await settings.getByRole('button', { name: 'סגירת ההגדרות' }).click();
    await page.waitForFunction(() => !/[?&]settings=/.test(location.hash));
  };
  const keep = async (n) => {
    await openSettings();
    const count = settings.getByRole('group', { name: 'כמה מהאחרונים' });
    await count.getByRole('button', { name: n, exact: true }).click();
    await closeSettings();
  };
  await keep('בלי');
  await tags('.exam-item').first().waitFor({ state: 'detached' });
  await keep('3');
  await tags('.exam-item').nth(2).waitFor();
  assert.equal(await tags('.exam-item').count(), 3, 'three when asked');
  // By hand: a row per year, its sessions as chips; the newest years first, the rest asked for.
  await openSettings();
  await settings.getByRole('button', { name: 'בחירה', exact: true }).click();
  const pickYears = settings.locator('.reserved-year');
  assert.equal(await pickYears.count(), 4, 'the four newest years');
  const chip = pickYears.nth(2).locator('.reserved-chip').first();
  await chip.click();
  await settings.locator('.reserved-year .reserved-chip[aria-pressed="true"]').nth(2).waitFor();
  await settings.getByRole('button', { name: 'שנים קודמות' }).click();
  await page.waitForFunction(() => document.querySelectorAll('.reserved-year').length > 4);
  await chip.click();
  await closeSettings();
  await keep('2');
  await openSettings();
  const listing = settings.getByRole('group', { name: 'בלשוניות מבחנים ושאלות' });
  await listing.getByRole('button', { name: 'מוסתרים' }).click();
  await closeSettings();
  await tags('.exam-item').first().waitFor({ state: 'detached' });
  await page.locator('.exams-order').getByText('בלי מבחני הסימולציה').waitFor();
  await page.locator('.exam-item').first().click();
  await page.locator('.paper-head').waitFor();
  assert.equal(await page.locator('.exam-paper .covered').count(), 0, 'other exams are open');
  // An exam kept for a simulation still opens by its address, covered under one button.
  await page.goto(`${url}#/course/discrete?tab=exams&exam=${encodeURIComponent('2025s_ב_I')}`);
  await tags('.paper-head').waitFor();
  const paperCover = page.locator('.exam-paper .covered').first();
  await paperCover.waitFor();
  assert.equal(
    await page.locator('.exam-paper .covered').count(),
    await page.locator('.paper-question:not(.is-missing)').count(),
    'every question on the paper is covered',
  );
  const pagerBox = () => page.locator('.paper-head-tools > :first-child').boundingBox();
  const pagerBefore = await pagerBox();
  // Covered, printing waits in its place, faded, and says why; a tap prints nothing.
  const held = page
    .locator('.paper-head')
    .getByRole('button', { name: 'כדי להדפיס, קודם מציגים את השאלות' });
  assert.equal(await held.getAttribute('aria-disabled'), 'true', 'printing waits');
  await page
    .locator('.paper-head')
    .getByRole('button', { name: 'הצגת השאלות', exact: true })
    .click();
  await paperCover.waitFor({ state: 'detached' });
  assert.equal(await page.locator('.exam-paper .covered').count(), 0, 'one eye shows them all');
  // Printing comes with the questions shown, in a place kept for it: nothing moves.
  await page.locator('.paper-head').getByRole('button', { name: 'להדפסה' }).waitFor();
  assert.deepEqual(await pagerBox(), pagerBefore, 'the eye stays where it was');
  await page.locator('.paper-head').getByRole('button', { name: 'הסתרת השאלות' }).click();
  await paperCover.waitFor();
  await paperCover.getByRole('button', { name: 'לחיצה להצגה' }).click();
  assert.equal(
    await page.locator('.exam-paper .covered').count(),
    0,
    'a tap on one shows them all',
  );
  await page.locator('.paper-head').getByRole('button', { name: 'הסתרת השאלות' }).click();
  await paperCover.waitFor();
  await page.reload();
  await paperCover.waitFor();
  await page.goto(`${url}#/course/discrete?tab=search`);
  await page.locator('.question-row').first().waitFor();
  assert.equal(await tags('.question-row').count(), 0, 'left out of the questions too');
  // Openly: tagged, never covered, and it lasts.
  await openSettings();
  await listing.getByRole('button', { name: 'גלויים' }).click();
  await closeSettings();
  await tags('.question-row').first().waitFor();
  await page.reload();
  await tags('.question-row').first().waitFor();
  assert.equal(await page.locator('.question-row .covered').count(), 0, 'openly, nothing covered');
  await openSettings();
  await listing.getByRole('button', { name: 'מכוסים' }).click();
  await closeSettings();
  await page.locator('.question-row .covered').first().waitFor();
  await page.goto(`${url}#/course/discrete?tab=practice`);
  await page.locator('.plan-reserved').getByRole('button', { name: 'שינוי' }).click();
  await settings.getByRole('group', { name: 'כמה מהאחרונים' }).waitFor();
  await closeSettings();
  step(
    'reserved: the newest exams tagged and covered until shown, how many and whether listed set in the settings alone, still opened by address',
  );

  await page.goto(`${url}#/course/discrete?tab=insights`);
  const info = page.getByRole('button', { name: 'איך לקרוא את זה' }).first();
  await info.click();
  await page.locator('.insight-info').waitFor();
  assert.equal(await info.getAttribute('aria-expanded'), 'true', 'the "i" says it is open');
  await info.click();
  await page.locator('.insight-info').waitFor({ state: 'detached' });
  step('info: a card explains how to read it, and folds the explanation away');

  await page.getByRole('button', { name: 'הגדרות', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'כהה' }).click();
  await page.waitForFunction(() => document.documentElement.hasAttribute('data-dark'));
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => !/[?&]settings=/.test(location.hash));
  await page.reload();
  assert.ok(
    await page.evaluate(() => document.documentElement.hasAttribute('data-dark')),
    'dark theme is remembered after a reload',
  );
  step('dark theme: applied before the first paint and remembered');

  // Until the visitor chooses, the device decides; a choice then wins over the device.
  const { context: night, page: nightPage } = await open(
    { viewport: { width: 390, height: 800 }, locale: 'he-IL', colorScheme: 'dark' },
    'dark device',
  );
  await nightPage.addInitScript(() => localStorage.setItem('pastpaper:guideSeen', '1'));
  await nightPage.goto(url);
  await nightPage.getByRole('heading', { level: 1 }).waitFor();
  assert.ok(
    await nightPage.evaluate(() => document.documentElement.hasAttribute('data-dark')),
    'a dark device gets the dark theme',
  );
  assert.equal(
    await nightPage.evaluate(() => localStorage.getItem('pastpaper:theme')),
    null,
    'nothing is saved until the visitor chooses',
  );
  await nightPage.getByRole('button', { name: 'הגדרות', exact: true }).click();
  await nightPage.getByRole('dialog').getByRole('button', { name: 'בהיר' }).click();
  await nightPage.waitForFunction(() => !document.documentElement.hasAttribute('data-dark'));
  await nightPage.reload();
  await nightPage.getByRole('heading', { level: 1 }).waitFor();
  assert.ok(
    !(await nightPage.evaluate(() => document.documentElement.hasAttribute('data-dark'))),
    "the visitor's light choice wins over a dark device",
  );
  await nightPage.getByRole('dialog').getByRole('button', { name: 'לפי המכשיר' }).click();
  await nightPage.waitForFunction(() => document.documentElement.hasAttribute('data-dark'));
  assert.equal(
    await nightPage.evaluate(() => localStorage.getItem('pastpaper:theme')),
    null,
    '"by the device" forgets the choice',
  );
  await night.close();
  step('dark theme: a dark device gets it until the visitor chooses');
  await desk.close();

  // ---------- Wording: full by default, a choice in the settings ----------
  const { context: wc, page: wp } = await open(
    { viewport: { width: 1280, height: 800 }, locale: 'he-IL' },
    'wording default',
  );
  await wp.addInitScript(() => localStorage.setItem('pastpaper:guideSeen', '1'));
  await wp.goto(`${url}#/course/infi2?tab=exams&exam=${encodeURIComponent('2025s_ב_I')}`);
  await wp.locator('.paper-question').first().waitFor();
  for (let i = 0; i < 6 && (await wp.locator('.covered-over').count()); i++)
    await wp.locator('.covered-over').first().click();
  const wState = () =>
    wp.locator('.paper-question [data-wording]').first().getAttribute('data-wording');
  await wp.locator('.paper-question [data-wording]').first().waitFor();
  assert.equal(await wState(), 'full', 'full wording by default');
  await wp.getByRole('button', { name: 'הגדרות', exact: true }).click();
  await wp.getByRole('dialog').getByRole('button', { name: 'תקציר', exact: true }).click();
  await wp.keyboard.press('Escape');
  await wp.waitForFunction(() => !/[?&]settings=/.test(location.hash));
  await wp.waitForFunction(
    () =>
      document.querySelector('.paper-question [data-wording]')?.getAttribute('data-wording') ===
      'short',
    null,
    { timeout: 3000 },
  );
  await wp.reload();
  await wp.locator('.paper-question').first().waitFor();
  for (let i = 0; i < 6 && (await wp.locator('.covered-over').count()); i++)
    await wp.locator('.covered-over').first().click();
  await wp.locator('.paper-question [data-wording]').first().waitFor();
  assert.equal(await wState(), 'short', 'the summary choice is remembered');
  await wc.close();
  step('wording: full by default, the summary chosen in the settings is remembered');

  // ---------- Erase everything: asked twice, the second time by typing ----------
  const { context: ec, page: ep } = await open(
    { viewport: { width: 1280, height: 800 }, locale: 'he-IL' },
    'erase all',
  );
  await ep.addInitScript(() => {
    if (sessionStorage.getItem('erased')) return;
    localStorage.setItem('pastpaper:guideSeen', '1');
    localStorage.setItem('other-project:keep', 'yes');
  });
  await ep.goto(`${url}#/course/infi2`);
  await ep.getByRole('heading', { level: 1 }).waitFor();
  await ep.getByRole('button', { name: 'הגדרות', exact: true }).click();
  await ep.getByRole('dialog').getByRole('button', { name: 'מחיקת כל הנתונים' }).click();
  const sure = ep.getByRole('alertdialog').getByRole('button', { name: 'מחיקת הכול' });
  assert.ok(await sure.isDisabled(), 'the red button waits for the word');
  await ep.getByRole('alertdialog').getByRole('textbox').fill('מחיקה');
  assert.ok(await sure.isEnabled(), 'the word unlocks it');
  await ep.getByRole('alertdialog').getByRole('button', { name: 'ביטול' }).click();
  assert.equal(
    await ep.evaluate(() => localStorage.getItem('pastpaper:guideSeen')),
    '1',
    'cancel keeps everything',
  );
  await ep.evaluate(() => sessionStorage.setItem('erased', '1'));
  await ep.getByRole('dialog').getByRole('button', { name: 'מחיקת כל הנתונים' }).click();
  await ep.getByRole('alertdialog').getByRole('textbox').fill('מחיקה');
  await sure.click();
  await ep.waitForFunction(() => !location.hash);
  await ep.getByRole('heading', { level: 1 }).waitFor();
  assert.deepEqual(
    await ep.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('pastpaper:'))),
    [],
    'everything of the site is gone',
  );
  assert.equal(
    await ep.evaluate(() => localStorage.getItem('other-project:keep')),
    'yes',
    "another project's storage is left alone",
  );
  await ec.close();
  step('erase all: asked by typing, cancel keeps, confirm clears the site and only the site');

  // ---------- Two tabs ----------
  // What one tab saves reaches the other, so a mark made in either never erases the other's.
  const { context: twoTabs, page: tabA } = await open(
    { viewport: { width: 1280, height: 800 }, locale: 'he-IL' },
    'two tabs',
  );
  await tabA.addInitScript(() => localStorage.setItem('pastpaper:guideSeen', '1'));
  const exams = `${url}#/course/discrete?tab=exams`;
  await tabA.goto(exams);
  const tabB = await twoTabs.newPage();
  await tabB.goto(exams);
  const markDone = async (page, n) => {
    await page.locator('.study-menu-button:visible').nth(n).click();
    await page.getByRole('menuitemcheckbox').first().click();
  };
  await markDone(tabB, 0);
  await markDone(tabA, 1);
  const saved = await tabA.evaluate(() => localStorage.getItem('pastpaper:progress_80181'));
  assert.equal(JSON.parse(saved ?? '[]').length, 2, `both tabs' marks are kept: ${saved}`);
  await tabA.getByRole('button', { name: 'הסרת סינון השנים' }).click();
  await tabB.getByRole('button', { name: 'הסרת סינון השנים' }).waitFor({ state: 'detached' });
  await tabA.getByRole('button', { name: 'הגדרות', exact: true }).click();
  await tabA.getByRole('dialog').getByRole('button', { name: 'כהה' }).click();
  await tabB.waitForFunction(() => document.documentElement.hasAttribute('data-dark'));
  await twoTabs.close();
  step('two tabs: a mark made in one is kept when the other marks; the years and theme follow');

  // ---------- Storage refused ----------
  // Some browsers refuse storage outright (cookies blocked) or refuse to save (a full quota):
  // the site still works for the visit, it only forgets.
  for (const [name, refuse] of [
    [
      'blocked',
      () =>
        Object.defineProperty(window, 'localStorage', {
          get: () => {
            throw new DOMException('denied', 'SecurityError');
          },
        }),
    ],
    [
      'full',
      () => {
        Storage.prototype.setItem = () => {
          throw new DOMException('full', 'QuotaExceededError');
        };
      },
    ],
  ]) {
    const { context: refused, page: rp } = await open(
      { viewport: { width: 1280, height: 800 }, locale: 'he-IL' },
      `storage ${name}`,
    );
    await rp.addInitScript(refuse);
    await rp.goto(url);
    await rp.locator('.course-card').first().waitFor();
    await rp.goto(`${url}#/course/discrete?tab=exams`);
    const skip = rp.getByRole('button', { name: 'דלגו' });
    if (await skip.isVisible()) await skip.click();
    await rp.locator('.study-menu-button:visible').first().click();
    await rp.getByRole('menuitemcheckbox').first().click();
    await rp.getByRole('button', { name: 'הסרת סינון השנים' }).click();
    await rp.getByRole('button', { name: 'הגדרות', exact: true }).click();
    await rp.getByRole('dialog').getByRole('button', { name: 'כהה' }).click();
    await rp.waitForFunction(() => document.documentElement.hasAttribute('data-dark'));
    await refused.close();
  }
  step('storage refused: blocked or full, the site opens and every choice works for the visit');

  // ---------- A small phone ----------
  // On 320 pixels a number in the mix bar shows whole or not at all: a cut "11%" reads "1%".
  const { context: small, page: sp } = await open(
    { viewport: { width: 320, height: 640 }, locale: 'he-IL' },
    'small phone',
  );
  await sp.addInitScript(() => localStorage.setItem('pastpaper:guideSeen', '1'));
  for (const id of ['discrete', 'algebra2', 'infi2']) {
    await sp.goto(`${url}#/course/${id}?tab=insights`);
    await sp.locator('.ask-bar').first().waitFor();
    const cut = await sp.$$eval('.ask-bar .ask-part', (parts) =>
      parts
        .filter((p) => p.textContent && p.scrollWidth > p.clientWidth)
        .filter((p) => [...p.children].every((c) => getComputedStyle(c).display !== 'none'))
        .map((p) => p.textContent),
    );
    assert.deepEqual(cut, [], `${id}: numbers cut in the mix bar`);
    assert.equal(await sp.getByRole('main').count(), 1, `${id}: one main landmark`);
    await noOverflow(sp, `${id} insights at 320`);
  }
  // The Exams list and an open exam: a control clipped by its row, or a short label broken
  // onto two lines, does not widen the page, so noOverflow alone misses it.
  const cramped = (selector) =>
    sp.$$eval(selector, (els) =>
      els
        .filter((el) => el.getBoundingClientRect().width > 0)
        .filter((el) => {
          const box = el.getBoundingClientRect();
          // The label's text lines, by where each run of text starts: a minimum height or an
          // icon makes a button tall without breaking its label.
          const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
          const tops = [];
          for (let text = walker.nextNode(); text; text = walker.nextNode()) {
            const range = document.createRange();
            range.selectNodeContents(text);
            for (const rect of range.getClientRects()) if (rect.width) tops.push(rect.top);
          }
          const lines = tops.length ? Math.max(...tops) - Math.min(...tops) : 0;
          return box.left < 0 || box.right > innerWidth || lines > 4;
        })
        .map((el) => el.textContent.trim()),
    );
  await sp.goto(`${url}#/course/infi2?tab=exams`);
  await sp.locator('.exams-order .sort-button').waitFor();
  assert.deepEqual(await cramped('.exams-order button'), [], 'exams list toolbar at 320');
  await sp.locator('.exam-item').first().click();
  await sp.locator('.paper-nav').waitFor();
  assert.deepEqual(
    await cramped('.paper-back, .paper-pager.is-compact button'),
    [],
    'exam pager at 320',
  );
  await noOverflow(sp, 'infi2 exam at 320');
  // A long formula of the paper's wording (a set of sixteen strings, a matrix set) breaks into
  // lines or scrolls inside its line; it never pushes a card past the screen.
  for (const [id, code] of [
    ['discrete', '2018w_א_I'],
    ['algebra2', '2017s_א_I'],
  ]) {
    await sp.addInitScript(
      (course) => localStorage.setItem(`pastpaper:yearFrom:${course}`, '0'),
      id === 'discrete' ? '80181' : '80135',
    );
    await sp.goto(`${url}#/course/${id}?tab=exams&exam=${encodeURIComponent(code)}`);
    await sp.reload();
    await sp.locator('.paper-question').first().waitFor();
    // The setting that opens every question in full, for the small phone to check.
    await sp.evaluate(() => localStorage.removeItem('pastpaper:wording'));
    await sp.reload();
    await sp.locator('.paper-question').first().waitFor();
    await noOverflow(sp, `${id} ${code} full wording at 320`);
  }
  step('small phone: long formulas of the full wording stay inside the card');
  await small.close();
  step('small phone: the mix bar shows each number whole or not at all, nothing wider than 320');

  // ---------- Offline ----------
  // A context of its own: request interception would bypass the service worker.
  const offline = await browser.newContext({ locale: 'he-IL' });
  const off = await offline.newPage();
  off.on('pageerror', (error) => problems.push(`offline: ${error.message}`));
  await off.goto(url);
  await off.evaluate(() => navigator.serviceWorker.ready);
  await off.reload();
  await off.waitForFunction(() => navigator.serviceWorker.controller !== null);
  await offline.setOffline(true);
  await off.goto(`${url}#/course/algebra2?tab=search`);
  await off.reload();
  await off.getByRole('heading', { level: 1 }).waitFor();
  await off.locator('.katex').first().waitFor();
  const fonts = await off.evaluate(async () => {
    const faces = await document.fonts.load('700 16px Heebo', 'אבג');
    const saved = await (await caches.open('question-index-v1')).keys();
    return { loaded: faces.length, saved: saved.filter((r) => r.url.endsWith('.woff2')).length };
  });
  assert.ok(fonts.loaded > 0 && fonts.saved > 0, `fonts work offline: ${JSON.stringify(fonts)}`);
  await offline.close();
  step('offline: a course opens from the saved copy, formulas and fonts included');

  // ---------- Evening ----------
  // Built late in the day, a new plan starts tomorrow unless the student says today.
  const { context: evening, page: ev } = await open(
    { viewport: { width: 1280, height: 800 }, locale: 'he-IL' },
    'evening',
    20,
  );
  await ev.addInitScript(() => localStorage.setItem('pastpaper:guideSeen', '1'));
  await ev.goto(`${url}#/course/discrete?tab=practice`);
  const evPlan = ev.locator('.plan');
  const starts = evPlan.getByRole('group', { name: 'מתי מתחילים?' });
  const evDay = await ev.evaluate(() => {
    const d = new Date();
    d.setDate(d.getDate() + 12);
    const pad = (v) => String(v).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  });
  await pickDay(evPlan, 'תאריך המבחן', evDay);
  const tomorrowChip = starts.getByRole('button', { name: 'מחר' });
  assert.equal(await tomorrowChip.getAttribute('aria-pressed'), 'true', 'tomorrow by default');
  await evPlan.getByRole('button', { name: 'בניית התוכנית' }).click();
  await evPlan.getByText('היום יום חופש', { exact: false }).waitFor();
  // Said today, it starts today.
  await evPlan.getByRole('button', { name: 'ניהול התוכנית' }).click();
  await evPlan.getByRole('menuitem', { name: 'מחיקת התוכנית' }).click();
  await pickDay(evPlan, 'תאריך המבחן', evDay);
  await starts.getByRole('button', { name: 'היום' }).click();
  await evPlan.getByRole('button', { name: 'בניית התוכנית' }).click();
  await evPlan.getByRole('button', { name: 'להתחיל את היום' }).waitFor();
  await evening.close();
  step('evening: a new plan starts tomorrow unless the student says today');

  // ---------- Phone ----------
  const { context, page: phone } = await open(
    { ...devices['iPhone 13'], locale: 'he-IL' },
    'phone',
  );
  await phone.goto(url);
  await phone.getByRole('heading', { level: 1 }).waitFor();
  await noOverflow(phone, 'phone home');
  await phone.goto(`${url}#/course/discrete`);
  const phoneGuide = phone.getByRole('dialog', { name: 'כל שאלה מכל מבחן' });
  await phoneGuide.waitFor();
  await noOverflow(phone, 'phone guide');
  const guideCard = await phone.locator('.guide-card').boundingBox();
  const lit = await phone.locator('.guide-hole').boundingBox();
  const screen = phone.viewportSize();
  assert.ok(guideCard && lit && screen, 'the guide has its card and its light');
  assert.ok(
    guideCard.y + guideCard.height <= screen.height && guideCard.x >= 0,
    'the card fits the phone',
  );
  assert.ok(lit.y + lit.height <= guideCard.y, 'the card does not hide the lit part');
  await phoneGuide.getByRole('button', { name: 'דלגו' }).click();
  await phone.locator('.guide').waitFor({ state: 'detached' });
  step('phone: the guide fits, its card below the lit part, and skips');
  for (const [id, label] of TABS) {
    await phone.goto(`${url}#/course/discrete?tab=${id}`);
    await phone.getByRole('heading', { level: 1 }).waitFor();
    await phone.locator(TAB_CONTENT).first().waitFor();
    await noOverflow(phone, `phone ${label}`);
  }
  await phone.goto(`${url}#/course/discrete?tab=search`);
  await phone.getByRole('button', { name: 'סינון', exact: true }).click();
  const action = phone.locator('.filter-sheet-action');
  // A swipe that starts on the button, outside the list, must not move the sheet itself.
  await action.waitFor();
  const actionBox = await action.boundingBox();
  await phone.mouse.move(actionBox.x + 20, actionBox.y + actionBox.height / 2);
  await phone.mouse.wheel(0, 3000);
  // A swipe on the list after it, handled in order, shows the first has been handled too.
  const list = await phone.evaluate(() => {
    const box = document.querySelector('.filter-sheet-body').getBoundingClientRect();
    return { x: box.x + 40, y: (Math.max(box.top, 0) + Math.min(box.bottom, innerHeight)) / 2 };
  });
  await phone.mouse.move(list.x, list.y);
  await phone.mouse.wheel(0, 6000);
  await phone.waitForFunction(
    () =>
      document.querySelector('.filter-sheet').scrollTop > 0 ||
      document.querySelector('.filter-sheet-body').scrollTop > 0,
  );
  assert.deepEqual(
    await phone.evaluate(() => {
      const sheet = document.querySelector('.filter-sheet');
      const button = document.querySelector('.filter-sheet-action').getBoundingClientRect();
      return [sheet.scrollTop, innerHeight - button.bottom < 40];
    }),
    [0, true],
    'the filter sheet scrolls its list only, its button stays at the bottom',
  );
  await phone.evaluate(() => document.querySelector('.filter-sheet-body').scrollTo(0, 0));
  const before = await action.textContent();
  await phone.locator('.filter-sheet .facet-check:not(.is-whole)').first().click();
  await phone.waitForFunction(() => /[?&]topic=/.test(location.hash));
  // The button's count follows the choice a render later: read it once it has changed.
  await phone.waitForFunction(
    (text) => document.querySelector('.filter-sheet-action')?.textContent !== text,
    before,
    { timeout: 3000 },
  );
  const shown = Number(/\d+/.exec(await action.innerText())?.[0]);
  await action.click();
  await phone.locator('.filter-sheet').waitFor({ state: 'hidden' });
  await phone.waitForFunction(
    (n) => document.querySelectorAll('.question-row').length === Math.min(n, 50),
    shown,
    { timeout: 3000 },
  );

  // Back closes the filter sheet, as on any phone sheet, and keeps what was chosen in it.
  await phone.goto(`${url}#/course/discrete`);
  await phone.getByRole('tab', { name: 'שאלות' }).click();
  await phone.getByRole('button', { name: 'סינון', exact: true }).click();
  await phone.locator('.filter-sheet[open]').waitFor();
  const beforeBack = await action.textContent();
  await phone.locator('.filter-sheet .facet-check:not(.is-whole)').nth(1).click();
  await phone.waitForFunction(() => /[?&]topic=/.test(location.hash));
  // The router renders in a transition, after the address changes: Back pressed before that
  // render would be merged with the choice, which no hand is fast enough to do.
  await phone.waitForFunction(
    (text) => document.querySelector('.filter-sheet-action')?.textContent !== text,
    beforeBack,
    { timeout: 3000 },
  );
  await phone.goBack();
  await phone.locator('.filter-sheet').waitFor({ state: 'hidden' });
  assert.match(phone.url(), /tab=search/, 'Back stays on the questions');
  await phone.waitForFunction(() => /[?&]topic=/.test(location.hash));

  // Where to start opens Practice on a phone, not the header.
  await phone.goto(`${url}#/course/discrete?tab=practice`);
  await phone.locator('.practice-start .topic-link').first().waitFor();
  assert.equal(
    await phone.locator('.course-hero .start-here').count(),
    0,
    'the header stays short',
  );
  // A long topic name once widened the plan's card past a phone's screen.
  await phone.goto(`${url}#/course/infi2?tab=practice`);
  await phone.locator('.practice-start .topic-link').first().waitFor();
  await noOverflow(phone, 'phone infi2 practice');

  // The lecturer's menu stays on the screen, whichever lecturer is chosen: a name that wraps
  // its button to the start of the row once pushed it off the side.
  await phone.goto(`${url}#/course/algebra2`);
  const lecturerMenu = phone.locator('.course-hero .select-menu').last();
  await lecturerMenu.locator('button').click();
  const names = (await lecturerMenu.locator('[role="option"]').allInnerTexts()).map((n) =>
    n.trim(),
  );
  await phone.keyboard.press('Escape');
  for (const name of names) {
    await lecturerMenu.locator('button').click();
    await lecturerMenu.getByRole('option', { name, exact: true }).click();
    await lecturerMenu.locator('button').click();
    const box = await lecturerMenu.locator('[role="listbox"]').boundingBox();
    assert.ok(box && box.x >= 0 && box.x + box.width <= 390, `${name}: the menu fits the screen`);
    await phone.keyboard.press('Escape');
  }

  await phone.goto(`${url}#/course/discrete?tab=exams`);
  const phoneRow = await phone.locator('.exam-item-main small').first().innerText();
  assert.match(phoneRow, /^[\d.]+$/, 'a row of the list shows its date alone');
  await phone.locator('.exam-item').first().click();
  await phone.locator('.exam-paper').waitFor();
  await noOverflow(phone, 'phone exam paper');
  await phone.goBack();
  await phone.locator('.exam-item').first().waitFor();
  assert.equal(await phone.locator('.exam-paper').count(), 0, 'back returns to the list');
  const tabsTop = await phone.getByRole('tablist').evaluate((el) => el.getBoundingClientRect().top);
  assert.ok(tabsTop < 600, `the tabs start at ${tabsTop}px: they should be on the first screen`);
  step(
    'phone: the home page and every tab fit the width, the tabs are on the first screen, where to start opens Practice, the filter sheet narrows the questions and Back closes it, an exam opens over the list',
  );
  await context.close();

  // ---------- Reports of mistakes ----------
  // The site offers them only when built with the Worker's address (SERVER.md). The build
  // above has none: no report in the menu. A second build has one, and the test answers its
  // calls itself, so nothing leaves the machine.
  const { context: plain, page: noServer } = await open(
    { viewport: { width: 1280, height: 800 }, locale: 'he-IL' },
    'no server',
  );
  await noServer.addInitScript(() => localStorage.setItem('pastpaper:guideSeen', '1'));
  const openMenu = async (page, base) => {
    await page.goto(`${base}#/course/discrete?tab=exams`);
    await page.locator('.exam-item').nth(2).click();
    await page.locator('.study-menu-button:visible').first().click();
    await page.getByRole('menu').waitFor();
  };
  await openMenu(noServer, url);
  assert.equal(
    await noServer.getByRole('menuitem', { name: 'דיווח על טעות' }).count(),
    0,
    'no server, no report',
  );
  await plain.close();

  const API = 'http://localhost:8787';
  process.env.VITE_API_URL = API;
  await build({ logLevel: 'silent', build: { outDir: 'dist-e2e', emptyOutDir: true } });
  delete process.env.VITE_API_URL;
  const withServer = await preview({
    preview: { port: 0 },
    build: { outDir: 'dist-e2e' },
    logLevel: 'silent',
  });
  const served = withServer.resolvedUrls.local[0];
  const { context: rep, page: rp } = await open(
    { viewport: { width: 1280, height: 800 }, locale: 'he-IL' },
    'reports',
  );
  await rp.addInitScript(() => localStorage.setItem('pastpaper:guideSeen', '1'));
  const sent = [];
  await rep.route(`${API}/**`, (route) => {
    const request = route.request();
    const headers = {
      'Access-Control-Allow-Origin': new URL(served).origin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };
    if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
    sent.push(JSON.parse(request.postData() ?? 'null'));
    // The first report is taken; the second meets the hourly limit. A message is taken.
    const reports = sent.filter((r) => r?.kind !== 'message').length;
    const taken = sent.at(-1)?.kind === 'message' || reports === 1;
    return route.fulfill({ status: taken ? 201 : 429, headers, body: '{}' });
  });
  assert.match(
    await rp
      .goto(served)
      .then(() => rp.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content')),
    /connect-src 'self' http:\/\/localhost:8787;/,
    'the policy names the Worker and nothing else',
  );
  await openMenu(rp, served);
  await rp.getByRole('menuitem', { name: 'דיווח על טעות' }).click();
  const dialog = rp.getByRole('dialog', { name: 'מה לא נכון?' });
  await dialog.waitFor();
  const sendButton = dialog.getByRole('button', { name: 'שליחה' });
  assert.ok(await sendButton.isDisabled(), 'nothing to send before an answer or words');
  // Words alone are enough, sent as "other"; emptied again, there is nothing to send.
  await dialog.getByRole('textbox').fill('מילים');
  assert.ok(await sendButton.isEnabled(), 'words alone can be sent');
  await dialog.getByRole('textbox').fill('');
  for (let i = 0; i < 8; i++) {
    await rp.keyboard.press('Tab');
    assert.ok(
      await rp.evaluate(
        () =>
          document.activeElement === document.body || !!document.activeElement?.closest('dialog'),
      ),
      'Tab keeps the focus inside the dialog',
    );
  }
  await dialog.getByRole('button', { name: 'משהו אחר' }).click();
  assert.ok(await sendButton.isDisabled(), '"other" needs words');
  await dialog.getByRole('textbox').fill('בדיקה');
  await sendButton.click();
  await dialog.getByRole('button', { name: 'נשלח ✓' }).waitFor();
  await dialog.waitFor({ state: 'detached', timeout: 3000 });
  assert.equal(sent.length, 1);
  assert.equal(sent[0].course, 'discrete');
  assert.equal(sent[0].kind, 'other');
  assert.equal(sent[0].text, 'בדיקה');
  assert.match(sent[0].question, /__/);
  await rp.locator('.study-menu-button:visible').first().click();
  await rp.getByRole('menuitem', { name: 'דיווח על טעות' }).click();
  await dialog.getByRole('button', { name: 'הנוסח' }).click();
  await dialog.getByRole('button', { name: 'שליחה' }).click();
  await dialog.getByText('נסו שוב בעוד שעה').waitFor();
  await rp.keyboard.press('Escape');
  await dialog.waitFor({ state: 'detached' });
  assert.ok(
    await rp.evaluate(() => document.activeElement?.classList.contains('study-menu-button')),
    'closing the dialog gives the focus back to the question menu',
  );
  step(
    'reports: only with a server; an answer, words for "other", sent and closed, and the hourly limit',
  );
  // "Write to us" in the settings, at its own address, sends a message about the course.
  await rp.goto(`${served}#/course/discrete?settings=1&write=1`);
  const write = rp.getByRole('dialog', { name: 'כתבו לנו' });
  await write.waitFor();
  const writeSend = write.getByRole('button', { name: 'שליחה' });
  assert.ok(await writeSend.isDisabled(), 'nothing to send before words');
  await write.getByRole('textbox').fill('המרצה השנה הוא אחר');
  await writeSend.click();
  await write.waitFor({ state: 'detached', timeout: 3000 });
  const message = sent.at(-1);
  assert.equal(message.kind, 'message');
  assert.equal(message.course, 'discrete');
  assert.equal(message.question, '');
  assert.equal(message.text, 'המרצה השנה הוא אחר');
  assert.doesNotMatch(rp.url(), /write=1/, 'and the dialog closed');
  step('write to us: from the settings, at its own address, a message about the course');
  await rep.close();
  await new Promise((resolve) => withServer.httpServer.close(resolve));

  await browser.close();
  await new Promise((resolve) => server.httpServer.close(resolve));
  if (problems.length) {
    console.error(problems.join('\n'));
    process.exit(1);
  }
  console.log('all good');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
