import { STRINGS } from '../../strings';

interface Props {
  label: string;
  options: readonly { key: string; label: string }[];
  /** The keys chosen; none means all. */
  chosen: readonly string[];
  change: (chosen: string[]) => void;
}

// What a part asks of one kind, as chips: "הכל" until the student narrows it, then the chosen.
export default function FormatChips({ label, options, chosen, change }: Props) {
  const toggle = (key: string) =>
    change(chosen.includes(key) ? chosen.filter((k) => k !== key) : [...chosen, key]);
  return (
    <fieldset className="format-ask">
      <legend>{label}</legend>
      <div className="plan-chips">
        <button
          type="button"
          className="plan-chip"
          aria-pressed={chosen.length === 0}
          onClick={() => change([])}
        >
          {STRINGS.formatAskAll}
        </button>
        {options.map((o) => (
          <button
            key={o.key}
            type="button"
            className="plan-chip"
            aria-pressed={chosen.includes(o.key)}
            onClick={() => toggle(o.key)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
