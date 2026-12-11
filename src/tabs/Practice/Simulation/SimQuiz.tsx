import { STRINGS, simQuizChosen, simQuizHardOnly } from '../../../strings';
import type { ChapterGroup } from '../../../utils/planTuning';
import type { QuizFocus } from '../../../utils/shortExam';
import TopicChips from '../TopicChips';

interface Props {
  /** The topics a quiz may be on, by chapter. */
  groups: readonly ChapterGroup[];
  name: (topic: string) => string;
  focus: QuizFocus;
  setFocus: (focus: QuizFocus) => void;
  /** How many questions marked hard a quiz may draw. */
  hardCount: number;
  count: number;
  /** The most it may be: what the pool holds, up to the most a quiz has. */
  max: number;
  setCount: (count: number) => void;
}

// A quiz: its topics (all of them unless some are picked), only the hard ones if asked, and how
// many questions.
export default function SimQuiz(props: Props) {
  const { groups, name, focus, setFocus, hardCount, count, max, setCount } = props;
  const chosen = focus.topics.length;
  return (
    <fieldset className="sim-field sim-quiz">
      <legend>{STRINGS.simQuizTopics}</legend>
      <p className="sim-note">
        {chosen ? simQuizChosen(chosen) : STRINGS.simQuizAll}
        {chosen > 0 && (
          <button
            type="button"
            className="plan-link"
            onClick={() => setFocus({ ...focus, topics: [] })}
          >
            {STRINGS.simQuizClear}
          </button>
        )}
      </p>
      <TopicChips
        groups={groups}
        name={name}
        known={focus.topics}
        change={(topics) => setFocus({ ...focus, topics })}
      />
      {hardCount > 0 && (
        <button
          type="button"
          className="plan-chip sim-hard"
          aria-pressed={focus.hard}
          onClick={() => setFocus({ ...focus, hard: !focus.hard })}
        >
          {simQuizHardOnly(hardCount)}
        </button>
      )}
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
