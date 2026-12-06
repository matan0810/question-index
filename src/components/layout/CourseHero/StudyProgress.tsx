import type { CSSProperties } from 'react';
import type { LabelKey } from '../../../hooks/useLabels';
import type { TopicLink } from '../../../hooks/useStudyGuide';
import { STRINGS, progressText } from '../../../strings';
import Icon from '../../ui/Icon';

export interface StudyProgressProps {
  done: number;
  total: number;
  hard: number;
  later: number;
  /** The first top topic neither practised nor marked hard. */
  next: TopicLink | null;
  openMarked: (label: LabelKey) => void;
  openTopic: (topic: string) => void;
}

// Once something is marked: how far the student got, the way back to what they set aside,
// and what is next. Erasing it is in the settings, away from every day's use.
export default function StudyProgress(props: StudyProgressProps) {
  const { done, total, hard, later, next, openMarked, openTopic } = props;
  const share = total > 0 ? Math.round((done / total) * 100) : 0;
  const marks = [
    { label: 'hard', icon: 'hard', text: STRINGS.studyHard, n: hard },
    { label: 'later', icon: 'later', text: STRINGS.studyLater, n: later },
  ] as const;
  return (
    <div className="study-progress">
      <span>{progressText(done, total)}</span>
      <span className="study-progress-bar" aria-hidden="true">
        <i style={{ inlineSize: `${share}%` }} />
      </span>
      {marks
        .filter((m) => m.n > 0)
        .map((m) => (
          <button
            key={m.label}
            type="button"
            className={`mark-link is-${m.label}`}
            onClick={() => openMarked(m.label)}
          >
            <Icon name={m.icon} size={14} />
            {m.text} <b>{m.n}</b>
          </button>
        ))}
      {next && (
        <button
          type="button"
          className="topic-link"
          style={{ '--c': next.color } as CSSProperties}
          onClick={() => openTopic(next.key)}
        >
          <small>{STRINGS.standingNext}</small>
          <i aria-hidden="true" />
          {next.name}
        </button>
      )}
    </div>
  );
}
