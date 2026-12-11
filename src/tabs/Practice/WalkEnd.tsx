import type { CSSProperties } from 'react';
import Icon from '../../components/ui/Icon';
import type { PlanTopic } from '../../hooks/useStudyPlan';
import { STRINGS, walkFinishTopic } from '../../strings';
import PlanMore from '../Overview/Plan/PlanMore';

interface Props {
  /** Today's topics, in the walk's order. */
  topics: readonly PlanTopic[];
  toggleFinished: (topic: string) => void;
  /** The topics of the days after today, any of which may join today. */
  upcoming: readonly PlanTopic[];
  /** Brings a topic into today and walks on to its questions. */
  add: (topic: string) => void;
  toPlan: () => void;
}

// After the day's last question: the topics walked, each to mark finished if the student says
// so, and more for a student who wants it.
export default function WalkEnd({ topics, toggleFinished, upcoming, add, toPlan }: Props) {
  return (
    <section className="questions-main walk walk-end">
      <h2 className="questions-count">{STRINGS.walkEndTitle}</h2>
      <p className="walk-end-body">{STRINGS.walkEndBody}</p>
      <ul className="walk-end-topics">
        {topics.map((t) => (
          <li key={t.key} style={{ '--c': t.color } as CSSProperties}>
            <span>{t.name}</span>
            <button
              type="button"
              className="pill-button"
              aria-pressed={t.finished}
              aria-label={walkFinishTopic(t.name)}
              onClick={() => toggleFinished(t.key)}
            >
              <Icon name="check" size={15} />
              {STRINGS.walkFinished}
            </button>
          </li>
        ))}
      </ul>
      <PlanMore upcoming={upcoming} add={add} />
      <button type="button" className="text-button walk-back" onClick={toPlan}>
        {STRINGS.walkToPlan}
      </button>
    </section>
  );
}
