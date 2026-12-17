import { bump } from './aggregate';
import type { AnswerForm, Exam, FullQuestion } from '../courses/types';
import type { LabelKey } from '../hooks/useLabels';
import { questionKey } from './keys';
import { UNKNOWN_LECTURER } from './lecturers';
import {
  hasEveryWord,
  questionChapters,
  questionInSyllabus,
  questionTopics,
  questionTypes,
} from './questions';
import { sortExams } from './sorting';

// The Questions tab's search: every question in view, narrowed by text and by facets.
// Within a facet the values are alternatives (any of them); across facets all must hold.
// Each facet counts its values over the questions every other filter lets through, so a
// count says how many questions choosing that value would add. The years and the lecturer
// narrow the header's range for a quick look; the header's choice stays the standing one.
// Rules: DESIGN.md, "Questions".

export const FACETS = [
  'topic',
  'chapter',
  'type',
  'format',
  'year',
  'moed',
  'semester',
  'lecturer',
] as const;
export type Facet = (typeof FACETS)[number];

/** How a question is answered: written out, one answer of a few, or a verdict on each. */
export type Format = AnswerForm;
export const FORMATS: readonly Format[] = ['open', 'american', 'multi'];
export const isFormat = (v: string): v is Format => (FORMATS as readonly string[]).includes(v);
export const questionFormat = (q: Pick<FullQuestion, 'closed'>): Format => q.closed ?? 'open';
/** The format filter of releases before the closed forms were told apart: every closed one. */
export const OLD_CLOSED_FORMAT = 'choice';

/** A record with one entry per facet; the one place that lists them by name. */
export function byFacet<T>(make: (facet: Facet) => T): Record<Facet, T> {
  return {
    topic: make('topic'),
    chapter: make('chapter'),
    type: make('type'),
    format: make('format'),
    year: make('year'),
    moed: make('moed'),
    semester: make('semester'),
    lecturer: make('lecturer'),
  };
}

export const PROGRESS = ['done', 'undone', 'hard', 'later'] as const;
export type Progress = (typeof PROGRESS)[number];
export const isProgress = (v: string): v is Progress => (PROGRESS as readonly string[]).includes(v);

export interface QuestionQuery {
  text: string;
  facets: Readonly<Record<Facet, readonly string[]>>;
  progress: Progress | '';
  /** The questions of one family of recurring questions, when the search shows one. */
  family: ReadonlySet<string> | null;
  hideExcluded: boolean;
  /** Exams hidden by code (those kept clean for a practice exam); null shows all. */
  hiddenExams: ReadonlySet<string> | null;
}

export interface SearchContext {
  topicName: (topic: string) => string;
  isExcluded: (topic: string) => boolean;
  isDone?: (key: string) => boolean;
  hasLabel?: (key: string, label: LabelKey) => boolean;
}

export interface Found {
  exam: Exam;
  question: FullQuestion;
  key: string;
}

/** Every question the exams have in full (not lost from the source), with its key, in order. */
export const presentQuestions = (exams: readonly Exam[]): Found[] =>
  exams.flatMap((exam) =>
    exam.questions.flatMap((question) =>
      question.missing ? [] : [{ exam, question, key: questionKey(exam, question) }],
    ),
  );

/** The values a question has in each facet. */
export function facetValues(exam: Exam, q: FullQuestion): Record<Facet, string[]> {
  return {
    topic: questionTopics(q),
    chapter: questionChapters(q),
    type: questionTypes(q),
    format: [questionFormat(q)],
    year: [String(exam.year)],
    moed: [exam.moed],
    semester: exam.semester ? [exam.semester] : [],
    lecturer: exam.lecturers?.length ? exam.lecturers : [UNKNOWN_LECTURER],
  };
}

/** Every question in view that is not lost, in the order asked, with its key. */
export function allQuestions(exams: readonly Exam[], sortBy: string, sortDir: string): Found[] {
  return sortExams(exams, sortBy, sortDir).flatMap((exam) =>
    exam.questions
      .filter((q): q is FullQuestion => !q.missing)
      .sort((a, b) => (a.number ?? 0) - (b.number ?? 0))
      .map((question) => ({ exam, question, key: questionKey(exam, question) })),
  );
}

function progressMatches(key: string, progress: Progress | '', ctx: SearchContext) {
  if (!progress) return true;
  if (progress === 'done') return ctx.isDone?.(key) ?? false;
  if (progress === 'undone') return !(ctx.isDone?.(key) ?? false);
  return ctx.hasLabel?.(key, progress) ?? false;
}

/** Whether a question passes every filter, leaving out one facet when counting it. */
export function matches(found: Found, query: QuestionQuery, ctx: SearchContext, skip?: Facet) {
  const { exam, question: q, key } = found;
  if (query.hiddenExams?.has(exam.code)) return false;
  if (query.hideExcluded && !questionInSyllabus(q, ctx.isExcluded)) return false;
  if (query.family && !query.family.has(key)) return false;
  if (!progressMatches(key, query.progress, ctx)) return false;
  const values = facetValues(exam, q);
  for (const facet of FACETS) {
    const chosen = query.facets[facet];
    if (facet === skip || !chosen.length) continue;
    if (!values[facet].some((v) => chosen.includes(v))) return false;
  }
  return hasEveryWord(
    [
      q.summary,
      ...(q.subparts ?? []).map((s) => s.summary ?? ''),
      ...questionTopics(q).map(ctx.topicName),
      exam.code,
      String(exam.year),
    ],
    query.text,
  );
}

/** How many questions each value of a facet would show, given every other filter. */
export function facetCounts(
  all: readonly Found[],
  query: QuestionQuery,
  ctx: SearchContext,
  facet: Facet,
): Map<string, number> {
  const counts = new Map<string, number>();
  for (const found of all) {
    if (!matches(found, query, ctx, facet)) continue;
    for (const v of facetValues(found.exam, found.question)[facet]) bump(counts, v);
  }
  return counts;
}

/** A comma-separated list from the address, keeping only values the course knows. */
export function parseList(raw: string, known: ReadonlySet<string>): string[] {
  return [...new Set(raw.split(','))].filter((v) => known.has(v));
}
