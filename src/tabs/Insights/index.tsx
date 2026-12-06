import type { Chapter, Exam, QuestionType, Trap } from '../../courses/types';
import { COVERAGE_MIN_TOPICS, useInsights } from '../../hooks/useInsights';
import type { LabelKey } from '../../hooks/useLabels';
import { useMemo } from 'react';
import { STRINGS, yearSpanText } from '../../strings';
import { coverageBacktest } from '../../utils/backtest';
import { studyStanding } from '../../utils/insights';
import AskCard from './AskCard';
import BaseLine from './BaseLine';
import ChangesCard from './ChangesCard';
import ChangesUnavailable from './ChangesUnavailable';
import CoverageCard from './CoverageCard';
import RecurringCard from './RecurringCard';
import StudyStanding from './StudyStanding';
import TopTopicsCard from './TopTopicsCard';

interface Props {
  exams: readonly Exam[];
  /** Every exam of the course, whatever the header's filters: the past to test against. */
  courseExams: readonly Exam[];
  topicHe: Readonly<Record<string, string>>;
  chapters: readonly Chapter[];
  questionTypes: Readonly<Record<string, QuestionType>>;
  isExcluded: (topic: string) => boolean;
  /** Where the course's trends start (CourseData.RECENT_FROM_YEAR). */
  recentFrom?: number;
  traps: readonly Trap[];
  /** Shows every year, when the years chosen are too few to compare and every year is not. */
  widenYears: (() => void) | null;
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

// The usual answer to "how many topics": the one the coverage curve marks first.
const PAST_TOPICS = 10;

// A period's years as the Questions tab's year filter takes them.
const yearsOf = (exams: readonly Exam[]) => [...new Set(exams.map((e) => e.year))].join(',');

const span = (exams: readonly Exam[]) => {
  const years = exams.map((e) => e.year);
  return yearSpanText(Math.min(...years), Math.max(...years));
};

export default function Insights(props: Props) {
  const { exams, topicHe, chapters, questionTypes, isExcluded, recentFrom, traps, goToTopic } =
    props;
  const { study } = props;

  const data = useInsights(exams, isExcluded, recentFrom);
  const past = useMemo(
    () => coverageBacktest(props.courseExams, isExcluded, PAST_TOPICS),
    [props.courseExams, isExcluded],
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
                props.goToQuestions({ type, year: period ? yearsOf(periods[period]) : '' });
              }}
            />
          )}
          {data.curve.length >= COVERAGE_MIN_TOPICS && (
            <CoverageCard
              steps={data.curve}
              openTopics={(topics) => props.goToQuestions({ topic: topics.join(',') })}
              past={past}
            />
          )}
        </div>
      )}
      {periods.from === null ? (
        recentFrom !== undefined && (
          <ChangesUnavailable from={recentFrom} widen={props.widenYears} />
        )
      ) : (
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
