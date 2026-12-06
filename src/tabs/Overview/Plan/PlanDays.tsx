import { useState } from 'react';
import { STRINGS, planAll, shortDate, weekdayName } from '../../../strings';
import { weekday, type Day, type PlanDay } from '../../../utils/studyPlan';

interface Props {
  days: readonly PlanDay[];
  reviewFrom: Day | null;
  daysLeft: number;
  name: (topic: string) => string;
}

/** Days shown before the whole plan is opened. */
const SHOWN = 2;

const dayLabel = (day: Day, index: number) =>
  index === 0 ? STRINGS.planTomorrow : `${weekdayName(weekday(day))} ${shortDate(day)}`;

// The days after today, the next two at first and the whole plan on request.
export default function PlanDays({ days, reviewFrom, daysLeft, name }: Props) {
  const [all, setAll] = useState(false);
  const shown = all ? days : days.slice(0, SHOWN);
  const more = days.length > SHOWN || reviewFrom !== null;
  return (
    <div className="plan-days">
      <ul>
        {shown.map((d, i) => (
          <li key={d.day}>
            <b>{dayLabel(d.day, i)}</b>
            {d.topics.map(name).join(' · ')}
          </li>
        ))}
        {all && reviewFrom && (
          <li>
            <b>{dayLabel(reviewFrom, days.length)}</b>
            {STRINGS.planReview}
          </li>
        )}
      </ul>
      {more && (
        <button
          type="button"
          className="plan-link"
          aria-expanded={all}
          onClick={() => setAll(!all)}
        >
          {all ? STRINGS.planHide : planAll(daysLeft)}
        </button>
      )}
    </div>
  );
}
