// Browser smoke test: drives the built site in a real Chromium, on a desktop and on an
// emulated phone.
//
//   npm run build && npm run e2e
//
// It fails on any page error, console error or Content Security Policy violation, on any
// request that leaves the site's own address, and on sideways scroll. Extend it with a step
// for every new screen or flow.

import { chromium } from 'playwright';
import { preview } from 'vite';
import { harness } from './lib.mjs';
import * as desktopBasics from './steps/desktopBasics.mjs';
import * as desktopPlan from './steps/desktopPlan.mjs';
import * as desktopMore from './steps/desktopMore.mjs';
import * as contexts from './steps/contexts.mjs';
import * as phone from './steps/phone.mjs';
import * as loading from './steps/loading.mjs';
import * as tabs from './steps/tabs.mjs';
import * as reports from './steps/reports.mjs';
import * as access from './steps/access.mjs';
import * as accessibility from './steps/accessibility.mjs';

// In this order: the desktop steps share one page, each going on from where the last left it.
const STEPS = [
  desktopBasics,
  desktopPlan,
  desktopMore,
  contexts,
  phone,
  loading,
  tabs,
  reports,
  access,
  accessibility,
];

async function main() {
  const server = await preview({ preview: { port: 0 }, logLevel: 'silent' });
  const url = server.resolvedUrls.local[0];
  const browser = await chromium.launch();
  const problems = [];
  const step = (name) => console.log(`ok  ${name}`);
  const ctx = { browser, url, problems, step, ...harness(browser, problems) };
  for (const steps of STEPS) await steps.run(ctx);

  await browser.close();
  await new Promise((resolve) => server.httpServer.close(resolve));
  if (problems.length) {
    console.error(problems.join('\n'));
    process.exit(1);
  }
  console.log('all good');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
