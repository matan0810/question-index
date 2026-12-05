import type { CSSProperties } from 'react';
import type { TopicLink } from '../../../hooks/useStudyGuide';
import { STRINGS } from '../../../strings';

export interface StartHereProps {
  topics: readonly TopicLink[];
  open: (topic: string) => void;
}

// For a student who has marked nothing yet: the topics to start from, each opening its
// questions. By topic, not by exam: practising a topic is what the site is for.
export default function StartHere({ topics, open }: StartHereProps) {
  if (!topics.length) return null;
  return (
    <div className="start-here">
      <span className="start-here-label">{STRINGS.startHere}</span>
      {topics.map((t) => (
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
