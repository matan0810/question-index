import { useState, type CSSProperties } from 'react';
import Icon from '../../../components/ui/Icon';
import type { PlanTopic } from '../../../hooks/useStudyPlan';
import { STRINGS } from '../../../strings';

interface Props {
  /** The topics of the days after today, in order. */
  upcoming: readonly PlanTopic[];
  add: (topic: string) => void;
}

// For a student who wants more today: the next topic in one tap, or any of those to come.
export default function PlanMore({ upcoming, add }: Props) {
  const [picking, setPicking] = useState(false);
  const [next] = upcoming;
  if (!next) return null;
  return (
    <div className="plan-more">
      <div className="plan-more-actions">
        <button type="button" className="text-button" onClick={() => add(next.key)}>
          <Icon name="plus" size={15} />
          {STRINGS.planMoreTopic}
        </button>
        <button
          type="button"
          className="text-button"
          aria-expanded={picking}
          onClick={() => setPicking(!picking)}
        >
          {STRINGS.planPickTopic}
        </button>
      </div>
      {picking && (
        <ul className="plan-more-list">
          {upcoming.map((t) => (
            <li key={t.key}>
              <button
                type="button"
                className="topic-link"
                style={{ '--c': t.color } as CSSProperties}
                onClick={() => {
                  add(t.key);
                  setPicking(false);
                }}
              >
                <i aria-hidden="true" />
                {t.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
