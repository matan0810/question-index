import { useState } from 'react';
import Icon from '../../components/ui/Icon';
import { STRINGS } from '../../strings';
import type { Found } from '../../utils/questionSearch';
import { sessionSteps } from '../../utils/session';
import Session, { type SessionProps } from './Session';

type Shared = Omit<SessionProps, 'kicker' | 'title' | 'steps' | 'end'>;

interface Props extends Shared {
  questions: readonly Found[];
  kicker: string;
  /** Shown instead of the session when there is no question. */
  empty: string;
}

// A set of questions picked in advance (the ones marked hard, or the student's own mix), as a
// session. They are taken as the session opens, so a mark made on the way does not move the
// student to other questions.
export default function ChosenSession({ questions, kicker, empty, ...session }: Props) {
  const [taken] = useState(questions);
  if (!taken.length)
    return (
      <section className="questions-main">
        <button type="button" className="text-button practice-back" onClick={session.back}>
          <Icon name="chevronStart" size={15} />
          {STRINGS.practiceBack}
        </button>
        <p className="plan-text">{empty}</p>
      </section>
    );
  return (
    <Session
      {...session}
      kicker={kicker}
      title={null}
      steps={sessionSteps(taken, (f) => f.question.topic)}
    />
  );
}
