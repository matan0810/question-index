import { useId } from 'react';
import { STRINGS, simQuizHard } from '../../../strings';

export interface QuizTopic {
  key: string;
  name: string;
  /** How many questions a quiz on it may draw. */
  supply: number;
}

interface Props {
  /** The questions marked hard, or a topic. */
  hard: boolean;
  setHard: (hard: boolean) => void;
  topic: string;
  setTopic: (topic: string) => void;
  topics: readonly QuizTopic[];
  /** How many questions marked hard a quiz may draw. */
  hardCount: number;
  count: number;
  /** The most it may be: what the pool holds, up to the most a quiz has. */
  max: number;
  setCount: (count: number) => void;
}

// A quiz: where its questions come from, said in a line of how they are picked, and how many.
export default function SimQuiz(props: Props) {
  const { hard, setHard, topic, setTopic, topics, hardCount, count, max, setCount } = props;
  const id = useId();
  return (
    <fieldset className="sim-field sim-quiz">
      <legend>{STRINGS.simQuizFrom}</legend>
      <div className="plan-chips">
        {hardCount > 0 && (
          <button
            type="button"
            className="plan-chip"
            aria-pressed={hard}
            onClick={() => setHard(true)}
          >
            {simQuizHard(hardCount)}
          </button>
        )}
        {topics.length > 0 && (
          <button
            type="button"
            className="plan-chip"
            aria-pressed={!hard}
            onClick={() => setHard(false)}
          >
            {STRINGS.simQuizTopic}
          </button>
        )}
      </div>
      {!hard && (
        <div className="practice-pick sim-topic">
          <label htmlFor={id} className="visually-hidden">
            {STRINGS.simQuizTopic}
          </label>
          <select id={id} value={topic} onChange={(e) => setTopic(e.target.value)}>
            {topics.map((t) => (
              <option key={t.key} value={t.key}>
                {t.name}
              </option>
            ))}
          </select>
        </div>
      )}
      <p className="sim-note">{hard ? STRINGS.simQuizHardNote : STRINGS.simQuizTopicNote}</p>
      <div className="sim-count">
        <span>{STRINGS.simCount}</span>
        <button
          type="button"
          aria-label={STRINGS.simCountFewer}
          disabled={count <= 1}
          onClick={() => setCount(count - 1)}
        >
          −
        </button>
        <output aria-live="polite">{count}</output>
        <button
          type="button"
          aria-label={STRINGS.simCountMore}
          disabled={count >= max}
          onClick={() => setCount(count + 1)}
        >
          +
        </button>
      </div>
    </fieldset>
  );
}
