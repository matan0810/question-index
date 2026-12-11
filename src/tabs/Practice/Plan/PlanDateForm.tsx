import { useId, useState, type ReactNode } from 'react';
import { STRINGS } from '../../../strings';
import { addDays, type Day } from '../../../utils/days';
import { examDayValid, MAX_DAYS_AHEAD } from '../../../utils/planSaved';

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
  const id = useId();
  const valid = examDayValid(value, today);
  return (
    <form
      className="plan-date"
      onSubmit={(e) => {
        e.preventDefault();
        if (valid) submit(value);
      }}
    >
      {/* Seen, not only read out: a phone shows an empty date field with no hint in it. */}
      <label className="plan-date-label" htmlFor={id}>
        {STRINGS.planDate}
      </label>
      <input
        id={id}
        type="date"
        className="plan-date-input"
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
