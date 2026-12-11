import { useId, useState } from 'react';
import NativeSelect from '../../components/ui/NativeSelect';
import { STRINGS } from '../../strings';

interface Props {
  /** The topics with questions to practise, in syllabus order. */
  topics: readonly string[];
  name: (topic: string) => string;
  open: (topic: string) => void;
}

// Any topic, the student's choice: its ladder, as the plan would give it.
export default function TopicPick({ topics, name, open }: Props) {
  const id = useId();
  const [topic, setTopic] = useState(topics[0] ?? '');
  if (!topics.length) return null;
  return (
    <div className="practice-pick">
      <label htmlFor={id} className="visually-hidden">
        {STRINGS.practiceTopic}
      </label>
      <NativeSelect id={id} value={topic} onChange={(e) => setTopic(e.target.value)}>
        {topics.map((t) => (
          <option key={t} value={t}>
            {name(t)}
          </option>
        ))}
      </NativeSelect>
      <button type="button" className="pill-button" onClick={() => open(topic)}>
        {STRINGS.practiceGo}
      </button>
    </div>
  );
}
