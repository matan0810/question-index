import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

// The size budget of the built site (`npm run size`, after a build; CI runs it): what a first
// visit downloads, gzipped, before the home page and before a course can be drawn. A change
// that passes a limit makes the site slower for everyone, so raising one is a decision, said
// in the commit. KB of 1,000 bytes, as Vite prints them.
const LIMITS = { firstJs: 135, firstCss: 24, firstFont: 13, allJs: 290 };

const page = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
const tags = [
  ...page.matchAll(/<(?:link|script)[^>]*(?:src|href)="[^"]*\/(assets\/[^"]+)"[^>]*>/g),
];
const files = tags.map(([tag, file = '']) => ({
  file,
  lazy: tag.includes('rel="lazy-file"'),
  size: gzipSync(readFileSync(new URL(`../dist/${file}`, import.meta.url))).length / 1000,
}));
const total = (pick: (f: (typeof files)[number]) => boolean) =>
  files.filter(pick).reduce((sum, f) => sum + f.size, 0);
const js = (f: { file: string }) => f.file.endsWith('.js');
const css = (f: { file: string }) => f.file.endsWith('.css');
const font = (f: { file: string }) => f.file.endsWith('.woff2');

const sizes: Record<keyof typeof LIMITS, number> = {
  firstJs: total((f) => js(f) && !f.lazy),
  firstCss: total((f) => css(f) && !f.lazy),
  firstFont: total(font),
  allJs: total(js),
};
let over = !files.length;
for (const [name, limit] of Object.entries(LIMITS)) {
  const size = name in sizes ? sizes[name as keyof typeof sizes] : Infinity;
  if (!(size > 0 && size <= limit)) over = true;
  console.log(`${name.padEnd(9)} ${size.toFixed(1).padStart(6)} KB of ${limit}`);
}
if (over) {
  console.error('The built site is over its size budget (scripts/size.ts).');
  process.exit(1);
}
