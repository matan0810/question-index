import type { StudyPlanState } from '../../hooks/useStudyPlan';
import { STRINGS } from '../../strings';
import Session, { type SessionProps } from './Session';
import TodayEnd from './TodayEnd';

type Shared = Omit<SessionProps, 'kicker' | 'title' | 'steps' | 'shown' | 'end'>;

interface Props extends Shared {
  plan: Pick<
    StudyPlanState,
    | 'walk'
    | 'setWalkAt'
    | 'ladder'
    | 'topic'
    | 'toggleFinished'
    | 'upcoming'
    | 'addTopic'
    | 'moreQuestion'
    | 'lastChange'
  >;
}

// Today's questions as a session, resumed where it stopped; its end marks topics finished and
// brings more in.
export default function TodayWalk({ plan, ...session }: Props) {
  const steps = plan.walk;
  const topics = [...new Set(steps.filter((s) => !s.tag).map((s) => s.topic))];
  // A topic added at the end joins today, and the walk goes on to its first question not walked.
  const add = (topic: string) => {
    const first = plan.ladder(topic).find((r) => !steps.some((s) => s.found.key === r.key));
    plan.addTopic(topic);
    if (first) session.go(first.key);
  };
  return (
    <Session
      {...session}
      kicker={STRINGS.sessionToday}
      title={null}
      steps={steps}
      shown={plan.setWalkAt}
      more={plan.moreQuestion}
      end={
        <TodayEnd
          lastChange={plan.lastChange}
          topics={topics.map(plan.topic)}
          toggleFinished={plan.toggleFinished}
          upcoming={plan.upcoming.map(plan.topic)}
          add={add}
        />
      }
    />
  );
}
