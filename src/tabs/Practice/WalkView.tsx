import { useEffect, useRef } from 'react';
import type { QuestionLinks } from '../../components/question/QuestionTags';
import type { StudyMarks } from '../../components/question/StudyMenu';
import Icon from '../../components/ui/Icon';
import { STRINGS, walkCount } from '../../strings';
import { WALK_END, type WalkStep } from '../../utils/planWalk';
import type { Found } from '../../utils/questionSearch';
import FinishButton, { type FinishMark } from './FinishButton';
import PlanTag from '../../components/ui/PlanTag';
import QuestionRow from '../Questions/QuestionRow';

interface Props extends QuestionLinks {
  steps: readonly WalkStep<Found>[];
  index: number;
  /** The topic of the step shown, when it may be marked finished here. */
  finished: FinishMark | null;
  /** Shows another step, by its question's key, or the end. */
  go: (key: string) => void;
  /** The step shown, to resume from. */
  shown: (key: string) => void;
  toPlan: () => void;
  chapterColor: (chapter: string) => string;
  goToExam: (code: string) => void;
  study: StudyMarks;
}

// One of today's questions at a time: how far along, the topic, the question with its marks,
// and back and next. Next moves only when asked, so a mark never skips a question.
export default function WalkView(props: Props) {
  const { steps, index, finished, go, shown, toPlan, chapterColor, ...rest } = props;
  const { goToExam, study, ...links } = rest;
  const ref = useRef<HTMLElement>(null);
  const step = steps[index];
  const key = step?.found.key ?? '';
  useEffect(() => {
    if (!key) return;
    shown(key);
    ref.current?.scrollIntoView({ block: 'start' });
  }, [key, shown]);
  if (!step) return null;
  const prev = steps[index - 1];
  const next = steps[index + 1];
  const nextLabel = !next
    ? STRINGS.walkDone
    : step.lastOfTopic && !next.tag
      ? STRINGS.walkNextTopic
      : STRINGS.walkNext;
  return (
    <section className="questions-main walk" ref={ref}>
      <div className="walk-head">
        <span className="walk-count">{walkCount(index + 1, steps.length)}</span>
        <button type="button" className="text-button walk-back" onClick={toPlan}>
          {STRINGS.walkToPlan}
        </button>
      </div>
      <h2 className="questions-count walk-topic">
        {step.tag && <PlanTag tag={step.tag} />}
        {links.topicName(step.topic)}
      </h2>
      <ol className="questions-list">
        <QuestionRow
          key={key}
          found={step.found}
          color={chapterColor(step.found.question.chapter)}
          goToExam={goToExam}
          study={study}
          reserved={false}
          covering={false}
          {...links}
        />
      </ol>
      {finished && <FinishButton {...finished} />}
      <nav className="walk-nav" aria-label={walkCount(index + 1, steps.length)}>
        {prev && (
          <button type="button" className="pill-button is-ghost" onClick={() => go(prev.found.key)}>
            <Icon name="chevronStart" size={16} />
            {STRINGS.walkPrev}
          </button>
        )}
        <button
          type="button"
          className="pill-button walk-next"
          onClick={() => go(next ? next.found.key : WALK_END)}
        >
          {nextLabel}
          <Icon name="chevronEnd" size={16} />
        </button>
      </nav>
    </section>
  );
}
