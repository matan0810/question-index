import { useId, useState } from 'react';
import Icon from '../../components/ui/Icon';
import { STRINGS, moreValues } from '../../strings';
import { shownValues } from '../../utils/facetList';

interface Props {
  title: string;
  values: readonly string[];
  chosen: readonly string[];
  label: (value: string) => string;
  /** How many questions each value would show; a value without one shows no number. */
  counts?: ReadonlyMap<string, number>;
  toggle: (value: string) => void;
  /** How many show before "more"; all by default. */
  limit?: number;
  /** The value that holds when nothing is chosen here, marked with a dot. */
  standard?: string;
  /** What the values mean, behind a small "i" beside the title. */
  info?: string;
}

// A facet of a few values, each a chip that is on or off. Every value stays in its place; one
// that would show nothing is dimmed and cannot be picked, unless it is chosen. A dot marks the
// value that holds when nothing here is chosen.
export default function ChipFacet(props: Props) {
  const { title, values, chosen, label, counts, toggle } = props;
  const [open, setOpen] = useState(false);
  const [explained, setExplained] = useState(false);
  const infoId = useId();
  if (!values.length) return null;
  const shown = shownValues(values, chosen, props.limit ?? values.length, open);
  const folds = shown.length < values.length || open;
  return (
    <fieldset className="facet">
      <legend>
        {title}
        {props.info && (
          <button
            type="button"
            className="facet-info-button"
            aria-label={STRINGS.infoLabel}
            title={STRINGS.infoLabel}
            aria-expanded={explained}
            aria-controls={infoId}
            onClick={() => setExplained((e) => !e)}
          >
            <Icon name="info" size={14} />
          </button>
        )}
      </legend>
      {props.info && explained && (
        <p className="facet-info" id={infoId}>
          {props.info}
        </p>
      )}
      <div className="facet-chips">
        {shown.map((v) => (
          <button
            key={v}
            type="button"
            className="facet-chip"
            aria-pressed={chosen.includes(v)}
            disabled={!!counts && !counts.get(v) && !chosen.includes(v)}
            onClick={() => toggle(v)}
          >
            {label(v)}
            {v === props.standard && (
              <>
                <i className="facet-chip-dot" aria-hidden="true" />
                <span className="visually-hidden"> ({STRINGS.facetDefault})</span>
              </>
            )}
            {counts && <small>{counts.get(v) ?? 0}</small>}
          </button>
        ))}
      </div>
      {folds && (
        <button type="button" className="text-button facet-more" onClick={() => setOpen(!open)}>
          {open ? STRINGS.showLess : moreValues(values.length - shown.length)}
        </button>
      )}
    </fieldset>
  );
}
