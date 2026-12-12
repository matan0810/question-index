import { useState } from 'react';
import type { StudyPlanState } from '../../../hooks/useStudyPlan';
import { STRINGS } from '../../../strings';
import PlanDateForm from './PlanDateForm';
import PlanTuning, { type TuningState } from './PlanTuning';

interface Props {
  state: StudyPlanState;
  /** Changing a plan that runs, rather than building one. */
  editing: boolean;
  /** The form is done with: saved, or cancelled while editing. */
  close: () => void;
  /** Opened to fit the plan: its settings unfolded. */
  tune?: boolean;
}

// The plan's form: the exam's date and, folded, how to fit the plan.
export default function PlanSetup({ state, editing, close, tune }: Props) {
  // The settings as the form holds them, from the plan's own when it opens.
  const [tuning, setTuning] = useState<TuningState | null>(null);
  const held = tuning ?? { tuning: state.tuning, known: state.dropped };
  const { plan, exam, today } = state;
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
        )}
      </PlanDateForm>
    </>
  );
}
