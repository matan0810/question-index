import { useMemo } from 'react';
import {
  examMatchesLecturer,
  buildLecturersList,
  examYears,
  latestExamYear,
  sortExams,
  questionTopics,
  questionTypes,
  questionInSyllabus,
  makeTopicOrder,
  questionKey,
} from '../utils';
import type { Exam, Question } from '../courses/types';
import type { LabelKey } from './useLabels';

export interface SearchFilters {
  query: string;
  topic: string;
  chapter: string;
  type: string;
  year: string;
  moed: string;
  semester: string;
  lecturer: string;
  progressFilter: string;
  sortBy: string;
  sortDir: string;
  hideLatest: boolean;
  hideExcluded: boolean;
  isExcluded?: (topic: string) => boolean;
  /** The questions of the family being shown, when the search is on one. */
  familyKeys?: ReadonlySet<string>;
}

export interface SearchResult {
  exam: Exam;
  question: Question;
}

// isDone and hasLabel change identity whenever progress or labels change, which is what
// recomputes the results when the progress filter is on.
export function useSearchData(
  exams: readonly Exam[],
  filters: SearchFilters,
  topicHe: Record<string, string>,
  isDone: ((key: string) => boolean) | undefined,
  hasLabel: ((key: string, label: LabelKey) => boolean) | undefined,
) {
  const {
    query,
    topic,
    chapter,
    type,
    year,
    moed,
    semester,
    lecturer,
    progressFilter,
    sortBy,
    sortDir,
    hideLatest,
    hideExcluded,
    isExcluded,
    familyKeys,
  } = filters;

  // Topics present in the exams, ordered as they appear in the syllabus
  // (TOPIC_HE order) so the filter dropdown reads top-to-bottom like the course.
  const topicOptions = useMemo(() => {
    const present = new Set<string>();
    exams.forEach((exam) =>
      exam.questions.forEach((q) => questionTopics(q).forEach((t) => present.add(t))),
    );
    return [...present].sort(makeTopicOrder(topicHe));
  }, [exams, topicHe]);

  const years = useMemo(() => examYears(exams), [exams]);

  const lecturers = useMemo(() => buildLecturersList(exams), [exams]);

  const types = useMemo(
    () => [...new Set(exams.flatMap((e) => e.questions.flatMap(questionTypes)))].sort(),
    [exams],
  );

  const results = useMemo((): SearchResult[] => {
    const queryLower = query.toLowerCase();
    const latestYear = hideLatest ? latestExamYear(exams) : null;

    const examMatches = (exam: Exam) =>
      (!year || String(exam.year) === year) &&
      (!moed || exam.moed === moed) &&
      (!semester || exam.semester === semester) &&
      (!lecturer || examMatchesLecturer(exam, lecturer)) &&
      (latestYear === null || exam.year !== latestYear);

    const questionMatches = (q: Question, exam: Exam) => {
      if (q.missing) return false;
      if (hideExcluded && isExcluded && !questionInSyllabus(q, isExcluded)) return false;
      if (topic && !questionTopics(q).includes(topic)) return false;
      if (chapter && q.chapter !== chapter) return false;
      if (type && !questionTypes(q).includes(type)) return false;
      if (
        queryLower &&
        !(
          q.summary +
          questionTopics(q)
            .map((t) => topicHe[t] ?? '')
            .join(' ') +
          exam.code
        )
          .toLowerCase()
          .includes(queryLower)
      )
        return false;
      const qKey = questionKey(exam, q);
      if (familyKeys && !familyKeys.has(qKey)) return false;
      if (progressFilter === 'done' && !isDone?.(qKey)) return false;
      if (progressFilter === 'undone' && isDone?.(qKey)) return false;
      if (progressFilter === 'hard' && !hasLabel?.(qKey, 'hard')) return false;
      if (progressFilter === 'later' && !hasLabel?.(qKey, 'later')) return false;
      return true;
    };

    return sortExams(exams.filter(examMatches), sortBy || 'date', sortDir || 'desc').flatMap(
      (exam) =>
        exam.questions
          .filter((q) => questionMatches(q, exam))
          .sort((a, b) => (a.number ?? 0) - (b.number ?? 0))
          .map((question) => ({ exam, question })),
    );
  }, [
    exams,
    query,
    topic,
    chapter,
    type,
    year,
    moed,
    semester,
    lecturer,
    topicHe,
    progressFilter,
    sortBy,
    sortDir,
    hideLatest,
    hideExcluded,
    isExcluded,
    isDone,
    hasLabel,
    familyKeys,
  ]);

  return { topicOptions, years, lecturers, types, results };
}
