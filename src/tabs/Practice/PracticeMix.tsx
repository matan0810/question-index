import { useId, useMemo, useState } from 'react';
import { STRINGS, mixGo, mixMore } from '../../strings';
import { MIX_MARKS, markCounts, mixQuestions, type MixMark, type MixMarks } from '../../utils/mix';
import type { StudyPlanState } from '../../hooks/studyPlanState';

export interface PracticeMixProps {
  /** The topics with questions to practise, in syllabus order. */
  topics: readonly string[];
  plan: StudyPlanState;
  marks: MixMarks;
  /** Opens the session on these topics and marks. */
  open: (topics: readonly string[], marks: readonly MixMark[]) => void;
}

const FOLDED = 10;

const MARK_LABEL: Record<MixMark, string> = {
  undone: STRINGS.mixUndone,
  done: STRINGS.mixDone,
  hard: STRINGS.mixHard,
  later: STRINGS.mixLater,
};

// Practice by choice: any topics, and which of their questions by the student's own marks;
// the button says how many that makes before anything starts.
export default function PracticeMix({ topics, plan, marks, open }: PracticeMixProps) {
  const id = useId();
  const [chosen, setChosen] = useState<readonly string[]>([]);
  const [more, setMore] = useState(false);
  const [taken, setTaken] = useState<readonly MixMark[]>(['undone']);
  const inOrder = useMemo(() => topics.filter((t) => chosen.includes(t)), [topics, chosen]);
  const questions = mixQuestions(inOrder, plan.pool, taken, marks);
  // The counts beside the marks are of the topics chosen (every topic while none is).
  const counts = markCounts(
    mixQuestions(inOrder.length ? inOrder : topics, plan.pool, [], marks),
    marks,
  );
  // Long syllabi fold to the first topics; a chosen topic stays in view.
  const shown = more ? topics : topics.filter((t, i) => i < FOLDED || chosen.includes(t));
  const toggle = <T,>(list: readonly T[], v: T) =>
    list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
  return (
    <div className="practice-mix">
      <div className="mix-head">
        <span id={`${id}-t`}>{STRINGS.mixTopics}</span>
        <button
          type="button"
          className="text-button"
          onClick={() => setChosen(chosen.length === topics.length ? [] : topics)}
        >
          {chosen.length === topics.length ? STRINGS.mixClear : STRINGS.mixAll}
        </button>
      </div>
      <div className="mix-chips" role="group" aria-labelledby={`${id}-t`}>
        {shown.map((t) => (
          <button
            key={t}
            type="button"
            className="mix-chip"
            aria-pressed={chosen.includes(t)}
            onClick={() => setChosen(toggle(chosen, t))}
          >
            {plan.topic(t).name}
            <small>{plan.pool(t).length}</small>
          </button>
        ))}
      </div>
      {topics.length > FOLDED && (
        <button type="button" className="text-button mix-more" onClick={() => setMore(!more)}>
          {more ? STRINGS.mixLess : mixMore(topics.length - FOLDED)}
        </button>
      )}
      <div className="mix-head">
        <span id={`${id}-m`}>{STRINGS.mixInclude}</span>
        <small>{STRINGS.mixSeveral}</small>
      </div>
      <div className="mix-chips" role="group" aria-labelledby={`${id}-m`}>
        {MIX_MARKS.map((m) => (
          <button
            key={m}
            type="button"
            className="mix-chip"
            aria-pressed={taken.includes(m)}
            onClick={() => setTaken(toggle(taken, m))}
          >
            {MARK_LABEL[m]}
            <small>{counts[m]}</small>
          </button>
        ))}
      </div>
      <button
        type="button"
        className="mix-go"
        disabled={!questions.length}
        onClick={() => open(inOrder, taken)}
      >
        {inOrder.length ? mixGo(questions.length) : STRINGS.mixGoNone}
      </button>
    </div>
  );
}
