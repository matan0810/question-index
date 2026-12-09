import { useState } from 'react';
import { STRINGS, moreValues } from '../../../strings';
import { RESERVED_CHOICES } from '../../../utils/reserved';

export interface SettingsReserved {
  /** Every exam of the course, the newest first, with its name. */
  exams: readonly { code: string; name: string }[];
  codes: readonly string[];
  /** How many of the newest are kept, or null when they were chosen by hand. */
  count: number | null;
  /** Whether they are left out of the exams and the questions, not only covered. */
  hide: boolean;
  setCount: (count: number) => void;
  setCodes: (codes: readonly string[]) => void;
  setHide: (on: boolean) => void;
}

/** A hand-picked list starts with this many of the newest exams. */
const SHOWN = 8;

// The exams kept for a simulation: how many of the newest, in a tap, or which ones, and
// whether to leave them out of the lists. The one place they are managed.
export default function ReservedSettings({ reserved }: { reserved: SettingsReserved }) {
  const { exams, codes, count } = reserved;
  const [picking, setPicking] = useState(count === null);
  const [more, setMore] = useState(false);
  const chosen = new Set(codes);
  const names = exams.filter((e) => chosen.has(e.code)).map((e) => e.name);
  const shown = exams.filter((e, i) => more || i < SHOWN || chosen.has(e.code));
  const toggle = (code: string) =>
    reserved.setCodes(
      exams.map((e) => e.code).filter((c) => (c === code ? !chosen.has(c) : chosen.has(c))),
    );

  return (
    <section className="settings-section">
      <h3>{STRINGS.reservedTitle}</h3>
      <p className="settings-note">{STRINGS.reservedNote}</p>
      <div className="settings-row">
        <span>{STRINGS.reservedCount}</span>
        <span className="theme-choice" role="group" aria-label={STRINGS.reservedCount}>
          {RESERVED_CHOICES.map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={count === n}
              onClick={() => {
                reserved.setCount(n);
                setPicking(false);
              }}
            >
              {n === 0 ? STRINGS.reservedNone : n}
            </button>
          ))}
        </span>
      </div>
      <p className="reserved-names">{names.length ? names.join(', ') : STRINGS.reservedNoneLeft}</p>
      {picking ? (
        <fieldset className="reserved-pick">
          <legend className="visually-hidden">{STRINGS.reservedPick}</legend>
          {shown.map((e) => (
            <label key={e.code}>
              <input type="checkbox" checked={chosen.has(e.code)} onChange={() => toggle(e.code)} />
              {e.name}
            </label>
          ))}
          {exams.length > SHOWN && (
            <button type="button" className="text-button" onClick={() => setMore(!more)}>
              {more ? STRINGS.showLess : moreValues(exams.length - shown.length)}
            </button>
          )}
        </fieldset>
      ) : (
        <button type="button" className="text-button" onClick={() => setPicking(true)}>
          {STRINGS.reservedOther}
        </button>
      )}
      {codes.length > 0 && (
        <label className="reserved-hide">
          <input
            type="checkbox"
            checked={reserved.hide}
            onChange={(e) => reserved.setHide(e.target.checked)}
          />
          {STRINGS.reservedHide}
        </label>
      )}
    </section>
  );
}
