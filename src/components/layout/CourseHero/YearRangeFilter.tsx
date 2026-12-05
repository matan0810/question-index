import { useId, useState } from 'react';
import { usePopover } from '../../../hooks/usePopover';
import { STRINGS, lastYearsText } from '../../../strings';
import { lastYears, pickYear, yearPlace, type YearRange } from '../../../utils/yearRange';
import Icon from '../../ui/Icon';

// The quick ranges under the grid; each is offered only when the course has more years.
const PRESETS = [5, 10] as const;

interface Props {
  /** The course's years with exams, oldest first. */
  years: readonly number[];
  from: string;
  to: string;
  setFrom: (year: string) => void;
  setTo: (year: string) => void;
  clear: () => void;
}

// One chip that reads as the range, and opens a grid of the course's years: a first pick
// starts the range, a second ends it; the quick ranges and "all" are one tap.
export default function YearRangeFilter({ years, from, to, setFrom, setTo, clear }: Props) {
  const { open, setOpen, root, button } = usePopover<HTMLDivElement>();
  // After a first pick in the grid, the next one ends the range.
  const [second, setSecond] = useState(false);
  const panelId = useId();

  const first = years[0];
  const last = years[years.length - 1];
  if (first === undefined || last === undefined || years.length < 2) return null;
  const range: YearRange = { from, to };
  const active = Boolean(from || to);
  const start = from || String(first);
  const end = to || String(last);
  const apply = (next: YearRange, close: boolean) => {
    setFrom(next.from);
    setTo(next.to);
    setSecond(!close);
    if (close) {
      setOpen(false);
      button.current?.focus();
    }
  };
  const isPreset = (next: YearRange) => next.from === from && next.to === to;

  return (
    <div className="year-filter" ref={root}>
      <div className={active ? 'filter-chip is-active' : 'filter-chip'}>
        <button
          ref={button}
          type="button"
          className="year-filter-button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => {
            setSecond(false);
            setOpen(!open);
          }}
        >
          <Icon name="calendar" size={15} />
          <span className="filter-chip-label">{STRINGS.yearsLabel}</span>
          <b dir="ltr">{start === end ? start : `${start} – ${end}`}</b>
          <Icon name="chevronDown" size={13} />
        </button>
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
      {open && (
        <div className="year-panel" id={panelId} role="group" aria-label={STRINGS.yearsLabel}>
          <p>{STRINGS.yearsHint}</p>
          <div className="year-grid">
            {years.map((y) => (
              <button
                key={y}
                type="button"
                className={`year-cell is-${yearPlace(range, years, y)}`}
                aria-pressed={yearPlace(range, years, y) !== 'out'}
                onClick={() => apply(pickYear(range, y, second), second)}
              >
                {y}
              </button>
            ))}
          </div>
          <div className="year-presets">
            {PRESETS.filter((n) => n < years.length).map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={isPreset(lastYears(years, n))}
                onClick={() => apply(lastYears(years, n), true)}
              >
                {lastYearsText(n)}
              </button>
            ))}
            <button
              type="button"
              aria-pressed={!active}
              onClick={() => {
                clear();
                setOpen(false);
              }}
            >
              {STRINGS.yearsEvery}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
