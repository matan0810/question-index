import { useMemo } from 'react';
import type { Exam } from '../courses/types';
import { questionTopics, questionTypes } from '../utils';

export interface Stats {
  topicCounts: Record<string, number>;
  chapterCounts: Record<string, number>;
  typeCounts: Record<string, number>;
  /** Per exam code: how many of its questions touch each topic. */
  examTopics: Record<string, Record<string, number>>;
  total: number;
}

export function useStats(exams: readonly Exam[]): Stats {
  return useMemo(() => {
    const topicCounts: Record<string, number> = {};
    const chapterCounts: Record<string, number> = {};
    const typeCounts: Record<string, number> = {};
    const examTopics: Record<string, Record<string, number>> = {};
    let total = 0;

    exams.forEach((exam) => {
      const perExam: Record<string, number> = {};
      examTopics[exam.code] = perExam;
      exam.questions.forEach((q) => {
        if (q.missing) return;
        total++;
        // Counted under every topic it touches (primary + secondary + subparts),
        // so topicCounts/examTopics may sum past `total`.
        questionTopics(q).forEach((t) => {
          topicCounts[t] = (topicCounts[t] ?? 0) + 1;
          perExam[t] = (perExam[t] ?? 0) + 1;
        });
        chapterCounts[q.chapter] = (chapterCounts[q.chapter] ?? 0) + 1;
        // Counted under every type it covers (headline + subparts), like topics.
        questionTypes(q).forEach((t) => {
          typeCounts[t] = (typeCounts[t] ?? 0) + 1;
        });
      });
    });

    return { topicCounts, chapterCounts, typeCounts, examTopics, total };
  }, [exams]);
}
