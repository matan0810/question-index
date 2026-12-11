import { useCallback } from 'react';
import { useUrlParam } from './useUrlParam';
import type { Params, SetParams } from './params';
import { FACETS, byFacet, type Facet } from '../utils/questionSearch';
import { reservedViewParam, type ReservedView } from '../utils/reserved';

/**
 * How this view shows the exams kept for a simulation, for this view alone: the settings hold
 * the student's default, and this adjusts it on the spot (`reserved=covered|open|hidden`).
 */
export const RESERVED = 'reserved';
/** The study plan's links of before, which left the reserved exams out: read as `hidden`. */
const HIDE_RESERVED = 'hideReserved';

// The address keys of the Questions tab's filters, cleared together by "ניקוי הכול" and
// when another tab opens the tab on one filter. Sort and view toggles persist. A facet holds
// its values comma-separated: `topic=trees,graphs`.
export const SEARCH_KEYS = [...FACETS, 'q', 'progress', 'family', RESERVED, HIDE_RESERVED];

export function useSearchFilters(params: Params, setParams: SetParams) {
  const [query, setQuery] = useUrlParam(params, setParams, 'q');
  const [progress, setProgress] = useUrlParam(params, setParams, 'progress');
  // A family of recurring questions (`?family=<id>`), opened from Insights or from a question.
  const [family, setFamily] = useUrlParam(params, setParams, 'family');
  const sortBy = params.get('sort') ?? '';
  const sortDir = params.get('dir') ?? '';
  // Out-of-syllabus ("לא בחומר") questions are hidden by default; the address records only
  // the other state, so "showExcl=1" means "show them".
  const [showExcluded, setShowExcluded] = useUrlParam(params, setParams, 'showExcl');

  const facets = byFacet((facet) => params.get(facet) ?? '');

  // One setParams call per change: two in a row would each start from the same old address.
  const edit = useCallback(
    (change: (next: URLSearchParams) => void) =>
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          change(next);
          return next;
        },
        { replace: true },
      ),
    [setParams],
  );

  const toggleFacet = useCallback(
    (facet: Facet, value: string) =>
      edit((next) => {
        const values = (next.get(facet) ?? '').split(',').filter(Boolean);
        const updated = values.includes(value)
          ? values.filter((v) => v !== value)
          : [...values, value];
        if (updated.length) next.set(facet, updated.join(','));
        else next.delete(facet);
      }),
    [edit],
  );

  const setSort = useCallback(
    (by: string, dir: string) =>
      edit((next) => {
        next.set('sort', by);
        next.set('dir', dir);
      }),
    [edit],
  );

  const clearAll = useCallback(
    () => edit((next) => SEARCH_KEYS.forEach((k) => next.delete(k))),
    [edit],
  );

  const setReservedView = useCallback(
    (view: ReservedView | '') =>
      edit((next) => {
        next.delete(HIDE_RESERVED);
        if (view) next.set(RESERVED, view);
        else next.delete(RESERVED);
      }),
    [edit],
  );

  return {
    query,
    setQuery,
    facets,
    toggleFacet,
    progress,
    setProgress,
    family,
    setFamily,
    sortBy,
    sortDir,
    setSort,
    reservedView: reservedViewParam(params.get(RESERVED), params.get(HIDE_RESERVED) === '1'),
    setReservedView,
    hideExcluded: showExcluded !== '1',
    setHideExcluded: (hide: boolean) => setShowExcluded(hide ? '' : '1'),
    clearAll,
  };
}

export type SearchFilterState = ReturnType<typeof useSearchFilters>;
