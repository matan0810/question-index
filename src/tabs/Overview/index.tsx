import { useMemo } from 'react';
import StartHere, { type StartHereProps } from '../../components/layout/CourseHero/StartHere';
import type { Chapter, Exam, ExamFormat, QuestionType } from '../../courses/types';
import { STRINGS } from '../../strings';
import { topicChapters } from '../../utils/insights';
import { chapterShares, topicRanking, typeRanking } from '../../utils/overview';
import ChapterCard from './ChapterCard';
import ExamFormatCard from './ExamFormatCard';
import PlanCard, { type PlanCardProps } from './Plan';
import TopicRanking from './TopicRanking';
import TypeCard from './TypeCard';

export interface OverviewProps {
  exams: readonly Exam[];
  topicHe: Readonly<Record<string, string>>;
  chapters: readonly Chapter[];
  questionTypes: Readonly<Record<string, QuestionType>>;
  isExcluded: (topic: string) => boolean;
  goToTopic: (topic: string) => void;
  goToChapter: (chapter: string) => void;
  goToType: (type: string) => void;
  /** The latest exam's shape, shown on top. */
  format: ExamFormat;
  /** Where to start, shown here when the header has no room for it. */
  start: StartHereProps | null;
  plan: PlanCardProps;
}

// What the course asks most: its topics ranked, and the split by chapter and by question type.
export default function Overview(props: OverviewProps) {
  const { exams, chapters, isExcluded } = props;
  const topics = useMemo(() => topicRanking(exams), [exams]);
  const chapterOf = useMemo(() => topicChapters(exams), [exams]);
  const shares = useMemo(() => chapterShares(exams, chapters), [exams, chapters]);
  const types = useMemo(() => typeRanking(exams), [exams]);
  if (!exams.length) return <div className="empty-state">{STRINGS.noData}</div>;

  const colorOf = (topic: string) => chapters.find((c) => c.key === chapterOf.get(topic))?.color;
  return (
    <>
      {props.start && (
        <div className="overview-start">
          <StartHere {...props.start} />
        </div>
      )}
      <PlanCard {...props.plan} />
      <ExamFormatCard chapters={chapters} format={props.format} />
      <div className="overview">
        <TopicRanking
          topics={topics.filter((t) => !isExcluded(t.key))}
          excluded={topics.filter((t) => isExcluded(t.key))}
          examCount={exams.length}
          name={(t) => props.topicHe[t] ?? t}
          colorOf={colorOf}
          open={props.goToTopic}
        />
        <div className="overview-side">
          <ChapterCard shares={shares} open={props.goToChapter} />
          <TypeCard
            types={types}
            name={(t) => props.questionTypes[t]?.label ?? t}
            open={props.goToType}
          />
        </div>
      </div>
    </>
  );
}
