import type { ReactNode } from 'react';
import Icon from '../../../components/ui/Icon';
import { STRINGS, walkCount, walkStepLabel } from '../../../strings';

interface Props {
  /** What the session is: a topic, today's questions, those marked hard. */
  kicker: string;
  title: ReactNode;
  /** The question shown, counted from 1; 0 on the end. */
  at: number;
  /** Each question's key and whether the student marked it done, in order. */
  steps: readonly { key: string; done: boolean }[];
  go: (key: string) => void;
  back: () => void;
}

// The same head over every session: the way back, where the student is, and a step for each
// question, to go straight to any of them.
export default function SessionHead({ kicker, title, at, steps, go, back }: Props) {
  const of = steps.length;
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
      <nav className="session-steps" aria-label={STRINGS.sessionSteps}>
        {steps.map((s, i) => (
          <button
            key={s.key}
            type="button"
            className={s.done ? 'session-step is-done' : 'session-step'}
            aria-label={walkStepLabel(i + 1, s.done)}
            aria-current={i + 1 === at ? 'step' : undefined}
            onClick={() => go(s.key)}
          >
            <i />
          </button>
        ))}
      </nav>
    </header>
  );
}
