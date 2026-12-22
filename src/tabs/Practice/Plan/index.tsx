import { useCallback, useState, type ReactNode } from 'react';
import Icon from '../../../components/ui/Icon';
import type { StudyPlanState } from '../../../hooks/useStudyPlan';
import { STRINGS, planWhen } from '../../../strings';
import { useSettingsAddress } from '../../../hooks/useSettingsAddress';
import PlanManage from './PlanManage';
import PlanReserved from './PlanReserved';
import PlanReview from './PlanReview';
import PlanUndo from './PlanUndo';
import PlanSetup from './PlanSetup';
import PlanStudy from './PlanStudy';

export interface PlanCardProps {
  state: StudyPlanState;
  /** Questions marked hard, for the last days. */
  hard: number;
  /**
   * How many exams are kept clean for a practice exam, and how many a plan for part of the
   * course or the whole would keep.
   */
  reserved: { count: number; forScope: (part: boolean) => number };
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
  // The form is open to change the date, or to fit the plan with its settings unfolded.
  const [editing, setEditing] = useState<'date' | 'tune' | null>(null);
  // Before there is a plan the card only offers one; asked for, it shows the form.
  const [asked, setAsked] = useState(false);
  // Deleted a moment ago: what puts it back, while the card offers it.
  const [undo, setUndo] = useState<(() => void) | null>(null);
  const forgetUndo = useCallback(() => setUndo(null), []);
  const settings = useSettingsAddress();
  const { plan, exam } = state;
  const running = !!plan && !!exam && plan.kind !== 'over';
  const card = (title: string, aside: ReactNode, body: ReactNode) => (
    <section className="plan" aria-label={title}>
      <div className="plan-head">
        <span className="plan-icon">
          <Icon name="calendar" size={19} />
        </span>
        <h2>{title}</h2>
        {aside}
      </div>
      {undo ? (
        <PlanUndo message={STRINGS.planDeleted} undo={undo} done={forgetUndo} />
      ) : (
        state.lastChange && editing === null && <PlanUndo {...state.lastChange} />
      )}
      {body}
      {running && editing === null && <PlanReserved count={reserved.count} change={false} />}
    </section>
  );

  if (!running && !asked)
    return card(
      STRINGS.planTitle,
      null,
      <>
        <p className="plan-text">{plan?.kind === 'over' ? STRINGS.planOver : STRINGS.planIntro}</p>
        <button type="button" className="pill-button plan-open" onClick={() => setAsked(true)}>
          {STRINGS.planOpen}
        </button>
      </>,
    );

  if (!running || editing)
    return card(
      STRINGS.planTitle,
      null,
      <PlanSetup
        state={state}
        reserved={reserved}
        editing={running}
        tune={editing === 'tune'}
        close={() => {
          setEditing(null);
          setAsked(false);
          setUndo(null);
        }}
      />,
    );

  const when = (
    <span className="plan-when">
      <span>{planWhen(plan.daysLeft, exam)}</span>
      <PlanManage
        changeDate={() => setEditing('date')}
        tune={() => setEditing('tune')}
        reserved={() => settings.showSection('reserved')}
        remove={() => {
          const back = state.clearPlan();
          setUndo(() => back);
          setAsked(false);
        }}
      />
    </span>
  );
  if (plan.kind === 'review')
    return card(
      STRINGS.planReviewTitle,
      when,
      <PlanReview
        off={plan.off}
        hard={hard}
        simRunning={props.simRunning}
        openHard={openHard}
        openSim={props.openSim}
      />,
    );

  return card(
    STRINGS.planTitle,
    when,
    <PlanStudy state={state} openTopic={openTopic} openReview={openReview} openWalk={openWalk} />,
  );
}
