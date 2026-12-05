import { useMemo } from 'react';
import type { Exam, ExamFormat } from '../courses/types';
import { sessionName } from '../strings';
import { latestExamYear } from '../utils/aggregate';

// What belongs to the course's latest exam whatever the filters: its year (for "hide the
// latest year") and the exam format, stamped with that exam's session, date and lecturer, so
// "what the exam looks like" always shows the current format.
export function useExamFormat(exams: readonly Exam[], examFormat: ExamFormat) {
  const globalLatestYear = useMemo(() => latestExamYear(exams), [exams]);

  const latestExam = useMemo(() => {
    return (
      [...exams].sort((a, b) =>
        b.year !== a.year ? b.year - a.year : b.moed > a.moed ? 1 : -1,
      )[0] ?? null
    );
  }, [exams]);

  const derivedExamFormat = useMemo(() => {
    if (!latestExam) return examFormat;
    return {
      ...examFormat,
      latestSession: `${latestExam.year} ${sessionName(latestExam.moed)}`,
      latestDate: latestExam.date ?? '',
      lecturer: latestExam.lecturers?.join(' · ') ?? '',
    };
  }, [examFormat, latestExam]);

  return { globalLatestYear, derivedExamFormat };
}
