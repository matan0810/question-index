import type { Exam } from '../courses/types';
import { examMatchesLecturer } from './lecturers';
import { hasEveryWord, questionTopics } from './questions';
import { sortExams } from './sorting';

// What a free-text query is matched against: code, year, moed, lecturers, and each question's
// text, its subparts' text and the names of the topics it touches.
function examTexts(exam: Exam, topicName: (topic: string) => string): string[] {
  return [
    exam.code,
    String(exam.year),
    exam.moed,
    ...(exam.lecturers ?? []),
    ...exam.questions.flatMap((q) => [
      q.summary ?? '',
      ...(q.subparts ?? []).map((s) => s.summary ?? ''),
      ...questionTopics(q).map(topicName),
    ]),
  ];
}

// Applies every active filter to the exam list, then sorts the survivors.
// Every word of `query` must match, in any order; empty means no text filter. `topicName`
// gives a topic's shown name (the key itself when left out). `hidden` holds the exams kept clean for a practice exam, when they are hidden.
export interface ExamFilters {
  yearFilter?: string;
  moedFilter?: string;
  semesterFilter?: string;
  lecturerFilter?: string;
  query?: string;
  topicName?: (topic: string) => string;
  hidden?: ReadonlySet<string> | null;
  sortBy?: string;
  sortDir?: string;
}

export function filterAndSortExams(exams: readonly Exam[], filters: ExamFilters): Exam[] {
  const { yearFilter, moedFilter, semesterFilter, lecturerFilter, query, hidden, sortBy, sortDir } =
    filters;
  const topicName = filters.topicName ?? ((topic: string) => topic);

  const pool = exams.filter((exam) => {
    if (yearFilter && String(exam.year) !== yearFilter) return false;
    if (moedFilter && exam.moed !== moedFilter) return false;
    if (semesterFilter && exam.semester !== semesterFilter) return false;
    if (lecturerFilter && !examMatchesLecturer(exam, lecturerFilter)) return false;
    if (hidden?.has(exam.code)) return false;
    if (query && !hasEveryWord(examTexts(exam, topicName), query)) return false;
    return true;
  });

  return sortExams(pool, sortBy, sortDir);
}
