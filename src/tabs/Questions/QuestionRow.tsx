import { useQuestionWording } from '../../hooks/useQuestionWording';
import { useState, type CSSProperties } from 'react';
import QuestionContent from '../../components/question/QuestionContent';
import type { QuestionLinks } from '../../components/question/QuestionTags';
import CoverToggle from '../../components/question/CoverToggle';
import StudyMenu, { type StudyMarks } from '../../components/question/StudyMenu';
import Icon from '../../components/ui/Icon';
import ReservedTag from '../../components/ui/ReservedTag';
import type { PartFocus } from '../../utils/parts';
import type { Found } from '../../utils/questionSearch';
import { STRINGS, pointsText, questionNumber } from '../../strings';
import { questionDisplayNumber } from '../../utils/questions';
import { examName } from '../../utils/sessions';

interface Props extends QuestionLinks {
  found: Found;
  color: string;
  goToExam: (code: string) => void;
  study: StudyMarks | null;
  /** Its exam is kept clean for a practice exam. */
  reserved: boolean;
  /** Whether a reserved question starts covered. */
  covering: boolean;
  /** What the list is filtered by, so the parts it singles out stand out. */
  focus?: PartFocus | null;
}

// A question found: where it comes from (which opens its exam), its tags, text and subparts.
export default function QuestionRow(props: Props) {
  const { found, color, goToExam, study, reserved, covering, focus = null, ...links } = props;
  const { exam, question: q, key } = found;
  const wording = useQuestionWording(Boolean(q.wording));
  const done = study?.isDone(key) ?? false;
  // Shown until the list is left: a reserved question is covered again the next time.
  const [shown, setShown] = useState(false);
  const covered = reserved && covering && !shown;
  const number = questionDisplayNumber(q);
  const source = [examName(exam), questionNumber(number)].join(' · ');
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
          {q.points !== undefined && (
            <span className="question-source-points"> · {pointsText(q.points)}</span>
          )}
        </p>
        <QuestionContent
          questionKey={key}
          question={q}
          study={study}
          cover={covered ? { onShow: () => setShown(true) } : null}
          focus={focus}
          wording={wording}
          {...links}
        />
      </div>
      <div className="question-row-side">
        {q.points !== undefined && <span className="paper-points">{pointsText(q.points)}</span>}
        {reserved && covering && <CoverToggle covered={!shown} toggle={() => setShown(!shown)} />}
        {study && <StudyMenu questionKey={key} {...study} wording={wording} />}
      </div>
    </li>
  );
}
