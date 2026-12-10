import { useMemo, type ReactNode } from 'react';
import QuestionBody from '../../../components/question/QuestionBody';
import type { FullQuestion } from '../../../courses/types';
import { pointsText } from '../../../strings';
import { questionLayout } from '../../../utils/parts';

interface Props {
  number: number;
  question: FullQuestion;
  points: number;
  /** What sits under the text: nothing during the exam, the check after it. */
  children?: ReactNode;
}

const noLinks = { topicName: () => '', isExcluded: () => false, goToTopic: () => undefined };

// A question as the exam sets it: its number, its text and its points, and nothing that hints
// at how to solve it.
export default function SimQuestion({ number, question, points, children }: Props) {
  const layout = useMemo(
    () => questionLayout(question.summary, question.subparts ?? []),
    [question],
  );
  return (
    <li className="paper-question sim-question">
      <span className="paper-number">{number}</span>
      <div className="paper-body">
        <QuestionBody layout={layout} topic={question.topic} perPart={false} bare {...noLinks} />
        {children}
      </div>
      <div className="paper-side">
        <span className="paper-points">{pointsText(Math.round(points * 10) / 10)}</span>
      </div>
    </li>
  );
}
