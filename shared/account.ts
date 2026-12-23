/**
 * What a signed-in student keeps in their account (DESIGN.md, "Account"): their progress in
 * each course, under the names the site saves it under on a device, without the site's
 * prefix. The Worker takes no other name; the site syncs no other.
 */

/** What a course saves, per course number: `<kind>_<number>`, or `<kind>:<number>`. */
export const COURSE_DATA_KINDS = [
  'progress',
  'labels',
  'plan',
  'sim',
  'history',
  'reserved',
  'format',
  'yearFrom',
  'yearTo',
] as const;
export type CourseDataKind = (typeof COURSE_DATA_KINDS)[number];

/** The year range was saved with a colon before the course; everything else with `_`. */
export const dataName = (kind: CourseDataKind, course: string): string =>
  kind === 'yearFrom' || kind === 'yearTo' ? `${kind}:${course}` : `${kind}_${course}`;

const NAME = new RegExp(
  `^(?:(?:${COURSE_DATA_KINDS.filter((k) => !k.startsWith('year')).join('|')})_|year(?:From|To):)[0-9A-Za-z-]{1,16}$`,
);

/** Whether a name is one an account keeps. */
export const isDataName = (name: string): boolean => NAME.test(name);

/** A saved value is the text the device saves; one is at most this long. */
export const MAX_VALUE_CHARS = 100_000;
/** At most this many names, and this many characters in all, per account. */
export const MAX_NAMES = 400;
export const MAX_TOTAL_CHARS = 2_000_000;
/** At most this many changes in one call. */
export const MAX_CHANGES = 100;

/** Changes to an account's data: a new text for a name, or null to remove it. */
export type DataChanges = Record<string, string | null>;

/**
 * Reads changes a client sends, refusing anything outside the closed list or the caps.
 * Returns undefined for a bad body.
 */
export function parseChanges(body: unknown): DataChanges | undefined {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) return undefined;
  const changes = 'changes' in body ? body.changes : undefined;
  if (typeof changes !== 'object' || changes === null || Array.isArray(changes)) return undefined;
  const entries = Object.entries(changes);
  if (!entries.length || entries.length > MAX_CHANGES) return undefined;
  for (const [name, value] of entries) {
    if (!isDataName(name)) return undefined;
    if (value !== null && (typeof value !== 'string' || value.length > MAX_VALUE_CHARS))
      return undefined;
  }
  return Object.fromEntries(
    entries.map(([name, value]) => [name, value === null ? null : String(value)]),
  );
}

/** Reads an account's data as the server sends it; anything unexpected is left out. */
export function parseData(body: unknown): Record<string, string> | undefined {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) return undefined;
  const data = 'data' in body ? body.data : undefined;
  if (typeof data !== 'object' || data === null || Array.isArray(data)) return undefined;
  return Object.fromEntries(
    Object.entries(data).filter(
      (entry): entry is [string, string] =>
        isDataName(entry[0]) && typeof entry[1] === 'string' && entry[1].length <= MAX_VALUE_CHARS,
    ),
  );
}

/** Where a sign-in may land on the site: a path of its hash addresses, never another host. */
export const SIGN_IN_BACK = /^\/(?!\/)[\w\-./?=&%:]{0,300}$/;

/** A finished sign-in's one-time code: a random part and the name sealed under it. */
export const SIGN_IN_CODE = /^[\w-]{43}\.[\w-]{22,400}$/;

/** The secret a browser keeps while signing in, and its SHA-256, which starts the sign-in. */
export const SIGN_IN_SECRET = /^[0-9a-f]{64}$/;

/** The name shown for a student: their first name from Google, trimmed and capped. */
export function displayName(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(/[\p{C}]/gu, '')
    .trim()
    .slice(0, 40);
}
