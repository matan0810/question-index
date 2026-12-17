import { useMemo } from 'react';
import type { Chapter, Exam, ExamFormat, QuestionType } from '../../courses/types';
import { STRINGS } from '../../strings';
import { topicChapters } from '../../utils/insights';
import { chapterShares, topicRanking, typeRanking } from '../../utils/overview';
import ChapterCard from './ChapterCard';
import type { ExamFormatChoice } from '../../hooks/useExamFormat';
import ExamFormatCard from './ExamFormatCard';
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
  /** The exam's format, shown on top. */
  format: ExamFormat;
  /** Where the format depends on the lecturer: who sets the student's exam. */
  formatChoice?: ExamFormatChoice;
  /** The course's id, as in its address. */
  courseId: string;
}

// The course itself, the same for every student: what its exam looks like, the topics it asks
// most, and the split by chapter and by question type. What is the student's own is in Practice.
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
      <ExamFormatCard
        chapters={chapters}
        format={props.format}
        choice={props.formatChoice}
        course={props.courseId}
      />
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
