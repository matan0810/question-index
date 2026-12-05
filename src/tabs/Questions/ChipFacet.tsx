interface Props {
  title: string;
  values: readonly string[];
  chosen: readonly string[];
  label: (value: string) => string;
  /** How many questions each value would show; a value without one shows no number. */
  counts?: ReadonlyMap<string, number>;
  toggle: (value: string) => void;
}

// A facet of a few values, each a chip that is on or off. A value that would show nothing is
// left out, unless it is chosen, as the topics are.
export default function ChipFacet({ title, values, chosen, label, counts, toggle }: Props) {
  const shown = values.filter((v) => !counts || (counts.get(v) ?? 0) > 0 || chosen.includes(v));
  if (!shown.length) return null;
  return (
    <fieldset className="facet">
      <legend>{title}</legend>
      <div className="facet-chips">
        {shown.map((v) => (
          <button
            key={v}
            type="button"
            className="facet-chip"
            aria-pressed={chosen.includes(v)}
            onClick={() => toggle(v)}
          >
            {label(v)}
            {counts && <small>{counts.get(v) ?? 0}</small>}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
