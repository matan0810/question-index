import { useMemo } from 'react';
import type { Exam, Trap } from '../courses/types';
import type { Families } from '../context/families';
import { bestFamily, familiesByQuestion, summariseFamily } from '../utils/families';

// Counts follow the exams in view (the header's years and lecturer), like every other tab.
export function useFamilyIndex(
  traps: readonly Trap[],
  exams: readonly Exam[],
  goToFamily: (id: string) => void,
): Families {
  return useMemo(() => {
    const summaries = new Map(traps.map((trap) => [trap.id, summariseFamily(trap, exams)]));
    const byQuestion = familiesByQuestion(traps);
    return {
      summary: (id) => summaries.get(id),
      familyOf: (key) => bestFamily((byQuestion.get(key) ?? []).map((t) => summaries.get(t.id))),
      goToFamily,
    };
  }, [traps, exams, goToFamily]);
}
