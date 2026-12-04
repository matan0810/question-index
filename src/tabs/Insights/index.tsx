import { useMemo } from 'react';
import type { Chapter, Exam, QuestionType, Trap } from '../../courses/types';
import type { LabelKey } from '../../hooks/useLabels';
import { STRINGS } from '../../strings';
import {
  pointsCoverage,
  questionKeysByTopic,
  rareTopics,
  splitPeriods,
  studyStanding,
  topicChapters,
  topicTrends,
  topTopics,
  typeMix,
} from '../../utils/insights';
import AskCard from './AskCard';
import BaseLine from './BaseLine';
import ChangesCard from './ChangesCard';
import CoverageCard from './CoverageCard';
import RecurringCard from './RecurringCard';
import StudyStanding from './StudyStanding';
import TopTopicsCard from './TopTopicsCard';

const TOP = 8;
const CHANGES = 6;
const RARE = 6;
const TYPES = 5;
// Below this many topics with points, a coverage curve says nothing.
const COVERAGE_MIN_TOPICS = 12;

interface Props {
  exams: readonly Exam[];
  topicHe: Readonly<Record<string, string>>;
  chapters: readonly Chapter[];
  questionTypes: Readonly<Record<string, QuestionType>>;
  isExcluded: (topic: string) => boolean;
  traps: readonly Trap[];
  activeLecturer: string;
  goToTopic: (topic: string) => void;
  goToFamily: (id: string) => void;
  /** Present in study mode only. */
  study: {
    isDone: (key: string) => boolean;
    hasLabel: (key: string, label: LabelKey) => boolean;
  } | null;
}

const span = (exams: readonly Exam[]) => {
  const years = exams.map((e) => e.year);
  const first = Math.min(...years);
  const last = Math.max(...years);
  return first === last ? String(first) : `${first}–${last}`;
};

export default function Insights(props: Props) {
  const { exams, topicHe, chapters, questionTypes, isExcluded, traps, goToTopic, study } = props;

  const data = useMemo(() => {
    const periods = splitPeriods(exams);
    const trends = [...topicTrends(exams, isExcluded).values()];
    const change = (t: (typeof trends)[number]) =>
      t.recent / periods.recent.length - t.earlier / Math.max(1, periods.earlier.length);
    return {
      periods,
      top: topTopics(exams, isExcluded, TOP),
      ups: trends
        .filter((t) => t.trend === 'up')
        .sort((a, b) => change(b) - change(a))
        .slice(0, CHANGES),
      downs: trends
        .filter((t) => t.trend === 'down')
        .sort((a, b) => change(a) - change(b))
        .slice(0, CHANGES),
      rare: rareTopics(exams, isExcluded)
        .slice(0, RARE)
        .map((t) => t.topic),
      curve: pointsCoverage(exams, isExcluded),
      mix: typeMix(exams, TYPES),
      chapterOf: topicChapters(exams),
      keys: questionKeysByTopic(exams),
    };
  }, [exams, isExcluded]);

  if (!exams.length || !data.top.length) return <div className="empty-state">{STRINGS.noData}</div>;

  const name = (topic: string) => topicHe[topic] ?? topic;
  const chapterColor = (chapter: string | undefined) =>
    chapters.find((c) => c.key === chapter)?.color ?? 'var(--dark)';
  const topicColor = (topic: string) => chapterColor(data.chapterOf.get(topic));
  const years = exams.map((e) => e.year);
  const { periods } = data;

  const standing =
    study &&
    studyStanding(
      data.top.map((t) => t.topic),
      data.keys,
      study.isDone,
      (key) => study.hasLabel(key, 'hard'),
    );

  return (
    <div className="insights">
      <BaseLine
        exams={exams.length}
        firstYear={Math.min(...years)}
        lastYear={Math.max(...years)}
        lecturer={props.activeLecturer}
      />
      {standing && (
        <StudyStanding
          practised={standing.practised.length}
          total={data.top.length}
          next={
            standing.next === null
              ? null
              : {
                  name: name(standing.next),
                  color: topicColor(standing.next),
                  onOpen: () => standing.next !== null && goToTopic(standing.next),
                }
          }
        />
      )}
      <TopTopicsCard
        topics={data.top}
        exams={exams.length}
        name={name}
        color={chapterColor}
        onOpen={goToTopic}
      />
      <RecurringCard traps={traps} exams={exams} onOpenFamily={props.goToFamily} />
      {(data.mix || data.curve.length >= COVERAGE_MIN_TOPICS) && (
        <div className="insight-pair">
          {data.mix && (
            <AskCard
              mix={data.mix}
              recentYears={span(periods.recent)}
              earlierYears={span(periods.earlier)}
              label={(type) => questionTypes[type]?.label ?? type}
            />
          )}
          {data.curve.length >= COVERAGE_MIN_TOPICS && <CoverageCard curve={data.curve} />}
        </div>
      )}
      {periods.from !== null && (
        <ChangesCard
          ups={data.ups}
          downs={data.downs}
          rare={data.rare}
          recentExams={periods.recent.length}
          earlierExams={periods.earlier.length}
          name={name}
          color={topicColor}
          onOpen={goToTopic}
        />
      )}
    </div>
  );
}
