import assert from 'node:assert/strict';
import { API, openSettings, serveApi } from '../lib.mjs';

export async function run(ctx) {
  const { browser, url, open, step } = ctx;
  // ---------- The server ----------
  // Down, the page says so and offers to try again; back up, the course opens.
  let down = true;
  const { context: cut, page: cp } = await open(
    { viewport: { width: 1280, height: 800 }, locale: 'he-IL' },
    'server down',
    10,
    { down: () => down },
  );
  await cp.addInitScript(() => localStorage.setItem('pastpaper:guideSeen', '1'));
  await cp.goto(`${url}#/course/discrete`);
  const retry = cp.getByRole('button', { name: 'לנסות שוב' });
  await retry.waitFor();
  assert.match(await cp.getByRole('status').innerText(), /לא הצלחנו לטעון/);
  down = false;
  await retry.click();
  await cp.getByRole('heading', { level: 1 }).waitFor();
  assert.match(
    await cp.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content'),
    new RegExp(`connect-src 'self' ${API.replace(/[.]/g, '\\.')};`),
    'the policy names the server and nothing else',
  );
  await cut.close();
  step('server: down, the page says so and tries again; the policy names it alone');

  // ---------- Errors on the device ----------
  // A screen that falls tells the owner, once however often it falls, and nothing of the
  // student; an error that is not from the site's own files is not told at all.
  const told = [];
  const fallen = await browser.newContext({ locale: 'he-IL' });
  fallen.setDefaultTimeout(15_000);
  await serveApi(fallen, { error: (body) => told.push(body) });
  const fp = await fallen.newPage();
  await fp.addInitScript(() => {
    localStorage.setItem('pastpaper:guideSeen', '1');
    HTMLDialogElement.prototype.showModal = () => {
      throw new TypeError('Cannot read \'someName\' of "מילים של סטודנט" at user@example.com');
    };
  });
  for (let i = 0; i < 2; i++) {
    await fp.goto(`${url}#/course/discrete?tab=exams&q=secret`);
    await fp.reload();
    await fp.locator('.exam-item').first().waitFor();
    await fp.evaluate(() => setTimeout(() => Promise.reject(new Error('not of the site'))));
    const answered = i === 0 ? fp.waitForResponse(`${API}/errors`) : undefined;
    await openSettings(fp).catch(() => undefined);
    await fp.locator('.error-page').waitFor();
    await answered;
  }
  assert.equal(told.length, 1, 'once from this device');
  const { file, at, version, ...rest } = told[0];
  assert.match(file, /^[\w.-]+\.js$/);
  assert.match(at, /^\d+:\d+$/);
  assert.match(version, /^\d+\.\d+\.\d+$/);
  assert.match(rest.browser, /^Chrome \d+ · Linux$/);
  assert.deepEqual(
    { ...rest, browser: '' },
    {
      message: "TypeError: Cannot read 'someName' of … at …",
      screen: 'course/discrete/exams',
      browser: '',
      crash: true,
    },
  );
  await fallen.close();
  step('errors: a fallen screen is told once, with nothing of the student');

  // ---------- Reports of mistakes ----------
  // The test answers the server: the first report is taken, the second meets the hourly
  // limit; a message is taken.
  const sent = [];
  const { context: rep, page: rp } = await open(
    { viewport: { width: 1280, height: 800 }, locale: 'he-IL' },
    'reports',
    10,
    {
      report: (body) => {
        sent.push(body);
        const reports = sent.filter((r) => r?.kind !== 'message').length;
        return body?.kind === 'message' || reports === 1 ? 201 : 429;
      },
    },
  );
  await rp.addInitScript(() => localStorage.setItem('pastpaper:guideSeen', '1'));
  const openMenu = async (page, base) => {
    await page.goto(`${base}#/course/discrete?tab=exams`);
    await page.locator('.exam-item').nth(2).click();
    await page.locator('.study-menu-button:visible').first().click();
    await page.getByRole('menu').waitFor();
  };
  await openMenu(rp, url);
  await rp.getByRole('menuitem', { name: 'דיווח על טעות' }).click();
  const dialog = rp.getByRole('dialog', { name: 'מה לא נכון?' });
  await dialog.waitFor();
  const sendButton = dialog.getByRole('button', { name: 'שליחה' });
  await dialog.getByText('נא לא להזין פרטים אישיים').waitFor();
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
  step('reports: an answer, words for "other", sent and closed, and the hourly limit');
  // "Write to us" in the settings, at its own address, sends a message about the course.
  await rp.goto(`${url}#/course/discrete?settings=about&write=1`);
  const write = rp.getByRole('dialog', { name: 'כתבו לנו' });
  await write.waitFor();
  const writeSend = write.getByRole('button', { name: 'שליחה' });
  await write.getByText('נא לא להזין פרטים אישיים').waitFor();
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
}
