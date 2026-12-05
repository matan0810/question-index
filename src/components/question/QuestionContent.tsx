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

// A question's tags and text, wherever it is shown: the head names every topic the question
// is counted under, so a filter by any of them shows why the question is there.
export default function QuestionContent({ questionKey, question: q, study, ...links }: Props) {
  const { topic } = q;
  const layout = useMemo(() => questionLayout(q.summary, q.subparts ?? []), [q]);
  const { topics, perPart, secondary } = questionTopics(layout, topic, q.topics);
  return (
    <>
      <QuestionTags
        questionKey={questionKey}
        topics={topics}
        secondary={secondary}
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
