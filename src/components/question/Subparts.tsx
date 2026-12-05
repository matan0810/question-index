import MathText from './MathText';
import type { Subpart } from '../../courses/types';

interface Props {
  subparts: readonly Subpart[];
  /** The question's own topic: a subpart shows its topic only when it differs. */
  topic: string;
  topicName: (topic: string) => string;
  goToTopic: (topic: string) => void;
}

// A question's subparts, each with its text and, when it has one of its own, its topic.
export default function Subparts({ subparts, topic, topicName, goToTopic }: Props) {
  if (!subparts.length) return null;
  return (
    <ol className="question-subparts">
      {subparts.map((sp) => (
        <li key={sp.id}>
          <b>{sp.id}.</b>
          <span>{sp.summary && <MathText>{sp.summary}</MathText>}</span>
          {sp.topic && sp.topic !== topic && (
            <button type="button" onClick={() => sp.topic && goToTopic(sp.topic)}>
              {topicName(sp.topic)}
            </button>
          )}
        </li>
      ))}
    </ol>
  );
}
