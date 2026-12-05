import { useMemo, useState } from 'react';
import type { Chapter, Exam } from '../../courses/types';
import InsightCard from '../../components/ui/InsightCard';
import { PHONE_QUERY, useMediaQuery } from '../../hooks/useMediaQuery';
import { STRINGS, heatTrendNote } from '../../strings';
import { heatColumns, heatGrid, heatMax } from '../../utils/heatmap';
import { splitPeriods } from '../../utils/insights';
import HeatBlock from './HeatBlock';
import HeatHead from './HeatHead';
import HeatLegend from './HeatLegend';

export interface HeatmapProps {
  exams: readonly Exam[];
  chapters: readonly Chapter[];
  topicHe: Readonly<Record<string, string>>;
  isExcluded: (topic: string) => boolean;
  /** Where the course's trends start (CourseData.RECENT_FROM_YEAR). */
  recentFrom?: number;
  /** Opens the Questions tab on these filters, by address key. */
  goToQuestions: (values: Readonly<Record<string, string>>) => void;
}

// Topics down, years across. On a phone the newest years sit by the names and the rest
// scroll; on a wide screen the years run from the names, oldest first, as on a timeline.
export default function Heatmap(props: HeatmapProps) {
  const { exams, chapters, topicHe, isExcluded, recentFrom } = props;
  const phone = useMediaQuery(PHONE_QUERY);
  const [openChapters, setOpenChapters] = useState<ReadonlySet<string>>(
    () => new Set(chapters.slice(0, 1).map((c) => c.key)),
  );
  const [openYears, setOpenYears] = useState<ReadonlySet<number>>(new Set());
  const toggle = <T,>(set: ReadonlySet<T>, v: T) => {
    const next = new Set(set);
    if (!next.delete(v)) next.add(v);
    return next;
  };

  const columns = useMemo(() => {
    const all = heatColumns(exams, openYears);
    return phone ? all.reverse() : all;
  }, [exams, openYears, phone]);
  const blocks = useMemo(
    () => heatGrid({ exams, chapters, topicHe, isExcluded, recentFrom }, columns),
    [exams, chapters, topicHe, isExcluded, recentFrom, columns],
  );
  const max = heatMax(blocks);
  const latest = Math.max(...exams.map((e) => e.year));
  const periods = splitPeriods(exams, recentFrom);
  const hasTrends = periods.from !== null;

  if (!exams.length) return <div className="empty-state">{STRINGS.noData}</div>;
  return (
    <InsightCard
      icon="heatmap"
      tone="var(--course)"
      title={STRINGS.heatTitle}
      info={STRINGS.infoHeat}
      sub={STRINGS.heatSub}
    >
      <HeatLegend />
      <div className="heat-scroll">
        <table className="heat">
          <HeatHead
            columns={columns}
            latest={latest}
            trendColumn={hasTrends && !phone}
            toggleYear={(y) => setOpenYears((s) => toggle(s, y))}
          />
          {blocks.map((block) => (
            <HeatBlock
              key={block.key}
              block={block}
              columns={columns}
              max={max}
              open={!block.chapter || openChapters.has(block.key)}
              toggle={() => setOpenChapters((s) => toggle(s, block.key))}
              topicHe={topicHe}
              compact={phone}
              trendColumn={hasTrends && !phone}
              periods={{ recent: periods.recent.length, earlier: periods.earlier.length }}
              goToQuestions={props.goToQuestions}
            />
          ))}
        </table>
      </div>
      {phone && columns.length > 4 && <p className="heat-hint">{STRINGS.heatScroll}</p>}
      {hasTrends && periods.from !== null && (
        <p className="heat-note">{heatTrendNote(periods.from)}</p>
      )}
    </InsightCard>
  );
}
