import type { StudyPlanState } from '../../../hooks/useStudyPlan';
import { STRINGS } from '../../../strings';
import { walkResume } from '../../../utils/planWalk';
import PlanDays from './PlanDays';
import PlanMore from './PlanMore';
import PlanStart from './PlanStart';
import PlanTopics from './PlanTopics';
import TopicMenu from './TopicMenu';

interface Props {
  state: StudyPlanState;
  openTopic: (topic: string) => void;
  openReview: (topic: string, key: string) => void;
  openWalk: (key: string) => void;
}

// A running plan: today's topics, with where today's questions stopped and the day's review,
// a topic to add, and the days ahead. Each topic has a menu to move it, spread it or drop it.
export default function PlanStudy({ state, openTopic, openReview, openWalk }: Props) {
  const { today } = state;
  const plan = state.plan;
  if (!plan || plan.kind !== 'study') return null;
  const actions = (topic: string, on: string) => (
    <TopicMenu
      name={state.topic(topic).name}
      on={on}
      today={today}
      days={state.studyDays}
      move={(day) => state.moveTopic(topic, day)}
      drop={() => state.dropTopic(topic)}
      spread={{
        days: state.topic(topic).days,
        change: (by) => state.spreadTopic(topic, by),
      }}
    />
  );
  const from = walkResume(state.walk, state.walkAt);
  const resume = from === null ? undefined : state.walk[from];
  return (
    <>
      <h3 className="plan-sub">{STRINGS.planToday}</h3>
      {from !== null && resume && (
        <PlanStart total={state.walk.length} from={from} open={() => openWalk(resume.found.key)} />
      )}
      {!plan.today.length && (
        <p className="plan-text">{plan.off ? STRINGS.planTodayOff : STRINGS.planTodayEmpty}</p>
      )}
      <PlanTopics
        topics={plan.today.map(state.topic)}
        parts={plan.todayParts}
        open={openTopic}
        actions={(t) => actions(t.key, today)}
        extras={[
          ...(state.review ? [{ ...state.review, tag: 'review' as const }] : []),
          ...state.hardToday.map((h) => ({ ...h, tag: 'hard' as const })),
        ].map((x) => ({
          ...x,
          topic: state.topic(x.topic),
          open: () => openReview(x.topic, x.key),
        }))}
      />
      <PlanMore upcoming={state.upcoming.map(state.topic)} add={state.addTopic} />
      <PlanDays
        days={plan.next}
        reviewFrom={plan.reviewFrom}
        daysLeft={plan.daysLeft}
        today={today}
        name={(t) => state.topic(t).name}
        daysOf={(t) => state.topic(t).days}
        actions={actions}
        dropped={state.dropped}
        restore={state.restoreTopic}
      />
    </>
  );
}
