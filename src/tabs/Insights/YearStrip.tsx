import type { CSSProperties } from 'react';

interface Props {
  /** First and last year drawn: one square for each year in between. */
  span: readonly [number, number];
  /** The years to fill. */
  years: readonly number[];
}

// A timeline of a family: which years it appeared in. The numbers are read from the row's
// text, so the squares are decoration for sight only.
export default function YearStrip({ span: [first, last], years }: Props) {
  const filled = new Set(years);
  const all = Array.from({ length: last - first + 1 }, (_, i) => first + i);
  return (
    <span
      className="year-strip"
      aria-hidden="true"
      style={{ '--years': all.length } as CSSProperties}
    >
      <span className="year-strip-squares">
        {all.map((year) => (
          <i key={year} className={filled.has(year) ? 'on' : undefined} title={String(year)} />
        ))}
      </span>
      <span className="year-strip-axis">
        <span>{first}</span>
        <span>{last}</span>
      </span>
    </span>
  );
}
