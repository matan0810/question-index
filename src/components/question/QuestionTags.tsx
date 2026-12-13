import FamilyLink from './FamilyLink';
import type { StudyMarks } from './StudyMenu';
import { STRINGS } from '../../strings';

export interface QuestionLinks {
  topicName: (topic: string) => string;
  typeName: (type: string) => string;
  isExcluded: (topic: string) => boolean;
  goToTopic: (topic: string) => void;
  goToType: (type: string) => void;
}

interface Props extends QuestionLinks {
  questionKey: string;
  /** Every topic of the question, its own first (questionTopics). */
  topics: readonly string[];
  /** Topics it touches besides, named after the others and quieter. */
  secondary: readonly string[];
  type: string;
  /** Answered by choosing from a list, without a justification. */
  multipleChoice: boolean;
  study: Pick<StudyMarks, 'hasLabel'> | null;
}

// The line above a question's text: its topics (in its chapter's colour, set by the row) and
// type, each opening its questions; "multiple choice" when it was one; its family of
// recurring questions; the student's labels.
export default function QuestionTags({
  questionKey,
  topics,
  secondary,
  type,
  multipleChoice,
  study,
  ...links
}: Props) {
  const labels = study
    ? (['hard', 'later'] as const).filter((label) => study.hasLabel(questionKey, label))
    : [];
  return (
    <p className="question-tags">
      <span className="question-topics">
        {[...topics, ...secondary].map((topic, i) => (
          <span key={topic}>
            <button
              type="button"
              className={i < topics.length ? 'question-topic ink-c' : 'question-topic is-secondary'}
              onClick={() => links.goToTopic(topic)}
            >
              {links.topicName(topic)}
            </button>
            {links.isExcluded(topic) && (
              <small className="question-excluded">{STRINGS.examsExcluded}</small>
            )}
          </span>
        ))}
      </span>
      {type && (
        <button type="button" className="question-type" onClick={() => links.goToType(type)}>
          {links.typeName(type)}
        </button>
      )}
      {multipleChoice && <small className="question-format">{STRINGS.formatChoice}</small>}
      <FamilyLink questionKey={questionKey} />
      {labels.map((label) => (
        <small key={label} className={`question-label is-${label}`}>
          {label === 'hard' ? STRINGS.studyHard : STRINGS.studyLater}
        </small>
      ))}
    </p>
  );
}
