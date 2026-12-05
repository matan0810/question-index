/**
 * A course's shared address, <base>c/<id>/ (scripts/brandFacts.ts, coursePage): a small page
 * that carries the course's link card for chats and opens the course. When the service
 * worker answers it with the site itself, the site opens the course from here.
 */
export function courseOfPagePath(pathname: string, base: string): string | null {
  if (!pathname.startsWith(base)) return null;
  return /^c\/([a-z][a-z0-9]*)\/?$/.exec(pathname.slice(base.length))?.[1] ?? null;
}
