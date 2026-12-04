import type { Exam, FullQuestion, Question, Trap } from '../courses/types';
import { examDateCompare } from './sorting';

/** The key a question is saved and linked under: its exam's code and its own id. */
export const questionKey = (exam: Pick<Exam, 'code'>, question: Pick<Question, 'id'>): string =>
  `${exam.code}__${question.id}`;

/** A family's appearances among the given exams, oldest first. */
export interface FamilyMember {
  exam: Exam;
  question: FullQuestion;
}

export function familyMembers(trap: Trap, exams: readonly Exam[]): FamilyMember[] {
  const wanted = new Set(trap.questions ?? []);
  if (!wanted.size) return [];
  return [...exams]
    .sort(examDateCompare)
    .flatMap((exam) =>
      exam.questions.flatMap((question) =>
        !question.missing && wanted.has(questionKey(exam, question)) ? [{ exam, question }] : [],
      ),
    );
}

export interface FamilySummary {
  trap: Trap;
  /** How many of the given exams hold at least one of its questions. */
  examCount: number;
  questionCount: number;
  /** The distinct years of its exams, oldest first. */
  years: number[];
  firstYear: number | null;
  lastYear: number | null;
}

export function summariseFamily(trap: Trap, exams: readonly Exam[]): FamilySummary {
  const members = familyMembers(trap, exams);
  const years = members.map((m) => m.exam.year);
  return {
    trap,
    examCount: new Set(members.map((m) => m.exam.code)).size,
    questionCount: members.length,
    years: [...new Set(years)].sort((a, b) => a - b),
    firstYear: years.length ? Math.min(...years) : null,
    lastYear: years.length ? Math.max(...years) : null,
  };
}

/**
 * The course's recurring questions as Insights lists them: families by how many exams they
 * appeared in (then by how recently), and after them the traps that list no questions. A family
 * with no question among the given exams (say, outside the chosen years) is left out.
 */
export function orderFamilies(traps: readonly Trap[], exams: readonly Exam[]): FamilySummary[] {
  const summaries = traps.map((trap) => summariseFamily(trap, exams));
  const families = summaries
    .filter((s) => s.examCount > 0)
    .sort((a, b) => b.examCount - a.examCount || (b.lastYear ?? 0) - (a.lastYear ?? 0));
  const pitfalls = summaries.filter((s) => !s.trap.questions?.length);
  return [...families, ...pitfalls];
}

/** For each question key, the families it belongs to. */
export function familiesByQuestion(traps: readonly Trap[]): Map<string, Trap[]> {
  const index = new Map<string, Trap[]>();
  for (const trap of traps)
    for (const key of trap.questions ?? []) index.set(key, [...(index.get(key) ?? []), trap]);
  return index;
}

/**
 * Of the families a question belongs to, the one shown on it: the one that appeared in the
 * most exams in view. A family seen in only one exam in view is not "recurring" there.
 */
export function bestFamily(
  candidates: readonly (FamilySummary | undefined)[],
): FamilySummary | undefined {
  let best: FamilySummary | undefined;
  for (const c of candidates)
    if (c && c.examCount >= 2 && (!best || c.examCount > best.examCount)) best = c;
  return best;
}
