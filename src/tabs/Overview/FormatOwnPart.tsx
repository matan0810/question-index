import { useState } from 'react';
import type { ExamFormatChoice } from '../../hooks/useExamFormat';
import { STRINGS, formatPartName, pointsText } from '../../strings';
import { OWN_LIMITS, type OwnPart } from '../../utils/formatChoice';
import { partAsks } from '../../utils/ownFormatText';
import FormatPartAsks from './FormatPartAsks';
import FormatStepper from './FormatStepper';

interface Props {
  part: OwnPart;
  index: number;
  /** The most questions this part may have, with the other parts' counted. */
  maxQuestions: number;
  choice: ExamFormatChoice;
  change: (part: OwnPart) => void;
  /** Absent when it is the only part. */
  remove?: () => void;
}

// One part of the student's exam: its size and points, and in one line what it asks, which a
// tap opens to choose exactly.
export default function FormatOwnPart({
  part,
  index,
  maxQuestions,
  choice,
  change,
  remove,
}: Props) {
  const [open, setOpen] = useState(false);
  const asks = partAsks(part, choice.names);
  const set = (next: Partial<OwnPart>) => {
    const merged = { ...part, ...next };
    change({ ...merged, answer: Math.min(merged.answer, merged.questions) });
  };
  const { questions, points } = OWN_LIMITS;
  return (
    <section className="format-part" aria-label={formatPartName(index + 1, false)}>
      <header>
        <b>
          {formatPartName(index + 1, false)} <small>· {pointsText(part.points)}</small>
        </b>
        {remove && (
          <button type="button" className="format-link" onClick={remove}>
            {STRINGS.formatPartRemove}
          </button>
        )}
      </header>
      <FormatStepper
        label={STRINGS.formatPartQuestions}
        value={part.questions}
        min={questions.min}
        max={maxQuestions}
        change={(n) =>
          set({ questions: n, answer: part.answer === part.questions ? n : part.answer })
        }
      />
      <FormatStepper
        label={STRINGS.formatPartAnswer}
        value={part.answer}
        min={1}
        max={part.questions}
        change={(n) => set({ answer: n })}
      />
      <FormatStepper
        label={STRINGS.formatPartPoints}
        value={part.points}
        min={points.min}
        max={points.max}
        typed
        change={(n) => set({ points: n })}
      />
      <button
        type="button"
        className="format-what"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {asks.length ? asks.join(' · ') : STRINGS.formatPartAny}
        <small>{open ? STRINGS.formatPartClose : STRINGS.formatPartChange}</small>
      </button>
      {open && <FormatPartAsks part={part} choice={choice} change={change} />}
    </section>
  );
}
