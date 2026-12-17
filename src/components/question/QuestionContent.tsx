import { useMemo } from 'react';
import type { FullQuestion } from '../../courses/types';
import { questionLayout, questionTopics } from '../../utils/parts';
import { questionTypes } from '../../utils/questions';
import CoveredText, { type Cover } from './CoveredText';
import QuestionBody from './QuestionBody';
import QuestionTags, { type QuestionLinks } from './QuestionTags';
import type { StudyMarks } from './StudyMenu';

interface Props extends QuestionLinks {
  questionKey: string;
  question: FullQuestion;
  study: Pick<StudyMarks, 'hasLabel'> | null;
  /** Its exam is kept for a practice exam and the text is not shown yet. */
  cover: Cover | null;
}

// A question's tags and text, wherever it is shown: the head names every topic the question
// is counted under, so a filter by any of them shows why the question is there.
export default function QuestionContent(props: Props) {
  const { questionKey, question: q, study, cover, ...links } = props;
  const { topic } = q;
  const layout = useMemo(() => questionLayout(q.summary, q.subparts ?? []), [q]);
  const { topics, perPart, secondary } = questionTopics(layout, topic, q.topics);
  const body = (
    <QuestionBody
      layout={layout}
      topic={topic}
      perPart={perPart}
      topicName={links.topicName}
      isExcluded={links.isExcluded}
      goToTopic={links.goToTopic}
    />
  );
  return (
    <>
      <QuestionTags
        questionKey={questionKey}
        topics={topics}
        secondary={secondary}
        types={questionTypes(q)}
        closed={q.closed ?? null}
        study={study}
        {...links}
      />
      {cover ? <CoveredText onShow={cover.onShow}>{body}</CoveredText> : body}
    </>
  );
}
