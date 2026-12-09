import type { Exam } from '../courses/types';
import { questionKeysByTopic, studyStanding, TOP_TOPICS } from './insights';
import { topicPriority } from './priority';

/** How many topics the course page offers a student who has marked nothing yet. */
export const START_TOPICS = 3;

export interface StudyGuide {
  /** Before any mark: the topics to start from, in the study plan's order. */
  start: string[];
  /** Once something is marked: the first top topic neither practised nor marked hard. */
  next: string | null;
}

/**
 * What the course page points a student to: where to start, by topic rather than by exam,
 * and, for one who has started, what is next. The topics come in the study plan's order
 * (`topicPriority`), so the page and the plan point the same way; the rule for what is next
 * is Insights'.
 */
export function studyGuide(
  exams: readonly Exam[],
  isExcluded: (topic: string) => boolean,
  isDone: (key: string) => boolean,
  isHard: (key: string) => boolean,
): StudyGuide {
  const top = topicPriority(exams, isExcluded)
    .slice(0, TOP_TOPICS)
    .map((t) => t.topic);
  const { next } = studyStanding(top, questionKeysByTopic(exams), isDone, isHard);
  return { start: top.slice(0, START_TOPICS), next };
}
