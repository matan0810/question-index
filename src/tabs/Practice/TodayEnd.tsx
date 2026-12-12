import type { CSSProperties } from 'react';
import Icon from '../../components/ui/Icon';
import type { PlanTopic } from '../../hooks/useStudyPlan';
import { STRINGS, walkFinishTopic } from '../../strings';
import PlanMore from './Plan/PlanMore';
import PlanUndo from './Plan/PlanUndo';

interface Props {
  /** The last change, to take back: a topic marked finished by mistake. */
  lastChange: { message: string; undo: () => void } | null;
  /** Today's topics, in the walk's order. */
  topics: readonly PlanTopic[];
  toggleFinished: (topic: string) => void;
  /** The topics of the days after today, any of which may join today. */
  upcoming: readonly PlanTopic[];
  /** Brings a topic into today and walks on to its questions. */
  add: (topic: string) => void;
}

// What the end of today's questions offers: the topics walked, each to mark finished if the
// student says so, and more for a student who wants it.
export default function TodayEnd({ lastChange, topics, toggleFinished, upcoming, add }: Props) {
  return (
    <>
      <p className="walk-end-body">{STRINGS.walkEndBody}</p>
      <ul className="walk-end-topics">
        {topics.map((t) => (
          <li key={t.key} style={{ '--c': t.color } as CSSProperties}>
            <span>{t.name}</span>
            <button
              type="button"
              className="plan-chip walk-finish"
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
      {lastChange && <PlanUndo {...lastChange} />}
      <PlanMore upcoming={upcoming} add={add} />
    </>
  );
}
