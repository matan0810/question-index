// Lecturer matching, labels and the de-duplicated lecturers list.

import type { Exam } from '../courses/types';
import { STRINGS } from '../strings';

// Also the value in the address and on the device for exams without lecturers.
export const UNKNOWN_LECTURER = STRINGS.unknownLecturer;

export const examMatchesLecturer = (exam: Exam, lecturer: string): boolean =>
  exam.lecturers?.length ? exam.lecturers.includes(lecturer) : lecturer === UNKNOWN_LECTURER;

export const examLecturerLabel = (exam: Exam): string =>
  exam.lecturers?.join(', ') ?? UNKNOWN_LECTURER;

export const buildLecturersList = (exams: readonly Exam[]): string[] =>
  [...new Set(exams.flatMap((e) => (e.lecturers?.length ? e.lecturers : [UNKNOWN_LECTURER])))].sort(
    (a, b) => {
      if (a === UNKNOWN_LECTURER) return 1;
      if (b === UNKNOWN_LECTURER) return -1;
      return a.localeCompare(b);
    },
  );
