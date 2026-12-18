import assert from 'node:assert/strict';
import { build, preview } from 'vite';

export async function run(ctx) {
  const { url, open, step } = ctx;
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
}
