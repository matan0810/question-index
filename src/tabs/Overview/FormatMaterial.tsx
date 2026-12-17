import { useState } from 'react';
import { STRINGS } from '../../strings';
import { MATERIALS, type Material } from '../../utils/formatChoice';

const LABEL: Record<Material, string> = {
  unknown: STRINGS.formatMaterialUnknown,
  allowed: STRINGS.formatMaterialAllowed,
  none: STRINGS.formatMaterialNone,
};

interface Props {
  value: Material;
  change: (value: Material) => void;
}

// What the student may bring, folded like a part's questions: most never need to say it.
export default function FormatMaterial({ value, change }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className="format-what format-material"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {STRINGS.formatMaterial}: {LABEL[value]}
        <small>{open ? STRINGS.formatPartClose : STRINGS.formatPartChange}</small>
      </button>
      {open && (
        <fieldset className="format-ask">
          <legend className="visually-hidden">{STRINGS.formatMaterial}</legend>
          <div className="plan-chips">
            {MATERIALS.map((m) => (
              <button
                key={m}
                type="button"
                className="plan-chip"
                aria-pressed={value === m}
                onClick={() => change(m)}
              >
                {LABEL[m]}
              </button>
            ))}
          </div>
        </fieldset>
      )}
    </>
  );
}
