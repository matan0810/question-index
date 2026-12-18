import { useQuestionWording } from '../../hooks/useQuestionWording';
import type { Cover } from '../../components/question/CoveredText';
import type { CSSProperties } from 'react';
import QuestionContent from '../../components/question/QuestionContent';
import type { QuestionLinks } from '../../components/question/QuestionTags';
import StudyMenu, { type StudyMarks } from '../../components/question/StudyMenu';
import Icon from '../../components/ui/Icon';
import type { Exam, Question } from '../../courses/types';
import { STRINGS, pointsText } from '../../strings';
import { questionKey } from '../../utils/keys';
import { questionDisplayNumber, questionInSyllabus } from '../../utils/questions';

export interface PaperContext extends QuestionLinks {
  chapterColor: (chapter: string) => string;
  /** Present in study mode only. */
  study: StudyMarks | null;
}

interface Props extends PaperContext {
  exam: Exam;
  question: Question;
  /** Kept for a practice exam and not shown yet: the paper's one way to show them all. */
  cover: Cover | null;
  /** The whole exam is shown in the paper's full wording. */
  fullAll: boolean;
}

// One question as it stood on the paper: its topic and type, its text and subparts, and in
// study mode the student's marks.
export default function PaperQuestion(props: Props) {
  const { exam, question: q, chapterColor, study, cover, fullAll, ...links } = props;
  const wording = useQuestionWording(!q.missing && Boolean(q.wording), fullAll);
  if (q.missing)
    return (
      <li className="paper-question is-missing">
        <span className="paper-number">{questionDisplayNumber(q)}</span>
        <p>{STRINGS.examsMissing}</p>
      </li>
    );

  const key = questionKey(exam, q);
  const done = study?.isDone(key) ?? false;
  const excluded = !questionInSyllabus(q, links.isExcluded);
  return (
    <li
      className={`paper-question${done ? ' is-done' : ''}${excluded ? ' is-excluded' : ''}`}
      style={{ '--c': chapterColor(q.chapter) } as CSSProperties}
    >
      <span className="paper-number ink-c">
        {done ? (
          <>
            <span className="print-hide">
              <Icon name="check" size={16} />
            </span>
            <span className="print-only">{questionDisplayNumber(q)}</span>
          </>
        ) : (
          questionDisplayNumber(q)
        )}
      </span>
      <div className="paper-body">
        <QuestionContent
          questionKey={key}
          question={q}
          study={study}
          cover={cover}
          wording={wording}
          {...links}
        />
      </div>
      <div className="paper-side">
        {q.points !== undefined && <span className="paper-points">{pointsText(q.points)}</span>}
        {study && <StudyMenu questionKey={key} {...study} wording={wording} />}
      </div>
    </li>
  );
}
