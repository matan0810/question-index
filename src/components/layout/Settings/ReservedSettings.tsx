import { useState } from 'react';
import { STRINGS, moreValues, reservedKept } from '../../../strings';
import { RESERVED_CHOICES, type ReservedView } from '../../../utils/reserved';

export interface SettingsReserved {
  /** Every exam of the course, the newest first, with its name and its day if known. */
  exams: readonly { code: string; name: string; date: string }[];
  codes: readonly string[];
  /** How many of the newest are kept, or null when they were chosen by hand. */
  count: number | null;
  /** How the exams and the questions show them: covered, openly, or left out. */
  view: ReservedView;
  setCount: (count: number) => void;
  setCodes: (codes: readonly string[]) => void;
  setView: (view: ReservedView) => void;
}

/** A hand-picked list starts with this many of the newest exams. */
const SHOWN = 8;

function Choice(props: {
  label: string;
  options: { key: string; text: string; on: boolean; pick: () => void }[];
}) {
  return (
    <span className="theme-choice is-wide" role="group" aria-label={props.label}>
      {props.options.map((o) => (
        <button key={o.key} type="button" aria-pressed={o.on} onClick={o.pick}>
          {o.text}
        </button>
      ))}
    </span>
  );
}

// The exams kept for a simulation: how many of the newest, or which ones by hand, and whether
// the lists show them covered or leave them out. The one place they are managed.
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
      <h4 className="settings-label">{STRINGS.reservedCount}</h4>
      <Choice
        label={STRINGS.reservedCount}
        options={[
          ...RESERVED_CHOICES.map((n) => ({
            key: String(n),
            text: n === 0 ? STRINGS.reservedNone : String(n),
            on: !picking && count === n,
            pick: () => {
              reserved.setCount(n);
              setPicking(false);
            },
          })),
          { key: 'pick', text: STRINGS.reservedOther, on: picking, pick: () => setPicking(true) },
        ]}
      />
      {picking ? (
        <fieldset className="reserved-pick">
          <legend className="visually-hidden">{STRINGS.reservedPick}</legend>
          {shown.map((e) => (
            <label key={e.code}>
              <input type="checkbox" checked={chosen.has(e.code)} onChange={() => toggle(e.code)} />
              <span>{e.name}</span>
              {e.date && <small>{e.date}</small>}
            </label>
          ))}
          {exams.length > SHOWN && (
            <button type="button" className="text-button" onClick={() => setMore(!more)}>
              {more ? STRINGS.showLess : moreValues(exams.length - shown.length)}
            </button>
          )}
        </fieldset>
      ) : (
        <p className="reserved-names">
          {names.length ? reservedKept(names) : STRINGS.reservedNoneLeft}
        </p>
      )}
      {codes.length > 0 && (
        <>
          <h4 className="settings-label">{STRINGS.reservedShown}</h4>
          <p className="settings-note">{STRINGS.reservedShownNote}</p>
          <Choice
            label={STRINGS.reservedShown}
            options={(
              [
                ['covered', STRINGS.reservedCovered],
                ['open', STRINGS.reservedOpen],
                ['hidden', STRINGS.reservedHidden],
              ] as const
            ).map(([view, text]) => ({
              key: view,
              text,
              on: reserved.view === view,
              pick: () => reserved.setView(view),
            }))}
          />
        </>
      )}
    </section>
  );
}
