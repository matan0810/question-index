import { useMemo } from 'react';
import type { Chapter, Exam, QuestionType } from '../courses/types';
import type { StudyMarks } from '../components/question/StudyButtons';
import type { FamilySummary } from '../utils/families';
import { topicChapters } from '../utils/insights';
import { latestExamYear } from '../utils/aggregate';
import { moedLabel, SEMESTER_HE } from '../utils/sessions';
import {
  FACETS,
  allQuestions,
  facetCounts,
  facetValues,
  isProgress,
  matches,
  parseList,
  type Facet,
  type QuestionQuery,
} from '../utils/questionSearch';
import type { SearchFilterState } from './useSearchFilters';

export interface QuestionData {
  exams: readonly Exam[];
  topicHe: Readonly<Record<string, string>>;
  chapters: readonly Chapter[];
  questionTypes: Readonly<Record<string, QuestionType>>;
  isExcluded: (topic: string) => boolean;
  /** The course's latest year, whatever the header's filters: "hide latest" hides it. */
  globalLatestYear: number | null;
}

// The Questions tab's state turned into results: the address's values checked against what
// the course holds, the questions that pass, and each facet's values with their counts.
export function useQuestionSearch(
  filters: SearchFilterState,
  data: QuestionData,
  study: StudyMarks | null,
  family: FamilySummary | undefined,
) {
  const { exams, topicHe, chapters, questionTypes, isExcluded } = data;
  const all = useMemo(
    () => allQuestions(exams, filters.sortBy || 'date', filters.sortDir || 'desc'),
    [exams, filters.sortBy, filters.sortDir],
  );

  // Every value each facet can take in view, the most frequent first.
  const values = useMemo(() => {
    const tally = Object.fromEntries(FACETS.map((f) => [f, new Map<string, number>()]));
    for (const { exam, question } of all) {
      const v = facetValues(exam, question);
      for (const f of FACETS) for (const x of v[f]) tally[f]?.set(x, (tally[f]?.get(x) ?? 0) + 1);
    }
    const ranked = (f: Facet) => [...(tally[f] ?? [])].sort((a, b) => b[1] - a[1]).map(([x]) => x);
    return {
      topic: ranked('topic'),
      chapter: ranked('chapter'),
      type: ranked('type'),
      moed: ranked('moed'),
      semester: ranked('semester'),
    };
  }, [all]);

  const chosen: Record<Facet, string[]> = {
    topic: parseList(filters.facets.topic, new Set(values.topic)),
    chapter: parseList(filters.facets.chapter, new Set(values.chapter)),
    type: parseList(filters.facets.type, new Set(values.type)),
    moed: parseList(filters.facets.moed, new Set(values.moed)),
    semester: parseList(filters.facets.semester, new Set(values.semester)),
  };
  const query: QuestionQuery = {
    text: filters.query,
    facets: chosen,
    progress: study && isProgress(filters.progress) ? filters.progress : '',
    family: family ? new Set(family.trap.questions ?? []) : null,
    hideExcluded: filters.hideExcluded,
    hiddenYear: filters.hideLatest ? (data.globalLatestYear ?? latestExamYear(exams)) : null,
  };
  const ctx = {
    topicName: (t: string) => topicHe[t] ?? t,
    isExcluded,
    isDone: study?.isDone,
    hasLabel: study?.hasLabel,
  };
  const results = all.filter((f) => matches(f, query, ctx));
  const counts = (facet: Facet) => facetCounts(all, query, ctx, facet);
  const topicCounts = counts('topic');

  // Topics under the chapter most of their questions belong to; those with none come last.
  const chapterOf = topicChapters(exams);
  const topicGroups = [...chapters, null].map((chapter) => ({
    chapter,
    topics: values.topic
      .filter((t) => (chapterOf.get(t) ?? null) === (chapter?.key ?? null))
      .filter((t) => (topicCounts.get(t) ?? 0) > 0 || chosen.topic.includes(t))
      .sort((a, b) => (topicCounts.get(b) ?? 0) - (topicCounts.get(a) ?? 0)),
  }));

  const label = (facet: Facet, v: string): string => {
    if (facet === 'topic') return topicHe[v] ?? v;
    if (facet === 'chapter') return chapters.find((c) => c.key === v)?.label ?? v;
    if (facet === 'type') return questionTypes[v]?.label ?? v;
    if (facet === 'moed') return moedLabel(v);
    return SEMESTER_HE[v] ?? v;
  };

  return {
    results,
    examCount: new Set(results.map((r) => r.exam.code)).size,
    values,
    chosen,
    progress: query.progress,
    counts,
    topicCounts,
    topicGroups: topicGroups.filter((g) => g.topics.length),
    label,
    activeCount:
      FACETS.reduce((n, f) => n + chosen[f].length, 0) +
      (query.progress ? 1 : 0) +
      (family ? 1 : 0),
  };
}

export type QuestionSearch = ReturnType<typeof useQuestionSearch>;
