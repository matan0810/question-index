import type { CSSProperties } from 'react';
import type { TopicLink } from '../../../hooks/useStudyGuide';
import { STRINGS, planDaysLeft } from '../../../strings';
import Icon from '../../ui/Icon';

/** The header names at most this many of today's topics; the plan in Overview has them all. */
const SHOWN = 2;

export interface PlanCountdownProps {
  daysLeft: number;
  /** Today's topics not done yet. */
  today: readonly TopicLink[];
  open: (topic: string) => void;
}

// With a study plan: the days left and today's topics, each opening its questions.
export default function PlanCountdown({ daysLeft, today, open }: PlanCountdownProps) {
  return (
    <div className="plan-countdown">
      <span className="plan-countdown-days">
        <Icon name="calendar" size={14} />
        {planDaysLeft(daysLeft)}
      </span>
      {today.length > 0 && <span className="start-here-label">{STRINGS.planToday}:</span>}
      {today.slice(0, SHOWN).map((t) => (
        <button
          key={t.key}
          type="button"
          className="topic-link"
          style={{ '--c': t.color } as CSSProperties}
          onClick={() => open(t.key)}
        >
          <i aria-hidden="true" />
          {t.name}
        </button>
      ))}
    </div>
  );
}
