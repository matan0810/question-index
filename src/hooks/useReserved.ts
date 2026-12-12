import { useCallback, useMemo } from 'react';
import type { SettingsReserved } from '../components/layout/Settings';
import type { Exam } from '../courses/types';
import { examTitle, sessionName } from '../strings';
import { examSemesterLabel } from '../utils/sessions';
import { examsNewestFirst } from '../utils/examTime';
import {
  parseReservedSetting,
  reservedCodes,
  reservedView,
  settingForScope,
  viewSetting,
  type ReservedSetting,
  type ReservedView,
} from '../utils/reserved';
import { useStored } from './storage';
import { SAVED } from '../utils/savedKeys';

const storageKey = SAVED.reserved;
const toSaved = (setting: ReservedSetting | null) => setting ?? undefined;

export interface ReservedState {
  /** The codes kept clean, the newest first when they are the newest. */
  codes: readonly string[];
  /** How many of the newest are kept, or null when they were chosen by hand. */
  count: number | null;
  set: ReadonlySet<string>;
  /** The reserved exams when the student chose to leave them out of the lists, else null. */
  hidden: ReadonlySet<string> | null;
  /** The student chose to see them openly, only tagged. */
  open: boolean;
  /** Follows the study plan's scope: none kept for part of the course, unless chosen. */
  fitScope: (part: boolean) => void;
  /** How many the plan's scope would keep, for the plan's form to say before it is built. */
  forScope: (part: boolean) => number;
  setCount: (count: number) => void;
  setCodes: (codes: readonly string[]) => void;
  /** What the settings show and change. */
  settings: SettingsReserved;
}

/**
 * The course's exams kept for a simulation. Nothing is saved until the student changes it, so
 * by default the newest stay reserved as new exams join the site.
 */
export function useReserved(courseId: string, exams: readonly Exam[]): ReservedState {
  const [setting, save] = useStored<ReservedSetting | null>(
    storageKey(courseId),
    null,
    parseReservedSetting,
    toSaved,
  );

  const codes = useMemo(() => reservedCodes(exams, setting), [exams, setting]);
  const set = useMemo(() => new Set(codes), [codes]);
  const view = reservedView(setting);
  const hidden = view === 'hidden' && set.size ? set : null;
  // Choosing other exams keeps how they are shown.
  const setCount = useCallback(
    (count: number) => save({ count, ...viewSetting(view) }),
    [save, view],
  );
  const setCodes = useCallback(
    (list: readonly string[]) => save({ codes: [...list], ...viewSetting(view) }),
    [save, view],
  );
  const setView = useCallback(
    (next: ReservedView) => {
      const { count, codes: chosen } = setting ?? {};
      save({
        ...(chosen ? { codes: chosen } : count === undefined ? {} : { count }),
        ...viewSetting(next),
      });
    },
    [save, setting],
  );
  const fitScope = useCallback(
    (part: boolean) => {
      const next = settingForScope(setting, part);
      if (next) save(next);
    },
    [save, setting],
  );
  const forScope = useCallback(
    (part: boolean) => reservedCodes(exams, settingForScope(setting, part) ?? setting).length,
    [exams, setting],
  );
  const count = setting?.codes ? null : (setting?.count ?? codes.length);
  const named = useMemo(
    () =>
      examsNewestFirst(exams).map((e) => ({
        code: e.code,
        year: e.year,
        session: sessionName(e.moed),
        semester: examSemesterLabel(e),
        name: examTitle(e.year, sessionName(e.moed), examSemesterLabel(e)),
        // A day, when the exam has one; some carry only their year.
        date: e.date?.includes('.') ? e.date : '',
      })),
    [exams],
  );
  const settings = useMemo(
    () => ({ exams: named, codes, count, view, setCount, setCodes, setView }),
    [named, codes, count, view, setCount, setCodes, setView],
  );

  return {
    codes,
    count,
    set,
    hidden,
    open: view === 'open',
    fitScope,
    forScope,
    setCount,
    setCodes,
    settings,
  };
}
