import { useState } from 'react';
import type { ExamShape } from '../../../courses/types';
import { STRINGS, simMixHint, simSummary } from '../../../strings';
import type { ChapterGroup } from '../../../utils/planTuning';
import {
  ALL_TOPICS,
  SHORT_DEFAULT,
  SHORT_MAX,
  parseQuizFocus,
  shortMinutes,
  type QuizFocus,
} from '../../../utils/shortExam';
import { MAX_SIM_MINUTES, withCounts } from '../../../utils/simulation';
import { MIX } from '../../../hooks/useSimulation';
import SimQuiz from './SimQuiz';
import SimScope from './SimScope';
import SimShape from './SimShape';
import SimTime from './SimTime';

/** What the student asked for, before the course's sets are applied. */
export type SimChoice =
  | { kind: 'exam'; code: string }
  | { kind: 'mix'; shape: ExamShape; scoped: boolean }
  | { kind: 'short'; focus: QuizFocus; count: number };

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
  /** The topics a quiz may be on, by chapter; how many questions it may draw; how many hard. */
  quizGroups: readonly ChapterGroup[];
  quizSupply: (focus: QuizFocus) => number;
  hard: number;
  topicName: (topic: string) => string;
  /** A quiz asked for by the address (`parseQuizFocus`); else nothing. */
  initial: string;
  start: (choice: SimChoice, minutes: number) => void;
  back: () => void;
}

// Before the clock starts: a full exam (its shape, and with the plan its part of the course),
// a quiz (where from, how many) or a reserved exam; how long it runs, summed up above the start.
export default function SimStart(props: Props) {
  const { shape, reserved, supply, chapterName, scope, start, back, ...quizProps } = props;
  const { quizGroups, quizSupply, hard, topicName, initial } = quizProps;
  const canQuiz = quizGroups.length > 0;
  const asked = parseQuizFocus(initial, new Set(quizGroups.flatMap((g) => g.topics)));
  const [source, setSource] = useState(canQuiz && asked ? QUIZ : MIX);
  const [scoped, setScoped] = useState(false);
  const [focus, setFocus] = useState<QuizFocus>(asked ?? ALL_TOPICS);
  const [counts, setCounts] = useState(() =>
    shape.parts.map((p) => p.chapters.map((c) => c.questions)),
  );
  const quiz = source === QUIZ;
  const most = Math.min(SHORT_MAX, quizSupply(focus));
  const [wanted, setWanted] = useState(SHORT_DEFAULT);
  const count = Math.max(Math.min(wanted, most), Math.min(1, most));
  // A quiz runs untimed unless a time is set; an exam has the course exam's time.
  const [timed, setTimed] = useState(false);
  const [length, setLength] = useState(() => Math.round(shape.hours * 60));
  const timeOf = (isQuiz: boolean, n: number) =>
    isQuiz ? shortMinutes(shape, n) : Math.round(shape.hours * 60);
  const mine = withCounts(shape, counts);
  const total = mine.parts.reduce((n, p) => n + p.chapters.reduce((m, c) => m + c.questions, 0), 0);
  const minutes = quiz && !timed ? 0 : Math.min(MAX_SIM_MINUTES, length);
  const choice: SimChoice = quiz
    ? { kind: 'short', focus, count }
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
                setLength(timeOf(o.code === QUIZ, count));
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
          groups={quizGroups}
          name={topicName}
          focus={focus}
          setFocus={setFocus}
          hardCount={hard}
          count={count}
          max={most}
          setCount={(n) => {
            setWanted(n);
            setLength(timeOf(true, n));
          }}
        />
      )}
      {quiz && (
        <label className="sim-timed">
          <input type="checkbox" checked={timed} onChange={(e) => setTimed(e.target.checked)} />
          {STRINGS.simTimed}
        </label>
      )}
      {(!quiz || timed) && (
        <SimTime
          hours={Math.floor(length / 60)}
          minutes={length % 60}
          set={(h, m) => setLength(h * 60 + m)}
        />
      )}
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
        disabled={quiz ? count < 1 || (timed && minutes < 1) : minutes < 1 || total < 1}
        onClick={() => start(choice, minutes)}
      >
        {STRINGS.simStart}
      </button>
    </section>
  );
}
