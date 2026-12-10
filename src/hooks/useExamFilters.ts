import { useCallback } from 'react';
import { useUrlParam } from './useUrlParam';
import type { Params, SetParams } from './params';

/** The address key of the simulation screen. */
export const SIM = 'sim';

// Keys cleared by "ניקוי" (STRINGS.examsClear); the order stays.
const EXAM_FILTER_KEYS = ['examYear', 'examMoed', 'examSemester', 'examLecturer', 'examQuery'];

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
  // The simulation has its own address, so the back button leaves it and a reload keeps it.
  const sim = params.get(SIM) === '1';
  const openSim = useCallback(
    (on: boolean) =>
      setParams((prev) => {
        const next = new URLSearchParams(prev);
        if (on) next.set(SIM, '1');
        else next.delete(SIM);
        return next;
      }),
    [setParams],
  );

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
    sim,
    openSim,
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
    clearAll,
    examCode,
    openExam,
  };
}
