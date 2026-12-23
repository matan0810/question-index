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
export const TAB_IDS = ['overview', 'practice', 'exams', 'search', 'insights'] as const;
export type TabId = (typeof TAB_IDS)[number];

const isTab = (v: string | null): v is TabId => TAB_IDS.some((t) => t === v);

// Tabs merged into another, by their old name, so old links open where the content went.
const MERGED: ReadonlyMap<string, TabId> = new Map([['heatmap', 'insights']]);

/** The tab an address's `tab=` opens: a merged tab's new home, Overview when there is none. */
export const tabOf = (v: string | null): string => (v && MERGED.get(v)) || v || 'overview';

/**
 * Another course, on the tab open now: a student comparing courses keeps their place. Only the
 * tab carries over; filters and the open exam belong to the course they were chosen in.
 */
export const courseAddress = (id: string, tab: string | null): string => {
  const open = tabOf(tab);
  return isTab(open) && open !== 'overview' ? `/course/${id}?tab=${open}` : `/course/${id}`;
};

/** The course a hash address opens (`#/course/<id>?…`), if it opens one. */
export const courseOfHash = (hash: string): string | undefined =>
  /^#\/course\/([a-z][a-z0-9_-]{0,31})(?=[/?]|$)/.exec(hash)?.[1];

/** The tab a course's hash address opens. */
export const tabOfHash = (hash: string): string =>
  tabOf(new URLSearchParams(hash.split('?')[1] ?? '').get('tab'));
