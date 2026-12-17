import { useId } from 'react';
import Icon from '../../components/ui/Icon';
import { STRINGS } from '../../strings';

interface Props {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  change: (value: number) => void;
}

// One number of the student's exam, a step less or a step more at a time.
export default function FormatStepper({ label, value, min, max, step = 1, change }: Props) {
  const id = useId();
  return (
    <div className="format-step">
      <span id={id}>{label}</span>
      <span className="format-step-control">
        <button
          type="button"
          className="plan-step"
          aria-label={`${label}: ${STRINGS.formatOwnLess}`}
          disabled={value <= min}
          onClick={() => change(Math.max(min, value - step))}
        >
          <Icon name="minus" size={16} />
        </button>
        <output aria-labelledby={id}>{value}</output>
        <button
          type="button"
          className="plan-step"
          aria-label={`${label}: ${STRINGS.formatOwnMore}`}
          disabled={value >= max}
          onClick={() => change(Math.min(max, value + step))}
        >
          <Icon name="plus" size={16} />
        </button>
      </span>
    </div>
  );
}
