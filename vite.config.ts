import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import {
  CARD,
  CARD_SIZE,
  courseCard,
  coursePage,
  readBrand,
  readCourseCards,
} from './scripts/brandFacts.ts';
import { serverOrigin } from './shared/origin.ts';
import { cardCounts, courseTitle } from './src/strings.ts';

const { name, version, api } = JSON.parse(
  readFileSync(new URL('./package.json', import.meta.url), 'utf8'),
);

// The server the site loads its courses from and sends reports to: package.json's `api`,
// or API_URL for a build against another one (a local Worker).
const API_ORIGIN = serverOrigin(process.env.API_URL ?? api);
if (!API_ORIGIN) throw new Error('package.json: api must be an https address');

/**
 * What the built page may load and run. GitHub Pages cannot send headers, so the policy is
 * a <meta> tag (which cannot carry frame-ancestors). Everything comes from the site itself;
 * no inline script, no plugin, no form. React sets styles through the CSSOM, which
 * `style-src 'self'` allows.
 *
 * KaTeX is the one exception, and a narrow one: its formulas are HTML whose layout lives in
 * style attributes, so `style-src-attr` allows inline style attributes (never <style>
 * elements or inline scripts). The HTML itself may only be written through the Trusted Types
 * policy named "katex" (src/math/latex.ts), and the service worker is loaded through "sw"
 * (src/security/scriptUrl.ts); any other write of HTML or script address fails.
 * Only in the build: the dev server injects inline scripts of its own.
 * A new outside host needs a reason here and a line in SECURITY.md.
 */
export const contentSecurityPolicy = (server?: string): string =>
  POLICY.map((rule) =>
    // The Worker, when the build has one (SERVER.md, SECURITY.md): the only outside host.
    rule === "connect-src 'self'" && server ? `connect-src 'self' ${server}` : rule,
  ).join('; ');

const POLICY = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "style-src-attr 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "worker-src 'self'",
  "manifest-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
  "object-src 'none'",
  "require-trusted-types-for 'script'",
  'trusted-types katex sw',
];

function securityMeta(): Plugin {
  return {
    name: 'security-meta',
    apply: 'build',
    transformIndexHtml: () => [
      {
        tag: 'meta',
        attrs: {
          'http-equiv': 'Content-Security-Policy',
          content: contentSecurityPolicy(API_ORIGIN),
        },
        injectTo: 'head-prepend',
      },
      {
        tag: 'meta',
        attrs: { name: 'referrer', content: 'no-referrer' },
        injectTo: 'head-prepend',
      },
    ],
  };
}

/**
 * The page's name, description, icons and link card: what a browser tab, a home screen and
 * a chat (WhatsApp, Telegram and the like) show for the site's address. All from the brand's
 * facts (scripts/brandFacts.ts); the card itself is drawn by scripts/brand.ts. The card's
 * address must be absolute, so it comes from package.json's homepage.
 */
function brandMeta(): Plugin {
  const brand = readBrand();
  const meta = (attrs: Record<string, string>) => ({
    tag: 'meta',
    attrs,
    injectTo: 'head' as const,
  });
  const link = (attrs: Record<string, string>) => ({
    tag: 'link',
    attrs,
    injectTo: 'head' as const,
  });
  return {
    name: 'brand-meta',
    transformIndexHtml: (html) => ({
      html: html.replace(/<title>[^<]*<\/title>/, ''),
      tags: [
        { tag: 'title', children: brand.name, injectTo: 'head' },
        meta({ name: 'description', content: brand.tagline }),
        meta({ name: 'theme-color', content: brand.ink }),
        link({ rel: 'icon', type: 'image/svg+xml', href: `${BASE}favicon.svg` }),
        link({ rel: 'apple-touch-icon', href: `${BASE}apple-touch-icon.png` }),
        link({ rel: 'manifest', href: `${BASE}manifest.webmanifest` }),
        meta({ property: 'og:type', content: 'website' }),
        meta({ property: 'og:site_name', content: brand.name }),
        meta({ property: 'og:title', content: brand.name }),
        meta({ property: 'og:description', content: brand.tagline }),
        meta({ property: 'og:url', content: `${brand.homepage}/` }),
        meta({ property: 'og:locale', content: brand.locale }),
        meta({ property: 'og:image', content: `${brand.homepage}/${CARD}` }),
        meta({ property: 'og:image:width', content: String(CARD_SIZE.width) }),
        meta({ property: 'og:image:height', content: String(CARD_SIZE.height) }),
        meta({ property: 'og:image:alt', content: `${brand.name}: ${brand.tagline}` }),
        meta({ name: 'twitter:card', content: 'summary_large_image' }),
      ],
    }),
  };
}

/**
 * The files the first screen does without (a course's page, KaTeX, the admin and privacy
 * pages) named in the page as `lazy-file`, which a browser ignores: the service worker saves
 * every file the page names (public/sw.js), so these work offline too. A `prefetch` would
 * have the browser fetch them beside the first screen's own files and slow it. The files the
 * site is drawn with are named as preloads, since only `src/start.ts` asks for them.
 */
