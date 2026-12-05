import { useId, useMemo, useState } from 'react';
import Icon from '../../components/ui/Icon';
import MathText from '../../components/question/MathText';
import type { Exam, Trap } from '../../courses/types';
import { STRINGS, recurringOpenAll, recurringShowAll, recurringSub } from '../../strings';
import { orderFamilies } from '../../utils/families';
import InsightCard from '../../components/ui/InsightCard';
import YearStrip from './YearStrip';

const SHOWN = 5;

interface Props {
  traps: readonly Trap[];
  exams: readonly Exam[];
  onOpenFamily: (id: string) => void;
}

// The families of recurring questions, the most frequent first; the first is open, and a
// row opens to the method and a link to all the family's questions.
export default function RecurringCard({ traps, exams, onOpenFamily }: Props) {
  const families = useMemo(() => orderFamilies(traps, exams), [traps, exams]);
  const span = useMemo(() => {
    const years = exams.map((e) => e.year);
    return years.length ? ([Math.min(...years), Math.max(...years)] as const) : null;
  }, [exams]);
  const [open, setOpen] = useState<string | null | undefined>(undefined);
  const [showAll, setShowAll] = useState(false);
  const baseId = useId();
  if (!families.length || !span) return null;
  // Until the student folds or opens a row, the first family stands open as an example.
  const openId = open === undefined ? families[0]?.trap.id : open;
  const shown = showAll ? families : families.slice(0, SHOWN);

  return (
    <InsightCard
      icon="repeat"
      tone="var(--recurring)"
      title={STRINGS.recurringTitle}
      info={STRINGS.infoRecurring}
      sub={recurringSub(span[0])}
    >
      <ul className="recurring-list">
        {shown.map(({ trap, examCount, questionCount, years }) => {
          const isOpen = openId === trap.id;
          const detailId = `${baseId}-${trap.id}`;
          return (
            <li key={trap.id} className={isOpen ? 'recurring is-open' : 'recurring'}>
              <button
                type="button"
                className="recurring-row"
                aria-expanded={isOpen}
                aria-controls={detailId}
                onClick={() => setOpen(isOpen ? null : trap.id)}
              >
                <b className="recurring-count">{questionCount ? examCount : '!'}</b>
                <span className="recurring-name">
                  {!questionCount && <small>{STRINGS.recurringPitfall} · </small>}
                  <MathText>{trap.t}</MathText>
                </span>
                {questionCount > 0 ? <YearStrip span={span} years={years} /> : <span />}
                <Icon name="chevronDown" size={16} className="recurring-chevron" />
              </button>
              {isOpen && (
                <div className="recurring-detail" id={detailId}>
                  <MathText>{trap.n}</MathText>
                  {questionCount > 0 && (
                    <button
                      type="button"
                      className="recurring-open"
                      onClick={() => onOpenFamily(trap.id)}
                    >
                      {recurringOpenAll(questionCount)}
                      <Icon name="chevronEnd" size={14} />
                    </button>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {families.length > SHOWN && (
        <button type="button" className="recurring-more" onClick={() => setShowAll(!showAll)}>
          {showAll ? STRINGS.recurringShowFewer : recurringShowAll(families.length)}
        </button>
      )}
    </InsightCard>
  );
}
