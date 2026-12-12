import { useCallback, useState, type ReactNode } from 'react';
import Icon from '../../../components/ui/Icon';
import type { StudyPlanState } from '../../../hooks/useStudyPlan';
import { STRINGS, planWhen } from '../../../strings';
import { useSettingsAddress } from '../../../hooks/useSettingsAddress';
import PlanDays from './PlanDays';
import PlanManage from './PlanManage';
import PlanMore from './PlanMore';
import PlanReserved from './PlanReserved';
import PlanReview from './PlanReview';
import PlanStart from './PlanStart';
import PlanUndo from './PlanUndo';
import { walkResume } from '../../../utils/planWalk';
import PlanTopics from './PlanTopics';
import TopicMenu from './TopicMenu';
import PlanSetup from './PlanSetup';

export interface PlanCardProps {
  state: StudyPlanState;
  /** Questions marked hard, for the last days. */
  hard: number;
  /**
   * How many exams are kept clean for a practice exam, and whether the student chose them: a
   * plan for part of the course keeps none unless they did.
   */
  reserved: { count: number; chosen: boolean };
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
  // Deleted a moment ago: what puts it back, while the card offers it.
  const [undo, setUndo] = useState<(() => void) | null>(null);
  const forgetUndo = useCallback(() => setUndo(null), []);
  const settings = useSettingsAddress();
  const { plan, exam, today } = state;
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
        reserved={settings.show}
        remove={() => {
          const back = state.clearPlan();
          setUndo(() => back);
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
    </>,
  );
}
