import type { Exam } from '../courses/types';
import { examTime } from './examTime';
import { pointsByTopic } from './insights';
import { questionTopics } from './questions';

/**
 * Which topics to study first: those the exams ask, the recent exams counting more. An exam
 * this many years older than the newest counts half as much. Chosen by the backtest over the
 * past exams (`backtest.ts`; DESIGN.md, "Study plan").
 */
export const RECENCY_HALF_LIFE_YEARS = 3;

export interface TopicPriority {
  topic: string;
  /** The weighted share of the exams that asked it, from 0 to 1. */
  share: number;
}

/** How much an exam counts, from 1 for the newest down. */
export const examWeight = (exam: Exam, newest: number): number =>
  0.5 ** ((newest - examTime(exam)) / RECENCY_HALF_LIFE_YEARS);

/** The syllabus topics the exams ask, the most worth studying first; ties go to more points. */
export function topicPriority(
  exams: readonly Exam[],
  isExcluded: (topic: string) => boolean,
): TopicPriority[] {
  if (!exams.length) return [];
  const newest = Math.max(...exams.map(examTime));
  const weights = new Map<string, number>();
  let total = 0;
  for (const exam of exams) {
    const weight = examWeight(exam, newest);
    total += weight;
    const asked = new Set(exam.questions.flatMap(questionTopics).filter((t) => !isExcluded(t)));
    for (const topic of asked) weights.set(topic, (weights.get(topic) ?? 0) + weight);
  }
  const points = pointsByTopic(exams, isExcluded);
  return [...weights]
    .map(([topic, weight]) => ({ topic, share: weight / total }))
    .sort((a, b) => b.share - a.share || (points.get(b.topic) ?? 0) - (points.get(a.topic) ?? 0));
}
