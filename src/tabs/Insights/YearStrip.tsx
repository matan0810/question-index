interface Props {
  /** First and last year drawn: one mark for each year in between. */
  span: readonly [number, number];
  /** The years to fill. */
  years: readonly number[];
}

// The years a family appeared in, the first year on the start side. The count beside it
// says the same in words, so the strip is for sight only.
export default function YearStrip({ span: [first, last], years }: Props) {
  const filled = new Set(years);
  const all = Array.from({ length: last - first + 1 }, (_, i) => first + i);
  return (
    <span className="year-strip" aria-hidden="true">
      {all.map((year) => (
        <i key={year} className={filled.has(year) ? 'on' : undefined} title={String(year)} />
      ))}
    </span>
  );
}
