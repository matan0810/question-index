import { useState } from 'react';
import type { StudyPlanState } from '../../../hooks/useStudyPlan';
import { STRINGS } from '../../../strings';
import type { PlanCardProps } from '.';
import PlanDateForm from './PlanDateForm';
import PlanReserved from './PlanReserved';
import PlanStartDay from './PlanStartDay';
import PlanTuning, { type TuningState } from './PlanTuning';
import { LATE_HOUR, startOn, startsToday } from '../../../utils/planTuning';

interface Props {
  state: StudyPlanState;
  /** Changing a plan that runs, rather than building one. */
  editing: boolean;
  /** The form is done with: saved, or cancelled while editing. */
  close: () => void;
  /** Opened to fit the plan: its settings unfolded. */
  tune?: boolean;
  reserved: PlanCardProps['reserved'];
}

// The plan's form: the exam's date and, folded, how to fit the plan.
export default function PlanSetup({ state, editing, close, tune, reserved }: Props) {
  // The settings as the form holds them, from the plan's own when it opens.
  const [tuning, setTuning] = useState<TuningState | null>(null);
  const { plan, exam, today } = state;
  // Built late in the day, a new plan starts tomorrow unless the student says today.
  const [late] = useState(() => !editing && new Date().getHours() >= LATE_HOUR);
  const held = tuning ?? {
    tuning: late ? { ...state.tuning, ...startOn(state.tuning, today, false) } : state.tuning,
    known: state.dropped,
  };
  return (
    <>
      <p className="plan-text">
        {plan?.kind === 'over' && !editing ? STRINGS.planOver : STRINGS.planAsk}
      </p>
      <PlanDateForm
        today={today}
        initial={editing ? exam : null}
        submitLabel={editing ? STRINGS.planSave : STRINGS.planBuild}
        submit={(day) => {
          state.setExam(day, held.tuning, held.known);
          close();
        }}
        cancel={editing ? close : undefined}
      >
        {(day) => (
          <>
            {late && (
              <PlanStartDay
                today={startsToday(held.tuning, today)}
                change={(on) =>
                  setTuning({
                    ...held,
                    tuning: { ...held.tuning, ...startOn(held.tuning, today, on) },
                  })
                }
              />
            )}
            <PlanTuning
              {...held}
              change={setTuning}
              today={today}
              exam={day}
              groups={state.groups}
              syllabus={state.syllabus}
              name={(t) => state.topic(t).name}
              passCost={state.passCost}
              open={tune}
            />
          </>
        )}
      </PlanDateForm>
      {/* As the plan will keep them: none for part of the course, unless the student chose. */}
      <PlanReserved
        count={held.tuning.scope.length && !reserved.chosen ? 0 : reserved.count}
        change
      />
    </>
  );
}
