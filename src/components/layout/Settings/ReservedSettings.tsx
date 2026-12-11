import { useState } from 'react';
import { STRINGS, reservedKept } from '../../../strings';
import Icon from '../../ui/Icon';
import {
  RESERVED_CHOICES,
  pickByYear,
  type PickExam,
  type ReservedView,
} from '../../../utils/reserved';

export interface SettingsReserved {
  /** Every exam of the course, the newest first, with its name and its day if known. */
  exams: readonly PickExam[];
  codes: readonly string[];
  /** How many of the newest are kept, or null when they were chosen by hand. */
  count: number | null;
  /** How the exams and the questions show them: covered, openly, or left out. */
  view: ReservedView;
  setCount: (count: number) => void;
  setCodes: (codes: readonly string[]) => void;
  setView: (view: ReservedView) => void;
}

/** A hand-picked list starts with this many of the newest years. */
const SHOWN_YEARS = 4;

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
  const years = pickByYear(exams);
  const shown = years.filter(
    (y, i) => more || i < SHOWN_YEARS || y.exams.some((e) => chosen.has(e.code)),
  );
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
          {shown.map((y) => (
            <div key={y.year} className="reserved-year">
              <b>{y.year}</b>
              <span className="reserved-year-exams">
                {y.exams.map((e) => (
                  <button
                    key={e.code}
                    type="button"
                    className="reserved-chip"
                    aria-pressed={chosen.has(e.code)}
                    aria-label={e.title}
                    title={e.title}
                    onClick={() => toggle(e.code)}
                  >
                    {chosen.has(e.code) && <Icon name="check" size={13} />}
                    {e.label}
                  </button>
                ))}
              </span>
            </div>
          ))}
          {years.length > shown.length || more ? (
            <button type="button" className="text-button" onClick={() => setMore(!more)}>
              {more ? STRINGS.showLess : STRINGS.reservedEarlier}
            </button>
          ) : null}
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
