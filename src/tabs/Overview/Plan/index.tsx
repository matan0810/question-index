import { useState, type ReactNode } from 'react';
import Icon from '../../../components/ui/Icon';
import type { StudyPlanState } from '../../../hooks/useStudyPlan';
import { STRINGS, planWhen } from '../../../strings';
import PlanDateForm from './PlanDateForm';
import PlanDays from './PlanDays';
import PlanMore from './PlanMore';
import PlanReserved from './PlanReserved';
import PlanReview from './PlanReview';
import PlanStart from './PlanStart';
import { walkResume } from '../../../utils/planWalk';
import PlanTopics from './PlanTopics';
import TopicMenu from './TopicMenu';
import PlanTuning, { type TuningState } from './PlanTuning';
import { PLAN_ID } from '../../../components/layout/ids';

export interface PlanCardProps {
  state: StudyPlanState;
  /** Questions marked hard, for the last days. */
  hard: number;
  /** How many exams are kept clean for a practice exam. */
  reserved: number;
  /** Opens a topic's ladder of questions. */
  openTopic: (topic: string) => void;
  /** Opens the day's review question. */
  openReview: (topic: string, key: string) => void;
  /** Opens today's questions one at a time, at a question by its key. */
  openWalk: (key: string) => void;
  openHard: () => void;
  /** A simulation is under way. */
  simRunning: boolean;
  openSim: () => void;
}

// The study plan on top of Overview: one date, then today's topics, the next days and, at the
// end, the review. It asks nothing else and never nags.
export default function PlanCard(props: PlanCardProps) {
  const { state, hard, reserved, openTopic, openReview, openWalk, openHard } = props;
  const [editing, setEditing] = useState(false);
  // The settings as the form holds them, from the plan's own when it opens.
  const [tuning, setTuning] = useState<TuningState | null>(null);
  const { plan, exam, today } = state;
  const card = (title: string, aside: ReactNode, body: ReactNode) => (
    <section className="plan" id={PLAN_ID} aria-label={title}>
      <div className="plan-head">
        <span className="plan-icon">
          <Icon name="calendar" size={19} />
        </span>
        <h2>{title}</h2>
        {aside}
      </div>
      {body}
      <PlanReserved count={reserved} />
    </section>
  );

  if (!plan || !exam || plan.kind === 'over' || editing) {
    const held = tuning ?? { tuning: state.tuning, known: state.dropped };
    const submit = (day: string) => {
      state.setExam(day, held.tuning, held.known);
      setEditing(false);
      setTuning(null);
    };
    return card(
      STRINGS.planTitle,
      null,
      <>
        <p className="plan-text">
          {plan?.kind === 'over' && !editing ? STRINGS.planOver : STRINGS.planAsk}
        </p>
        <PlanDateForm
          today={today}
          initial={editing ? exam : null}
          submitLabel={editing ? STRINGS.planSave : STRINGS.planBuild}
          submit={submit}
          cancel={
            editing
              ? () => {
                  setEditing(false);
                  setTuning(null);
                }
              : undefined
          }
        >
          {(day) => (
            <PlanTuning
              {...held}
              change={setTuning}
              today={today}
              exam={day}
              groups={state.groups}
              name={(t) => state.topic(t).name}
              passCost={state.passCost}
            />
          )}
        </PlanDateForm>
      </>,
    );
  }

  const when = (
    <span className="plan-when">
      <span>{planWhen(plan.daysLeft, exam)}</span>
      <button type="button" className="plan-link" onClick={() => setEditing(true)}>
        {STRINGS.planChange}
      </button>
    </span>
  );
  if (plan.kind === 'review')
    return card(
      STRINGS.planReviewTitle,
      when,
      <PlanReview
        hard={hard}
        simRunning={props.simRunning}
        openHard={openHard}
        openSim={props.openSim}
      />,
    );

  const actions = (topic: string, on: string) => (
    <TopicMenu
      name={state.topic(topic).name}
      on={on}
      today={today}
      days={state.studyDays}
      move={(day) => state.moveTopic(topic, day)}
      drop={() => state.dropTopic(topic)}
    />
  );
  const from = walkResume(state.walk, state.walkAt);
  const resume = from === null ? undefined : state.walk[from];
  return card(
    STRINGS.planTitle,
    when,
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
        actions={actions}
        dropped={state.dropped}
        restore={state.restoreTopic}
      />
    </>,
  );
}
