import { useState } from 'react';
import type { ExamShape } from '../../../courses/types';
import { STRINGS, simMixHint, simMixShortHint } from '../../../strings';
import { HARD_FOCUS, SHORT_DEFAULT, SHORT_MAX, shortMinutes } from '../../../utils/shortExam';
import { MAX_SIM_MINUTES, withCounts } from '../../../utils/simulation';
import { MIX } from '../../../hooks/useSimulation';
import SimCount from './SimCount';
import SimFocus, { type FocusKind, type ShortTopic } from './SimFocus';
import SimShape from './SimShape';
import SimTime from './SimTime';

/** What the student asked for, before the course's sets are applied. */
export type SimChoice =
  | { kind: 'exam'; code: string }
  | { kind: 'mix'; shape: ExamShape; scoped: boolean }
  | { kind: 'short'; focus: string; count: number };

interface Props {
  shape: ExamShape;
  /** The exams kept for a simulation, by code, with their titles. */
  reserved: readonly { code: string; title: string }[];
  /** How many questions each chapter can give. */
  supply: ReadonlyMap<string, number>;
  chapterName: (chapter: string) => string;
  /** The topic the study plan's exam runs up to, by name; null for the whole course. */
  scope: string | null;
  /** The topics a short exam may be on, and how many hard questions it may draw. */
  topics: readonly ShortTopic[];
  hard: number;
  /** A short exam asked for by the address: a topic's key or the hard ones; else nothing. */
  initial: string;
  start: (choice: SimChoice, minutes: number) => void;
  back: () => void;
}

// Before the clock starts: which exam, what it is on, its shape or size, and how long it runs.
export default function SimStart(props: Props) {
  const { shape, reserved, supply, chapterName, scope, topics, hard, initial, start, back } = props;
  const asked = topics.find((t) => t.key === initial);
  const [source, setSource] = useState(MIX);
  const [kind, setKind] = useState<FocusKind>(
    initial === HARD_FOCUS && hard > 0 ? 'hard' : asked ? 'topic' : 'all',
  );
  const [topic, setTopic] = useState(asked?.key ?? topics[0]?.key ?? '');
  const [counts, setCounts] = useState(() =>
    shape.parts.map((p) => p.chapters.map((c) => c.questions)),
  );
  const short = source === MIX && (kind === 'topic' || kind === 'hard');
  const pool = kind === 'hard' ? hard : (topics.find((t) => t.key === topic)?.supply ?? 0);
  const most = Math.min(SHORT_MAX, pool);
  const [wanted, setWanted] = useState(SHORT_DEFAULT);
  const count = Math.max(Math.min(wanted, most), Math.min(1, most));
  const defaultLength = (isShort: boolean, n: number) =>
    isShort ? shortMinutes(shape, n) : Math.round(shape.hours * 60);
  const [length, setLength] = useState(() => defaultLength(short, count));
  // The time follows the exam asked for until the student sets it.
  const follow = (isShort: boolean, n: number) => setLength(defaultLength(isShort, n));
  const mine = withCounts(shape, counts);
  const total = mine.parts.reduce((n, p) => n + p.chapters.reduce((m, c) => m + c.questions, 0), 0);
  const minutes = Math.min(MAX_SIM_MINUTES, length);
  const choice: SimChoice =
    source !== MIX
      ? { kind: 'exam', code: source }
      : short
        ? { kind: 'short', focus: kind === 'hard' ? HARD_FOCUS : topic, count }
        : { kind: 'mix', shape: mine, scoped: kind === 'upTo' };

  return (
    <section className="sim sim-start" aria-labelledby="sim-title">
      <button type="button" className="text-button" onClick={back}>
        {STRINGS.practiceBack}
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
              onChange={() => {
                setSource(o.code);
                follow(o.code === MIX && (kind === 'topic' || kind === 'hard'), count);
              }}
            />
            <span>
              <b>{o.title}</b>
              <small>
                {o.code !== MIX
                  ? STRINGS.simReservedHint
                  : short
                    ? simMixShortHint(count)
                    : simMixHint(total)}
              </small>
            </span>
          </label>
        ))}
      </fieldset>
      {source === MIX && (
        <SimFocus
          kind={kind}
          setKind={(k) => {
            setKind(k);
            follow(k === 'topic' || k === 'hard', count);
          }}
          topic={topic}
          setTopic={setTopic}
          scope={scope}
          topics={topics}
          hard={hard}
        />
      )}
      {short ? (
        <SimCount
          count={count}
          max={most}
          setCount={(n) => {
            setWanted(n);
            follow(true, n);
          }}
        />
      ) : (
        source === MIX && (
          <SimShape
            shape={shape}
            counts={counts}
            setCounts={setCounts}
            supply={supply}
            chapterName={chapterName}
          />
        )
      )}
      <SimTime
        hours={Math.floor(length / 60)}
        minutes={length % 60}
        set={(h, m) => setLength(h * 60 + m)}
      />
      <button
        type="button"
        className="pill-button"
        disabled={minutes < 1 || (short ? count < 1 : source === MIX && total < 1)}
        onClick={() => start(choice, minutes)}
      >
        {STRINGS.simStart}
      </button>
    </section>
  );
}
