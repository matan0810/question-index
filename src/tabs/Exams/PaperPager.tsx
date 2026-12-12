import Icon from '../../components/ui/Icon';
import { STRINGS } from '../../strings';
import type { ExamNeighbours } from '../../utils/examPaper';
import { examName } from '../../utils/sessions';

interface Props extends ExamNeighbours {
  onOpen: (code: string) => void;
  /** Two labelled buttons above the title, or two cards that name their exams at the paper's end. */
  compact: boolean;
}

// The previous and the next exam. Each side keeps its place when the other is missing, so a
// button never jumps under the finger.
export default function PaperPager({ prev, next, onOpen, compact }: Props) {
  if (!prev && !next) return null;
  const sides = [
    { exam: prev, label: STRINGS.examsPrev, short: STRINGS.examsPrevShort, side: 'prev' },
    { exam: next, label: STRINGS.examsNext, short: STRINGS.examsNextShort, side: 'next' },
  ] as const;
  if (compact)
    return (
      // One landmark: the buttons above the title; the cards at the paper's end repeat them.
      <nav className="paper-pager is-compact" aria-label={STRINGS.examsPager}>
        {sides.map(({ exam, short, side }) => (
          <button
            key={side}
            type="button"
            className={`paper-pager-${side}`}
            disabled={!exam}
            onClick={() => exam && onOpen(exam.code)}
            aria-label={exam ? `${short}: ${examName(exam)}` : undefined}
            title={exam ? examName(exam) : undefined}
          >
            {side === 'prev' && <Icon name="chevronStart" size={16} />}
            {short}
            {side === 'next' && <Icon name="chevronEnd" size={16} />}
          </button>
        ))}
      </nav>
    );
  return (
    <div className="paper-pager">
      {sides.map(({ exam, label, side }) =>
        exam ? (
          <button
            key={side}
            type="button"
            className={`paper-pager-${side}`}
            onClick={() => onOpen(exam.code)}
          >
            {side === 'prev' && <Icon name="chevronStart" size={16} />}
            <span>
              <small>{label}</small>
              {examName(exam)}
            </span>
            {side === 'next' && <Icon name="chevronEnd" size={16} />}
          </button>
        ) : (
          <span key={side} className={`paper-pager-${side}`} aria-hidden="true" />
        ),
      )}
    </div>
  );
}
