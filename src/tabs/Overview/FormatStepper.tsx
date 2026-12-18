import { useId, useState } from 'react';
import Icon from '../../components/ui/Icon';
import { STRINGS } from '../../strings';

interface Props {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  /** The number can also be typed, for one that may be far from where it starts. */
  typed?: boolean;
  change: (value: number) => void;
}

// One number of the student's exam, a step less or a step more at a time, or typed (a typed
// number may be empty while it is being replaced, and is put right when the field is left).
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
  // What is in the field while it is typed in; null when the field shows the value itself.
  const [draft, setDraft] = useState<string | null>(null);
  const clamp = (n: number) => Math.min(max, Math.max(min, n));
  return (
    <div className="format-step">
      <span id={id}>{label}</span>
      <span className="format-step-control">
        <button
          type="button"
          className="plan-step"
          aria-label={`${label}: ${STRINGS.formatOwnLess}`}
          disabled={value <= min}
          onClick={() => {
            setDraft(null);
            change(clamp(value - step));
          }}
        >
          <Icon name="minus" size={16} />
        </button>
        {typed ? (
          <input
            type="text"
            inputMode="numeric"
            aria-labelledby={id}
            value={draft ?? String(value)}
            onFocus={(e) => e.target.select()}
            onChange={(e) => {
              const text = e.target.value.replace(/\D/g, '').slice(0, 4);
              setDraft(text);
              if (text !== '') change(clamp(Number(text)));
            }}
            onBlur={() => setDraft(null)}
          />
        ) : (
          <output aria-labelledby={id}>{value}</output>
        )}
        <button
          type="button"
          className="plan-step"
          aria-label={`${label}: ${STRINGS.formatOwnMore}`}
          disabled={value >= max}
          onClick={() => {
            setDraft(null);
            change(clamp(value + step));
          }}
        >
          <Icon name="plus" size={16} />
        </button>
      </span>
    </div>
  );
}
