import type { QuestionLinks } from '../../components/question/QuestionTags';
import type { StudyMarks } from '../../components/question/StudyMenu';
import type { StudyPlanState } from '../../hooks/useStudyPlan';
import { WALK_END, walkIndex } from '../../utils/planWalk';
import WalkEnd from './WalkEnd';
import WalkView from './WalkView';

interface Props extends QuestionLinks {
  /** The address's step: a question's key, or the end. */
  at: string;
  go: (at: string) => void;
  plan: Pick<
    StudyPlanState,
    | 'walk'
    | 'setWalkAt'
    | 'ladder'
    | 'topic'
    | 'canFinish'
    | 'toggleFinished'
    | 'upcoming'
    | 'addTopic'
  >;
  toPlan: () => void;
  chapterColor: (chapter: string) => string;
  goToExam: (code: string) => void;
  study: StudyMarks;
}

// Today's questions one at a time, or the end of them; an unknown question means the first.
export default function TodayWalk({ at, go, plan, toPlan, ...rest }: Props) {
  const steps = plan.walk;
  if (at === WALK_END) {
    const topics = [...new Set(steps.filter((s) => !s.review).map((s) => s.topic))];
    // A topic added here joins today, and the walk goes on to its first question not walked.
    const add = (topic: string) => {
      const first = plan.ladder(topic).find((r) => !steps.some((s) => s.found.key === r.key));
      plan.addTopic(topic);
      if (first) go(first.key);
    };
    return (
      <WalkEnd
        topics={topics.map(plan.topic)}
        toggleFinished={plan.toggleFinished}
        upcoming={plan.upcoming.map(plan.topic)}
        add={add}
        toPlan={toPlan}
      />
    );
  }
  const index = walkIndex(steps, at);
  const step = steps[index];
  const finished =
    step && step.lastOfTopic && plan.canFinish
      ? {
          on: plan.topic(step.topic).finished,
          toggle: () => plan.toggleFinished(step.topic),
        }
      : null;
  return (
    <WalkView
      steps={steps}
      index={index}
      finished={finished}
      go={go}
      shown={plan.setWalkAt}
      toPlan={toPlan}
      {...rest}
    />
  );
}
