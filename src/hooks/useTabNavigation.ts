import { useCallback } from 'react';
import { useLatest } from './useLatest';
import { useUrlParam } from './useUrlParam';
import { SEARCH_KEYS } from './useSearchFilters';
import { SIM } from './useExamFilters';
import type { Params, SetParams } from './params';

export function useTabNavigation(
  params: Params,
  setParams: SetParams,
  isExcluded: (topic: string) => boolean,
) {
  const [tab, setTab] = useUrlParam(params, setParams, 'tab');
  const activeTab = tab || 'overview';
  const setActiveTab = useCallback((v: string) => setTab(v === 'overview' ? '' : v), [setTab]);

  const setParamsRef = useLatest(setParams);
  const isExcludedRef = useLatest(isExcluded);

  // One setParams call so the tab + filter land atomically; two calls would race against the same prev.
  // `values` are Questions filters by address key, such as { topic: 'trees', year: '2023' }.
  const goToQuestions = useCallback(
    (values: Readonly<Record<string, string>>, { revealExcluded = false } = {}) => {
      setParamsRef.current(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.set('tab', 'search');
          SEARCH_KEYS.forEach((k) => next.delete(k));
          for (const [key, value] of Object.entries(values)) if (value) next.set(key, value);
          if (revealExcluded) next.set('showExcl', '1');
          return next;
        },
        { replace: true },
      );
    },
    [setParamsRef],
  );
  const goToSearch = useCallback(
    (key: string, value: string, options?: { revealExcluded?: boolean }) =>
      goToQuestions({ [key]: value }, options),
    [goToQuestions],
  );

  const goToTopic = useCallback(
    (v: string) => goToSearch('topic', v, { revealExcluded: isExcludedRef.current(v) }),
    [goToSearch, isExcludedRef],
  );
  const goToChapter = useCallback((v: string) => goToSearch('chapter', v), [goToSearch]);
  const goToType = useCallback((v: string) => goToSearch('type', v), [goToSearch]);
  const goToFamily = useCallback((v: string) => goToSearch('family', v), [goToSearch]);

  // A question's source opens its exam's paper; a new page, so the back button returns.
  const goToExam = useCallback(
    (code: string) =>
      setParamsRef.current((prev) => {
        const next = new URLSearchParams(prev);
        next.set('tab', 'exams');
        next.set('exam', code);
        return next;
      }),
    [setParamsRef],
  );

  // The simulation, in the exams tab, with its own address.
  const goToSim = useCallback(
    () =>
      setParamsRef.current((prev) => {
        const next = new URLSearchParams(prev);
        next.set('tab', 'exams');
        next.delete('exam');
        next.set(SIM, '1');
        return next;
      }),
    [setParamsRef],
  );

  // Back to Overview, where the study plan is, leaving the Questions tab's filters behind.
  const goToPlan = useCallback(
    () =>
      setParamsRef.current(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.delete('tab');
          SEARCH_KEYS.forEach((k) => next.delete(k));
          return next;
        },
        { replace: true },
      ),
    [setParamsRef],
  );

  return {
    activeTab,
    goToSim,
    goToPlan,
    setActiveTab,
    goToQuestions,
    goToTopic,
    goToChapter,
    goToType,
    goToFamily,
    goToExam,
  };
}
