import type { CSSProperties } from 'react';
import type { PlanTopic } from '../../../hooks/useStudyPlan';
import { STRINGS, planShare } from '../../../strings';
import Icon from '../../../components/ui/Icon';

interface Props {
  topics: readonly PlanTopic[];
  open: (topic: string) => void;
}

// Today's topics: each opens its ladder of questions.
export default function PlanTopics({ topics, open }: Props) {
  return (
    <ul className="plan-topics">
      {topics.map((t) => (
        <li key={t.key} style={{ '--c': t.color } as CSSProperties}>
          <button type="button" className="plan-topic" onClick={() => open(t.key)}>
            <span>
              <span className="plan-topic-name">{t.name}</span>
              <span className="plan-topic-meta">{planShare(t.examShare)}</span>
            </span>
            <span className="plan-topic-go">
              {STRINGS.planGo}
              <Icon name="chevronEnd" size={14} />
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
