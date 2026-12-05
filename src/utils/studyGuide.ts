import type { Exam } from '../courses/types';
import { questionKeysByTopic, studyStanding, TOP_TOPICS, topTopics } from './insights';

/** How many topics the course page offers a student who has marked nothing yet. */
export const START_TOPICS = 3;

export interface StudyGuide {
  /** Before any mark: the topics to start from, the most asked first. */
  start: string[];
  /** Once something is marked: the first top topic neither practised nor marked hard. */
  next: string | null;
}

/**
 * What the course page points a student to: where to start, by topic rather than by exam,
 * and, for one who has started, what is next. The same top topics and rule as Insights.
 */
export function studyGuide(
  exams: readonly Exam[],
  isExcluded: (topic: string) => boolean,
  isDone: (key: string) => boolean,
  isHard: (key: string) => boolean,
  recentFrom?: number,
): StudyGuide {
  const top = topTopics(exams, isExcluded, TOP_TOPICS, recentFrom).map((t) => t.topic);
  const { next } = studyStanding(top, questionKeysByTopic(exams), isDone, isHard);
  return { start: top.slice(0, START_TOPICS), next };
}
