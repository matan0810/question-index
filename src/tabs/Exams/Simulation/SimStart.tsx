import { useState } from 'react';
import type { ExamShape } from '../../../courses/types';
import { STRINGS, planScopeUpTo, simMixHint } from '../../../strings';
import { MAX_SIM_MINUTES, withCounts } from '../../../utils/simulation';
import { MIX } from '../../../hooks/useSimulation';
import SimShape from './SimShape';

interface Props {
  shape: ExamShape;
  /** The exams kept for a simulation, by code, with their titles. */
  reserved: readonly { code: string; title: string }[];
  /** How many questions each chapter can give. */
  supply: ReadonlyMap<string, number>;
  chapterName: (chapter: string) => string;
  /** The topic the study plan's exam runs up to, by name; null for the whole course. */
  scope: string | null;
  start: (source: string, shape: ExamShape, minutes: number, scoped: boolean) => void;
  back: () => void;
}

// Before the clock starts: which exam, its shape, and how long it runs.
export default function SimStart(props: Props) {
  const { shape, reserved, supply, chapterName, scope, start, back } = props;
  const initial = () => shape.parts.map((p) => p.chapters.map((c) => c.questions));
  // The whole course by default, as the exam's shape is; the plan's part when asked.
  const [scoped, setScoped] = useState(false);
  const [source, setSource] = useState(MIX);
  const [counts, setCounts] = useState(initial);
  const [hours, setHours] = useState(Math.floor(shape.hours));
  const [minutes, setMinutes] = useState(Math.round((shape.hours % 1) * 60));
  const mine = withCounts(shape, counts);
  const total = mine.parts.reduce((n, p) => n + p.chapters.reduce((m, c) => m + c.questions, 0), 0);
  const length = Math.min(MAX_SIM_MINUTES, hours * 60 + minutes);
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
      {source === MIX && scope && (
        <fieldset className="sim-field">
          <legend>{STRINGS.simScope}</legend>
          {[false, true].map((on) => (
            <label key={String(on)} className="plan-goal">
              <input
                type="radio"
                name="sim-scope"
                checked={scoped === on}
                onChange={() => setScoped(on)}
              />
              <span>
                <b>{on ? planScopeUpTo(scope) : STRINGS.planScopeAll}</b>
                {on && <small>{STRINGS.simScopeHint}</small>}
              </span>
            </label>
          ))}
        </fieldset>
      )}
      {source === MIX && (
        <SimShape
          shape={shape}
          counts={counts}
          setCounts={setCounts}
          supply={supply}
          chapterName={chapterName}
        />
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
        onClick={() => start(source, mine, length, scope !== null && scoped)}
      >
        {STRINGS.simStart}
      </button>
    </section>
  );
}
