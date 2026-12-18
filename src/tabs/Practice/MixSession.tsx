import { useState } from 'react';
import Icon from '../../components/ui/Icon';
import { STRINGS } from '../../strings';
import type { Found } from '../../utils/questionSearch';
import { sessionSteps } from '../../utils/session';
import Session, { type SessionProps } from './Session';

type Shared = Omit<SessionProps, 'kicker' | 'title' | 'steps' | 'end'>;

interface Props extends Shared {
  questions: readonly Found[];
}

// The questions the student chose, as a session. Taken as it opens, so a mark made on the way
// does not move the student to other questions.
export default function MixSession({ questions, ...session }: Props) {
  const [taken] = useState(questions);
  if (!taken.length)
    return (
      <section className="questions-main">
        <button type="button" className="text-button practice-back" onClick={session.back}>
          <Icon name="chevronStart" size={15} />
          {STRINGS.practiceBack}
        </button>
        <p className="plan-text">{STRINGS.mixEmpty}</p>
      </section>
    );
  return (
    <Session
      {...session}
      kicker={STRINGS.practiceMix}
      title={null}
      steps={sessionSteps(taken, (f) => f.question.topic)}
    />
  );
}
