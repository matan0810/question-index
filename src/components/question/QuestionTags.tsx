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
  type: string;
  study: Pick<StudyMarks, 'hasLabel'> | null;
}

// The line above a question's text: its topics (in its chapter's colour, set by the row) and
// type, each opening its questions; its family of recurring questions; the student's labels.
export default function QuestionTags({ questionKey, topics, type, study, ...links }: Props) {
  const labels = study
    ? (['hard', 'later'] as const).filter((label) => study.hasLabel(questionKey, label))
    : [];
  return (
    <p className="question-tags">
      <span className="question-topics">
        {topics.map((topic) => (
          <span key={topic}>
            <button
              type="button"
              className="question-topic ink-c"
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
      <FamilyLink questionKey={questionKey} />
      {labels.map((label) => (
        <small key={label} className={`question-label is-${label}`}>
          {label === 'hard' ? STRINGS.studyHard : STRINGS.studyLater}
        </small>
      ))}
    </p>
  );
}
