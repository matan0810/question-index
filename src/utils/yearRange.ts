/** The header's year range: "" is an open end (the course's first or last year). */
export interface YearRange {
  from: string;
  to: string;
}

/**
 * A year picked in the grid. The first pick starts the range, open to the latest year ("I study
 * from 2016 on", the common case); a second pick ends it, whichever side it falls on.
 */
export function pickYear(range: YearRange, year: number, second: boolean): YearRange {
  const y = String(year);
  if (!second || !range.from) return { from: y, to: '' };
  const start = Number(range.from);
  return year < start ? { from: y, to: range.from } : { from: range.from, to: y };
}

/** The range of the last `count` years with exams; `years` runs oldest first. */
export function lastYears(years: readonly number[], count: number): YearRange {
  const start = years[Math.max(0, years.length - count)];
  return { from: start === undefined ? '' : String(start), to: '' };
}

/** Where a year stands in the range, for the grid. */
export function yearPlace(
  range: YearRange,
  years: readonly number[],
  year: number,
): 'end' | 'in' | 'out' {
  const first = Number(range.from || years[0]);
  const last = Number(range.to || years[years.length - 1]);
  if (!range.from && !range.to) return 'out';
  if (year === first || year === last) return 'end';
  return year > first && year < last ? 'in' : 'out';
}
