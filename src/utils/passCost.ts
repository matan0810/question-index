import type { Exam } from '../courses/types';
import { answerableShare, MIN_HISTORY } from './backtest';
import { examTimes } from './examTime';
import { topicPriority } from './priority';
import { PASS_SHARE } from './planSaved';

/**
 * What aiming to pass would have cost on the course's past exams: for each exam with enough
 * before it, the topics ranked from those earlier exams alone, the share of it a student who
 * studied only the topics the goal keeps could have answered. Null with too few exams.
 */
export function passCost(
  exams: readonly Exam[],
  isExcluded: (topic: string) => boolean,
): { mean: number; worst: number } | null {
  const times = examTimes(exams);
  const at = (exam: Exam) => times.get(exam) ?? exam.year;
  const sorted = [...exams].sort((a, b) => at(a) - at(b));
  const shares: number[] = [];
  sorted.forEach((exam, i) => {
    const history = sorted.slice(0, i).filter((e) => at(e) < at(exam));
    if (history.length < MIN_HISTORY) return;
    const ranked = topicPriority(history, isExcluded).map((t) => t.topic);
    const kept = new Set(ranked.slice(0, Math.ceil(ranked.length * PASS_SHARE)));
    const share = answerableShare(exam, kept, isExcluded);
    if (share !== null) shares.push(share);
  });
  if (!shares.length) return null;
  return {
    mean: shares.reduce((a, b) => a + b, 0) / shares.length,
    worst: Math.min(...shares),
  };
}
