// A month of days for the date picker, in the plan's calendar days (YYYY-MM-DD).
import { addDays, isDay, weekday, type Day } from './days';

/** A month as its year and its number, 1 to 12. */
export interface Month {
  year: number;
  month: number;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** The month a day falls in. */
export function monthOf(day: Day): Month {
  const [y = '', m = ''] = day.split('-');
  return { year: Number(y), month: Number(m) };
}

/** The month `n` months after `at` (before, when negative). */
export function shiftMonth(at: Month, n: number): Month {
  const index = at.year * 12 + (at.month - 1) + n;
  return { year: Math.floor(index / 12), month: (index % 12) + 1 };
}

/** -1, 0 or 1 as `a` is before, the same as or after `b`. */
export const compareMonths = (a: Month, b: Month): number =>
  Math.sign(a.year * 12 + a.month - (b.year * 12 + b.month));

/**
 * The month's days in weeks from Sunday: a null for each place before the first, then every
 * day. The grid's rows are cut by the view, seven to a row.
 */
export function monthCells(at: Month): (Day | null)[] {
  const first = `${at.year}-${pad(at.month)}-01`;
  if (!isDay(first)) return [];
  const cells: (Day | null)[] = Array.from({ length: weekday(first) }, () => null);
  for (let day = first; monthOf(day).month === at.month; day = addDays(day, 1)) cells.push(day);
  return cells;
}

/** The day the arrow keys move to: a day sideways, a week up or down, within the bounds. */
export function stepDay(day: Day, key: string, rtl: boolean, min: Day, max: Day): Day | null {
  const steps: Record<string, number> = {
    ArrowRight: rtl ? -1 : 1,
    ArrowLeft: rtl ? 1 : -1,
    ArrowUp: -7,
    ArrowDown: 7,
  };
  const n = steps[key];
  if (n === undefined) return null;
  const next = addDays(day, n);
  return next < min ? min : next > max ? max : next;
}
