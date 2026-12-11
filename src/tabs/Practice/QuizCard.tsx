import { useId, useState } from 'react';
import NativeSelect from '../../components/ui/NativeSelect';
import { STRINGS } from '../../strings';

interface Props {
  /** The topics a quiz may be on, in syllabus order, with their names. */
  topics: readonly { key: string; name: string }[];
  /** The topic chosen as the card opens. */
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
  return (
    <section className="practice-card" aria-labelledby="practice-quiz">
      <h2 id="practice-quiz">{STRINGS.simQuiz}</h2>
      <p className="plan-text">{STRINGS.simQuizHint}</p>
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
        <button type="button" className="pill-button" onClick={() => start(topic)}>
          {STRINGS.simStart}
        </button>
      </div>
      <button type="button" className="plan-link practice-adjust" onClick={() => adjust(topic)}>
        {STRINGS.simQuizAdjust}
      </button>
    </section>
  );
}
