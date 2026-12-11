import { STRINGS } from '../../strings';
import { walkResume } from '../../utils/planWalk';
import type { PlanCardProps } from '../Overview/Plan';
import PlanStart from '../Overview/Plan/PlanStart';
import PlanTopics from '../Overview/Plan/PlanTopics';
import TopicPick from './TopicPick';

interface Props {
  plan: PlanCardProps;
  simRunning: boolean;
  openTopic: (topic: string) => void;
  openSim: () => void;
  goToPlan: () => void;
}

// Practice with nothing open: today's practice from the plan (or the way to one), any topic
// of the student's choice, and a simulation. The plan itself is set in Overview.
export default function PracticeHome({ plan, simRunning, openTopic, openSim, goToPlan }: Props) {
  const { state } = plan;
  const today = state.plan?.kind === 'study' ? state.plan.today : null;
  const from = walkResume(state.walk, state.walkAt);
  const resume = from === null ? undefined : state.walk[from];
  const topics = state.syllabus.filter((t) => state.ladder(t).length > 0);
  return (
    <div className="practice practice-home">
      <section className="practice-card" aria-labelledby="practice-today">
        <h2 id="practice-today">{STRINGS.practiceToday}</h2>
        {today ? (
          <>
            {from !== null && resume && (
              <PlanStart
                total={state.walk.length}
                from={from}
                open={() => plan.openWalk(resume.found.key)}
              />
            )}
            {today.length > 0 ? (
              <PlanTopics
                topics={today.map(state.topic)}
                open={openTopic}
                actions={() => null}
                extras={[
                  ...(state.review ? [{ ...state.review, tag: 'review' as const }] : []),
                  ...state.hardToday.map((h) => ({ ...h, tag: 'hard' as const })),
                ].map((x) => ({
                  ...x,
                  topic: state.topic(x.topic),
                  open: () => plan.openReview(x.topic, x.key),
                }))}
              />
            ) : (
              <p className="plan-text">{STRINGS.planTodayEmpty}</p>
            )}
          </>
        ) : (
          <>
            <p className="plan-text">
              {state.plan?.kind === 'review' ? STRINGS.practiceReviewDays : STRINGS.practiceNoPlan}
            </p>
            <button type="button" className="text-button practice-link" onClick={goToPlan}>
              {STRINGS.practiceToPlan}
            </button>
          </>
        )}
      </section>
      <section className="practice-card" aria-labelledby="practice-topic">
        <h2 id="practice-topic">{STRINGS.practiceTopic}</h2>
        <p className="plan-text">{STRINGS.practiceTopicHint}</p>
        <TopicPick topics={topics} name={(t) => state.topic(t).name} open={openTopic} />
      </section>
      <section className="practice-card" aria-labelledby="practice-sim">
        <h2 id="practice-sim">{STRINGS.simTitle}</h2>
        <p className="plan-text">{STRINGS.simIntro}</p>
        <button type="button" className="pill-button" onClick={openSim}>
          {simRunning ? STRINGS.simContinue : STRINGS.planSimStart}
        </button>
      </section>
    </div>
  );
}
