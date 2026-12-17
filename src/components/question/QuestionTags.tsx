import FamilyLink from './FamilyLink';
import type { StudyMarks } from './StudyMenu';
import { FORMAT_NAME, STRINGS, partsLabel } from '../../strings';
import type { ClosedForm } from '../../courses/types';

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
  /** Each topic's parts, when its parts differ in topic: named beside the topic. */
  parts: ReadonlyMap<string, readonly string[]>;
  /** Topics it touches besides, named after the others and quieter. */
  secondary: readonly string[];
  /** Every type it asks, its first part's first (questionTypes). */
  types: readonly string[];
  /** Answered by choosing, without a justification: how; null when open. */
  closed: ClosedForm | null;
  study: Pick<StudyMarks, 'hasLabel'> | null;
}

// The line above a question's text: its topics (in its chapter's colour, set by the row) and
// types, each opening its questions; "אמריקאית" or "רב-ברירה" when it was one; its family of
// recurring questions; the student's labels.
export default function QuestionTags({
  questionKey,
  topics,
  parts,
  secondary,
  types,
  closed,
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
            {parts.get(topic) && (
              <small
                className="question-topic-parts"
                aria-label={partsLabel(parts.get(topic) ?? [])}
              >
                {(parts.get(topic) ?? []).join(', ')}
              </small>
            )}
            {links.isExcluded(topic) && (
              <small className="question-excluded">{STRINGS.examsExcluded}</small>
            )}
          </span>
        ))}
      </span>
      {types.map((type) => (
        <button
          key={type}
          type="button"
          className="question-type"
          onClick={() => links.goToType(type)}
        >
          {links.typeName(type)}
        </button>
      ))}
      {closed && <small className="question-format">{FORMAT_NAME[closed]}</small>}
      <FamilyLink questionKey={questionKey} />
      {labels.map((label) => (
        <small key={label} className={`question-label is-${label}`}>
          {label === 'hard' ? STRINGS.studyHard : STRINGS.studyLater}
        </small>
      ))}
    </p>
  );
}
