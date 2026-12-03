import { useLayoutEffect, useRef } from 'react';

/**
 * A ref that always holds the latest value, for callbacks that must keep a stable identity
 * yet read what was rendered last (React Router's setSearchParams changes on every address
 * change). Updated after each commit, so read it in event handlers and effects, not in render.
 */
export function useLatest<T>(value: T) {
  const ref = useRef(value);
  useLayoutEffect(() => {
    ref.current = value;
  });
  return ref;
}
