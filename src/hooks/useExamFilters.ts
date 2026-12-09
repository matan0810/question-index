import { useCallback } from 'react';
import { useUrlParam } from './useUrlParam';
import type { Params, SetParams } from './params';

// Keys cleared by "ניקוי" (STRINGS.examsClear); the order and "hide the reserved" stay.
const EXAM_FILTER_KEYS = ['examYear', 'examMoed', 'examSemester', 'examLecturer', 'examQuery'];
/** Hides the exams kept clean for a practice exam. */
const HIDE_RESERVED = 'examHideReserved';
// Addresses from before it said "hide the latest year"; they now hide the reserved exams.
const OLD_HIDE = 'examHideLatest';

// ExamsTab's filters + sort state, bundled and keyed to the tab's prop names so
// the result can be spread straight onto <ExamsTab {...examFilters} />.
export function useExamFilters(params: Params, setParams: SetParams) {
  const [yearFilter, setYearFilter] = useUrlParam(params, setParams, 'examYear');
  const [moedFilter, setMoedFilter] = useUrlParam(params, setParams, 'examMoed');
  const [semesterFilter, setSemesterFilter] = useUrlParam(params, setParams, 'examSemester');
  const [lecturerFilter, setLecturerFilter] = useUrlParam(params, setParams, 'examLecturer');
  const [queryFilter, setQueryFilter] = useUrlParam(params, setParams, 'examQuery');
  const sortBy = params.get('examSort') ?? '';
  const sortDir = params.get('examDir') ?? '';
  const examCode = params.get('exam') ?? '';

  // Opening an exam on a phone is a new page, so the back button returns to the list; on a
  // wide screen the list stays beside it and a choice only replaces the address.
  const openExam = useCallback(
    (code: string, push: boolean) =>
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (code) next.set('exam', code);
          else next.delete('exam');
          return next;
        },
        { replace: !push },
      ),
    [setParams],
  );

  // The order is two keys that change together: one address update, or the first is lost.
  const setSort = useCallback(
    (by: string, dir: string) =>
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.set('examSort', by);
          next.set('examDir', dir);
          return next;
        },
        { replace: true },
      ),
    [setParams],
  );

  const setHideReserved = useCallback(
    (on: boolean) =>
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.delete(OLD_HIDE);
          if (on) next.set(HIDE_RESERVED, '1');
          else next.delete(HIDE_RESERVED);
          return next;
        },
        { replace: true },
      ),
    [setParams],
  );

  // Reset every filter key in a single history replace; sequential setters would
  // each read the same stale params snapshot and only the last would survive.
  const clearAll = useCallback(() => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        EXAM_FILTER_KEYS.forEach((k) => next.delete(k));
        return next;
      },
      { replace: true },
    );
  }, [setParams]);

  return {
    yearFilter,
    setYearFilter,
    moedFilter,
    setMoedFilter,
    semesterFilter,
    setSemesterFilter,
    lecturerFilter,
    setLecturerFilter,
    queryFilter,
    setQueryFilter,
    sortBy,
    sortDir,
    setSort,
    hideReserved: params.get(HIDE_RESERVED) === '1' || params.get(OLD_HIDE) === '1',
    setHideReserved,
    clearAll,
    examCode,
    openExam,
  };
}
