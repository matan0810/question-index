interface Props {
  title: string;
  values: readonly string[];
  chosen: readonly string[];
  label: (value: string) => string;
  /** How many questions each value would show; a value without one shows no number. */
  counts?: ReadonlyMap<string, number>;
  toggle: (value: string) => void;
}

// A facet of a few values, each a chip that is on or off. Every value stays in its place; one
// that would show nothing is dimmed and cannot be picked, unless it is chosen.
export default function ChipFacet({ title, values, chosen, label, counts, toggle }: Props) {
  if (!values.length) return null;
  return (
    <fieldset className="facet">
      <legend>{title}</legend>
      <div className="facet-chips">
        {values.map((v) => (
          <button
            key={v}
            type="button"
            className="facet-chip"
            aria-pressed={chosen.includes(v)}
            disabled={!!counts && !counts.get(v) && !chosen.includes(v)}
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
