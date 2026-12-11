/**
 * A course's shared address, <base>c/<id>/ (scripts/brandFacts.ts, coursePage): a small page
 * that carries the course's link card for chats and opens the course. When the service
 * worker answers it with the site itself, the site opens the course from here.
 */
export function courseOfPagePath(pathname: string, base: string): string | null {
  if (!pathname.startsWith(base)) return null;
  return /^c\/([a-z][a-z0-9]*)\/?$/.exec(pathname.slice(base.length))?.[1] ?? null;
}

/** The tabs of a course, as the address names them (`tab=`); `search` is the Questions tab. */
export const TAB_IDS = ['overview', 'practice', 'exams', 'search', 'heatmap', 'insights'] as const;
export type TabId = (typeof TAB_IDS)[number];

const isTab = (v: string | null): v is TabId => TAB_IDS.some((t) => t === v);

/**
 * Another course, on the tab open now: a student comparing courses keeps their place. Only the
 * tab carries over; filters and the open exam belong to the course they were chosen in.
 */
export const courseAddress = (id: string, tab: string | null): string =>
  isTab(tab) && tab !== 'overview' ? `/course/${id}?tab=${tab}` : `/course/${id}`;
