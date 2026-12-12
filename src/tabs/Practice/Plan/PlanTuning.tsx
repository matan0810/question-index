import { STRINGS, planPassCost } from '../../../strings';
import type { ChapterGroup } from '../../../utils/planTuning';
import { daysBetween, type Day } from '../../../utils/days';
import {
  MAX_REVIEW_DAYS,
  PASS_SHARE,
  topicsInScope,
  type Goal,
  type Tuning,
} from '../../../utils/planSaved';
import PlanCalendar from './PlanCalendar';
import TopicChips from '../TopicChips';
import PlanReviewDays from './PlanReviewDays';
import PlanScope from './PlanScope';

export interface TuningState {
  tuning: Tuning;
  known: readonly string[];
}

interface Props extends TuningState {
  change: (next: TuningState) => void;
  today: Day;
  /** The exam's day chosen in the form, if it is a good one yet. */
  exam: Day | null;
  groups: readonly ChapterGroup[];
  /** Every topic in syllabus order. */
  syllabus: readonly string[];
  name: (topic: string) => string;
  passCost: { mean: number; worst: number } | null;
  /** Opened from the plan's menu: unfolded at once. */
  open?: boolean;
}

// What the student may set beyond the date, folded away: nothing here is needed to start.
export default function PlanTuning(props: Props) {
  const { tuning, known, change, today, exam, groups, name, passCost } = props;
  const set = (next: Partial<Tuning>) => change({ tuning: { ...tuning, ...next }, known });
  // The goal and the topics known speak of the topics the exam covers.
  const covered = new Set(topicsInScope(props.syllabus, tuning.scope));
  const inScope = groups
    .map((g) => ({ ...g, topics: g.topics.filter((t) => covered.has(t)) }))
    .filter((g) => g.topics.length);
  const count = inScope.reduce((n, g) => n + g.topics.length, 0);
  // To pass leaves out the topics asked least; an exam of a few topics has none to leave out,
  // and then there is no goal to choose.
  const skipped = count - Math.ceil(count * PASS_SHARE);
  const goals: [Goal, string, string][] = [
    ['full', STRINGS.planGoalFull, STRINGS.planGoalFullHint],
    [
      'pass',
      STRINGS.planGoalPass,
      planPassCost(
        skipped,
        // Measured on whole exams: of no use for an exam on part of the course.
        tuning.scope.length ? null : passCost,
      ),
    ],
  ];
  return (
    <details className="plan-tuning" open={props.open}>
      <summary>{STRINGS.planTuning}</summary>
      <fieldset>
        <legend>{STRINGS.planOff}</legend>
        <p className="plan-tuning-note">{STRINGS.planOffHint}</p>
        <PlanCalendar days={tuning} change={set} today={today} exam={exam} />
        {exam && (
          <PlanReviewDays
            value={tuning.reviewDays}
            max={Math.min(MAX_REVIEW_DAYS, daysBetween(today, exam) - 1)}
            change={(reviewDays) => set({ reviewDays })}
          />
        )}
      </fieldset>
      <fieldset>
        <legend>{STRINGS.planScope}</legend>
        <p className="plan-tuning-note">{STRINGS.planScopeHint}</p>
        <PlanScope
          groups={groups}
          name={name}
          scope={tuning.scope}
          change={(scope) => set({ scope })}
        />
      </fieldset>
      {skipped > 0 && (
        <fieldset>
          <legend>{STRINGS.planGoal}</legend>
          <div className="plan-goals">
            {goals.map(([goal, label, hint]) => (
              <label key={goal} className="plan-goal">
                <input
                  type="radio"
                  name="plan-goal"
                  checked={tuning.goal === goal}
                  onChange={() => set({ goal })}
                />
                <span>
                  <b>{label}</b>
                  <small>{hint}</small>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <fieldset>
        <legend>{STRINGS.planKnown}</legend>
        <p className="plan-tuning-note">{STRINGS.planKnownHint}</p>
        <TopicChips
          groups={inScope}
          name={name}
          known={known}
          change={(next) => change({ tuning, known: next })}
        />
      </fieldset>
    </details>
  );
}
