/** The header's year range: "" is an open end (the course's first or last year). */
export interface YearRange {
  from: string;
  to: string;
}

/**
 * The first year chosen. The course's first year is the open end, so the range takes in every
 * earlier year; a first year after the last one drops the last, rather than make no sense.
 */
export function chooseFrom(range: YearRange, years: readonly number[], year: number): YearRange {
  const from = year === years[0] ? '' : String(year);
  const to = range.to && year > Number(range.to) ? '' : range.to;
  return { from, to };
}

/** The last year chosen. The latest year is the open end, so next year's exams join in. */
export function chooseTo(range: YearRange, years: readonly number[], year: number): YearRange {
  const to = year === years[years.length - 1] ? '' : String(year);
  const from = range.from && year < Number(range.from) ? '' : range.from;
  return { from, to };
}

/** The years each end may take, newest first: never past the other end. */
export function yearChoices(range: YearRange, years: readonly number[]) {
  const newest = [...years].reverse();
  return {
    from: newest.filter((y) => !range.to || y <= Number(range.to)),
    to: newest.filter((y) => !range.from || y >= Number(range.from)),
  };
}

/** The range of the last `count` years with exams; `years` runs oldest first. */
export function lastYears(years: readonly number[], count: number): YearRange {
  const start = years[Math.max(0, years.length - count)];
  return { from: start === undefined ? '' : String(start), to: '' };
}
