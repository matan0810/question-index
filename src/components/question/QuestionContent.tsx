import { useMemo } from 'react';
import type { FullQuestion } from '../../courses/types';
import { questionLayout, questionTopics } from '../../utils/parts';
import QuestionBody from './QuestionBody';
import QuestionTags, { type QuestionLinks } from './QuestionTags';
import type { StudyMarks } from './StudyMenu';

interface Props extends QuestionLinks {
  questionKey: string;
  question: FullQuestion;
  study: Pick<StudyMarks, 'hasLabel'> | null;
}

// A question's tags and text, wherever it is shown: the topics in the head are the ones its
// parts name, so a part is never left to guess which topic it is about.
export default function QuestionContent({ questionKey, question: q, study, ...links }: Props) {
  const { topic } = q;
  const layout = useMemo(() => questionLayout(q.summary, q.subparts ?? []), [q]);
  const { topics, perPart } = questionTopics(layout, topic);
  return (
    <>
      <QuestionTags
        questionKey={questionKey}
        topics={topics}
        type={q.type}
        study={study}
        {...links}
      />
      <QuestionBody
        layout={layout}
        topic={topic}
        perPart={perPart}
        topicName={links.topicName}
        isExcluded={links.isExcluded}
        goToTopic={links.goToTopic}
      />
    </>
  );
}
