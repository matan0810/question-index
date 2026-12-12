import Icon from '../../components/ui/Icon';
import { STRINGS } from '../../strings';
import type { ExamNeighbours } from '../../utils/examPaper';
import { examName } from '../../utils/sessions';

interface Props extends ExamNeighbours {
  onOpen: (code: string) => void;
  /** Two small arrows by the title, or two cards that name their exams at the paper's end. */
  compact: boolean;
}

// The previous and the next exam. Each side keeps its place when the other is missing, so a
// button never jumps under the finger.
export default function PaperPager({ prev, next, onOpen, compact }: Props) {
  if (!prev && !next) return null;
  const sides = [
    { exam: prev, label: STRINGS.examsPrev, icon: 'chevronStart', side: 'prev' },
    { exam: next, label: STRINGS.examsNext, icon: 'chevronEnd', side: 'next' },
  ] as const;
  // One landmark: the arrows by the title; the cards at the paper's end repeat them.
  const Shell = compact ? 'nav' : 'div';
  return (
    <Shell
      className={compact ? 'paper-pager is-compact' : 'paper-pager'}
      aria-label={compact ? STRINGS.examsPager : undefined}
    >
      {sides.map(({ exam, label, icon, side }) =>
        exam ? (
          <button
            key={side}
            type="button"
            className={`paper-pager-${side}`}
            onClick={() => onOpen(exam.code)}
            aria-label={compact ? `${label}: ${examName(exam)}` : undefined}
            title={compact ? `${label}: ${examName(exam)}` : undefined}
          >
            {side === 'prev' && <Icon name={icon} size={compact ? 18 : 16} />}
            {!compact && (
              <span>
                <small>{label}</small>
                {examName(exam)}
              </span>
            )}
            {side === 'next' && <Icon name={icon} size={compact ? 18 : 16} />}
          </button>
        ) : (
          <span key={side} className={`paper-pager-${side}`} aria-hidden="true" />
        ),
      )}
    </Shell>
  );
}
