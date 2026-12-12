import { STRINGS } from '../../../strings';

interface Props {
  today: boolean;
  change: (today: boolean) => void;
}

// Late in the day, whether the plan starts today or tomorrow: tomorrow unless the student says.
export default function PlanStartDay({ today, change }: Props) {
  return (
    <div className="plan-start-day" role="group" aria-labelledby="plan-start-day">
      <span id="plan-start-day">{STRINGS.planStartWhen}</span>
      {[true, false].map((on) => (
        <button
          key={String(on)}
          type="button"
          className="plan-chip"
          aria-pressed={today === on}
          onClick={() => change(on)}
        >
          {on ? STRINGS.planStartToday : STRINGS.planStartTomorrow}
        </button>
      ))}
    </div>
  );
}
