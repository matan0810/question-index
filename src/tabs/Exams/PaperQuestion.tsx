import type { CSSProperties } from 'react';
import QuestionSummary from '../../components/question/QuestionSummary';
import QuestionTags, { type QuestionLinks } from '../../components/question/QuestionTags';
import StudyButtons, { type StudyMarks } from '../../components/question/StudyButtons';
import Subparts from '../../components/question/Subparts';
import Icon from '../../components/ui/Icon';
import type { Exam, Question } from '../../courses/types';
import { STRINGS, pointsText } from '../../strings';
import { questionKey } from '../../utils/keys';
import { questionDisplayNumber } from '../../utils/questions';

export interface PaperContext extends QuestionLinks {
  chapterColor: (chapter: string) => string;
  /** Present in study mode only. */
  study: StudyMarks | null;
}

interface Props extends PaperContext {
  exam: Exam;
  question: Question;
}

// One question as it stood on the paper: its topic and type, its text and subparts, and in
// study mode the student's marks.
export default function PaperQuestion({ exam, question: q, chapterColor, study, ...links }: Props) {
  if (q.missing)
    return (
      <li className="paper-question is-missing">
        <span className="paper-number">{questionDisplayNumber(q)}</span>
        <p>{STRINGS.examsMissing}</p>
      </li>
    );

  const key = questionKey(exam, q);
  const done = study?.isDone(key) ?? false;
  const excluded = links.isExcluded(q.topic);
  return (
    <li
      className={`paper-question${done ? ' is-done' : ''}${excluded ? ' is-excluded' : ''}`}
      style={{ '--c': chapterColor(q.chapter) } as CSSProperties}
    >
      <span className="paper-number ink-c">
        {done ? <Icon name="check" size={16} /> : questionDisplayNumber(q)}
      </span>
      <div className="paper-body">
        <QuestionTags questionKey={key} topic={q.topic} type={q.type} study={study} {...links} />
        <div className="question-text">
          <QuestionSummary summary={q.summary} />
        </div>
        <Subparts
          subparts={q.subparts ?? []}
          topic={q.topic}
          topicName={links.topicName}
          goToTopic={links.goToTopic}
        />
      </div>
      <div className="paper-side">
        {q.points !== undefined && <span className="paper-points">{pointsText(q.points)}</span>}
        {study && <StudyButtons questionKey={key} {...study} />}
      </div>
    </li>
  );
}
