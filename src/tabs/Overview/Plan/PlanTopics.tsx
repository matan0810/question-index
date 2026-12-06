import type { CSSProperties } from 'react';
import type { PlanTopic } from '../../../hooks/useStudyPlan';
import { STRINGS, planShare, planSolved } from '../../../strings';
import Icon from '../../../components/ui/Icon';

interface Props {
  topics: readonly PlanTopic[];
  open: (topic: string) => void;
}

// Today's topics: each opens its questions not solved yet; a done one stays, struck through,
// so the day has an end.
export default function PlanTopics({ topics, open }: Props) {
  return (
    <ul className="plan-topics">
      {topics.map((t) => {
        const done = t.needed > 0 && t.solved >= t.needed;
        const meta = `${planSolved(t.solved, t.needed)} · ${planShare(t.examShare)}`;
        return (
          <li key={t.key} style={{ '--c': t.color } as CSSProperties}>
            {done ? (
              <div className="plan-topic is-done">
                <span>
                  <span className="plan-topic-name">
                    <Icon name="check" size={15} />
                    {t.name}
                  </span>
                  <span className="plan-topic-meta">{meta}</span>
                </span>
              </div>
            ) : (
              <button type="button" className="plan-topic" onClick={() => open(t.key)}>
                <span>
                  <span className="plan-topic-name">{t.name}</span>
                  <span className="plan-topic-meta">{meta}</span>
                </span>
                <span className="plan-topic-go">
                  {STRINGS.planGo}
                  <Icon name="chevronEnd" size={14} />
                </span>
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
