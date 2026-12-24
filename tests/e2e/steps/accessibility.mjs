import { accessible } from '../lib.mjs';

// Every screen by axe-core's rules (contrast, names, roles, headings), in both themes, on a
// desktop and a phone. The admin screen and a locked course are checked in access.mjs.
const SCREENS = [
  '',
  '#/privacy',
  '#/course/discrete',
  '#/course/discrete?tab=practice',
  '#/course/infi2?tab=exams',
  '#/course/algebra2?tab=search',
  '#/course/infi2?tab=insights',
  '#/course/discrete?tab=practice&sim=1',
  '#/course/discrete?tab=practice&pick=1',
  `#/course/infi2?tab=exams&exam=${encodeURIComponent('2025s_ב_I')}`,
  '#/course/discrete?tab=insights',
  '#/course/discrete?settings=1',
  ...['account', 'look', 'reserved', 'progress', 'data', 'about'].map(
    (part) => `#/course/discrete?settings=${part}`,
  ),
];

export async function run({ url, open, step }) {
  const check = async (width, colorScheme) => {
    const tag = `${width}px ${colorScheme}`;
    const { context, page } = await open(
      // Still: contrast is measured on the final colours, not halfway through a fade.
      { viewport: { width, height: 800 }, locale: 'he-IL', colorScheme, reducedMotion: 'reduce' },
      tag,
    );
    await page.addInitScript(() => localStorage.setItem('pastpaper:guideSeen', '1'));
    for (const screen of SCREENS) {
      await page.goto(url + screen);
      const settings = screen.includes('settings=');
      await page
        .locator(settings ? 'dialog[open]' : 'main :is(h1, h2)')
        .first()
        .waitFor();
      await page.waitForFunction(() => !document.querySelector('main [role="status"]'));
      await accessible(page, `${tag} ${screen || 'home'}`);
    }
    await context.close();
  };
  await Promise.all([check(1280, 'light'), check(390, 'dark')]);
  await Promise.all([check(1280, 'dark'), check(390, 'light')]);
  step('accessibility: every screen passes axe-core, light and dark, desktop and phone');
}
