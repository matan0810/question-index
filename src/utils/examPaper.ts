import type { Exam, Question } from '../courses/types';
import { examLecturerLabel } from './lecturers';
import { normalizeExamPart } from './parts';
import { questionKey } from './keys';
import { sortExams } from './sorting';

// The exam as a paper: its sections in order, what each chapter is worth, and the student's
// progress on it. Rules: DESIGN.md, "Exams".

export interface PaperSection {
  /** The part's name, or null for an exam in one piece. */
  name: string | null;
  /** How many of its questions are to be answered, when the exam says. */
  choose: number | undefined;
  points: number | undefined;
  questions: Question[];
}

const byNumber = (questions: readonly Question[]) =>
  [...questions].sort((a, b) => (a.number ?? 0) - (b.number ?? 0));

/** The exam's questions grouped by its parts, in order; questions in no part come last. */
export function paperSections(exam: Exam): PaperSection[] {
  const parts = exam.parts ?? [];
  if (parts.length <= 1) {
    const [only] = parts;
    return [
      {
        name: null,
        choose: only?.choose,
        points: only?.points,
        questions: byNumber(exam.questions),
      },
    ];
  }
  const placed = new Set<string>();
  const sections: PaperSection[] = [];
  for (const part of parts) {
    const ids = new Set(part.from ?? []);
    const questions = exam.questions.filter((q) => ids.has(q.id) && !placed.has(q.id));
    questions.forEach((q) => placed.add(q.id));
    if (questions.length)
      sections.push({
        name: normalizeExamPart(part.name),
        choose: part.choose,
        points: part.points,
        questions: byNumber(questions),
      });
  }
  const rest = exam.questions.filter((q) => !placed.has(q.id));
  if (rest.length)
    sections.push({ name: null, choose: undefined, points: undefined, questions: byNumber(rest) });
  return sections;
}

/** Each chapter's weight in the exam: its points, or its count of questions without points. */
/** Whether an exam's chapters are weighed by points (else by how many questions they hold). */
export const weighsByPoints = (exam: Exam): boolean =>
  exam.questions.some((q) => !q.missing && !!q.points);

export function chapterWeights(exam: Exam): Map<string, number> {
  const known = exam.questions.filter(
    (q): q is Question & { chapter: string } => !q.missing && !!q.chapter,
  );
  const usePoints = weighsByPoints(exam);
  const weights = new Map<string, number>();
  for (const q of known) {
    const w = usePoints ? (q.points ?? 0) : 1;
    if (w > 0) weights.set(q.chapter, (weights.get(q.chapter) ?? 0) + w);
  }
  return weights;
}

/** A question's mark as the exam's progress shows it: done wins over hard, hard over later. */
export type QuestionMark = 'done' | 'hard' | 'later' | '';

export interface ExamProgress {
  total: number;
  done: number;
  hard: number;
  later: number;
  /** Each question's mark, in the exam's order. */
  marks: QuestionMark[];
}

/** How far the student is in an exam: its questions marked done, hard and for later. */
export function examProgress(
  exam: Exam,
  isDone: (key: string) => boolean,
  hasLabel: (key: string, label: 'hard' | 'later') => boolean,
): ExamProgress {
  const keys = exam.questions.filter((q) => !q.missing).map((q) => questionKey(exam, q));
  return {
    total: keys.length,
    done: keys.filter(isDone).length,
    hard: keys.filter((k) => hasLabel(k, 'hard')).length,
    later: keys.filter((k) => hasLabel(k, 'later')).length,
    marks: keys.map((k) =>
      isDone(k) ? 'done' : hasLabel(k, 'hard') ? 'hard' : hasLabel(k, 'later') ? 'later' : '',
    ),
  };
}

export interface ExamGroup {
  label: string;
  exams: Exam[];
}

/** Consecutive exams under one heading: the year, or the lecturers when sorted by them. */
export function groupExams(exams: readonly Exam[], by: 'year' | 'lecturer'): ExamGroup[] {
  const groups: ExamGroup[] = [];
  for (const exam of exams) {
    const label = by === 'year' ? String(exam.year) : examLecturerLabel(exam);
    const last = groups.at(-1);
    if (last?.label === label) last.exams.push(exam);
    else groups.push({ label, exams: [exam] });
  }
  return groups;
}

/** The same groups, each one's exams from the first held to the last, whatever the order of both. */
export const yearsInOrder = (groups: readonly ExamGroup[]): ExamGroup[] =>
  groups.map((g) => ({ ...g, exams: sortExams(g.exams, 'date', 'asc') }));

export interface ExamNeighbours {
  prev: Exam | null;
  next: Exam | null;
}

/**
 * The exams on either side of this one. In time when the list runs by date, so "next" is
 * always the newer exam whichever way the list is sorted; in list order otherwise.
 */
export function examNeighbours(
  exams: readonly Exam[],
  code: string,
  newestFirst: boolean,
): ExamNeighbours {
  const i = exams.findIndex((e) => e.code === code);
  if (i < 0) return { prev: null, next: null };
  const before = exams[i - 1] ?? null;
  const after = exams[i + 1] ?? null;
  return newestFirst ? { prev: after, next: before } : { prev: before, next: after };
}
