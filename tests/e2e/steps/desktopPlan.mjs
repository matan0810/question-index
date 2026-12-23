import assert from 'node:assert/strict';
import { openSettings, pickDay } from '../lib.mjs';

export async function run(ctx) {
  const { url, step, page } = ctx;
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
  const sheet = await openSettings(page, 'ההתקדמות בקורס');
  await page.waitForFunction(() => /[?&]settings=progress/.test(location.hash));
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
  await openSettings(page, 'ההתקדמות בקורס');
  await page.getByRole('dialog').getByRole('button', { name: 'ניקוי הסימונים' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'ניקוי', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'סגירת ההגדרות' }).click();
  await page.goto(`${url}#/course/discrete`);
  await page.locator('.start-here').waitFor();
  // The same start waits above Practice's choice of topics, open on its home while no plan is.
  await page.goto(`${url}#/course/discrete?tab=practice`);
  await page.locator('.practice-home .practice-mix').waitFor();
  assert.equal(
    await page.getByRole('button', { name: 'שאלות לפי נושא' }).count(),
    0,
    'open already, with no row to it',
  );
  await page.locator('.practice-card .start-here .topic-link').first().waitFor();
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
  await plan.getByRole('button', { name: 'מתי המבחן?' }).click();
  assert.ok(
    await plan.locator('.date-day:disabled').first().isVisible(),
    'today and the past cannot be chosen',
  );
  await page.keyboard.press('Escape');
  await plan.locator('.date-panel').waitFor({ state: 'detached' });
  assert.ok(
    await plan.getByRole('button', { name: 'קודם בוחרים תאריך' }).isDisabled(),
    'the button says what is missing',
  );
  await pickDay(plan, 'תאריך המבחן', examDay);
  await plan.locator('.date-note', { hasText: 'עוד 12 ימים למבחן' }).waitFor();
  await plan.getByRole('button', { name: 'בניית התוכנית' }).click();
  await plan.locator('.plan-topic').first().waitFor();
  await plan.locator('.plan-when').getByText('עוד 12 ימים למבחן').waitFor();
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
  // The course's card, with the plan and the progress, tops the other tabs too.
  await page.goto(`${url}#/course/discrete?tab=exams`);
  await page.locator('.course-hero .plan-countdown').waitFor();
  await page.locator('.course-hero .study-progress').waitFor();
  // Practice draws on every exam: the solved are counted out of the questions its card names.
  await page.goto(`${url}#/course/discrete?tab=practice`);
  const years = await page.evaluate(() => {
    const was = localStorage.getItem('pastpaper:yearFrom:80181');
    localStorage.setItem('pastpaper:yearFrom:80181', '2020');
    return was;
  });
  await page.reload();
  await page.locator('.practice-home').waitFor();
  const cardText = await page.locator('.course-hero').innerText();
  const outOf = /מתוך (\d+) שאלות/.exec(cardText)?.[1];
  assert.ok(outOf, 'the card says how many are solved');
  assert.equal(cardText.split(outOf).length - 1, 2, `the two counts agree on ${outOf}`);
  await page.evaluate(
    (was) =>
      was === null
        ? localStorage.removeItem('pastpaper:yearFrom:80181')
        : localStorage.setItem('pastpaper:yearFrom:80181', was),
    years,
  );
  await page.reload();
  await openSettings(page, 'ההתקדמות בקורס');
  await page.getByRole('dialog').getByRole('button', { name: 'איפוס ההתקדמות' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'איפוס', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'מחיקת התוכנית' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'סגירת ההגדרות' }).click();
  await page.locator('.plan-countdown').waitFor({ state: 'detached' });
  await page.goto(`${url}#/course/discrete?tab=practice`);
  await plan.getByRole('button', { name: 'מתי המבחן?' }).waitFor();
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

  await openSettings(page, 'ההתקדמות בקורס');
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
  await openSettings(page, 'ההתקדמות בקורס');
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
  await openSettings(page, 'ההתקדמות בקורס');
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
    const label = (d) => `${names[d.getDay()]} ${d.getDate()}.${d.getMonth() + 1}`;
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
  await plan.getByRole('button', { name: 'מתי המבחן?' }).waitFor();
  await plan.getByRole('status').getByRole('button', { name: 'לבטל' }).click();
  await plan.locator('.plan-topics > li.has-menu').first().waitFor();
  assert.equal(
    await page.evaluate(() => localStorage.getItem('pastpaper:plan_80181')),
    savedPlan,
    'the plan comes back whole',
  );
  await page.goto(`${url}#/course/discrete?tab=practice`);
  await page.getByRole('button', { name: 'סימולציה', exact: true }).click();
  await page.getByRole('radio', { name: /^רק הנושאים של התוכנית \(\d+\)/ }).waitFor();
  assert.ok(
    await page.getByRole('radio', { name: 'כל הקורס' }).isChecked(),
    'the simulation is on the whole course unless asked',
  );
  await page.goto(`${url}#/course/discrete?tab=practice`);
  await openSettings(page, 'ההתקדמות בקורס');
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

  Object.assign(ctx, { inDays, plan });
}
