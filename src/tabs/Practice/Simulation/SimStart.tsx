import { useState } from 'react';
import type { ExamShape } from '../../../courses/types';
import { STRINGS, simMixHint, simSummary } from '../../../strings';
import type { QuizFocus } from '../../../utils/shortExam';
import { MAX_SIM_MINUTES, withCounts } from '../../../utils/simulation';
import { MIX } from '../../../hooks/useSimulation';
import SimScope from './SimScope';
import SimShape from './SimShape';
import SimTime from './SimTime';

/** What the student asked for, before the course's sets are applied. */
export type SimChoice =
  | { kind: 'exam'; code: string }
  | { kind: 'mix'; shape: ExamShape; scoped: boolean }
  | { kind: 'short'; focus: QuizFocus; count: number };

interface Props {
  shape: ExamShape;
  /** The exams kept for a simulation, by code, with their titles. */
  reserved: readonly { code: string; title: string }[];
  /** How many questions each chapter can give. */
  supply: ReadonlyMap<string, number>;
  chapterName: (chapter: string) => string;
  /** The topic the study plan's exam runs up to, by name; null for the whole course. */
  scope: string | null;
  start: (choice: SimChoice, minutes: number) => void;
  back: () => void;
}

// Before the clock starts: a full exam (its shape, and with the plan its part of the course) or
// a reserved one, and how long it runs, summed up above the start.
export default function SimStart(props: Props) {
  const { shape, reserved, supply, chapterName, scope, start, back } = props;
  const [source, setSource] = useState(MIX);
  const [scoped, setScoped] = useState(false);
  const [counts, setCounts] = useState(() =>
    shape.parts.map((p) => p.chapters.map((c) => c.questions)),
  );
  const [length, setLength] = useState(() => Math.round(shape.hours * 60));
  const mine = withCounts(shape, counts);
  const total = mine.parts.reduce((n, p) => n + p.chapters.reduce((m, c) => m + c.questions, 0), 0);
  const minutes = Math.min(MAX_SIM_MINUTES, length);
  const choice: SimChoice =
    source === MIX ? { kind: 'mix', shape: mine, scoped } : { kind: 'exam', code: source };
  const options = [
    { code: MIX, title: STRINGS.simMix, hint: simMixHint(total) },
    ...reserved.map((r) => ({ ...r, hint: STRINGS.simReservedHint })),
  ];

  return (
    <section className="sim sim-start" aria-labelledby="sim-title">
      <button type="button" className="text-button" onClick={back}>
        {STRINGS.practiceBack}
      </button>
      <h2 id="sim-title">{STRINGS.simTitle}</h2>
      <p className="sim-intro">{STRINGS.simIntro}</p>
      <fieldset className="sim-field">
        <legend>{STRINGS.simWhich}</legend>
        {options.map((o) => (
          <label key={o.code} className="plan-goal">
            <input
              type="radio"
              name="sim-source"
              checked={source === o.code}
              onChange={() => setSource(o.code)}
            />
            <span>
              <b>{o.title}</b>
              <small>{o.hint}</small>
            </span>
          </label>
        ))}
      </fieldset>
      {source === MIX && scope && <SimScope scope={scope} scoped={scoped} setScoped={setScoped} />}
      {source === MIX && (
        <SimShape
          shape={shape}
          counts={counts}
          setCounts={setCounts}
          supply={supply}
          chapterName={chapterName}
        />
      )}
      <SimTime
        hours={Math.floor(length / 60)}
        minutes={length % 60}
        set={(h, m) => setLength(h * 60 + m)}
      />
      {source === MIX && <p className="sim-summary">{simSummary(total, null, minutes)}</p>}
      <button
        type="button"
        className="pill-button"
        disabled={minutes < 1 || total < 1}
        onClick={() => start(choice, minutes)}
      >
        {STRINGS.simStart}
      </button>
    </section>
  );
}
