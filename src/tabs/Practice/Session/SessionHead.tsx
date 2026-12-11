import type { ReactNode } from 'react';
import Icon from '../../../components/ui/Icon';
import { STRINGS, walkCount } from '../../../strings';

interface Props {
  /** What the session is: a topic, today's questions, those marked hard. */
  kicker: string;
  title: ReactNode;
  /** The question shown, counted from 1; 0 on the end. */
  at: number;
  of: number;
  back: () => void;
}

// The same head over every session: the way back, where the student is, and how far along.
export default function SessionHead({ kicker, title, at, of, back }: Props) {
  const share = of > 0 ? Math.round(((at || of) / of) * 100) : 0;
  return (
    <header className="session-head">
      <div className="session-top">
        <button type="button" className="text-button practice-back" onClick={back}>
          <Icon name="chevronStart" size={15} />
          {STRINGS.practiceBack}
        </button>
        <span className="walk-count">{at ? walkCount(at, of) : STRINGS.sessionEnd}</span>
      </div>
      <p className="session-kicker">{kicker}</p>
      <h2 className="questions-count walk-topic">{title}</h2>
      <span className="session-bar" aria-hidden="true">
        <i style={{ inlineSize: `${share}%` }} />
      </span>
    </header>
  );
}
