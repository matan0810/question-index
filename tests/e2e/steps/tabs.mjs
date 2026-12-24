import assert from 'node:assert/strict';

// Changing tab: the mark ends under the open tab, the tabs glide where the card above them
// goes (a phone), and a visitor who asked for less motion gets none.
export async function run({ url, open, step }) {
  for (const reducedMotion of ['no-preference', 'reduce']) {
    const options = { viewport: { width: 390, height: 800 }, locale: 'he-IL', reducedMotion };
    const { context, page } = await open(options, `tabs ${reducedMotion}`);
    await page.addInitScript(() => localStorage.setItem('pastpaper:guideSeen', '1'));
    await page.goto(`${url}#/course/discrete`);
    await page.locator('.overview').waitFor();
    for (const name of ['תובנות', 'תרגול', 'סקירה']) {
      // Read as the tab changes: the observer is called once the change is drawn and its
      // effects, which start the movement, have run.
      const moving = await page.evaluate(async (label) => {
        const tabs = [...document.querySelectorAll('[role=tab]')];
        const tab = tabs.find((t) => t.textContent.trim() === label);
        const changed = new Promise((done) =>
          new MutationObserver((_, o) => (o.disconnect(), done())).observe(tab, {
            attributeFilter: ['aria-selected'],
          }),
        );
        tab.click();
        await changed;
        return document.querySelector('.tab-slot').getAnimations().length;
      }, name);
      if (reducedMotion === 'reduce') assert.equal(moving, 0, `${name}: no movement`);
      if (name === 'תובנות' && reducedMotion !== 'reduce')
        assert.equal(moving, 1, 'the tabs glide up where the card went');
      await page.waitForFunction(() => {
        const mark = document.querySelector('.tab-mark').getBoundingClientRect();
        const tab = document.querySelector('[role=tab][aria-selected=true]');
        const at = tab.getBoundingClientRect();
        return Math.abs(mark.left - at.left) < 1.5 && Math.abs(mark.width - at.width) < 1.5;
      });
    }
    await context.close();
  }
  step('tabs: the mark follows the open tab, the tabs glide, and less motion is kept still');
}
