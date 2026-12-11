// Exam sessions (מועדים) and semesters: the constants, labels and ordering that
// describe *when* an exam was held.

import type { Exam } from '../courses/types';
import { STRINGS, examTitle, sessionName } from '../strings';

export const MOED_OPTIONS = ['א', 'ב', 'ג', 'מיוחד'].map((value) => ({
  value,
  label: sessionName(value),
}));

// Chronological order derived from MOED_OPTIONS position. Any session not
// listed here (e.g. a mislabeled "sample") is treated as exceptional.
export const MOED_ORDER: Record<string, number> = Object.fromEntries(
  MOED_OPTIONS.map((o, i) => [o.value, i]),
);

export const isExceptionalMoed = (moed: string): boolean => !(moed in MOED_ORDER);

// A calendar year can hold both a winter-semester course (סמסטר א', חורף; exams
// in Feb–Mar) and a spring-semester one (סמסטר ב', אביב; exams held in Jul–Sep,
// after a spring term), sometimes sharing a מועד. The `semester` field is the
// source of truth; helpers here and in sorting.ts let labels and sorting
// tell the two apart.
export const SEMESTER_OPTIONS = [
  { value: 'winter', label: STRINGS.semesterWinter },
  { value: 'spring', label: STRINGS.semesterSpring },
  { value: 'summer', label: STRINGS.semesterSummer },
  { value: 'annual', label: STRINGS.semesterAnnual },
];
export const SEMESTER_HE: Record<string, string> = Object.fromEntries(
  SEMESTER_OPTIONS.map((o) => [o.value, o.label]),
);
export const examSemesterLabel = (exam: Exam): string =>
  (exam.semester ? SEMESTER_HE[exam.semester] : undefined) ?? '';

/** An exam's full name, as a title gives it: its year, session and semester. */
export const examName = (exam: Exam): string =>
  examTitle(exam.year, sessionName(exam.moed), examSemesterLabel(exam));

// Compact label for axes/columns, with winter marked.
export const examShortLabel = (exam: Exam): string => {
  const prefix = `${exam.year}${exam.semester === 'winter' ? STRINGS.winterMark : ''}`;
  return `${prefix}/${exam.moed}`;
};
