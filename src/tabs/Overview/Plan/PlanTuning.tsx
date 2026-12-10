import { useState, type CSSProperties } from 'react';
import Icon from '../../../components/ui/Icon';
import type { PlanTopic } from '../../../hooks/useStudyPlan';
import {
  STRINGS,
  planOffRemove,
  planPassCost,
  shortDate,
  weekdayName,
  weekdayShort,
} from '../../../strings';
import {
  MAX_DAYS_AHEAD,
  PASS_SHARE,
  addDays,
  type Day,
  type Tuning,
} from '../../../utils/studyPlan';

export interface TuningState {
  tuning: Tuning;
  known: readonly string[];
}

interface Props extends TuningState {
  change: (next: TuningState) => void;
  today: Day;
  /** Every topic of the plan, the most asked first. */
  topics: readonly PlanTopic[];
  passCost: { mean: number; worst: number } | null;
}

const toggled = <T,>(list: readonly T[], value: T): T[] =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

// What the student may set beyond the date, folded away: nothing here is needed to start.
export default function PlanTuning({ tuning, known, change, today, topics, passCost }: Props) {
  const [date, setDate] = useState('');
  const set = (next: Partial<Tuning>) => change({ tuning: { ...tuning, ...next }, known });
  const goals = [
    ['full', STRINGS.planGoalFull],
    ['pass', STRINGS.planGoalPass],
  ] as const;
  const left = topics.length - Math.ceil(topics.length * PASS_SHARE);
  return (
    <details className="plan-tuning">
      <summary>{STRINGS.planTuning}</summary>
      <fieldset>
        <legend>{STRINGS.planOff}</legend>
        <div className="plan-chips">
          {[0, 1, 2, 3, 4, 5, 6].map((d) => (
            <button
              key={d}
              type="button"
              className="plan-chip"
              aria-pressed={tuning.off.includes(d)}
              aria-label={weekdayName(d)}
              onClick={() => set({ off: toggled(tuning.off, d) })}
            >
              {weekdayShort(d)}
            </button>
          ))}
        </div>
        <div className="plan-chips">
          <input
            type="date"
            className="plan-date-input"
            aria-label={STRINGS.planOffDate}
            min={today}
            max={addDays(today, MAX_DAYS_AHEAD)}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <button
            type="button"
            className="plan-link"
            disabled={!date || tuning.offDates.includes(date)}
            onClick={() => {
              set({ offDates: [...tuning.offDates, date].sort() });
              setDate('');
            }}
          >
            {STRINGS.planOffAdd}
          </button>
          {tuning.offDates.map((d) => (
            <button
              key={d}
              type="button"
              className="plan-chip"
              aria-label={planOffRemove(d)}
              onClick={() => set({ offDates: tuning.offDates.filter((x) => x !== d) })}
            >
              {shortDate(d)}
              <Icon name="close" size={13} />
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>{STRINGS.planGoal}</legend>
        <div className="plan-chips" role="radiogroup" aria-label={STRINGS.planGoal}>
          {goals.map(([goal, label]) => (
            <button
              key={goal}
              type="button"
              role="radio"
              className="plan-chip"
              aria-checked={tuning.goal === goal}
              onClick={() => set({ goal })}
            >
              {label}
            </button>
          ))}
        </div>
        {tuning.goal === 'pass' && passCost && (
          <p className="plan-tuning-note">{planPassCost(left, passCost.mean, passCost.worst)}</p>
        )}
      </fieldset>
      <fieldset>
        <legend>{STRINGS.planKnown}</legend>
        <p className="plan-tuning-note">{STRINGS.planKnownHint}</p>
        <div className="plan-chips">
          {topics.map((t) => (
            <button
              key={t.key}
              type="button"
              className="plan-chip"
              style={{ '--c': t.color } as CSSProperties}
              aria-pressed={known.includes(t.key)}
              onClick={() => change({ tuning, known: toggled(known, t.key) })}
            >
              {t.name}
            </button>
          ))}
        </div>
      </fieldset>
    </details>
  );
}
