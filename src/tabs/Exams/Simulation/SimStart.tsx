import { useState } from 'react';
import type { ExamShape } from '../../../courses/types';
import {
  STRINGS,
  simFewer,
  simMixHint,
  simMoreOf,
  simPartName,
  simPartText,
} from '../../../strings';
import { MAX_SIM_MINUTES, withCounts } from '../../../utils/simulation';
import { MIX } from '../../../hooks/useSimulation';

interface Props {
  shape: ExamShape;
  /** The exams kept for a simulation, by code, with their titles. */
  reserved: readonly { code: string; title: string }[];
  /** How many questions each chapter can give. */
  supply: ReadonlyMap<string, number>;
  chapterName: (chapter: string) => string;
  start: (source: string, shape: ExamShape, minutes: number) => void;
  back: () => void;
}

// Before the clock starts: which exam, its shape, and how long it runs.
export default function SimStart({ shape, reserved, supply, chapterName, start, back }: Props) {
  const initial = () => shape.parts.map((p) => p.chapters.map((c) => c.questions));
  const [source, setSource] = useState(MIX);
  const [counts, setCounts] = useState(initial);
  const [hours, setHours] = useState(Math.floor(shape.hours));
  const [minutes, setMinutes] = useState(Math.round((shape.hours % 1) * 60));
  const mine = withCounts(shape, counts);
  const total = mine.parts.reduce((n, p) => n + p.chapters.reduce((m, c) => m + c.questions, 0), 0);
  const length = Math.min(MAX_SIM_MINUTES, hours * 60 + minutes);
  const changed = counts.some((p, i) =>
    p.some((n, j) => n !== shape.parts[i]?.chapters[j]?.questions),
  );
  const set = (i: number, j: number, n: number) =>
    setCounts(counts.map((p, a) => (a === i ? p.map((v, b) => (b === j ? n : v)) : p)));
  const time = (value: string, max: number) =>
    Math.max(0, Math.min(max, Math.floor(Number(value)) || 0));

  return (
    <section className="sim sim-start" aria-labelledby="sim-title">
      <button type="button" className="text-button" onClick={back}>
        {STRINGS.simBack}
      </button>
      <h2 id="sim-title">{STRINGS.simTitle}</h2>
      <p className="sim-intro">{STRINGS.simIntro}</p>
      <fieldset className="sim-field">
        <legend>{STRINGS.simWhich}</legend>
        {[{ code: MIX, title: STRINGS.simMix }, ...reserved].map((o) => (
          <label key={o.code} className="plan-goal">
            <input
              type="radio"
              name="sim-source"
              checked={source === o.code}
              onChange={() => setSource(o.code)}
            />
            <span>
              <b>{o.title}</b>
              <small>{o.code === MIX ? simMixHint(total) : STRINGS.simReservedHint}</small>
            </span>
          </label>
        ))}
      </fieldset>
      {source === MIX && (
        <fieldset className="sim-field">
          <legend>{STRINGS.simShape}</legend>
          {shape.parts.map((part, i) => {
            const n = counts[i]?.reduce((a, b) => a + b, 0) ?? 0;
            const choose = part.choose === undefined ? undefined : Math.min(part.choose, n);
            return (
              <div key={i} className="sim-part">
                <p className="sim-part-head">
                  {shape.parts.length > 1 && <b>{simPartName(i + 1)}</b>}
                  <span>{simPartText(choose, n)}</span>
                </p>
                {part.chapters.map((c, j) => {
                  const value = counts[i]?.[j] ?? 0;
                  const name = chapterName(c.chapter);
                  return (
                    <div key={c.chapter} className="sim-count">
                      <span>{name}</span>
                      <button
                        type="button"
                        aria-label={simFewer(name)}
                        disabled={value <= 0}
                        onClick={() => set(i, j, value - 1)}
                      >
                        −
                      </button>
                      <output aria-live="polite">{value}</output>
                      <button
                        type="button"
                        aria-label={simMoreOf(name)}
                        disabled={value >= (supply.get(c.chapter) ?? 0)}
                        onClick={() => set(i, j, value + 1)}
                      >
                        +
                      </button>
                    </div>
                  );
                })}
              </div>
            );
          })}
          {changed && (
            <button type="button" className="plan-link" onClick={() => setCounts(initial())}>
              {STRINGS.simShapeReset}
            </button>
          )}
        </fieldset>
      )}
      <fieldset className="sim-field sim-time">
        <legend>{STRINGS.simTime}</legend>
        <label>
          <input
            type="number"
            inputMode="numeric"
            min={0}
            max={10}
            value={hours}
            onChange={(e) => setHours(time(e.target.value, 10))}
          />
          {STRINGS.simHours}
        </label>
        <label>
          <input
            type="number"
            inputMode="numeric"
            min={0}
            max={59}
            value={minutes}
            onChange={(e) => setMinutes(time(e.target.value, 59))}
          />
          {STRINGS.simMinutes}
        </label>
      </fieldset>
      <button
        type="button"
        className="pill-button"
        disabled={length < 1 || (source === MIX && total < 1)}
        onClick={() => start(source, mine, length)}
      >
        {STRINGS.simStart}
      </button>
    </section>
  );
}
