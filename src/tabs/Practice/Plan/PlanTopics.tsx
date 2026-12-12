import type { CSSProperties, ReactNode } from 'react';
import type { PlanTopic } from '../../../hooks/useStudyPlan';
import { STRINGS, planPart, planShare } from '../../../strings';
import Icon from '../../../components/ui/Icon';
import PlanTag from '../../../components/ui/PlanTag';
import type { WalkTag } from '../../../utils/planWalk';

interface Props {
  topics: readonly PlanTopic[];
  /** Of a topic over several days, which of its days today is. */
  parts: Readonly<Record<string, number>>;
  open: (topic: string) => void;
  /** A topic's ⋯, to move it or take it out. */
  actions: (topic: PlanTopic) => ReactNode;
  /** The questions beyond today's topics: the review question and the hard ones come back. */
  extras: readonly { key: string; tag: WalkTag; topic: PlanTopic; open: () => void }[];
}

// Today's topics, each opening its ladder; a topic the student marked finished stays, checked
// and struck through. Then, from the middle of the plan, one review question, and the
// questions marked hard that come back today.
export default function PlanTopics({ topics, parts, open, actions, extras }: Props) {
  return (
    <ul className="plan-topics">
      {topics.map((t) => (
        <li key={t.key} className="has-menu" style={{ '--c': t.color } as CSSProperties}>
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
              <span className="plan-topic-meta">
                {planShare(t.examShare)}
                {parts[t.key] && ` · ${planPart(parts[t.key] ?? 1, t.days)}`}
              </span>
            </span>
            <span className="plan-topic-go">
              {STRINGS.planGo}
              <Icon name="chevronEnd" size={14} />
            </span>
          </button>
          {actions(t)}
        </li>
      ))}
      {extras.map((x) => (
        <li
          key={x.key}
          className="plan-review"
          style={{ '--c': x.tag === 'hard' ? 'var(--hard)' : 'var(--recurring)' } as CSSProperties}
        >
          <button type="button" className="plan-topic" onClick={x.open}>
            <span>
              <span className="plan-topic-name">
                <PlanTag tag={x.tag} />
                {x.topic.name}
              </span>
            </span>
            <span className="plan-topic-go">
              {STRINGS.planGoQuestion}
              <Icon name="chevronEnd" size={14} />
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
