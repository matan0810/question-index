import type { CSSProperties } from 'react';
import type { PlanTopic } from '../../../hooks/useStudyPlan';
import { STRINGS, planShare } from '../../../strings';
import Icon from '../../../components/ui/Icon';

interface Props {
  topics: readonly PlanTopic[];
  open: (topic: string) => void;
  /** The day's review question, from the middle of the plan on. */
  review: { topic: PlanTopic; open: () => void } | null;
}

// Today's topics, each opening its ladder; a topic the student marked finished stays, checked
// and struck through. Then, from the middle of the plan, one review question.
export default function PlanTopics({ topics, open, review }: Props) {
  return (
    <ul className="plan-topics">
      {topics.map((t) => (
        <li key={t.key} style={{ '--c': t.color } as CSSProperties}>
          <button
            type="button"
            className={t.finished ? 'plan-topic is-finished' : 'plan-topic'}
            onClick={() => open(t.key)}
          >
            <span>
              <span className="plan-topic-name">
                {t.finished && <Icon name="check" size={15} />}
                {t.name}
              </span>
              <span className="plan-topic-meta">{planShare(t.examShare)}</span>
            </span>
            <span className="plan-topic-go">
              {STRINGS.planGo}
              <Icon name="chevronEnd" size={14} />
            </span>
          </button>
        </li>
      ))}
      {review && (
        <li className="plan-review" style={{ '--c': 'var(--recurring)' } as CSSProperties}>
          <button type="button" className="plan-topic" onClick={review.open}>
            <span>
              <span className="plan-topic-name">
                <span className="plan-review-tag">{STRINGS.planReviewTag}</span>
                {review.topic.name}
              </span>
            </span>
            <span className="plan-topic-go">
              {STRINGS.planGoQuestion}
              <Icon name="chevronEnd" size={14} />
            </span>
          </button>
        </li>
      )}
    </ul>
  );
}
