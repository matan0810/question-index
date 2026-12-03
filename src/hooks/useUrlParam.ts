import { useCallback } from 'react';
import { useLatest } from './useLatest';
import type { Params, SetParams } from './params';

// Two-way binding between a single URL search param and component state.
// Returns [value, setValue]; setting a falsy value removes the param. Uses
// history replace so filter changes don't pile up in the back button.
//
// setValue has a STABLE identity (deps: just `key`) even though React Router's
// setSearchParams is recreated on every URL change; it is read through a ref.
// This is what lets memoized rows and cards that receive these setters skip
// re-rendering when an unrelated param (sort, tab, …) changes.
export function useUrlParam(
  params: Params,
  setParams: SetParams,
  key: string,
): [string, (value: string) => void] {
  const value = params.get(key) ?? '';

  const setParamsRef = useLatest(setParams);

  const setValue = useCallback(
    (v: string) =>
      setParamsRef.current(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (v) next.set(key, v);
          else next.delete(key);
          return next;
        },
        { replace: true },
      ),
    [key, setParamsRef],
  );

  return [value, setValue];
}
