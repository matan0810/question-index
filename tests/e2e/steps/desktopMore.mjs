import assert from 'node:assert/strict';
import { accessible, openSettings, openSettingsPart, pickDay } from '../lib.mjs';

export async function run(ctx) {
  const { url, open, step, desk, page, inDays, plan } = ctx;
  // The simulation: composed to the course's shape, which the student may change; the clock
  // runs from the saved start; only the questions show; checking marks them.
  await page.goto(`${url}#/course/discrete?tab=practice`);
  // The plans the steps before deleted are in the history: this step starts with none. Cleared
  // only once the course is up, which writes what it read.
  await page.locator('.practice-home').waitFor();
  await page.evaluate(() => localStorage.removeItem('pastpaper:history_80181'));
  await page.reload();
  await page.getByRole('button', { name: 'סימולציה', exact: true }).click();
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
  await page.getByRole('button', { name: 'סימולציה', exact: true }).click();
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
  // The history: the simulation, not the quiz; each question's result, its text on request.
  const historyRow = page.getByRole('button', { name: 'ההיסטוריה שלי' });
  await page.getByText('סימולציה אחת · ציון 13', { exact: true }).waitFor();
  await historyRow.click();
  await page.locator('.history-row').click();
  await page.getByText('ציון משוער: 13', { exact: true }).waitFor();
  await page.reload();
  await page.getByText('ציון משוער: 13', { exact: true }).waitFor();
  assert.match(page.url(), /history=s\d+/, 'a past simulation has its own address');
  assert.equal(await page.locator('.history-questions > li').count(), 8, 'every question');
  assert.equal(await page.locator('.history-result.is-full').count(), 1, 'one was solved');
  await page.locator('.history-questions summary').first().click();
  await page.locator('.history-question').first().waitFor();
  await accessible(page, 'a past simulation');
  await page.getByRole('button', { name: 'מחיקה מההיסטוריה' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'מחיקה', exact: true }).click();
  await page.locator('.practice-home').waitFor();
  assert.equal(await historyRow.count(), 0, 'with nothing in it, no row');
  // The quiz's own screen: a topic chosen already, others by chapter, only the hard ones, a time.
  await page.getByRole('button', { name: 'בוחן קצר' }).click();
  await page.getByRole('heading', { name: 'בוחן', exact: true }).waitFor();
  const quizTopic = page.locator('.sim-quiz .plan-chips .plan-chip[aria-pressed=true]');
  assert.equal(await quizTopic.count(), 1, 'a topic by default');
  assert.equal(await page.getByRole('radio').count(), 0, 'no exam to pick');
  await quizTopic.click();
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
  // A plan deleted is in the history, and taken out again when the deleting is undone.
  await page.goto(`${url}#/course/discrete?tab=practice`);
  const planText = await page.evaluate(() => localStorage.getItem('pastpaper:plan_80181'));
  await page.getByRole('button', { name: 'ניהול התוכנית' }).click();
  await page.getByRole('menuitem', { name: 'מחיקת התוכנית' }).click();
  await historyRow.waitFor();
  await page.getByRole('button', { name: 'לבטל', exact: true }).click();
  await historyRow.waitFor({ state: 'detached' });
  await page.getByRole('button', { name: 'ניהול התוכנית' }).click();
  await page.getByRole('menuitem', { name: 'מחיקת התוכנית' }).click();
  await historyRow.click();
  await page.locator('.history-row', { hasText: /^מבחן ב־.*0 מתוך \d+ נושאים/ }).click();
  await page.getByRole('heading', { name: 'נושאים שנשארו' }).waitFor();
  await accessible(page, 'a past plan');
  await page.getByRole('button', { name: 'מחיקה מההיסטוריה' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'מחיקה', exact: true }).click();
  await page.locator('.practice-home').waitFor();
  // The steps after this one have the plan.
  await page.evaluate((text) => localStorage.setItem('pastpaper:plan_80181', text), planText);
  await page.reload();
  await page.locator('.practice-home').waitFor();
  // An old address of the simulation, in Exams, opens it in Practice.
  await page.goto(`${url}#/course/discrete?tab=exams&sim=1`);
  await page.locator('.sim-start').waitFor();
  assert.equal(
    await page.getByRole('tab', { name: 'תרגול' }).getAttribute('aria-selected'),
    'true',
    'Practice is the tab',
  );
  // Any topics of the student's choice, on a screen of their own, and back.
  await page.goto(`${url}#/course/discrete?tab=practice`);
  await page.getByRole('button', { name: 'שאלות לפי נושא' }).click();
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
  // All of the list's first page, whose end is drawn a moment after its start.
  await page.locator('.question-row').nth(49).waitFor();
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
  const openReserved = () => openSettings(page, 'מבחנים לסימולציה');
  const closeSettings = async () => {
    await settings.getByRole('button', { name: 'סגירת ההגדרות' }).click();
    await page.waitForFunction(() => !/[?&]settings=/.test(location.hash));
  };
  const keep = async (n) => {
    await openReserved();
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
  await openReserved();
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
  await openReserved();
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
  await openReserved();
  await listing.getByRole('button', { name: 'גלויים' }).click();
  await closeSettings();
  await tags('.question-row').first().waitFor();
  await page.reload();
  await tags('.question-row').first().waitFor();
  assert.equal(await page.locator('.question-row .covered').count(), 0, 'openly, nothing covered');
  await openReserved();
  await listing.getByRole('button', { name: 'מכוסים' }).click();
  await closeSettings();
  await page.locator('.question-row .covered').first().waitFor();
  await page.goto(`${url}#/course/discrete?tab=practice`);
  await plan.getByRole('button', { name: 'מתי המבחן?' }).click();
  await page.keyboard.press('Escape');
  await page.locator('.plan-reserved').getByRole('button', { name: 'שינוי' }).click();
  await settings.getByRole('group', { name: 'כמה מהאחרונים' }).waitFor();
  assert.match(
    page.url(),
    /settings=reserved/,
    'the plan opens the settings at the reserved exams',
  );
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
  // On a phone the settings open at the list of their parts.
  await nightPage.getByRole('button', { name: 'הגדרות', exact: true }).click();
  assert.equal(
    await nightPage.getByRole('dialog').getByRole('button', { name: 'בהיר' }).count(),
    0,
  );
  await (await openSettingsPart(nightPage, 'מראה')).getByRole('button', { name: 'בהיר' }).click();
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
}
