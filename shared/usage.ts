import { list, num, shape, str, type Read } from './check.ts';

/**
 * What the site counts of its use (DESIGN.md, "Counting use"): how many devices opened it on a
 * day, and what they opened. A device tells each thing once a day and nothing that says which
 * device it is, so the server holds sums alone. The same checks run on both ends.
 */

/** What is counted in a course: that it was opened, its tabs, a study plan and a simulation. */
export const USE_PARTS = [
  'open',
  'practice',
  'plan',
  'sim',
  'exams',
  'search',
  'insights',
] as const;
export type UsePart = (typeof USE_PARTS)[number];

/** A thing counted: `visit`, `account` (a visit signed in), or `<course>/<part>`. */
export const USE_EVENT = new RegExp(
  `^(visit|account|[a-z][a-z0-9_-]{0,31}/(${USE_PARTS.join('|')}))$`,
);
export const courseUse = (course: string, part: UsePart): string => `${course}/${part}`;

/** The day a use belongs to, the same on the device and on the server. */
export const dayOfUse = (now: number): string => new Date(now).toISOString().slice(0, 10);

export const USE_BODY_MAX = 1024;
/** The things one call may count. */
export const USE_MAX = 12;
/**
 * Calls from one internet address an hour (a campus may share one), and from everyone a day,
 * which keeps the free plan's daily writes for the students' progress (SECURITY.md).
 */
export const USES_PER_HOUR = 300;
export const USES_PER_DAY = 10_000;
/** A day's sums are kept this long, so one exam season can be set beside the last. */
export const USE_KEEP_DAYS = 400;

const read = shape<{ uses: string[] }>(
  { uses: list(str({ pattern: USE_EVENT }), { max: USE_MAX }) },
  {},
);

/** The things a request body counts, each once, or undefined for anything else. */
export function parseUses(value: unknown): string[] | undefined {
  try {
    const uses = [...new Set(read(value, '').uses)];
    return uses.length ? uses : undefined;
  } catch {
    return undefined;
  }
}

/** A thing's sums on the admin screen: devices, each once a day, over the last days. */
export interface AdminUse {
  event: string;
  week: number;
  month: number;
}
export const WEEK_DAYS = 7;
export const MONTH_DAYS = 30;
export const ADMIN_USES_MAX = 5_000;

const whole = num({ min: 0, max: Number.MAX_SAFE_INTEGER, int: true });
export const readAdminUse: Read<AdminUse> = shape<AdminUse>(
  { event: str({ pattern: USE_EVENT }), week: whole, month: whole },
  {},
);
