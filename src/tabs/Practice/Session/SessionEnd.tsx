import type { ReactNode } from 'react';
import type { StudyMarks } from '../../../components/question/StudyMenu';
import { sessionDone, sessionTally } from '../../../strings';
import { sessionTally as tallyOf } from '../../../utils/session';

interface Props {
  keys: readonly string[];
  study: StudyMarks;
  /** What the source offers next: a topic to mark finished, more questions, the next topic. */
  children?: ReactNode;
}

// After a session's last question: how many, how they stand by the student's marks, and what
// comes next; every session ends the same way. The way back is in the head above it.
export default function SessionEnd({ keys, study, children }: Props) {
  const tally = sessionTally(tallyOf(keys, study.isDone, study.hasLabel));
  return (
    <section className="practice-card session-end">
      <h2>{sessionDone(keys.length)}</h2>
      {tally && <p className="plan-text">{tally}</p>}
      {children}
    </section>
  );
}
