import { useSyncExternalStore } from 'react';

/** Whether a CSS media query matches now, updated when it changes (a phone turned, a window resized). */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', onChange);
      return () => list.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
  );
}

/** The width under which the layout is a phone's: the same number as the stylesheets use. */
export const PHONE_QUERY = '(max-width: 600px)';

/** Room for two columns side by side (the same width as in practice.css). */
export const WIDE_QUERY = '(min-width: 1000px)';
