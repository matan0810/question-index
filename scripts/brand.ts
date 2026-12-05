/**
 * Draws the brand files from the mark (public/favicon.svg) and the brand's facts
 * (scripts/brandFacts.ts): the home-screen icons, the web manifest, and the link card a
 * chat shows for the site's address (1200 × 630, JPEG to stay small). Drawn once and
 * committed; run again after any change to the mark, the name, the tagline or the colours:
 *
 *   node scripts/brand.ts
 *
 * The card uses the system's fonts. A project with a typeface of its own embeds it here,
 * as a data: URL, so the card looks like the site.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { createServer } from 'vite';
import {
  CARD,
  CARD_SIZE,
  COURSE_CARDS,
  ICONS,
  cardOfCourse,
  courseCard,
  readBrand,
  type CourseCard,
} from './brandFacts.ts';
import { cardCounts, cardCourse } from '../src/strings.ts';

const root = new URL('../', import.meta.url);
const file = (path: string) => new URL(path, root);
const brand = readBrand();
const mark = await readFile(file('public/favicon.svg'));
const markUrl = `data:image/svg+xml;base64,${mark.toString('base64')}`;
const escape = (s: string) =>
  s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c);
const rtl = /^(he|ar|fa)_/.test(brand.locale);

// The site's own typeface, Heebo, for the course cards, so they read like the site.
const fontFile = (subset: string, weight: number) =>
  readFile(file(`node_modules/@fontsource/heebo/files/heebo-${subset}-${weight}-normal.woff2`));
const fontFaces = (
  await Promise.all(
    [400, 700, 900].flatMap((weight) =>
      ['hebrew', 'latin'].map(
        async (subset) =>
          `@font-face{font-family:Heebo;font-weight:${weight};src:url(data:font/woff2;base64,${(
            await fontFile(subset, weight)
          ).toString('base64')}) format("woff2")}`,
      ),
    ),
  )
).join('');

const page = (
  body: string,
  font = 'system-ui,sans-serif',
) => `<!doctype html><meta charset="utf-8"><style>
  ${font.startsWith('Heebo') ? fontFaces : ''}
  *{box-sizing:border-box}body{margin:0;overflow:hidden;font-family:${font}}
  </style><body>${body}</body>`;
const glow = `radial-gradient(ellipse at 30% 40%, ${brand.accent}33 0%, transparent 60%), ${brand.ink}`;

// The mark is transparent for the browser's tab; an app icon is a full square (the home
// screen rounds its corners, and iOS fills transparency with black), so the mark sits on a
// paper tile with room around it.
const MARK_SHARE = 0.72;
const icon = (size: number) =>
  page(`<div style="width:${size}px;height:${size}px;background:${brand.paper};display:grid;place-items:center">
    <img src="${markUrl}" style="width:${size * MARK_SHARE}px;height:${size * MARK_SHARE}px"></div>`);

const card =
  page(`<div dir="${rtl ? 'rtl' : 'ltr'}" style="width:${CARD_SIZE.width}px;height:${CARD_SIZE.height}px;
  background:${glow};display:flex;align-items:center;gap:64px;padding:0 96px;color:#fff">
  <div style="width:240px;height:240px;flex:none;border-radius:48px;background:${brand.paper};display:grid;place-items:center">
    <img src="${markUrl}" style="width:${240 * MARK_SHARE}px;height:${240 * MARK_SHARE}px"></div>
  <div style="display:flex;flex-direction:column;gap:24px">
    <div style="font-size:96px;font-weight:800;line-height:1;color:${brand.accent}">${escape(brand.name)}</div>
    <div dir="auto" style="font-size:42px;line-height:1.3;opacity:.85">${escape(brand.tagline)}</div>
  </div></div>`);

// The courses on the home page, as the site counts them: the registry is loaded through Vite,
// which reads its TypeScript the way the site does.
async function readCourses(): Promise<CourseCard[]> {
  const vite = await createServer({
    root: file('.').pathname,
    configFile: false,
    logLevel: 'error',
    server: { middlewareMode: true },
    appType: 'custom',
  });
  try {
    const registry: unknown = await vite.ssrLoadModule('/src/courses/index.ts');
    const list =
      typeof registry === 'object' && registry !== null && 'COURSE_LIST' in registry
        ? registry.COURSE_LIST
        : undefined;
    if (!Array.isArray(list)) throw new Error('src/courses/index.ts: no COURSE_LIST');
    return list.map(cardOfCourse);
  } finally {
    await vite.close();
  }
}

const courseCardPage = (c: CourseCard) =>
  page(
    `<div dir="${rtl ? 'rtl' : 'ltr'}" style="position:relative;overflow:hidden;width:${CARD_SIZE.width}px;height:${CARD_SIZE.height}px;
  background:${brand.paper};display:flex;flex-direction:column;justify-content:space-between;padding:70px 90px;color:${brand.ink}">
  <div style="position:absolute;left:-140px;bottom:-200px;width:520px;height:520px;border-radius:50%;background:${c.color}1f"></div>
  <div style="position:relative;font-size:30px;font-weight:700;color:${c.color}">${escape(cardCourse(c.number, c.university))}</div>
  <div style="position:relative">
    <div style="font-size:92px;font-weight:900;line-height:1.05">${escape(c.name)}</div>
    <div style="margin-top:22px;font-size:40px;opacity:.75">${escape(cardCounts(c.exams, c.questions))}</div>
  </div>
  <div style="position:relative;display:flex;align-items:center;gap:16px">
    <img src="${markUrl}" style="width:64px;height:64px">
    <span style="font-size:34px;font-weight:900">${escape(brand.name)}</span>
    <span style="font-size:28px;opacity:.6">· ${escape(brand.tagline)}</span>
  </div></div>`,
    'Heebo,sans-serif',
  );

const courses = await readCourses();
await mkdir(file('public/brand'), { recursive: true });
await writeFile(file(`public/${COURSE_CARDS}`), `${JSON.stringify(courses, null, 2)}\n`);
const browser = await chromium.launch();
const shots: [string, string, number, number][] = [
  ...ICONS.map((i): [string, string, number, number] => [i.path, icon(i.size), i.size, i.size]),
  [CARD, card, CARD_SIZE.width, CARD_SIZE.height],
  ...courses.map((c): [string, string, number, number] => [
    courseCard(c.id),
    courseCardPage(c),
    CARD_SIZE.width,
    CARD_SIZE.height,
  ]),
];
for (const [path, html, width, height] of shots) {
  const tab = await browser.newPage({ viewport: { width, height } });
  await tab.setContent(html);
  await tab.evaluate(() => document.fonts.ready);
  await tab.locator('img').evaluate((img: HTMLImageElement) => img.decode());
  const jpeg = path.endsWith('.jpg');
  await tab.screenshot({
    path: file(`public/${path}`).pathname,
    type: jpeg ? 'jpeg' : 'png',
    quality: jpeg ? 88 : undefined,
  });
  await tab.close();
}
await browser.close();

const manifest = {
  name: brand.name,
  short_name: brand.name,
  description: brand.tagline,
  start_url: '.',
  display: 'standalone',
  background_color: brand.ink,
  theme_color: brand.ink,
  icons: ICONS.filter((i) => i.size >= 192).map((i) => ({
    src: i.path,
    sizes: `${i.size}x${i.size}`,
    type: 'image/png',
  })),
};
await writeFile(file('public/manifest.webmanifest'), `${JSON.stringify(manifest, null, 2)}\n`);
console.log('Brand files written.');
