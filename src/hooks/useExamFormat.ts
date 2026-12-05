import { useMemo } from 'react';
import type { Exam, ExamFormat } from '../courses/types';
import { sessionName } from '../strings';
import { latestExamYear } from '../utils/aggregate';

// Presentation data tied to the globally-latest exam, independent of any active
// filter — so the format banner and "המבחן שלך!" badge always reflect the
// current exam format, not whatever the user happens to be filtering by.
// Returns the latest year (for the "hide latest" toggle + badge) and the exam
// format stamped with that exam's session, date and lecturer.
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
