import { useState } from 'react';
import type { ExamShape } from '../../../courses/types';
import { STRINGS, simMixHint, simSummary } from '../../../strings';
import { HARD_FOCUS, SHORT_DEFAULT, SHORT_MAX, shortMinutes } from '../../../utils/shortExam';
import { MAX_SIM_MINUTES, withCounts } from '../../../utils/simulation';
import { MIX } from '../../../hooks/useSimulation';
import SimQuiz, { type QuizTopic } from './SimQuiz';
import SimScope from './SimScope';
import SimShape from './SimShape';
import SimTime from './SimTime';

/** What the student asked for, before the course's sets are applied. */
export type SimChoice =
  | { kind: 'exam'; code: string }
  | { kind: 'mix'; shape: ExamShape; scoped: boolean }
  | { kind: 'short'; focus: string; count: number };

/** The quiz among the exams to pick: not saved, so it never meets an exam's code. */
const QUIZ = 'quiz';

interface Props {
  shape: ExamShape;
  /** The exams kept for a simulation, by code, with their titles. */
  reserved: readonly { code: string; title: string }[];
  /** How many questions each chapter can give. */
  supply: ReadonlyMap<string, number>;
  chapterName: (chapter: string) => string;
  /** The topic the study plan's exam runs up to, by name; null for the whole course. */
  scope: string | null;
  /** The topics a quiz may be on, and how many hard questions it may draw. */
  topics: readonly QuizTopic[];
  hard: number;
  /** A quiz asked for by the address: a topic's key or the hard ones; else nothing. */
  initial: string;
  start: (choice: SimChoice, minutes: number) => void;
  back: () => void;
}

// Before the clock starts: a full exam (its shape, and with the plan its part of the course),
// a quiz (where from, how many) or a reserved exam; how long it runs, summed up above the start.
export default function SimStart(props: Props) {
  const { shape, reserved, supply, chapterName, scope, topics, hard, initial, start, back } = props;
  const asked = topics.find((t) => t.key === initial);
  const canQuiz = topics.length > 0 || hard > 0;
  const fromHard = initial === HARD_FOCUS && hard > 0;
  const [source, setSource] = useState(fromHard || asked ? QUIZ : MIX);
  const [scoped, setScoped] = useState(false);
  const [onHard, setOnHard] = useState(fromHard || (!asked && !topics.length));
  const [topic, setTopic] = useState(asked?.key ?? topics[0]?.key ?? '');
  const [counts, setCounts] = useState(() =>
    shape.parts.map((p) => p.chapters.map((c) => c.questions)),
  );
  const quiz = source === QUIZ;
  const pool = onHard ? hard : (topics.find((t) => t.key === topic)?.supply ?? 0);
  const most = Math.min(SHORT_MAX, pool);
  const [wanted, setWanted] = useState(SHORT_DEFAULT);
  const count = Math.max(Math.min(wanted, most), Math.min(1, most));
  const lengthOf = (isQuiz: boolean, n: number) =>
    isQuiz ? shortMinutes(shape, n) : Math.round(shape.hours * 60);
  const [length, setLength] = useState(() => lengthOf(quiz, count));
  const mine = withCounts(shape, counts);
  const total = mine.parts.reduce((n, p) => n + p.chapters.reduce((m, c) => m + c.questions, 0), 0);
  const minutes = Math.min(MAX_SIM_MINUTES, length);
  const choice: SimChoice = quiz
    ? { kind: 'short', focus: onHard ? HARD_FOCUS : topic, count }
    : source === MIX
      ? { kind: 'mix', shape: mine, scoped }
      : { kind: 'exam', code: source };
  const options = [
    { code: MIX, title: STRINGS.simMix, hint: simMixHint(total) },
    ...(canQuiz ? [{ code: QUIZ, title: STRINGS.simQuiz, hint: STRINGS.simQuizHint }] : []),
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
              onChange={() => {
                setSource(o.code);
                // The time follows the exam asked for until the student sets it.
                setLength(lengthOf(o.code === QUIZ, count));
              }}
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
      {quiz && (
        <SimQuiz
          hard={onHard}
          setHard={setOnHard}
          topic={topic}
          setTopic={setTopic}
          topics={topics}
          hardCount={hard}
          count={count}
          max={most}
          setCount={(n) => {
            setWanted(n);
            setLength(lengthOf(true, n));
          }}
        />
      )}
      <SimTime
        hours={Math.floor(length / 60)}
        minutes={length % 60}
        set={(h, m) => setLength(h * 60 + m)}
      />
      {(quiz || source === MIX) && (
        <p className="sim-summary">
          {quiz
            ? simSummary(count, 100 / Math.max(1, count), minutes)
            : simSummary(total, null, minutes)}
        </p>
      )}
      <button
        type="button"
        className="pill-button"
        disabled={minutes < 1 || (quiz ? count < 1 : source === MIX && total < 1)}
        onClick={() => start(choice, minutes)}
      >
        {STRINGS.simStart}
      </button>
    </section>
  );
}
