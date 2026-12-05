import { useMemo } from 'react';
import type { CourseData, Exam } from '../courses/types';
import { topicChapters } from '../utils/insights';
import { studyGuide } from '../utils/studyGuide';

/** A topic the course page points to, ready to show and open. */
export interface TopicLink {
  key: string;
  name: string;
  /** Its chapter's colour. */
  color: string;
}

/** Where to start and what is next, as topics the course header can show. */
export function useStudyGuide(
  course: CourseData,
  exams: readonly Exam[],
  isDone: (key: string) => boolean,
  isHard: (key: string) => boolean,
) {
  const { CHAPTERS, TOPIC_HE, isExcluded, RECENT_FROM_YEAR } = course;
  return useMemo(() => {
    const chapterOf = topicChapters(exams);
    const link = (key: string): TopicLink => ({
      key,
      name: TOPIC_HE[key] ?? key,
      color: CHAPTERS.find((c) => c.key === chapterOf.get(key))?.color ?? 'var(--dark)',
    });
    const guide = studyGuide(exams, isExcluded, isDone, isHard, RECENT_FROM_YEAR);
    return { start: guide.start.map(link), next: guide.next === null ? null : link(guide.next) };
  }, [exams, CHAPTERS, TOPIC_HE, isExcluded, RECENT_FROM_YEAR, isDone, isHard]);
}
