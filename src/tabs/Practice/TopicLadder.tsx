import { LADDER, type PracticeAddress } from '../../hooks/usePracticeAddress';
import type { StudyPlanState } from '../../hooks/useStudyPlan';
import type { Found } from '../../utils/questionSearch';
import { nextTopic } from '../../utils/session';
import LadderSession from './LadderSession';
import type { SessionProps } from './Session';

type Shared = Omit<
  SessionProps,
  'kicker' | 'title' | 'steps' | 'end' | 'more' | 'at' | 'go' | 'shown'
>;

interface Props extends Shared {
  topic: string;
  /** The review question, which is then the session's only question. */
  review: Found | null;
  plan: StudyPlanState;
  address: PracticeAddress;
  /** The topics with questions, in syllabus order: the next topic is the one after this. */
  topics: readonly string[];
  openTopic: (topic: string) => void;
  showAll: () => void;
  shortExam: (() => void) | null;
}

// A topic's ladder, or its review question alone, with where the student stopped: a ladder
// resumes at its last question (or where the plan says to start); a review question is not
// remembered.
export default function TopicLadder({ topic, review, plan, address, topics, ...rest }: Props) {
  const next = nextTopic(topics, topic);
  const source = review ? '' : `${LADDER}:${topic}`;
  return (
    <LadderSession
      topic={topic}
      questions={review ? [review] : plan.ladder(topic)}
      review={review !== null}
      more={plan.moreQuestion(topic)}
      finished={
        plan.canFinish
          ? { on: plan.topic(topic).finished, toggle: () => plan.toggleFinished(topic) }
          : null
      }
      next={next === null ? null : { key: next, name: plan.topic(next).name }}
      at={address.at || (source && (address.lastAt(source) || plan.ladderStart(topic)))}
      go={address.setAt}
      shown={(key) => source && address.remember(source, key)}
      {...rest}
    />
  );
}
