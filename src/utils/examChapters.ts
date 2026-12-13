import type { Exam, ExamEntry, Question, QuestionEntry } from '../courses/types';

// A course whose chapters are parts of the syllabus names each topic's chapter once
// (`TOPIC_CHAPTER`), and its questions' chapters follow from their topics, so the two can
// never disagree. A course whose chapters are something else (the parts of its exam paper)
// names each question's chapter in its exams.

const distinct = (values: readonly string[]): string[] => [...new Set(values.filter(Boolean))];

/**
 * The chapters a question belongs to, from its topics: its main topic's first, then those of
 * its parts' topics. Its secondary topics are tools it uses, not chapters it belongs to.
 */
export function chaptersOfTopics(
  question: Pick<QuestionEntry, 'topic' | 'subparts'>,
  topicChapter: Readonly<Record<string, string>>,
): string[] {
  const of = (topic: string | undefined) => (topic ? (topicChapter[topic] ?? '') : '');
  return distinct([of(question.topic), ...(question.subparts ?? []).map((s) => of(s.topic))]);
}

function withChapter(q: QuestionEntry, topicChapter?: Readonly<Record<string, string>>): Question {
  if (q.missing) {
    const chapter = topicChapter ? chaptersOfTopics(q, topicChapter)[0] : q.chapter;
    return chapter ? { ...q, chapter } : q;
  }
  if (!topicChapter) return { ...q, chapter: q.chapter ?? '' };
  // Such a course's exams name no chapters (a course-data test checks it), so none is dropped.
  const [chapter = '', ...more] = chaptersOfTopics(q, topicChapter);
  return more.length ? { ...q, chapter, chapters: [chapter, ...more] } : { ...q, chapter };
}

/** The course's exams with every question's chapters set (see above). */
export const examsWithChapters = (
  exams: readonly ExamEntry[],
  topicChapter?: Readonly<Record<string, string>>,
): Exam[] =>
  exams.map((exam) => ({
    ...exam,
    questions: exam.questions.map((q) => withChapter(q, topicChapter)),
  }));
