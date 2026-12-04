import { Fragment, useMemo, useState, type CSSProperties } from 'react';
import CardTitle from '../../components/ui/CardTitle';
import MathText from '../../components/question/MathText';
import type { Exam, Trap } from '../../courses/types';
import { STRINGS } from '../../strings';
import { orderFamilies } from '../../utils/families';
import { CARD_TOP_N } from './constants';
import InsightRow from './InsightRow';
import YearStrip from './YearStrip';

interface Props {
  traps: readonly Trap[];
  exams: readonly Exam[];
  accent: string;
  onOpenFamily: (id: string) => void;
}

// The families of recurring questions, the most frequent first; a row folds open to the
// method and a link to all the family's questions.
export default function RecurringCard({ traps, exams, accent, onOpenFamily }: Props) {
  const families = useMemo(() => orderFamilies(traps, exams), [traps, exams]);
  // One square per year of the exams in view, so every strip has the same scale.
  const span = useMemo(() => {
    const years = exams.map((e) => e.year);
    return years.length ? ([Math.min(...years), Math.max(...years)] as const) : null;
  }, [exams]);
  const [open, setOpen] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  if (!families.length) return null;
  const shown = showAll ? families : families.slice(0, CARD_TOP_N);

  return (
    <div className="ui-card">
      <CardTitle emoji="↻" title={STRINGS.recurringTitle} sub={STRINGS.recurringSub} />
      {shown.map(({ trap, examCount, questionCount, years }) => {
        const isOpen = open === trap.id;
        return (
          <Fragment key={trap.id}>
            <InsightRow
              onClick={() => setOpen(isOpen ? null : trap.id)}
              hoverBg={`color-mix(in srgb, ${accent} 6%, transparent)`}
              expanded={isOpen}
            >
              <span
                className="recurring-row"
                style={{ '--recurring-accent': accent } as CSSProperties}
              >
                <span className="recurring-count">
                  {questionCount ? examCount : '!'}
                  <small>{questionCount ? STRINGS.recurringExams : STRINGS.recurringPitfall}</small>
                </span>
                <span className="recurring-main">
                  <span className="topic-title">
                    <MathText>{trap.t}</MathText>
                  </span>
                  {questionCount > 0 && span && <YearStrip span={span} years={years} />}
                </span>
                <span className="recurring-chevron" aria-hidden="true">
                  {isOpen ? '▲' : '▼'}
                </span>
              </span>
            </InsightRow>
            {isOpen && (
              <div className="recurring-detail">
                <MathText>{trap.n}</MathText>
                {questionCount > 0 && (
                  <button
                    type="button"
                    className="recurring-open"
                    style={{ color: accent, borderColor: accent }}
                    onClick={() => onOpenFamily(trap.id)}
                  >
                    {STRINGS.recurringOpenAll} ({questionCount}) ←
                  </button>
                )}
              </div>
            )}
          </Fragment>
        );
      })}
      {families.length > CARD_TOP_N && (
        <button type="button" className="recurring-more" onClick={() => setShowAll(!showAll)}>
          {showAll
            ? STRINGS.recurringShowFewer
            : `${STRINGS.recurringShowAll} (${families.length})`}
        </button>
      )}
    </div>
  );
}
