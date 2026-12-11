import { useCallback } from 'react';
import { useLatest } from './useLatest';
import { SEARCH_KEYS } from './useSearchFilters';
import { PRACTICE_KEYS, SIM, opensPractice } from './usePracticeAddress';
import type { Params, SetParams } from './params';

export function useTabNavigation(
  params: Params,
  setParams: SetParams,
  isExcluded: (topic: string) => boolean,
) {
  // Anything of Practice open is Practice, whatever the tab: the plan's ladders and the
  // simulation once lived in Questions and Exams, and their old addresses still open.
  const activeTab = opensPractice(params) ? 'practice' : params.get('tab') || 'overview';

  const setParamsRef = useLatest(setParams);
  // Another tab leaves what Practice had open behind.
  const setActiveTab = useCallback(
    (v: string) =>
      setParamsRef.current(
        (prev) => {
          const next = new URLSearchParams(prev);
          PRACTICE_KEYS.forEach((k) => next.delete(k));
          if (v === 'overview') next.delete('tab');
          else next.set('tab', v);
          return next;
        },
        { replace: true },
      ),
    [setParamsRef],
  );
  const isExcludedRef = useLatest(isExcluded);

  // One setParams call so the tab + filter land atomically; two calls would race against the same prev.
  // `values` are Questions filters by address key, such as { topic: 'trees', year: '2023' }.
  const goToQuestions = useCallback(
    (values: Readonly<Record<string, string>>, { revealExcluded = false } = {}) => {
      setParamsRef.current(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.set('tab', 'search');
          [...SEARCH_KEYS, ...PRACTICE_KEYS].forEach((k) => next.delete(k));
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
        PRACTICE_KEYS.forEach((k) => next.delete(k));
        next.set('exam', code);
        return next;
      }),
    [setParamsRef],
  );

  // Something of Practice, by its address keys ({ ladder: topic }, { sim: '1' }; none: its
  // home): a new page, so the back button returns.
  const goToPractice = useCallback(
    (values: Readonly<Record<string, string>>) =>
      setParamsRef.current((prev) => {
        const next = new URLSearchParams(prev);
        next.set('tab', 'practice');
        PRACTICE_KEYS.forEach((k) => next.delete(k));
        for (const [key, value] of Object.entries(values)) if (value) next.set(key, value);
        return next;
      }),
    [setParamsRef],
  );
  const goToSim = useCallback(() => goToPractice({ [SIM]: '1' }), [goToPractice]);

  // Back to Overview, where the study plan is, leaving Questions' filters and Practice behind.
  const goToPlan = useCallback(
    () =>
      setParamsRef.current(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.delete('tab');
          [...SEARCH_KEYS, ...PRACTICE_KEYS].forEach((k) => next.delete(k));
          return next;
        },
        { replace: true },
      ),
    [setParamsRef],
  );

  return {
    activeTab,
    goToPractice,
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
