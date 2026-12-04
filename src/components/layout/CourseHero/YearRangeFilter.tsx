import { STRINGS } from '../../../strings';
import Icon from '../../ui/Icon';

interface Props {
  years: readonly number[];
  from: string;
  to: string;
  setFrom: (year: string) => void;
  setTo: (year: string) => void;
  clear: () => void;
}

// Two year menus inside one chip; each offers only the years that keep the range valid. An
// open end shows the first or the last year of the course, so the chip always reads as a range.
export default function YearRangeFilter({ years, from, to, setFrom, setTo, clear }: Props) {
  if (years.length < 2) return null;
  const fromYears = years.filter((y) => !to || y <= Number(to));
  const toYears = years.filter((y) => !from || y >= Number(from));
  const active = Boolean(from || to);
  return (
    <div className={active ? 'filter-chip is-active' : 'filter-chip'}>
      <Icon name="calendar" size={15} />
      <span className="filter-chip-label">{STRINGS.yearsLabel}</span>
      <span className="year-range" dir="ltr">
        <select
          aria-label={STRINGS.yearFrom}
          value={from}
          onChange={(e) => setFrom(e.target.value)}
        >
          <option value="">{years[0]}</option>
          {fromYears.map((y) => (
            <option key={y} value={String(y)}>
              {y}
            </option>
          ))}
        </select>
        <span aria-hidden="true">–</span>
        <select aria-label={STRINGS.yearTo} value={to} onChange={(e) => setTo(e.target.value)}>
          <option value="">{years[years.length - 1]}</option>
          {toYears.map((y) => (
            <option key={y} value={String(y)}>
              {y}
            </option>
          ))}
        </select>
      </span>
      {active && (
        <button
          type="button"
          className="filter-chip-clear"
          onClick={clear}
          aria-label={STRINGS.clearYears}
        >
          <Icon name="close" size={12} />
        </button>
      )}
    </div>
  );
}
