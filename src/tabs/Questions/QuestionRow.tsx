import { useState, type CSSProperties } from 'react';
import QuestionContent from '../../components/question/QuestionContent';
import type { QuestionLinks } from '../../components/question/QuestionTags';
import StudyMenu, { type StudyMarks } from '../../components/question/StudyMenu';
import Icon from '../../components/ui/Icon';
import ReservedTag from '../../components/ui/ReservedTag';
import type { Found } from '../../utils/questionSearch';
import { STRINGS, examTitle, pointsText, questionNumber, sessionName } from '../../strings';
import { questionDisplayNumber } from '../../utils/questions';
import { examSemesterLabel } from '../../utils/sessions';

interface Props extends QuestionLinks {
  found: Found;
  color: string;
  goToExam: (code: string) => void;
  study: StudyMarks | null;
  /** Its exam is kept clean for a practice exam. */
  reserved: boolean;
  /** Whether a reserved question starts covered. */
  covering: boolean;
}

// A question found: where it comes from (which opens its exam), its tags, text and subparts.
export default function QuestionRow(props: Props) {
  const { found, color, goToExam, study, reserved, covering, ...links } = props;
  const { exam, question: q, key } = found;
  const done = study?.isDone(key) ?? false;
  // Shown until the list is left: a reserved question is covered again the next time.
  const [shown, setShown] = useState(false);
  const covered = reserved && covering && !shown;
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
      <div className="question-row-body">
        <p className="question-source">
          {done && (
            <span className="question-done" role="img" aria-label={STRINGS.studyDone}>
              <Icon name="check" size={12} />
            </span>
          )}
          <button
            type="button"
            title={STRINGS.questionsOpenExam}
            onClick={() => goToExam(exam.code)}
          >
            <Icon name="document" size={14} />
            {source}
          </button>
          {reserved && <ReservedTag />}
          {reserved && covering && shown && (
            <button type="button" className="covered-hide" onClick={() => setShown(false)}>
              <Icon name="lock" size={13} />
              {STRINGS.coveredHide}
            </button>
          )}
          {q.points !== undefined && (
            <span className="question-source-points"> · {pointsText(q.points)}</span>
          )}
        </p>
        <QuestionContent
          questionKey={key}
          question={q}
          study={study}
          cover={covered ? { onShow: () => setShown(true) } : null}
          {...links}
        />
      </div>
      <div className="question-row-side">
        {q.points !== undefined && <span className="paper-points">{pointsText(q.points)}</span>}
        {study && <StudyMenu questionKey={key} {...study} />}
      </div>
    </li>
  );
}
