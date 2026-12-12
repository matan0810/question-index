import { useEffect, useRef, type ReactNode } from 'react';
import type { QuestionLinks } from '../../../components/question/QuestionTags';
import type { StudyMarks } from '../../../components/question/StudyMenu';
import Icon from '../../../components/ui/Icon';
import PlanTag from '../../../components/ui/PlanTag';
import { STRINGS, walkCount } from '../../../strings';
import { WALK_END, walkIndex, type WalkStep } from '../../../utils/planWalk';
import type { Found } from '../../../utils/questionSearch';
import QuestionRow from '../../Questions/QuestionRow';
import SessionEnd from './SessionEnd';
import SessionHead from './SessionHead';

export interface SessionProps extends QuestionLinks {
  kicker: string;
  /** The session's name; without one, each question's topic. */
  title: string | null;
  steps: readonly WalkStep<Found>[];
  /** The address's step: a question's key, or the end; an unknown key means the first. */
  at: string;
  go: (at: string) => void;
  /** The step shown, for a session that resumes where it stopped. */
  shown?: (key: string) => void;
  /** What the end offers beside going back. */
  end?: ReactNode;
  /** One more question of a topic, returning its key; null when it has none to give. */
  more?: (topic: string) => (() => string | null) | null;
  back: () => void;
  chapterColor: (chapter: string) => string;
  goToExam: (code: string) => void;
  study: StudyMarks;
}

// Every practice session, whatever its source: one question at a time with back and next, the
// same head, and the same end. Next moves only when asked, so a mark never skips a question.
export default function Session(props: SessionProps) {
  const { kicker, title, steps, at, go, shown, end, more, back, chapterColor, ...rest } = props;
  const { goToExam, study, ...links } = rest;
  const ref = useRef<HTMLElement>(null);
  const atEnd = at === WALK_END;
  const index = walkIndex(steps, at);
  const step = atEnd ? undefined : steps[index];
  const key = step?.found.key ?? '';
  useEffect(() => {
    if (key) shown?.(key);
  }, [key, shown]);
  useEffect(() => {
    ref.current?.scrollIntoView({ block: 'start' });
  }, [key, atEnd]);
  const head = (shownAt: number, name: ReactNode) => (
    <SessionHead
      kicker={kicker}
      title={name}
      at={shownAt}
      steps={steps.map((s) => ({ key: s.found.key, done: study.isDone(s.found.key) }))}
      go={go}
      back={back}
    />
  );
  const last = steps.at(-1);

  if (!step)
    return (
      <section className="questions-main walk" ref={ref}>
        {head(0, title)}
        <SessionEnd keys={steps.map((s) => s.found.key)} study={study}>
          {end}
        </SessionEnd>
        {last && (
          <nav className="walk-nav" aria-label={STRINGS.sessionEnd}>
            <button
              type="button"
              className="pill-button is-ghost"
              onClick={() => go(last.found.key)}
            >
              <Icon name="chevronStart" size={16} />
              {STRINGS.walkPrev}
            </button>
          </nav>
        )}
      </section>
    );

  const prev = steps[index - 1];
  const next = steps[index + 1];
  // At a topic's last question, the walk may give one more of it before going on.
  const addOne = step.lastOfTopic && !step.tag ? (more?.(step.topic) ?? null) : null;
  const nextLabel = !next
    ? STRINGS.walkDone
    : step.lastOfTopic && !next.tag
      ? STRINGS.walkNextTopic
      : STRINGS.walkNext;
  return (
    <section className="questions-main walk" ref={ref}>
      {head(
        index + 1,
        title ?? (
          <>
            {step.tag && <PlanTag tag={step.tag} />}
            {links.topicName(step.topic)}
          </>
        ),
      )}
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
      {addOne && (
        <button
          type="button"
          className="text-button practice-link walk-more"
          onClick={() => {
            const added = addOne();
            if (added) go(added);
          }}
        >
          <Icon name="plus" size={15} />
          {STRINGS.ladderMore}
        </button>
      )}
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
