import { useState, type ReactNode } from 'react';
import { STRINGS, planAll, planDayName, planPart, planRestoreTopic } from '../../../strings';
import type { Day } from '../../../utils/days';
import type { PlanDay } from '../../../utils/studyPlan';

interface Props {
  days: readonly PlanDay[];
  reviewFrom: Day | null;
  daysLeft: number;
  today: Day;
  name: (topic: string) => string;
  /** How many days a topic takes. */
  daysOf: (topic: string) => number;
  /** A topic's ⋯, to move it or take it out, in the whole plan. */
  actions: (topic: string, day: Day) => ReactNode;
  /** The topics taken out of the plan, which the whole plan lists to bring back. */
  dropped: readonly string[];
  restore: (topic: string) => void;
}

/** Days shown before the whole plan is opened. */
const SHOWN = 2;

// The days after today, the next two at first. The whole plan, on request, lists each day's
// topics to move or take out, and the topics taken out, to bring back.
export default function PlanDays(props: Props) {
  const { days, reviewFrom, daysLeft, today, name, actions, dropped, restore } = props;
  // A topic over several days says which of them this is.
  const label = (d: PlanDay, t: string) => {
    const at = d.parts?.[t];
    return at ? `${name(t)} (${planPart(at, props.daysOf(t))})` : name(t);
  };
  const [all, setAll] = useState(false);
  const more = days.length > SHOWN || reviewFrom !== null || dropped.length > 0;
  return (
    <div className="plan-days">
      {all ? (
        <ul className="plan-days-all">
          {days.map((d) => (
            <li key={d.day}>
              <b>{planDayName(d.day, today)}</b>
              <ul>
                {d.topics.map((t) => (
                  <li key={t}>
                    <span>{label(d, t)}</span>
                    {actions(t, d.day)}
                  </li>
                ))}
              </ul>
            </li>
          ))}
          {reviewFrom && (
            <li>
              <b>{planDayName(reviewFrom, today)}</b>
              {STRINGS.planReview}
            </li>
          )}
          {dropped.length > 0 && (
            <li className="plan-dropped">
              <b>{STRINGS.planDropped}</b>
              <ul>
                {dropped.map((t) => (
                  <li key={t}>
                    <s>{name(t)}</s>
                    <button
                      type="button"
                      className="plan-link"
                      aria-label={planRestoreTopic(name(t))}
                      onClick={() => restore(t)}
                    >
                      {STRINGS.planRestore}
                    </button>
                  </li>
                ))}
              </ul>
            </li>
          )}
        </ul>
      ) : (
        <ul>
          {days.slice(0, SHOWN).map((d) => (
            <li key={d.day}>
              <b>{planDayName(d.day, today)}</b>
              {d.topics.map((t) => label(d, t)).join(' · ')}
            </li>
          ))}
        </ul>
      )}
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
