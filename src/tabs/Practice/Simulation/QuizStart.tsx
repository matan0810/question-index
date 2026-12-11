import { useState } from 'react';
import type { ExamShape } from '../../../courses/types';
import { STRINGS, simSummary } from '../../../strings';
import type { ChapterGroup } from '../../../utils/planTuning';
import { SHORT_DEFAULT, SHORT_MAX, shortMinutes, type QuizFocus } from '../../../utils/shortExam';
import { MAX_SIM_MINUTES } from '../../../utils/simulation';
import type { SimChoice } from './SimStart';
import SimQuiz from './SimQuiz';
import SimTime from './SimTime';

interface Props {
  shape: ExamShape;
  /** The topics a quiz may be on, by chapter; how many questions it may draw; how many hard. */
  groups: readonly ChapterGroup[];
  supply: (focus: QuizFocus) => number;
  hard: number;
  topicName: (topic: string) => string;
  /** What the quiz is on as it opens. */
  initial: QuizFocus;
  start: (choice: SimChoice, minutes: number) => void;
  back: () => void;
}

// A quiz to adjust before it starts: its topics, only the hard ones, how many questions, and a
// time if wanted; untimed by default.
export default function QuizStart(props: Props) {
  const { shape, groups, supply, hard, topicName, initial, start, back } = props;
  const [focus, setFocus] = useState(initial);
  const most = Math.min(SHORT_MAX, supply(focus));
  const [wanted, setWanted] = useState(SHORT_DEFAULT);
  const count = Math.max(Math.min(wanted, most), Math.min(1, most));
  const [timed, setTimed] = useState(false);
  const [length, setLength] = useState(() => shortMinutes(shape, SHORT_DEFAULT));
  const minutes = timed ? Math.min(MAX_SIM_MINUTES, length) : 0;
  return (
    <section className="sim sim-start" aria-labelledby="quiz-title">
      <button type="button" className="text-button" onClick={back}>
        {STRINGS.practiceBack}
      </button>
      <h2 id="quiz-title">{STRINGS.simQuiz}</h2>
      <SimQuiz
        groups={groups}
        name={topicName}
        focus={focus}
        setFocus={setFocus}
        hardCount={hard}
        count={count}
        max={most}
        setCount={(n) => {
          setWanted(n);
          setLength(shortMinutes(shape, n));
        }}
      />
      <label className="sim-timed">
        <input type="checkbox" checked={timed} onChange={(e) => setTimed(e.target.checked)} />
        {STRINGS.simTimed}
      </label>
      {timed && (
        <SimTime
          hours={Math.floor(length / 60)}
          minutes={length % 60}
          set={(h, m) => setLength(h * 60 + m)}
        />
      )}
      <p className="sim-summary">{simSummary(count, 100 / Math.max(1, count), minutes)}</p>
      <button
        type="button"
        className="pill-button"
        disabled={count < 1 || (timed && minutes < 1)}
        onClick={() => start({ kind: 'short', focus, count }, minutes)}
      >
        {STRINGS.simStart}
      </button>
    </section>
  );
}
