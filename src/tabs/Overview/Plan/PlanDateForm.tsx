import { useState, type ReactNode } from 'react';
import { STRINGS } from '../../../strings';
import { addDays, examDayValid, MAX_DAYS_AHEAD, type Day } from '../../../utils/studyPlan';

interface Props {
  today: Day;
  initial: Day | null;
  submitLabel: string;
  submit: (day: Day) => void;
  cancel?: () => void;
  /** The optional settings, folded away under the date, given the exam's day once it is good. */
  children?: (exam: Day | null) => ReactNode;
}

// The one thing the plan asks: the exam's day. The browser's own date picker, from tomorrow on.
export default function PlanDateForm(props: Props) {
  const { today, initial, submitLabel, submit, cancel, children } = props;
  const [value, setValue] = useState(initial ?? '');
  const valid = examDayValid(value, today);
  return (
    <form
      className="plan-date"
      onSubmit={(e) => {
        e.preventDefault();
        if (valid) submit(value);
      }}
    >
      <input
        type="date"
        className="plan-date-input"
        aria-label={STRINGS.planDate}
        min={addDays(today, 1)}
        max={addDays(today, MAX_DAYS_AHEAD)}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        required
      />
      <button type="submit" className="pill-button" disabled={!valid}>
        {submitLabel}
      </button>
      {cancel && (
        <button type="button" className="plan-link" onClick={cancel}>
          {STRINGS.planCancel}
        </button>
      )}
      {children?.(valid ? value : null)}
    </form>
  );
}
