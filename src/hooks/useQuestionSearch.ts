import { bump } from '../utils/aggregate';
import { useMemo } from 'react';
import type { Chapter, Exam, QuestionType } from '../courses/types';
import type { StudyMarks } from '../components/question/StudyMenu';
import type { FamilySummary } from '../utils/families';
import { topicChapters } from '../utils/insights';
import { STRINGS, sessionName } from '../strings';
import { SEMESTER_HE } from '../utils/sessions';
import {
  FACETS,
  allQuestions,
  byFacet,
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
  /** The exams kept for a simulation, whatever the header's filters. */
  reserved: ReadonlySet<string>;
  /** The same, when the student chose to leave them out; else null. */
  hidden: ReadonlySet<string> | null;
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

  // Every value each facet can take in view: years newest first, the rest most frequent first.
  const values = useMemo(() => {
    const tally = byFacet(() => new Map<string, number>());
    for (const { exam, question } of all) {
      const v = facetValues(exam, question);
      for (const f of FACETS) for (const x of v[f]) bump(tally[f], x);
    }
    return byFacet((f) =>
      [...tally[f]]
        .sort((a, b) => (f === 'year' ? Number(b[0]) - Number(a[0]) : b[1] - a[1]))
        .map(([x]) => x),
    );
  }, [all]);

  const chosen = byFacet((f) => parseList(filters.facets[f], new Set(values[f])));
  const query: QuestionQuery = {
    text: filters.query,
    facets: chosen,
    progress: study && isProgress(filters.progress) ? filters.progress : '',
    family: family ? new Set(family.trap.questions ?? []) : null,
    hideExcluded: filters.hideExcluded,
    // Left out by the settings, or by this view's own choice (`reserved=hidden`).
    hiddenExams: data.hidden,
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
  // The order is the course's, most asked first, and stays put while filters change, so a
  // click never moves what is under the pointer.
  const chapterOf = topicChapters(exams);
  const topicGroups = [...chapters, null].map((chapter) => ({
    chapter,
    topics: values.topic.filter((t) => (chapterOf.get(t) ?? null) === (chapter?.key ?? null)),
  }));

  const label = (facet: Facet, v: string): string => {
    if (facet === 'topic') return topicHe[v] ?? v;
    if (facet === 'chapter') return chapters.find((c) => c.key === v)?.label ?? v;
    if (facet === 'type') return questionTypes[v]?.label ?? v;
    if (facet === 'format') return v === 'choice' ? STRINGS.formatChoice : STRINGS.formatOpen;
    if (facet === 'moed') return sessionName(v);
    if (facet === 'semester') return SEMESTER_HE[v] ?? v;
    return v;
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
    /** Whether the exams kept for a simulation are left out. */
    reservedLeftOut: query.hiddenExams !== null,
    activeCount:
      FACETS.reduce((n, f) => n + chosen[f].length, 0) +
      (query.progress ? 1 : 0) +
      (family ? 1 : 0),
  };
}

export type QuestionSearch = ReturnType<typeof useQuestionSearch>;
