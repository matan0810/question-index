// Calendar days on the device's clock, as YYYY-MM-DD: what the study plan counts in.

/** A calendar day on the device's clock, as YYYY-MM-DD. */
export type Day = string;

const DAY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

const dayNumber = (day: Day): number | null => {
  const m = DAY_PATTERN.exec(day);
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const ms = Date.UTC(y, mo - 1, d);
  const back = new Date(ms);
  // Rejects days that do not exist, such as 2026-02-30.
  if (back.getUTCFullYear() !== y || back.getUTCMonth() !== mo - 1 || back.getUTCDate() !== d)
    return null;
  return ms / 86_400_000;
};

export const isDay = (value: unknown): value is Day =>
  typeof value === 'string' && dayNumber(value) !== null;

/** The day a date falls on, on the device's clock. */
export function dayOf(date: Date): Day {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Days from `from` to `to`; negative when `to` is earlier, 0 for bad input. */
export function daysBetween(from: Day, to: Day): number {
  const a = dayNumber(from);
  const b = dayNumber(to);
  return a === null || b === null ? 0 : b - a;
}

/** The day `n` days after `day`. */
export function addDays(day: Day, n: number): Day {
  const base = dayNumber(day) ?? 0;
  const d = new Date((base + n) * 86_400_000);
  const pad = (v: number) => String(v).padStart(2, '0');
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

/** The weekday of a day, 0 for Sunday. */
export const weekday = (day: Day): number =>
  new Date((dayNumber(day) ?? 0) * 86_400_000).getUTCDay();
