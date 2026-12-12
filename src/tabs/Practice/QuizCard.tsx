import { useId, useState } from 'react';
import NativeSelect from '../../components/ui/NativeSelect';
import { STRINGS } from '../../strings';
import GoButton from './GoButton';
import PracticeRow from './PracticeRow';

interface Props {
  /** The topics a quiz may be on, in syllabus order, with their names. */
  topics: readonly { key: string; name: string }[];
  /** The topic chosen as the row opens. */
  initial: string;
  /** Starts a quiz on the topic at once. */
  start: (topic: string) => void;
  /** The quiz's own screen, to adjust it first. */
  adjust: (topic: string) => void;
}

// A quiz in one tap: a topic chosen already, and a start; more on the quiz's own screen.
export default function QuizCard({ topics, initial, start, adjust }: Props) {
  const id = useId();
  const [topic, setTopic] = useState(initial);
  const hint = (
    <>
      {STRINGS.practiceQuizHint}{' '}
      <button type="button" className="plan-link" onClick={() => adjust(topic)}>
        {STRINGS.simQuizAdjust}
      </button>
    </>
  );
  return (
    <PracticeRow icon="play" title={STRINGS.simQuiz} hint={hint}>
      <div className="practice-pick">
        <label htmlFor={id} className="visually-hidden">
          {STRINGS.simQuizTopic}
        </label>
        <NativeSelect id={id} value={topic} onChange={(e) => setTopic(e.target.value)}>
          {topics.map((t) => (
            <option key={t.key} value={t.key}>
              {t.name}
            </option>
          ))}
        </NativeSelect>
        <GoButton label={STRINGS.simStart} onClick={() => start(topic)} />
      </div>
    </PracticeRow>
  );
}