function lazyFiles(): Plugin {
  return {
    name: 'lazy-files',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: (html, { bundle = {} }) => {
        const first = new Set<string>();
        const add = (file: string) => {
          const chunk = bundle[file];
          if (first.has(file) || chunk?.type !== 'chunk') return;
          first.add(file);
          for (const css of chunk.viteMetadata?.importedCss ?? []) first.add(css);
          chunk.imports.forEach(add);
        };
        const main = Object.values(bundle).find(
          (c) => c.type === 'chunk' && c.facadeModuleId?.endsWith('/src/main.tsx'),
        );
        if (!main) throw new Error('lazy-files: src/main.tsx has no file of its own');
        add(main.fileName);
        // The Hebrew letters of nearly every word, asked for before the style sheet names them,
        // so the first text is not drawn in another typeface and then again in this one.
        const hebrew = Object.keys(bundle).find((f) => /heebo-hebrew-[^/]*\.woff2$/.test(f));
        if (!hebrew) throw new Error('lazy-files: no Hebrew typeface');
        const typeface = {
          tag: 'link',
          attrs: {
            rel: 'preload',
            as: 'font',
            type: 'font/woff2',
            crossorigin: true,
            href: `${BASE}${hebrew}`,
          },
          injectTo: 'head' as const,
        };
        const files = Object.keys(bundle)
          .filter((file) => /\.(js|css)$/.test(file) && !html.includes(file))
          .map((file) => {
            const css = file.endsWith('.css');
            const rel = !first.has(file) ? 'lazy-file' : css ? 'stylesheet' : 'modulepreload';
            return {
              tag: 'link',
              attrs: { rel, crossorigin: true, href: `${BASE}${file}` },
              injectTo: 'head' as const,
            };
          });
        return [typeface, ...files];
      },
    },
  };
}

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * A page of its own for each course, c/<id>/, since a chat reads no address after "#": it
 * carries the course's link card (drawn by scripts/brand.ts) and opens the course. No script:
 * a refresh tag moves on, and a link does if the refresh is blocked.
 */
function coursePages(): Plugin {
  const brand = readBrand();
  return {
    name: 'course-pages',
    apply: 'build',
    generateBundle() {
      for (const c of readCourseCards()) {
        const target = `../../#/course/${c.id}`;
        const title = courseTitle(c.name);
        const description = cardCounts(c.exams, c.questions);
        const meta = (key: 'name' | 'property', k: string, v: string) =>
          `<meta ${key}="${k}" content="${escapeHtml(v)}">`;
        const html = [
          '<!doctype html>',
          `<html lang="he" dir="rtl"><head><meta charset="utf-8">`,
          `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; base-uri 'none'; form-action 'none'">`,
          '<meta name="referrer" content="no-referrer">',
          `<meta http-equiv="refresh" content="0; url=${target}">`,
          `<title>${escapeHtml(title)}</title>`,
          meta('name', 'description', description),
          meta('property', 'og:type', 'website'),
          meta('property', 'og:site_name', brand.name),
          meta('property', 'og:title', `${c.name} · ${brand.name}`),
          meta('property', 'og:description', description),
          meta('property', 'og:url', `${brand.homepage}/${coursePage(c.id)}`),
          meta('property', 'og:locale', brand.locale),
          meta('property', 'og:image', `${brand.homepage}/${courseCard(c.id)}`),
          meta('property', 'og:image:width', String(CARD_SIZE.width)),
          meta('property', 'og:image:height', String(CARD_SIZE.height)),
          meta('property', 'og:image:alt', `${c.name}: ${description}`),
          meta('name', 'twitter:card', 'summary_large_image'),
          `</head><body><a href="${target}">${escapeHtml(c.name)}</a></body></html>`,
          '',
        ].join('\n');
        this.emitFile({ type: 'asset', fileName: `${coursePage(c.id)}index.html`, source: html });
      }
    },
  };
}

interface ModuleGraph {
  getModuleInfo: (
    id: string,
  ) => { importedIds: readonly string[]; dynamicallyImportedIds: readonly string[] } | null;
}

/** Whether a module comes with the first screen: `src/main.tsx` or `src/start.ts` import it. */
function inFirstScreen(id: string, graph: ModuleGraph): boolean {
  const seen = new Set<string>();
  const queue = [`${SRC}main.tsx`, `${SRC}start.ts`];
  for (let next = queue.pop(); next; next = queue.pop()) {
    if (next === id) return true;
    if (seen.has(next)) continue;
    seen.add(next);
    queue.push(...(graph.getModuleInfo(next)?.importedIds ?? []));
  }
  return false;
}
const SRC = fileURLToPath(new URL('./src/', import.meta.url));
const OWN_CODE = /[\\/](src|shared)[\\/]/;

// GitHub Pages serves a project site at /<repository>/; package.json's name is the repository.
const BASE = `/${name}/`;

export default defineConfig({
  plugins: [react(), securityMeta(), brandMeta(), coursePages(), lazyFiles()],
  define: {
    __APP_VERSION__: JSON.stringify(version),
    __API_ORIGIN__: JSON.stringify(API_ORIGIN),
  },
  base: BASE,
  build: {
    rolldownOptions: {
      output: {
        // The libraries change less often than the app and the data, so they get files of
        // their own that stay cached across releases. KaTeX alone is a quarter megabyte, and
        // comes only with a course.
        codeSplitting: {
          groups: [
            { name: 'katex', test: /node_modules[\\/]katex/ },
            {
              name: 'react',
              test: /node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]/,
            },
            // What the first screen needs, in one file, and what the course's tabs share, in
            // another: left alone they would be a dozen tiny ones.
            {
              name: (id, graph) => (inFirstScreen(id, graph) ? 'first' : null),
              debugName: 'first',
              test: OWN_CODE,
              minShareCount: 2,
            },
            { name: 'course', test: OWN_CODE, minShareCount: 2 },
          ],
        },
      },
    },
  },
  test: {
    environment: 'node',
  },
});
