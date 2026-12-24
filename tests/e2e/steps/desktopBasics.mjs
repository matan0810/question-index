import assert from 'node:assert/strict';
import { COURSES, TABS, TAB_CONTENT, brand, homepage, openSettings, version } from '../lib.mjs';

export async function run(ctx) {
  const { url, open, tab, step } = ctx;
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
  // The window opens at its first part; the guide is under "אודות".
  await openSettings(page, 'אודות');
  assert.match(page.url(), /settings=about/, 'the part chosen is in the address');
  await page.getByRole('button', { name: 'הצגת המדריך שוב' }).click();
  await page.getByRole('dialog', { name: 'כל שאלה מכל מבחן' }).waitFor();
  assert.match(page.url(), /guide=1/, 'the guide has an address');
  assert.doesNotMatch(page.url(), /settings=/, 'and the settings closed');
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

  // A course with questions done and a planned exam is the student's own, with how far they
  // are; a guest is offered the sign-in beside the top.
  const examDay = await page.evaluate(() => {
    const d = new Date();
    d.setDate(d.getDate() + 12);
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  });
  await page.evaluate((exam) => {
    localStorage.setItem('pastpaper:progress_80135', JSON.stringify(['x1', 'x2', 'x3']));
    localStorage.setItem('pastpaper:plan_80135', JSON.stringify({ exam }));
  }, examDay);
  await page.goto(url);
  const mine = page.getByRole('region', { name: 'הקורסים שלי' });
  const started = mine.locator('.course-card', { hasText: 'אלגברה' });
  await started.waitFor();
  assert.match(await started.locator('.home-progress-text').innerText(), /3 מתוך \d+ שאלות/);
  assert.match(await started.locator('.home-exam').innerText(), /עוד 12 ימים למבחן/);
  await page.getByRole('region', { name: 'עוד קורסים' }).waitFor();
  await page.locator('.home-sign-in').getByRole('link', { name: 'התחברות עם Google' }).waitFor();
  await page.evaluate(() => {
    localStorage.removeItem('pastpaper:progress_80135');
    localStorage.removeItem('pastpaper:plan_80135');
  });
  step('home: a started course shows its progress and exam; a guest is offered sign-in');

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
  // The first questions are drawn at once, the rest a moment later.
  await page
    .waitForFunction((n) => document.querySelectorAll('.question-row').length === n, promised)
    .catch(() => assert.fail('the search shows exactly the family'));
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
  // Measured at rest: the whole list drawn, not the cell's, and the change of tab over.
  await page.goto(`${url}#/course/discrete?tab=search`);
  await page.waitForFunction(
    (n) =>
      document.querySelectorAll('.question-row').length > n &&
      document.getAnimations().every((a) => a.playState !== 'running'),
    count,
    { timeout: 3000 },
  );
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
  const lecturer = page.locator('.course-filters [aria-haspopup="listbox"]');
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

  Object.assign(ctx, { desk, page });
}
