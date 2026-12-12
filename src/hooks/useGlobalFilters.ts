import { useCallback, useMemo, useState } from 'react';
import { useUrlParam } from './useUrlParam';
import type { Params, SetParams } from './params';
import type { Exam } from '../courses/types';
import { examYears } from '../utils/aggregate';
import { examMatchesLecturer, lecturersInYears } from '../utils/lecturers';
import { SAVED } from '../utils/savedKeys';
import { readSaved, useOtherTabs, writeSaved } from './storage';

// localStorage sentinel: user explicitly chose no lower bound (distinguishes "never set" from "cleared").
const ALL_YEARS = '0';
export const DEFAULT_LOOKBACK = 10;

const storageKeys = (courseId: string) => ({
  from: SAVED.yearFrom(courseId),
  to: SAVED.yearTo(courseId),
});

// Saved as a plain year ("2016"), or the ALL_YEARS sentinel; anything else is ignored.
const parseStoredYear = (raw: string | null): string | null =>
  raw !== null && (raw === ALL_YEARS || /^(19|20)\d{2}$/.test(raw)) ? raw : null;

const readStorage = (key: string) => parseStoredYear(readSaved(key));
const writeStorage = writeSaved;
const readFrom = (key: string) =>
  readStorage(key) ?? String(new Date().getFullYear() - DEFAULT_LOOKBACK);
const readTo = (key: string) => {
  const stored = readStorage(key);
  return stored === ALL_YEARS ? '' : (stored ?? '');
};

// Per-course header filters — lecturer + year range — that narrow every tab at once.
// Year bounds live only in localStorage; lecturer lives in the URL.
export function useGlobalFilters(
  params: Params,
  setParams: SetParams,
  exams: readonly Exam[],
  courseId: string,
) {
  const [activeLecturer, setActiveLecturer] = useUrlParam(params, setParams, 'activeLecturer');

  const keys = storageKeys(courseId);

  const [yearFromStored, setYearFromStored] = useState(() => readFrom(keys.from));
  const [yearToStored, setYearToStored] = useState(() => readTo(keys.to));
  // Years chosen in another tab reach this one.
  useOtherTabs(
    [keys.from, keys.to],
    useCallback(() => {
      setYearFromStored(readFrom(keys.from));
      setYearToStored(readTo(keys.to));
    }, [keys.from, keys.to]),
  );

  // Hide the sentinel from consumers: "" means no lower bound.
  const activeYearFrom = yearFromStored === ALL_YEARS ? '' : yearFromStored;
  const setActiveYearFrom = useCallback(
    (year: string) => {
      const v = year || ALL_YEARS;
      setYearFromStored(v);
      writeStorage(keys.from, v);
    },
    [keys.from],
  );

  const activeYearTo = yearToStored;
  const setActiveYearTo = useCallback(
    (year: string) => {
      setYearToStored(year || '');
      writeStorage(keys.to, year || null);
    },
    [keys.to],
  );

  // Sentinel for FROM so the default isn't re-applied next visit; TO is simply removed.
  const clearYearFilter = useCallback(() => {
    setYearFromStored(ALL_YEARS);
    setYearToStored('');
    writeStorage(keys.from, ALL_YEARS);
    writeStorage(keys.to, null);
  }, [keys.from, keys.to]);

  const yearFrom = activeYearFrom ? parseInt(activeYearFrom, 10) : null;
  const yearTo = activeYearTo ? parseInt(activeYearTo, 10) : null;

  const displayExams = useMemo(
    () =>
      exams.filter((e) => {
        if (activeLecturer && !examMatchesLecturer(e, activeLecturer)) return false;
        if (yearFrom && e.year < yearFrom) return false;
        if (yearTo && e.year > yearTo) return false;
        return true;
      }),
    [exams, activeLecturer, yearFrom, yearTo],
  );

  const lecturers = useMemo(
    () => lecturersInYears(exams, yearFrom, yearTo, activeLecturer),
    [exams, yearFrom, yearTo, activeLecturer],
  );
  const years = useMemo(() => examYears(exams), [exams]);

  return {
    activeLecturer,
    setActiveLecturer,
    activeYearFrom,
    setActiveYearFrom,
    activeYearTo,
    setActiveYearTo,
    clearYearFilter,
    displayExams,
    lecturers,
    years,
  };
}

export type GlobalFilters = ReturnType<typeof useGlobalFilters>;
