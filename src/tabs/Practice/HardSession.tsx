import { useState } from 'react';
import Icon from '../../components/ui/Icon';
import { STRINGS } from '../../strings';
import type { Found } from '../../utils/questionSearch';
import { sessionSteps } from '../../utils/session';
import Session, { type SessionProps } from './Session';

type Shared = Omit<SessionProps, 'kicker' | 'title' | 'steps' | 'shown' | 'end'>;

interface Props extends Shared {
  questions: readonly Found[];
}

// The questions marked hard, as a session. They are taken as the session opens, so one taken
// off "hard" on the way stays in place rather than moving the student elsewhere.
export default function HardSession({ questions, ...session }: Props) {
  const [taken] = useState(questions);
  if (!taken.length)
    return (
      <section className="questions-main">
        <button type="button" className="text-button practice-back" onClick={session.back}>
          <Icon name="chevronStart" size={15} />
          {STRINGS.practiceBack}
        </button>
        <p className="plan-text">{STRINGS.practiceHardNone}</p>
      </section>
    );
  return (
    <Session
      {...session}
      kicker={STRINGS.practiceHard}
      title={null}
      steps={sessionSteps(taken, (f) => f.question.topic)}
    />
  );
}
