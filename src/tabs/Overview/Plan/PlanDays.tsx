import { useState } from 'react';
import { STRINGS, planAll, planDayName } from '../../../strings';
import type { Day, PlanDay } from '../../../utils/studyPlan';

interface Props {
  days: readonly PlanDay[];
  reviewFrom: Day | null;
  daysLeft: number;
  today: Day;
  name: (topic: string) => string;
}

/** Days shown before the whole plan is opened. */
const SHOWN = 2;

// The days after today, the next two at first and the whole plan on request.
export default function PlanDays({ days, reviewFrom, daysLeft, today, name }: Props) {
  const [all, setAll] = useState(false);
  const shown = all ? days : days.slice(0, SHOWN);
  const more = days.length > SHOWN || reviewFrom !== null;
  return (
    <div className="plan-days">
      <ul>
        {shown.map((d) => (
          <li key={d.day}>
            <b>{planDayName(d.day, today)}</b>
            {d.topics.map(name).join(' · ')}
          </li>
        ))}
        {all && reviewFrom && (
          <li>
            <b>{planDayName(reviewFrom, today)}</b>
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
