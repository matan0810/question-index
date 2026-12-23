import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ACCOUNT_TOKEN, COURSES, DOCS, openSettings, pickDay, serveApi } from '../lib.mjs';

export async function run(ctx) {
  const { browser, url, problems, open, noOverflow, step } = ctx;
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

  // ---------- Erase my progress, as a guest: asked by typing; the settings stay ----------
  const { context: ec, page: ep } = await open(
    { viewport: { width: 1280, height: 800 }, locale: 'he-IL' },
    'erase progress',
  );
  await ep.addInitScript(() => {
    if (sessionStorage.getItem('erased')) return;
    localStorage.setItem('pastpaper:guideSeen', '1');
    localStorage.setItem('pastpaper:theme', '"dark"');
    localStorage.setItem('pastpaper:progress_80132', '["a"]');
    localStorage.setItem('other-project:keep', 'yes');
  });
  await ep.goto(`${url}#/course/infi2`);
  await ep.getByRole('heading', { level: 1 }).waitFor();
  await (
    await openSettings(ep, 'הנתונים שלי')
  )
    .getByRole('button', { name: 'מחיקת ההתקדמות שלי' })
    .click();
  const sure = ep.getByRole('alertdialog').getByRole('button', { name: 'מחיקה', exact: true });
  assert.ok(await sure.isDisabled(), 'the red button waits for the word');
  await ep.getByRole('alertdialog').getByRole('textbox').fill('מחיקה');
  // The buttons stand clear of the field, not against it.
  const field = await ep.getByRole('alertdialog').getByRole('textbox').boundingBox();
  const button = await sure.boundingBox();
  assert.ok(button.y - (field.y + field.height) >= 14, 'the buttons touch the field');
  assert.ok(await sure.isEnabled(), 'the word unlocks it');
  await ep.getByRole('alertdialog').getByRole('button', { name: 'ביטול' }).click();
  assert.equal(
    await ep.evaluate(() => localStorage.getItem('pastpaper:progress_80132')),
    '["a"]',
    'cancel keeps everything',
  );
  await ep.evaluate(() => sessionStorage.setItem('erased', '1'));
  await ep.getByRole('dialog').getByRole('button', { name: 'מחיקת ההתקדמות שלי' }).click();
  await ep.getByRole('alertdialog').getByRole('textbox').fill('מחיקה');
  await sure.click();
  await ep.waitForFunction(() => !location.hash);
  await ep.getByRole('heading', { level: 1 }).waitFor();
  assert.deepEqual(
    await ep.evaluate(() =>
      ['pastpaper:progress_80132', 'pastpaper:theme', 'other-project:keep'].map((k) =>
        localStorage.getItem(k),
      ),
    ),
    [null, '"dark"', 'yes'],
    'the progress is gone; the settings and other projects stay',
  );
  await ec.close();
  step('erase my progress (guest): asked by typing, cancel keeps, confirm keeps the settings');

  // ---------- An account: sign in, progress moves up, comes back, erase, sign out ----------
  const held = { site: url, data: new Map([['progress_80135', '["elsewhere"]']]) };
  const { context: ac, page: ap } = await open(
    { viewport: { width: 1280, height: 800 }, locale: 'he-IL' },
    'account',
    10,
    { account: held },
  );
  await ap.addInitScript(() => {
    if (sessionStorage.getItem('seeded')) return;
    sessionStorage.setItem('seeded', '1');
    localStorage.setItem('pastpaper:guideSeen', '1');
    localStorage.setItem('pastpaper:progress_80132', '["guest"]');
  });
  await ap.goto(`${url}#/course/infi2?tab=exams`);
  await ap.getByRole('heading', { level: 1 }).waitFor();
  await ap.getByRole('link', { name: 'התחברות', exact: true }).click();
  const circle = ap.getByRole('button', { name: 'החשבון וההגדרות' });
  await circle.waitFor();
  assert.equal((await circle.textContent())?.trim(), 'ד', 'the first letter replaces the gear');
  await ap.waitForFunction(() => location.hash.startsWith('#/course/infi2?tab=exams'));
  await ap.waitForFunction(() => localStorage.getItem('pastpaper:progress_80135') !== null);
  assert.equal(
    await ap.evaluate(() => localStorage.getItem('pastpaper:progress_80135')),
    held.data.get('progress_80135'),
    'what the account holds reaches the device',
  );
  await ap.waitForFunction(() => localStorage.getItem('pastpaper:pending') === null);
  assert.equal(held.data.get('progress_80132'), '["guest"]', 'the guest progress moved up');
  assert.equal(await ap.getByRole('link', { name: 'התחברות', exact: true }).count(), 0);
  // The letter opens the account menu: the name, the settings, the way out.
  await circle.click();
  const menu = ap.locator('.account-menu');
  await menu.getByText('דנה', { exact: true }).waitFor();
  assert.equal(await menu.getByRole('link', { name: 'מסך ניהול' }).count(), 0, 'not the admin');
  await ap.keyboard.press('Escape');
  await menu.waitFor({ state: 'detached' });
  const sheet = await openSettings(ap, 'הנתונים שלי');
  // My data, downloaded: the account's progress, never the session token.
  const [download] = await Promise.all([
    ap.waitForEvent('download'),
    sheet.getByRole('button', { name: 'הורדת הנתונים שלי' }).click(),
  ]);
  assert.match(download.suggestedFilename(), /^pastpaper-data-\d{4}-\d{2}-\d{2}\.json$/);
  const file = readFileSync(await download.path(), 'utf8');
  assert.ok(!file.includes(ACCOUNT_TOKEN), 'the download holds no session token');
  const exported = JSON.parse(file);
  assert.equal(exported.signedIn, true);
  assert.deepEqual(exported.saved.progress_80135, ['elsewhere']);
  // Signing out keeps the account; deleting it takes it, its progress and this device's copy.
  await ap.keyboard.press('Escape');
  await sheet.waitFor({ state: 'hidden' });
  // Offline, with a change not yet sent: it stays signed in and keeps the change.
  await ap.route('**/me/data', (route) => route.abort());
  await ap.evaluate(() =>
    localStorage.setItem('pastpaper:pending', JSON.stringify({ progress_80181: '["late"]' })),
  );
  await circle.click();
  await menu.getByRole('button', { name: 'התנתקות' }).click();
  await menu.getByRole('status').getByText('אין חיבור, נסו שוב').waitFor();
  assert.notEqual(await ap.evaluate(() => localStorage.getItem('pastpaper:pending')), null);
  await ap.unroute('**/me/data');
  await menu.getByRole('button', { name: 'התנתקות' }).click();
  await ap.getByRole('link', { name: 'התחברות', exact: true }).waitFor();
  assert.equal(held.data.get('progress_80181'), '["late"]', 'the change waiting was sent');
  assert.equal(await ap.evaluate(() => localStorage.getItem('pastpaper:account')), null);
  assert.ok(held.data.size > 0, 'signing out keeps the account');
  await ap.getByRole('link', { name: 'התחברות', exact: true }).click();
  await circle.waitFor();
  await ap.waitForFunction(() => localStorage.getItem('pastpaper:progress_80135') !== null);
  await openSettings(ap, 'הנתונים שלי');
  // Erasing the progress empties the account, and it stays: still signed in.
  await sheet.getByRole('button', { name: 'מחיקת ההתקדמות שלי' }).click();
  await ap.getByRole('alertdialog', { name: 'למחוק את ההתקדמות?' }).waitFor();
  await ap.getByRole('alertdialog').getByRole('textbox').fill('מחיקה');
  await ap.getByRole('alertdialog').getByRole('button', { name: 'מחיקה', exact: true }).click();
  await ap.waitForFunction(() => !location.hash);
  assert.equal(held.data.size, 0, 'erased from the account');
  assert.ok(!held.deleted, 'the account stays');
  await circle.waitFor();
  await openSettings(ap, 'הנתונים שלי');
  await sheet.getByRole('button', { name: 'מחיקת החשבון וההתקדמות שלי' }).click();
  await ap.getByRole('alertdialog', { name: 'למחוק את החשבון וההתקדמות?' }).waitFor();
  await ap.getByRole('alertdialog').getByRole('textbox').fill('מחיקה');
  await ap.getByRole('alertdialog').getByRole('button', { name: 'מחיקה', exact: true }).click();
  await ap.getByRole('link', { name: 'התחברות', exact: true }).waitFor();
  assert.ok(held.deleted, 'the account was deleted on the server');
  assert.equal(held.data.size, 0);
  assert.deepEqual(
    await ap.evaluate(() => [
      localStorage.getItem('pastpaper:account'),
      localStorage.getItem('pastpaper:progress_80135'),
    ]),
    [null, null],
    'signed out, and nothing of the account left on the device',
  );
  await ac.close();
  step(
    'account: sign in, sync, download my data, sign out, erase the progress, delete the account',
  );

  // ---------- Privacy: its own address, reached from the footer ----------
  const { context: pc, page: pp } = await open(
    { viewport: { width: 1280, height: 800 }, locale: 'he-IL' },
    'privacy',
  );
  await pp.addInitScript(() => localStorage.setItem('pastpaper:guideSeen', '1'));
  // Opened from the foot of a long page, it starts at its top.
  await pp.goto(`${url}#/course/discrete?tab=questions`);
  await pp.locator('.site-footer').scrollIntoViewIfNeeded();
  assert.ok((await pp.evaluate(() => window.scrollY)) > 500, 'the course page was scrolled');
  await pp.getByRole('link', { name: 'פרטיות', exact: true }).click();
  await pp.getByRole('heading', { level: 1, name: 'מדיניות פרטיות' }).waitFor();
  assert.equal(await pp.evaluate(() => window.scrollY), 0, 'the privacy page opens at its top');
  assert.ok(pp.url().endsWith('#/privacy'), 'the privacy page has its own address');
  await pp.getByRole('table').getByRole('columnheader', { name: 'מיקום ותקופת שמירה' }).waitFor();
  assert.equal(await pp.getByRole('row').count(), 8, 'the table: a heading and seven rows');
  assert.equal(
    await pp
      .getByRole('link', { name: 'my-apps-support@googlegroups.com' })
      .first()
      .getAttribute('href'),
    'mailto:my-apps-support@googlegroups.com',
  );
  assert.equal(await pp.locator('main').getByText('**').count(), 0, 'no markdown marker shows');
  // On a phone the table's rows stand as cards: nothing scrolls sideways.
  await pp.setViewportSize({ width: 390, height: 844 });
  assert.ok(
    await pp.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    'no sideways scroll on a phone',
  );
  await pc.close();
  step('privacy: a page of its own, linked from the footer');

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
    // With nowhere to keep that it was seen, the guide opens with the course.
    await rp.getByRole('button', { name: 'דלגו' }).click();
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
  // The home page asks for what only a course needs after the courses have come, not before.
  const { context: first, page: fp } = await open(
    { viewport: { width: 390, height: 800 }, locale: 'he-IL', serviceWorkers: 'block' },
    'first visit',
  );
  const order = [];
  fp.on('response', (r) => order.push(`came ${new URL(r.url()).pathname}`));
  fp.on('request', (r) => order.push(`asked ${new URL(r.url()).pathname}`));
  const late = fp.waitForRequest(/katex-.*\.js/);
  await fp.goto(url);
  await late;
  const listCame = order.indexOf('came /courses');
  const formulas = order.findIndex((o) => /^asked .*katex-/.test(o));
  assert.ok(listCame >= 0 && formulas > listCame, `the home page waits for no formulas: ${order}`);
  await fp.locator('.course-card').first().waitFor();
  await first.close();
  // On 320 pixels a number in the mix bar shows whole or not at all: a cut "11%" reads "1%".
  const { context: small, page: sp } = await open(
    { viewport: { width: 320, height: 640 }, locale: 'he-IL' },
    'small phone',
  );
  await sp.addInitScript(() => localStorage.setItem('pastpaper:guideSeen', '1'));
  for (const id of ['discrete', 'algebra2', 'infi2']) {
    await sp.goto(`${url}#/course/${id}?tab=insights`);
    await sp.locator('.ask-bar').first().waitFor();
    const apart = await sp.evaluate(() => {
      const box = (css) => document.querySelector(css).getBoundingClientRect();
      return box('.course-switcher-button').left - box('.top-bar-tools').right;
    });
    assert.ok(apart >= 0, `${id}: the course's button is ${apart}px from the tools`);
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
  // Solved in an old exam and in one in view: the card counts the one in view.
  const papers = DOCS.find((c) => c.id === 'discrete').exams;
  const solved = [papers.find((e) => e.year < 2016), papers.find((e) => e.year === 2024)].map(
    (e) => `${e.code}__${e.questions[0].id}`,
  );
  await sp.evaluate(
    (keys) => localStorage.setItem('pastpaper:progress_80181', JSON.stringify(keys)),
    solved,
  );
  await sp.goto(`${url}#/course/discrete`);
  await sp.reload();
  await sp.getByText(/^פתרתם 1 מתוך \d+ שאלות$/).waitFor();
  await sp.goto(`${url}#/course/infi2?tab=exams`);
  await sp.locator('.exam-filters summary').click();
  await sp.locator('.exam-filters .sort-button').waitFor();
  assert.deepEqual(
    await cramped('.exam-filters :is(summary, .sort-button)'),
    [],
    'exams list at 320',
  );
  await sp.locator('.exam-cell').first().click();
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
  // A context of its own: intercepting the site's own requests would bypass the service
  // worker. Only the server's are answered, the same as the Worker would.
  const offline = await browser.newContext({ locale: 'he-IL' });
  await serveApi(offline);
  const off = await offline.newPage();
  off.on('pageerror', (error) => problems.push(`offline: ${error.message}`));
  await off.goto(url);
  // Asked for by a condition, which gives up in seconds: `ready` would wait for ever.
  await off.waitForFunction(async () => (await navigator.serviceWorker.getRegistration())?.active);
  await off.reload();
  await off.waitForFunction(() => navigator.serviceWorker.controller !== null);
  // Under the service worker, the home page's list saves every course it names.
  await off.locator('.home-courses a').first().waitFor();
  await off.waitForFunction(async (n) => {
    const keys = await (await caches.open('question-index-v2')).keys();
    return keys.filter((r) => /\/courses\/[a-z]/.test(r.url)).length >= n;
  }, COURSES.length);
  await offline.setOffline(true);
  await off.goto(`${url}#/course/algebra2?tab=search`);
  await off.reload();
  await off.getByRole('heading', { level: 1 }).waitFor();
  await off.locator('.katex').first().waitFor();
  const fonts = await off.evaluate(async () => {
    const faces = await document.fonts.load('700 16px Heebo', 'אבג');
    const saved = await (await caches.open('question-index-v2')).keys();
    return { loaded: faces.length, saved: saved.filter((r) => r.url.endsWith('.woff2')).length };
  });
  assert.ok(fonts.loaded > 0 && fonts.saved > 0, `fonts work offline: ${JSON.stringify(fonts)}`);
  await offline.close();
  step('offline: a course never opened online opens from the saved copy, formulas and fonts too');

  // A course only the signed-in open: a student who opened it has it offline, until signing out.
  const kept = await browser.newContext({
    locale: 'he-IL',
    viewport: { width: 390, height: 800 },
  });
  let serverDown = false;
  await serveApi(kept, {
    account: { site: url, data: new Map() },
    access: { infi2: 'signed-in' },
    down: () => serverDown,
  });
  const kp = await kept.newPage();
  kp.on('pageerror', (error) => problems.push(`kept course: ${error.message}`));
  await kp.addInitScript(() => localStorage.setItem('pastpaper:guideSeen', '1'));
  const copies = () =>
    kp.evaluate(async () => {
      const names = (await caches.keys()).filter((n) => n.startsWith('pastpaper-courses-'));
      const keys = await Promise.all(names.map(async (n) => (await caches.open(n)).keys()));
      return keys.flat().map((r) => new URL(r.url).pathname);
    });
  await kp.goto(`${url}#/course/infi2?tab=exams`);
  await kp.waitForFunction(async () => (await navigator.serviceWorker.getRegistration())?.active);
  await kp.locator('main').getByRole('link', { name: 'התחברות עם Google' }).click();
  await kp.locator('.exam-cell').first().waitFor();
  await kp.waitForFunction(async () =>
    (await caches.keys()).some((n) => n.startsWith('pastpaper-courses-')),
  );
  assert.deepEqual(await copies(), ['/courses/infi2']);
  await kp.reload();
  await kp.waitForFunction(() => navigator.serviceWorker.controller !== null);
  await kp.locator('.exam-cell').first().waitFor();
  serverDown = true;
  await kept.setOffline(true);
  await kp.reload();
  await kp.locator('.exam-cell').first().waitFor();
  // From the home page too, as the app on the phone's screen opens.
  await kp.goto(url);
  await kp.locator('.course-card').first().waitFor();
  serverDown = false;
  await kept.setOffline(false);
  await kp.getByRole('button', { name: 'החשבון וההגדרות' }).click();
  await kp.locator('.account-menu').getByRole('button', { name: 'התנתקות' }).click();
  await kp.locator('main').getByRole('link', { name: 'התחברות עם Google' }).waitFor();
  assert.deepEqual(await copies(), [], 'signing out leaves no course on the device');
  await kept.close();
  step('offline: a signed-in student has the course they opened, and loses it on signing out');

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
}
