import { useMemo } from 'react';
import type { Exam, ExamFormat } from '../courses/types';
import { sessionName } from '../strings';
import { latestExam, otherFormats, pickExamFormat } from '../utils/examFormat';

// The exam format of the course's latest exam whatever the filters, stamped with that exam's
// session, date and lecturer, so "what the exam looks like" always shows the current format.
// Where the format depends on the lecturer, the other lecturers' formats come with it.
export function useExamFormat(
  exams: readonly Exam[],
  examFormat: ExamFormat,
  formats?: readonly ExamFormat[],
) {
  const derivedExamFormat = useMemo(() => {
    const latest = latestExam(exams);
    const chosen = pickExamFormat(examFormat, formats, latest);
    const elsewhere = otherFormats(formats, chosen);
    if (!latest) return { ...chosen, elsewhere };
    return {
      ...chosen,
      latestSession: `${latest.year} ${sessionName(latest.moed)}`,
      latestDate: latest.date ?? '',
      lecturer: latest.lecturers?.join(' · ') ?? '',
      elsewhere,
    };
  }, [exams, examFormat, formats]);

  return { derivedExamFormat };
}
