import { useMemo } from 'react';
import type { CourseData } from '../courses/types';
import { splitPeriods } from '../utils/insights';
import { examMatchesLecturer } from '../utils/lecturers';
import type { GlobalFilters } from './useGlobalFilters';

/**
 * Insights compares recent years with earlier ones; when the years chosen leave too few exams
 * on a side, it offers every year, if every year holds enough. Null when there is no offer.
 */
export function useWidenYears(course: CourseData, global: GlobalFilters): (() => void) | null {
  const { EXAMS, RECENT_FROM_YEAR } = course;
  const { activeYearFrom, activeYearTo, activeLecturer, clearYearFilter } = global;
  return useMemo(() => {
    if (!activeYearFrom && !activeYearTo) return null;
    const ofLecturer = EXAMS.filter(
      (e) => !activeLecturer || examMatchesLecturer(e, activeLecturer),
    );
    return splitPeriods(ofLecturer, RECENT_FROM_YEAR).from === null ? null : clearYearFilter;
  }, [EXAMS, RECENT_FROM_YEAR, activeYearFrom, activeYearTo, activeLecturer, clearYearFilter]);
}
