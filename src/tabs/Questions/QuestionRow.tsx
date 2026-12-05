import type { CSSProperties } from 'react';
import QuestionSummary from '../../components/question/QuestionSummary';
import QuestionTags, { type QuestionLinks } from '../../components/question/QuestionTags';
import StudyButtons, { type StudyMarks } from '../../components/question/StudyButtons';
import Subparts from '../../components/question/Subparts';
import Icon from '../../components/ui/Icon';
import type { Found } from '../../utils/questionSearch';
import { STRINGS, examTitle, pointsText, questionNumber, sessionName } from '../../strings';
import { questionDisplayNumber } from '../../utils/questions';
import { examSemesterLabel } from '../../utils/sessions';

interface Props extends QuestionLinks {
  found: Found;
  color: string;
  goToExam: (code: string) => void;
  study: StudyMarks | null;
}

// A question found: where it comes from (which opens its exam), its tags, text and subparts.
export default function QuestionRow({ found, color, goToExam, study, ...links }: Props) {
  const { exam, question: q, key } = found;
  const done = study?.isDone(key) ?? false;
  const number = questionDisplayNumber(q);
  const source = [
    examTitle(exam.year, sessionName(exam.moed), examSemesterLabel(exam)),
    questionNumber(number),
  ].join(' · ');
  return (
    <li
      className={`question-row${done ? ' is-done' : ''}`}
      style={{ '--c': color } as CSSProperties}
    >
      <span className="question-row-number ink-c" aria-hidden="true">
        {done ? <Icon name="check" size={16} /> : number}
      </span>
      <div className="question-row-body">
        <p className="question-source">
          <button
            type="button"
            title={STRINGS.questionsOpenExam}
            onClick={() => goToExam(exam.code)}
          >
            <Icon name="document" size={14} />
            {source}
          </button>
          {q.points !== undefined && (
            <span className="question-source-points"> · {pointsText(q.points)}</span>
          )}
        </p>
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
      <div className="question-row-side">
        {q.points !== undefined && <span className="paper-points">{pointsText(q.points)}</span>}
        {study && <StudyButtons questionKey={key} {...study} />}
      </div>
    </li>
  );
}
