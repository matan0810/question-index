import { useMemo } from 'react';
import type { Exam } from '../courses/types';
import {
  pointsCoverage,
  questionKeysByTopic,
  rareTopics,
  splitPeriods,
  TOP_TOPICS,
  topicChanges,
  topicChapters,
  topTopics,
  typeMix,
} from '../utils/insights';

const CHANGES = 6;
const RARE = 6;
const TYPES = 5;
/** Below this many topics with points, a coverage curve says nothing. */
export const COVERAGE_MIN_TOPICS = 12;

/** Everything the Insights tab shows, counted once per change of the exams in view. */
export function useInsights(
  exams: readonly Exam[],
  isExcluded: (topic: string) => boolean,
  recentFrom: number | undefined,
) {
  return useMemo(() => {
    const changes = topicChanges(exams, isExcluded, CHANGES, recentFrom);
    const listed = new Set([...changes.ups, ...changes.downs].map((t) => t.topic));
    return {
      periods: splitPeriods(exams, recentFrom),
      top: topTopics(exams, isExcluded, TOP_TOPICS, recentFrom),
      ...changes,
      rare: rareTopics(exams, isExcluded, listed)
        .slice(0, RARE)
        .map((t) => t.topic),
      curve: pointsCoverage(exams, isExcluded),
      mix: typeMix(exams, TYPES, recentFrom),
      chapterOf: topicChapters(exams),
      keys: questionKeysByTopic(exams),
    };
  }, [exams, isExcluded, recentFrom]);
}
