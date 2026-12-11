import type { Exam } from '../courses/types';
import { questionKey } from './keys';
import { questionDisplayNumber } from './questions';

/** The exam and the question's number a report is about, to name it in the dialog. */
export function reportSubject(
  exams: readonly Exam[],
  key: string,
): { exam: Exam; number: number | string } | undefined {
  for (const exam of exams)
    for (const q of exam.questions)
      if (questionKey(exam, q) === key) return { exam, number: questionDisplayNumber(q) };
  return undefined;
}
