import { useState } from 'react';
import { STRINGS, planOffCount, planOffDay, weekdayName, weekdayShort } from '../../../strings';
import {
  CALENDAR_WEEKS,
  calendar,
  dayCount,
  toggleDay,
  toggleWeekday,
} from '../../../utils/planTuning';
import type { Day } from '../../../utils/days';
import type { Tuning } from '../../../utils/planSaved';

type Days = Pick<Tuning, 'off' | 'offDates'>;

interface Props {
  days: Days & Pick<Tuning, 'reviewDays'>;
  change: (days: Days) => void;
  today: Day;
  /** The exam's day chosen in the form, if it is a good one yet. */
  exam: Day | null;
}

const WEEK = [0, 1, 2, 3, 4, 5, 6];

// The days to the exam, to keep some free: a tap frees a day, a weekday's name frees it in
// every week. A day of the last review is freed only on its own; the exam is not.
export default function PlanCalendar({ days, change, today, exam }: Props) {
  const [all, setAll] = useState(false);
  const weeks = calendar(days, today, exam);
  const shown = all ? weeks : weeks.slice(0, CALENDAR_WEEKS);
  const count = dayCount(weeks);
  return (
    <>
      <div className="plan-cal">
        {WEEK.map((d) => (
          <button
            key={d}
            type="button"
            className="plan-cal-weekday"
            aria-pressed={days.off.includes(d)}
            aria-label={weekdayName(d)}
            onClick={() => change(toggleWeekday(days, d))}
          >
            {weekdayShort(d)}
          </button>
        ))}
        {shown.flat().map((c, i) => {
          if (c.kind === 'blank') return <span key={i} />;
          const cls = `plan-cal-day is-${c.kind}${c.today ? ' is-today' : ''}`;
          const date = Number(c.day.slice(8));
          if (c.kind === 'exam')
            return (
              <span key={c.day} className={cls} title={planOffDay(c.day)}>
                {STRINGS.planOffExam}
              </span>
            );
          return (
            <button
              key={c.day}
              type="button"
              className={cls}
              aria-pressed={c.kind === 'off'}
              aria-label={planOffDay(c.day)}
              onClick={() => change(toggleDay(days, c.day))}
            >
              {date}
            </button>
          );
        })}
      </div>
      {weeks.length > shown.length && (
        <button type="button" className="plan-link" onClick={() => setAll(true)}>
          {STRINGS.planOffAll}
        </button>
      )}
      <div className="plan-cal-legend">
        <span className="is-off">{STRINGS.planOffLegendOff}</span>
        {exam && <span className="is-review">{STRINGS.planOffLegendReview}</span>}
        <span className="is-today">{STRINGS.planOffLegendToday}</span>
      </div>
      {exam && <p className="plan-cal-count">{planOffCount(count.study, count.review)}</p>}
    </>
  );
}
