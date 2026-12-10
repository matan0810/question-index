import { useCallback } from 'react';
import { useUrlParam } from './useUrlParam';
import type { Params, SetParams } from './params';
import { FACETS, byFacet, type Facet } from '../utils/questionSearch';

/**
 * Leaves out the exams kept for a simulation. Only the study plan sets it, since the plan never
 * counts them; the student's own choice lives in the settings.
 */
export const HIDE_RESERVED = 'hideReserved';
/** A topic's ladder (`src/utils/ladder.ts`) in place of the search, opened by the study plan. */
export const LADDER = 'ladder';
/** With a ladder: one review question of its topic in place of the ladder (`planReview.ts`). */
export const REVIEW = 'review';
/** The walk through today's questions: the key of the question shown, or `end`. */
export const WALK = 'walk';

// The address keys of the Questions tab's filters, cleared together by "ניקוי הכול" and
// when another tab opens the tab on one filter. Sort and view toggles persist. A facet holds
// its values comma-separated: `topic=trees,graphs`.
export const SEARCH_KEYS = [
  ...FACETS,
  'q',
  'progress',
  'family',
  HIDE_RESERVED,
  LADDER,
  REVIEW,
  WALK,
];

export function useSearchFilters(params: Params, setParams: SetParams) {
  const [query, setQuery] = useUrlParam(params, setParams, 'q');
  const [progress, setProgress] = useUrlParam(params, setParams, 'progress');
  // A family of recurring questions (`?family=<id>`), opened from Insights or from a question.
  const [family, setFamily] = useUrlParam(params, setParams, 'family');
  const [walk, setWalk] = useUrlParam(params, setParams, WALK);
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

  // From a topic's ladder to all its questions, the reserved left out as the plan always does.
  const showTopic = useCallback(
    (topic: string) =>
      edit((next) => {
        next.delete(LADDER);
        next.delete(REVIEW);
        next.set('topic', topic);
        next.set(HIDE_RESERVED, '1');
      }),
    [edit],
  );

  const clearAll = useCallback(
    () => edit((next) => SEARCH_KEYS.forEach((k) => next.delete(k))),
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
    hideReserved: params.get(HIDE_RESERVED) === '1',
    ladder: params.get(LADDER) ?? '',
    review: params.get(REVIEW) ?? '',
    walk,
    setWalk,
    showTopic,
    hideExcluded: showExcluded !== '1',
    setHideExcluded: (hide: boolean) => setShowExcluded(hide ? '' : '1'),
    clearAll,
  };
}

export type SearchFilterState = ReturnType<typeof useSearchFilters>;
