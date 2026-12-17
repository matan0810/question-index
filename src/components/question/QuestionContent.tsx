import { useMemo, useState } from 'react';
import type { FullQuestion } from '../../courses/types';
import { type PartFocus, focusedParts, questionLayout, questionTopics } from '../../utils/parts';
import { questionTypes } from '../../utils/questions';
import { wordingLayout } from '../../utils/wording';
import { STRINGS } from '../../strings';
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
  /** What the list is filtered by: the parts it singles out stand out. */
  focus?: PartFocus | null;
}

// A question's tags and text, wherever it is shown: the head names every topic the question
// is counted under, so a filter by any of them shows why the question is there.
export default function QuestionContent(props: Props) {
  const { questionKey, question: q, study, cover, focus = null, ...links } = props;
  const [full, setFull] = useState(false);
  const layout = useMemo(() => questionLayout(q.summary, q.subparts ?? []), [q]);
  const worded = useMemo(
    () => (q.wording ? wordingLayout(q.wording, q.subparts ?? []) : null),
    [q],
  );
  const { topics, parts, secondary } = questionTopics(layout, q.topic, q.topics);
  const focused = focus && q.subparts ? focusedParts(q.subparts, focus) : null;
  const body = <QuestionBody layout={full && worded ? worded : layout} focused={focused} />;
  return (
    <>
      <QuestionTags
        questionKey={questionKey}
        topics={topics}
        parts={parts}
        secondary={secondary}
        types={questionTypes(q)}
        closed={q.closed ?? null}
        study={study}
        {...links}
      />
      {cover ? <CoveredText onShow={cover.onShow}>{body}</CoveredText> : body}
      {worded && !cover && (
        <button
          type="button"
          className="question-wording-toggle print-hide"
          aria-pressed={full}
          onClick={() => setFull((on) => !on)}
        >
          {full ? STRINGS.wordingShort : STRINGS.wordingFull}
        </button>
      )}
    </>
  );
}
