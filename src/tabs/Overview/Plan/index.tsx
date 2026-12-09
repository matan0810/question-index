import { useState, type ReactNode } from 'react';
import Icon from '../../../components/ui/Icon';
import type { StudyPlanState } from '../../../hooks/useStudyPlan';
import { STRINGS, planTopics, planWhen } from '../../../strings';
import PlanDateForm from './PlanDateForm';
import PlanDays from './PlanDays';
import PlanReserved from './PlanReserved';
import PlanReview from './PlanReview';
import PlanTopics from './PlanTopics';
import { PLAN_ID } from '../../../components/layout/ids';

export interface PlanCardProps {
  state: StudyPlanState;
  /** Questions marked hard, for the last days. */
  hard: number;
  /** How many exams are kept clean for a practice exam. */
  reserved: number;
  /** Opens a topic's questions not solved yet. */
  openTopic: (topic: string) => void;
  openHard: () => void;
  openExam: (code: string) => void;
}

// The study plan on top of Overview: one date, then today's topics, the next days and, at the
// end, the review. It asks nothing else and never nags.
export default function PlanCard(props: PlanCardProps) {
  const { state, hard, reserved, openTopic, openHard, openExam } = props;
  const [editing, setEditing] = useState(false);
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
    const submit = (day: string) => {
      state.setExam(day);
      setEditing(false);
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
          cancel={editing ? () => setEditing(false) : undefined}
        />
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
        done={plan.done}
        total={plan.total}
        hard={hard}
        exam={state.fullExam}
        openHard={openHard}
        openExam={openExam}
      />,
    );

  const topics = plan.today.map(state.topic);
  const allDone = topics.every((t) => t.solved >= t.needed);
  const share = plan.total ? (plan.done / plan.total) * 100 : 0;
  return card(
    STRINGS.planTitle,
    when,
    <>
      <h3 className="plan-sub">{STRINGS.planToday}</h3>
      <PlanTopics topics={topics} open={openTopic} />
      {allDone && <p className="plan-text">{STRINGS.planTodayDone}</p>}
      <div className="plan-bar">
        <span>{planTopics(plan.done, plan.total)}</span>
        <span className="plan-bar-track" aria-hidden="true">
          <i style={{ inlineSize: `${share}%` }} />
        </span>
      </div>
      <PlanDays
        days={plan.next}
        reviewFrom={plan.reviewFrom}
        daysLeft={plan.daysLeft}
        today={today}
        name={(t) => state.topic(t).name}
      />
    </>,
  );
}
