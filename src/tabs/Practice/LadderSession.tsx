import Icon from '../../components/ui/Icon';
import { STRINGS, sessionNextTopic } from '../../strings';
import type { Found } from '../../utils/questionSearch';
import { sessionSteps } from '../../utils/session';
import FinishButton, { type FinishMark } from './FinishButton';
import Session, { type SessionProps } from './Session';

type Shared = Omit<SessionProps, 'kicker' | 'title' | 'steps' | 'end' | 'more'>;

interface Props extends Shared {
  topic: string;
  questions: readonly Found[];
  /** The day's review question alone, rather than the topic's ladder. */
  review: boolean;
  /** One more question of the topic, returning its key; null when there is none to give. */
  more: (() => string | null) | null;
  finished: FinishMark | null;
  /** The topic after this one, to go on with. */
  next: { key: string; name: string } | null;
  openTopic: (topic: string) => void;
  /** All the topic's questions, in Questions. */
  showAll: () => void;
  /** A quiz on the topic, in real time; null when none can be given now. */
  shortExam: (() => void) | null;
}

// A topic's ladder, or the day's review question, as a session; its end marks the topic
// finished, gives one more question, or goes on to the next topic.
export default function LadderSession(props: Props) {
  const { topic, questions, review, more, finished, next, openTopic, showAll, ...rest } = props;
  const { shortExam, ...session } = rest;
  const addOne = () => {
    const key = more?.();
    if (key) session.go(key);
  };
  return (
    <Session
      {...session}
      kicker={review ? STRINGS.sessionReview : STRINGS.sessionTopic}
      title={session.topicName(topic)}
      steps={sessionSteps(questions, () => topic)}
      end={
        !review && (
          <>
            {finished && <FinishButton {...finished} />}
            <div className="session-actions">
              {next && (
                <button type="button" className="pill-button" onClick={() => openTopic(next.key)}>
                  {sessionNextTopic(next.name)}
                </button>
              )}
              {shortExam && (
                <button type="button" className="pill-button is-ghost" onClick={shortExam}>
                  {STRINGS.simQuizOnTopic}
                </button>
              )}
              {more && (
                <button type="button" className="pill-button is-ghost" onClick={addOne}>
                  <Icon name="plus" size={15} />
                  {STRINGS.ladderMore}
                </button>
              )}
              <button type="button" className="text-button practice-link" onClick={showAll}>
                {STRINGS.ladderAll}
              </button>
            </div>
          </>
        )
      }
    />
  );
}
