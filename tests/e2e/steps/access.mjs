import assert from 'node:assert/strict';
import { ACCOUNT_CODE, COURSES, accessible, openSettings } from '../lib.mjs';

// Course access (issue #26): a private course is listed with its lock, opens to nobody
// before sign-in, then asks a signed-in student for their code; the admin lets them in from
// the admin screen, and the course opens.
export async function run(ctx) {
  const { url, open, step } = ctx;
  const [id] = COURSES;
  const held = { site: url, data: new Map(), admin: false, granted: new Set() };
  const access = { [id]: 'invited' };
  const { context, page } = await open(
    {
      viewport: { width: 1280, height: 800 },
      locale: 'he-IL',
      permissions: ['clipboard-read', 'clipboard-write'],
    },
    'access',
    10,
    { account: held, access },
  );
  await page.addInitScript(() => localStorage.setItem('pastpaper:guideSeen', '1'));
  await page.goto(url);
  const card = page.locator('.course-card').filter({ has: page.locator('.course-card-lock') });
  await card.waitFor();
  assert.equal(await card.count(), 1, 'one course is locked');
  // The lock alone, without a word; its name is read aloud and shown on hover.
  const lock = card.locator('.course-card-lock');
  assert.equal((await lock.innerText()).trim(), '', 'a bare lock');
  assert.equal(await lock.getAttribute('aria-label'), 'פתוח למחוברים');
  assert.ok(await card.locator('.course-card-stats').isHidden(), 'no counts of a locked course');
  // The footer: two short centred lines.
  const footer = page.locator('.site-footer');
  assert.equal(await footer.locator('p').count(), 2);
  await card.click();
  const title = page.getByRole('heading', { level: 1, name: 'נדרשת התחברות' });
  await title.waitFor();
  await accessible(page, 'a locked course');
  // Short: no paragraph of explanation, only the course, what is needed and the action.
  assert.equal(await page.locator('.locked p').count(), 1, 'only the course name as text');
  // One compact block under the bar, not spread down the whole screen.
  const signIn = page.locator('main').getByRole('link', { name: 'התחברות עם Google' });
  const gap = (await signIn.boundingBox()).y - (await title.boundingBox()).y;
  assert.ok(gap < 160, `the lock screen is spread out: ${gap}px from the title to the button`);
  await page.locator('main').getByRole('link', { name: 'התחברות עם Google' }).click();
  await page.getByRole('heading', { level: 1, name: 'נדרשת הרשאה' }).waitFor();
  assert.equal(await page.locator('.locked code').innerText(), ACCOUNT_CODE, 'the code to send');
  await page.locator('.locked').getByRole('button', { name: 'העתקה' }).click();
  await page.locator('.locked').getByRole('button', { name: 'הועתק' }).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), ACCOUNT_CODE);
  assert.match(
    (await page.getByRole('link', { name: 'שליחה במייל' }).getAttribute('href')) ?? '',
    new RegExp(`^mailto:my-apps-support@googlegroups\\.com\\?.*${ACCOUNT_CODE}`),
  );
  step('access: a private course is locked for a guest, then asks for the account code');

  // The account menu shows the code, and for the admin the way to the admin screen. The owner's
  // account is made the admin, and the site learns it when it opens again.
  held.admin = true;
  const met = {
    message: "TypeError: Cannot read properties of undefined (reading 'topic')",
    file: 'CourseApp-BxT3k9aQ.js',
    at: '14:20713',
    screen: `course/${COURSES[0]}/practice`,
    version: '1.21.0',
    browsers: 'Chrome 140 · Android, Safari 18 · iOS',
    crash: true,
    lastAt: Date.now(),
  };
  held.errors = [
    { ...met, id: 1, devices: 3 },
    { ...met, id: 2, devices: 1, crash: false, browsers: 'Firefox 140 · Windows' },
  ];
  await page.goto(url);
  await page.reload();
  await page.locator('.course-card').first().waitFor();
  const circle = page.getByRole('button', { name: 'החשבון וההגדרות' });
  const menu = page.locator('.account-menu');
  // The code is in the settings' own part for the account, not in the menu.
  await circle.click();
  assert.equal(await menu.locator('code').count(), 0, 'the menu does not show the code');
  await page.keyboard.press('Escape');
  await menu.waitFor({ state: 'detached' });
  const sheet = await openSettings(page, 'החשבון');
  assert.equal(await sheet.locator('.copy-code code').innerText(), ACCOUNT_CODE);
  assert.match(page.url(), /settings=account/);
  await page.evaluate(() => navigator.clipboard.writeText(''));
  await sheet.getByRole('button', { name: 'העתקה' }).click();
  await sheet.getByRole('button', { name: 'הועתק' }).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), ACCOUNT_CODE);
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => !/[?&]settings=/.test(location.hash));
  await circle.click();
  // The bar itself holds only the letter: the admin screen is in its menu.
  assert.equal(await page.locator('.top-bar > .top-bar-tools > a[href*="admin"]').count(), 0);
  await page.mouse.click(5, 400);
  await menu.waitFor({ state: 'detached' });
  await circle.click();
  await menu.getByRole('link', { name: 'מסך ניהול' }).click();
  await page.getByRole('heading', { level: 1, name: 'מסך ניהול' }).waitFor();
  assert.ok(page.url().endsWith('#/admin'), 'the admin screen has its own address');
  // Already there: not offered again, and a way back to where the admin came from.
  await circle.click();
  assert.equal(await menu.getByRole('link', { name: 'מסך ניהול' }).count(), 0);
  await page.keyboard.press('Escape');
  await menu.waitFor({ state: 'detached' });
  await accessible(page, 'the admin screen');
  // Dense: a course is a row, not a card a screen tall.
  // Errors met on devices: those of one device wait behind a button; one dealt with goes.
  const errors = page.locator('[aria-labelledby=admin-errors]');
  await errors.getByText('3 מכשירים').waitFor();
  assert.equal(await errors.locator('li').count(), 1, 'one device alone is not shown');
  await errors.getByRole('button', { name: 'עוד אחת, ממכשיר אחד בלבד' }).click();
  await errors.getByText('מכשיר אחד', { exact: true }).waitFor();
  await errors.locator('li').first().getByRole('button', { name: 'מחיקה' }).click();
  await errors.getByText('3 מכשירים').waitFor({ state: 'detached' });
  assert.equal(await errors.locator('li').count(), 1);
  const rows = page.locator('.admin-course');
  for (const box of await rows.evaluateAll((all) =>
    all.map((e) => e.getBoundingClientRect().height),
  ))
    assert.ok(box < 150, `a course on the admin screen is ${box}px tall`);
  await page.getByRole('button', { name: 'חזרה' }).click();
  await page.locator('.course-card').first().waitFor();
  await page.goForward();
  await page.getByRole('heading', { level: 1, name: 'מסך ניהול' }).waitFor();
  // The counts: one row of three.
  await page.locator('.admin-counts > div').nth(2).waitFor();
  const tops = await page
    .locator('.admin-counts > div')
    .evaluateAll((all) => all.map((e) => Math.round(e.getBoundingClientRect().top)));
  assert.equal(new Set(tops).size, 1, 'the counts share one row');
  const course = page.locator('.admin-course').first();
  // Grants only where they matter: a course open by invitation, or one that holds some.
  const others = page
    .locator('.admin-course')
    .filter({ hasNot: page.locator('.admin-grant-form') });
  assert.equal(await others.count(), (await page.locator('.admin-course').count()) - 1);
  assert.equal(await course.getByRole('combobox', { name: 'מי רואה' }).inputValue(), 'invited');
  await course.getByRole('textbox').fill('ffff-ffff-ffff');
  await course.getByRole('button', { name: 'מתן גישה' }).click();
  await course.getByText('אין חשבון עם הקוד הזה.').waitFor();
  await course.getByRole('textbox').fill(ACCOUNT_CODE.toUpperCase());
  await course.getByRole('button', { name: 'מתן גישה' }).click();
  await course.locator('.admin-grants code').waitFor();
  assert.ok(held.granted.has(id), 'the grant reached the server');
  // Who sees a course changes only on "שמירה": a choice alone sends nothing, and cancel undoes it.
  const who = course.getByRole('combobox', { name: 'מי רואה' });
  await who.selectOption('public');
  await course.getByRole('button', { name: 'שמירה' }).waitFor();
  assert.equal(access[id], 'invited', 'a choice alone changed the course');
  await course.getByRole('button', { name: 'ביטול' }).click();
  assert.equal(await who.inputValue(), 'invited');
  await who.selectOption('signed-in');
  await course.getByRole('button', { name: 'שמירה' }).click();
  await course.getByRole('button', { name: 'שמירה' }).waitFor({ state: 'detached' });
  assert.equal(access[id], 'signed-in', 'saved');
  await page.goto(`${url}#/course/${id}`);
  await page.locator('.tab-bar').waitFor();
  step('access: the code in the settings; the admin grants it, and the course opens');

  // Phones: the locked screen and the admin screen, nothing sideways.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${url}#/admin`);
  await page.locator('.admin-course').first().waitFor();
  assert.ok(
    await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    'no sideways scroll on the admin screen',
  );
  await context.close();
}
