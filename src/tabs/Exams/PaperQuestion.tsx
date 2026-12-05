import type { CSSProperties } from 'react';
import FamilyLink from '../../components/question/FamilyLink';
import MathText from '../../components/question/MathText';
import QuestionSummary from '../../components/question/QuestionSummary';
import StudyButtons, { type StudyMarks } from '../../components/question/StudyButtons';
import Icon from '../../components/ui/Icon';
import type { Exam, Question } from '../../courses/types';
import { STRINGS, pointsText } from '../../strings';
import { progressKey } from '../../utils/insights';
import { questionDisplayNumber } from '../../utils/questions';

export interface PaperContext {
  topicName: (topic: string) => string;
  typeName: (type: string) => string;
  chapterColor: (chapter: string) => string;
  isExcluded: (topic: string) => boolean;
  goToTopic: (topic: string) => void;
  goToType: (type: string) => void;
  /** Present in study mode only. */
  study: StudyMarks | null;
}

interface Props extends PaperContext {
  exam: Exam;
  question: Question;
}

// One question as it stood on the paper: its topic and type, its text and subparts, and in
// study mode the student's marks.
export default function PaperQuestion({ exam, question: q, ...ctx }: Props) {
  if (q.missing)
    return (
      <li className="paper-question is-missing">
        <span className="paper-number">{questionDisplayNumber(q)}</span>
        <p>{STRINGS.examsMissing}</p>
      </li>
    );

  const key = progressKey(exam, q);
  const { study } = ctx;
  const done = study?.isDone(key) ?? false;
  const excluded = ctx.isExcluded(q.topic);
  const labels = study
    ? [
        study.hasLabel(key, 'hard') && { kind: 'hard', text: STRINGS.studyHard },
        study.hasLabel(key, 'later') && { kind: 'later', text: STRINGS.studyLater },
      ].filter((l) => l !== false)
    : [];

  return (
    <li
      className={`paper-question${done ? ' is-done' : ''}${excluded ? ' is-excluded' : ''}`}
      style={{ '--c': ctx.chapterColor(q.chapter) } as CSSProperties}
    >
      <span className="paper-number ink-c">
        {done ? <Icon name="check" size={16} /> : questionDisplayNumber(q)}
      </span>
      <div className="paper-body">
        <p className="paper-tags">
          <button
            type="button"
            className="paper-topic ink-c"
            onClick={() => ctx.goToTopic(q.topic)}
          >
            {ctx.topicName(q.topic)}
          </button>
          {excluded && <small className="paper-excluded">{STRINGS.examsExcluded}</small>}
          {q.type && (
            <button type="button" className="paper-type" onClick={() => ctx.goToType(q.type)}>
              {ctx.typeName(q.type)}
            </button>
          )}
          <FamilyLink questionKey={key} />
          {labels.map((l) => (
            <small key={l.kind} className={`paper-label is-${l.kind}`}>
              {l.text}
            </small>
          ))}
        </p>
        <div className="paper-text">
          <QuestionSummary summary={q.summary} />
        </div>
        {q.subparts && q.subparts.length > 0 && (
          <ol className="paper-subparts">
            {q.subparts.map((sp) => (
              <li key={sp.id}>
                <b>{sp.id}.</b>
                <span>{sp.summary && <MathText>{sp.summary}</MathText>}</span>
                {sp.topic && sp.topic !== q.topic && (
                  <button type="button" onClick={() => sp.topic && ctx.goToTopic(sp.topic)}>
                    {ctx.topicName(sp.topic)}
                  </button>
                )}
              </li>
            ))}
          </ol>
        )}
      </div>
      <div className="paper-side">
        {q.points !== undefined && <span className="paper-points">{pointsText(q.points)}</span>}
        {study && <StudyButtons questionKey={key} {...study} />}
      </div>
    </li>
  );
}
