import { useMemo } from 'react';
import type { Chapter, Exam, QuestionType, Trap } from '../../courses/types';
import type { LabelKey } from '../../hooks/useLabels';
import { STRINGS, yearSpanText } from '../../strings';
import {
  pointsCoverage,
  questionKeysByTopic,
  rareTopics,
  splitPeriods,
  studyStanding,
  TOP_TOPICS,
  topicChanges,
  topicChapters,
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
  /** Where the course's trends start (CourseData.RECENT_FROM_YEAR). */
  recentFrom?: number;
  traps: readonly Trap[];
  activeLecturer: string;
  goToTopic: (topic: string) => void;
  goToFamily: (id: string) => void;
  /** Opens the Questions tab on these filters, by address key. */
  goToQuestions: (values: Readonly<Record<string, string>>) => void;
  /** Present once the student has marked a question. */
  study: {
    isDone: (key: string) => boolean;
    hasLabel: (key: string, label: LabelKey) => boolean;
  } | null;
}

const span = (exams: readonly Exam[]) => {
  const years = exams.map((e) => e.year);
  return yearSpanText(Math.min(...years), Math.max(...years));
};

export default function Insights(props: Props) {
  const { exams, topicHe, chapters, questionTypes, isExcluded, recentFrom, traps, goToTopic } =
    props;
  const { study } = props;

  const data = useMemo(
    () => ({
      periods: splitPeriods(exams, recentFrom),
      top: topTopics(exams, isExcluded, TOP_TOPICS, recentFrom),
      ...topicChanges(exams, isExcluded, CHANGES, recentFrom),
      rare: rareTopics(exams, isExcluded)
        .slice(0, RARE)
        .map((t) => t.topic),
      curve: pointsCoverage(exams, isExcluded),
      mix: typeMix(exams, TYPES, recentFrom),
      chapterOf: topicChapters(exams),
      keys: questionKeysByTopic(exams),
    }),
    [exams, isExcluded, recentFrom],
  );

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
              open={(type, period) => {
                const of = period && periods[period];
                const inPeriod = of ? [...new Set(of.map((e) => e.year))].join(',') : '';
                props.goToQuestions({ type, year: inPeriod });
              }}
            />
          )}
          {data.curve.length >= COVERAGE_MIN_TOPICS && (
            <CoverageCard
              steps={data.curve}
              openTopics={(topics) => props.goToQuestions({ topic: topics.join(',') })}
            />
          )}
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
