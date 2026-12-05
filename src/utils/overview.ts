import type { Chapter, Exam, FullQuestion } from '../courses/types';
import { questionTopics, questionTypes } from './questions';

// The Overview tab's counts. A question counts under every topic and type it touches, so those
// can add up to more than the questions; under one chapter only, its own, so the chapters'
// shares add up to the whole. Rules: DESIGN.md, "Overview".

export interface Ranked {
  key: string;
  questions: number;
  /** Exams it appears in. */
  exams: number;
}

const full = (exams: readonly Exam[]) =>
  exams.flatMap((exam) =>
    exam.questions.filter((q): q is FullQuestion => !q.missing).map((q) => ({ exam, q })),
  );

function rank(exams: readonly Exam[], keysOf: (q: FullQuestion) => string[]): Ranked[] {
  const questions = new Map<string, number>();
  const inExams = new Map<string, Set<string>>();
  for (const { exam, q } of full(exams))
    for (const key of keysOf(q)) {
      questions.set(key, (questions.get(key) ?? 0) + 1);
      let codes = inExams.get(key);
      if (!codes) inExams.set(key, (codes = new Set()));
      codes.add(exam.code);
    }
  return [...questions]
    .map(([key, n]) => ({ key, questions: n, exams: inExams.get(key)?.size ?? 0 }))
    .sort((a, b) => b.questions - a.questions || b.exams - a.exams);
}

/** Every topic, the most questions first, ties by exams. */
export const topicRanking = (exams: readonly Exam[]) => rank(exams, questionTopics);

/** Every question type, the most questions first. */
export const typeRanking = (exams: readonly Exam[]) => rank(exams, questionTypes);

export interface ChapterShare {
  chapter: Chapter;
  questions: number;
  /** Its part of all the questions, 0 to 1. */
  share: number;
}

/** Each chapter's questions, counted by the chapter each question belongs to. */
export function chapterShares(
  exams: readonly Exam[],
  chapters: readonly Chapter[],
): ChapterShare[] {
  const all = full(exams);
  return chapters.map((chapter) => {
    const questions = all.filter(({ q }) => q.chapter === chapter.key).length;
    return { chapter, questions, share: all.length ? questions / all.length : 0 };
  });
}
