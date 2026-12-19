import assert from 'node:assert/strict';
import { devices } from 'playwright';
import { TABS, TAB_CONTENT } from '../lib.mjs';

export async function run(ctx) {
  const { url, open, noOverflow, step } = ctx;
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

  // The top bar of a guest: the tools never ride over the course switcher, down to 360.
  for (const width of [390, 360]) {
    await phone.setViewportSize({ width, height: 844 });
    const [tools, switcher] = await Promise.all([
      phone.locator('.top-bar-tools').boundingBox(),
      phone.locator('.course-switcher-button').boundingBox(),
    ]);
    assert.ok(tools && switcher, 'the bar has its tools and the switcher');
    assert.ok(
      tools.x + tools.width <= switcher.x,
      `${width}px: the tools end at ${tools.x + tools.width}, the switcher starts at ${switcher.x}`,
    );
  }
  await phone.setViewportSize(screen);
  step('phone: the top bar of a guest fits, nothing over the course switcher');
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
}
