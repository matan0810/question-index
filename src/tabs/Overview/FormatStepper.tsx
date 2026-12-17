import { useId } from 'react';
import Icon from '../../components/ui/Icon';
import { STRINGS } from '../../strings';

interface Props {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  /** A number typed, without steps, for one that may be far from where it starts. */
  typed?: boolean;
  change: (value: number) => void;
}

// One number of the student's exam, a step less or a step more at a time, or typed.
export default function FormatStepper({
  label,
  value,
  min,
  max,
  step = 1,
  typed = false,
  change,
}: Props) {
  const id = useId();
  const clamp = (n: number) => Math.min(max, Math.max(min, n));
  return (
    <div className="format-step">
      <span id={id}>{label}</span>
      {typed ? (
        <input
          type="number"
          inputMode="numeric"
          aria-labelledby={id}
          min={min}
          max={max}
          value={value}
          onChange={(e) => {
            const n = Math.round(Number(e.target.value));
            if (Number.isFinite(n) && e.target.value !== '') change(clamp(n));
          }}
        />
      ) : (
        <span className="format-step-control">
          <button
            type="button"
            className="plan-step"
            aria-label={`${label}: ${STRINGS.formatOwnLess}`}
            disabled={value <= min}
            onClick={() => change(clamp(value - step))}
          >
            <Icon name="minus" size={16} />
          </button>
          <output aria-labelledby={id}>{value}</output>
          <button
            type="button"
            className="plan-step"
            aria-label={`${label}: ${STRINGS.formatOwnMore}`}
            disabled={value >= max}
            onClick={() => change(clamp(value + step))}
          >
            <Icon name="plus" size={16} />
          </button>
        </span>
      )}
    </div>
  );
}
