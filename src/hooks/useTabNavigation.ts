import { useCallback } from 'react';
import { useLatest } from './useLatest';
import { useUrlParam } from './useUrlParam';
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
  const goToSearch = useCallback(
    (filterKey: string, filterValue: string, { revealExcluded = false } = {}) => {
      setParamsRef.current(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.set('tab', 'search');
          [
            'q',
            'topic',
            'chapter',
            'type',
            'year',
            'moed',
            'semester',
            'lecturer',
            'progress',
          ].forEach((k) => next.delete(k));
          if (filterValue) next.set(filterKey, filterValue);
          if (revealExcluded) next.set('showExcl', '1');
          return next;
        },
        { replace: true },
      );
    },
    [setParamsRef],
  );

  const goToTopic = useCallback(
    (v: string) => goToSearch('topic', v, { revealExcluded: isExcludedRef.current(v) }),
    [goToSearch, isExcludedRef],
  );
  const goToChapter = useCallback((v: string) => goToSearch('chapter', v), [goToSearch]);
  const goToType = useCallback((v: string) => goToSearch('type', v), [goToSearch]);

  return { activeTab, setActiveTab, goToTopic, goToChapter, goToType };
}
