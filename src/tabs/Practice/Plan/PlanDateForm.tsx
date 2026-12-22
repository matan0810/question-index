import { useId, useState, type ReactNode } from 'react';
import DatePicker from '../../../components/ui/DatePicker';
import { STRINGS, planDaysLeft } from '../../../strings';
import { addDays, daysBetween, type Day } from '../../../utils/days';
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

// The one thing the plan asks: the exam's day, from tomorrow on, and how far away it is.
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
      <DatePicker
        id={id}
        value={value}
        min={addDays(today, 1)}
        max={addDays(today, MAX_DAYS_AHEAD)}
        choose={setValue}
        startOpen={!initial}
        note={valid && planDaysLeft(daysBetween(today, value))}
      />
      {children?.(valid ? value : null)}
      {/* Last, after the settings it builds from, so it is never read as the date's own button. */}
      <div className="plan-date-actions">
        <button type="submit" className="pill-button" disabled={!valid}>
          {valid ? submitLabel : STRINGS.planNoDate}
        </button>
        {cancel && (
          <button type="button" className="plan-link" onClick={cancel}>
            {STRINGS.planCancel}
          </button>
        )}
      </div>
    </form>
  );
}
