import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { usePopover } from '../../hooks/usePopover';
import { STRINGS, WEEKDAY_LETTERS, longDate, monthTitle } from '../../strings';
import {
  compareMonths,
  monthCells,
  monthOf,
  shiftMonth,
  stepDay,
  type Month,
} from '../../utils/calendar';
import type { Day } from '../../utils/days';
import Icon from './Icon';

interface Props {
  id: string;
  value: Day | '';
  /** The first and the last day that can be chosen. */
  min: Day;
  max: Day;
  choose: (day: Day) => void;
  /** A few words beside the field about the day chosen, such as how far away it is. */
  note?: ReactNode;
  /** The month shows at once, when the field was just asked for. */
  startOpen?: boolean;
}

// A date field in the site's own look: the day in words, and a month of round days under it,
// the chosen one in the course's colour, the days out of bounds faded. The arrows move a day or
// a week, Enter or a tap chooses, Escape or a tap elsewhere closes.
export default function DatePicker(props: Props) {
  const { id, value, min, max, choose, note, startOpen } = props;
  const { open, setOpen, root, button } = usePopover<HTMLDivElement>(startOpen);
  const [shown, setShown] = useState<Month>(monthOf(value || min));
  const [focus, setFocus] = useState<Day>(value || min);
  const grid = useRef<HTMLDivElement>(null);

  // Opening shows the chosen month and puts the keyboard on its day.
  useEffect(() => {
    if (!open) return;
    grid.current?.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus();
  }, [open, focus]);

  const toggle = () => {
    const start = value || min;
    setShown(monthOf(start));
    setFocus(start);
    setOpen(!open);
  };
  const pick = (day: Day) => {
    choose(day);
    setOpen(false);
    button.current?.focus();
  };
  const move = (n: number) => setShown(shiftMonth(shown, n));
  const onKey = (e: KeyboardEvent) => {
    const next = stepDay(focus, e.key, document.dir !== 'ltr', min, max);
    if (!next) return;
    e.preventDefault();
    setFocus(next);
    setShown(monthOf(next));
  };
  const cells = monthCells(shown);
  const inBounds = (day: Day) => day >= min && day <= max;
  // The one day the Tab key reaches: the focused one, or the month's first that can be chosen.
  const active = cells.includes(focus) ? focus : cells.find((d): d is Day => !!d && inBounds(d));
  const canBack = compareMonths(shown, monthOf(min)) > 0;
  const canOn = compareMonths(shown, monthOf(max)) < 0;

  return (
    <div className="date-picker" ref={root}>
      <button
        id={id}
        ref={button}
        type="button"
        className="date-field"
        aria-expanded={open}
        onClick={toggle}
      >
        <Icon name="calendar" size={18} />
        <span>{value ? longDate(value) : STRINGS.datePick}</span>
      </button>
      {open && (
        <div className="date-panel" role="group" aria-label={monthTitle(shown.year, shown.month)}>
          <div className="date-head">
            <b aria-live="polite">{monthTitle(shown.year, shown.month)}</b>
            <button
              type="button"
              aria-label={STRINGS.datePrevMonth}
              disabled={!canBack}
              onClick={() => move(-1)}
            >
              <Icon name="chevronStart" size={16} />
            </button>
            <button
              type="button"
              aria-label={STRINGS.dateNextMonth}
              disabled={!canOn}
              onClick={() => move(1)}
            >
              <Icon name="chevronEnd" size={16} />
            </button>
          </div>
          <div className="date-grid" ref={grid} onKeyDown={onKey}>
            {WEEKDAY_LETTERS.map((w) => (
              <span key={w} className="date-weekday" aria-hidden="true">
                {w}
              </span>
            ))}
            {cells.map((day, i) =>
              day ? (
                <button
                  key={day}
                  type="button"
                  className="date-day"
                  data-day={day}
                  aria-label={longDate(day)}
                  aria-pressed={day === value}
                  disabled={!inBounds(day)}
                  tabIndex={day === active ? 0 : -1}
                  onClick={() => pick(day)}
                >
                  {Number(day.slice(8))}
                </button>
              ) : (
                <span key={`gap-${i}`} aria-hidden="true" />
              ),
            )}
          </div>
        </div>
      )}
      {note && <span className="date-note">{note}</span>}
    </div>
  );
}
