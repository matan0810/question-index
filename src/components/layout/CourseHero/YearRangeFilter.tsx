import { useId } from 'react';
import { usePopover } from '../../../hooks/usePopover';
import { STRINGS, lastYearsText } from '../../../strings';
import {
  chooseFrom,
  chooseTo,
  lastYears,
  yearChoices,
  type YearRange,
} from '../../../utils/yearRange';
import Icon from '../../ui/Icon';
import SelectMenu from '../../ui/SelectMenu';

// The quick ranges under the two ends; each is offered only when the course has more years.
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

const asOptions = (years: readonly number[]) =>
  years.map((y) => ({ value: String(y), label: String(y) }));

// One chip that reads as the range, and opens its two ends, "from" and "until", each a menu
// of the course's years, with the common ranges one tap away under them.
export default function YearRangeFilter({ years, from, to, setFrom, setTo, clear }: Props) {
  const { open, setOpen, root, button } = usePopover<HTMLDivElement>();
  const panelId = useId();

  const first = years[0];
  const last = years[years.length - 1];
  if (first === undefined || last === undefined || years.length < 2) return null;
  const range: YearRange = { from, to };
  const active = Boolean(from || to);
  const start = from || String(first);
  const end = to || String(last);
  const choices = yearChoices(range, years);
  const apply = (next: YearRange) => {
    setFrom(next.from);
    setTo(next.to);
  };
  const close = () => {
    setOpen(false);
    button.current?.focus();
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
          onClick={() => setOpen(!open)}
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
          <p className="year-panel-title">{STRINGS.yearsQuestion}</p>
          <div className="year-ends">
            <div className="year-end">
              <span aria-hidden="true">{STRINGS.yearsFrom}</span>
              <SelectMenu
                label={STRINGS.yearsFrom}
                value={start}
                options={asOptions(choices.from)}
                choose={(y) => apply(chooseFrom(range, years, Number(y)))}
                className="year-select"
                align="stretch"
              />
            </div>
            <span className="year-dash" aria-hidden="true">
              –
            </span>
            <div className="year-end">
              <span aria-hidden="true">{STRINGS.yearsTo}</span>
              <SelectMenu
                label={STRINGS.yearsTo}
                value={end}
                options={asOptions(choices.to)}
                choose={(y) => apply(chooseTo(range, years, Number(y)))}
                className="year-select"
                align="stretch"
              />
            </div>
          </div>
          <div className="year-presets">
            {PRESETS.filter((n) => n < years.length).map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={isPreset(lastYears(years, n))}
                onClick={() => {
                  apply(lastYears(years, n));
                  close();
                }}
              >
                {lastYearsText(n)}
              </button>
            ))}
            <button
              type="button"
              aria-pressed={!active}
              onClick={() => {
                clear();
                close();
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
