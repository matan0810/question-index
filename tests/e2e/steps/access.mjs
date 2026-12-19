import assert from 'node:assert/strict';
import { ACCOUNT_CODE, COURSES } from '../lib.mjs';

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
  assert.match(await card.innerText(), /למחוברים/);
  assert.ok(await card.locator('.course-card-stats').isHidden(), 'no counts of a locked course');
  // The footer: two short centred lines.
  const footer = page.locator('.site-footer');
  assert.equal(await footer.locator('p').count(), 2);
  await card.click();
  await page.getByRole('heading', { level: 1, name: 'הקורס פתוח למחוברים' }).waitFor();
  await page.locator('main').getByRole('link', { name: 'התחברות' }).click();
  await page.getByRole('heading', { level: 1, name: 'הקורס פתוח בהרשאה' }).waitFor();
  assert.equal(await page.locator('.locked code').innerText(), ACCOUNT_CODE, 'the code to send');
  await page.locator('.locked').getByRole('button', { name: 'העתקה' }).click();
  await page.locator('.locked').getByRole('button', { name: 'הועתק' }).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), ACCOUNT_CODE);
  assert.match(
    (await page.getByRole('link', { name: 'שליחת הקוד במייל' }).getAttribute('href')) ?? '',
    new RegExp(`^mailto:my-apps-support@googlegroups\\.com\\?.*${ACCOUNT_CODE}`),
  );
  step('access: a private course is locked for a guest, then asks for the account code');

  // The settings show the code, and the top bar the admin's way to the admin screen. The owner's
  // account is made the admin, and the site learns it when it opens again.
  held.admin = true;
  await page.goto(url);
  await page.reload();
  await page.locator('.course-card').first().waitFor();
  await page.getByRole('button', { name: 'החשבון וההגדרות' }).click();
  const sheet = page.getByRole('dialog');
  assert.equal(await sheet.locator('.settings-account code').innerText(), ACCOUNT_CODE);
  await page.evaluate(() => navigator.clipboard.writeText(''));
  await sheet.getByRole('button', { name: 'העתקה' }).click();
  await sheet.getByRole('button', { name: 'הועתק' }).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), ACCOUNT_CODE);
  await page.keyboard.press('Escape');
  await sheet.waitFor({ state: 'detached' });
  await page.locator('.top-bar').getByRole('link', { name: 'מסך ניהול' }).click();
  await page.getByRole('heading', { level: 1, name: 'מסך ניהול' }).waitFor();
  assert.ok(page.url().endsWith('#/admin'), 'the admin screen has its own address');
  const course = page.locator('.admin-course').first();
  assert.equal(await course.getByRole('combobox', { name: 'מי רואה' }).inputValue(), 'invited');
  await course.getByRole('textbox').fill('ffff-ffff-ffff');
  await course.getByRole('button', { name: 'מתן גישה' }).click();
  await course.getByText('אין חשבון עם הקוד הזה.').waitFor();
  await course.getByRole('textbox').fill(ACCOUNT_CODE.toUpperCase());
  await course.getByRole('button', { name: 'מתן גישה' }).click();
  await course.locator('.admin-grants code').waitFor();
  assert.ok(held.granted.has(id), 'the grant reached the server');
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
