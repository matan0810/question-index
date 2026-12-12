import { useCallback, useState } from 'react';
import type { SetURLSearchParams } from 'react-router';
import { GUIDE_KEY, GUIDE_PARAM, isFirstVisit } from '../utils/guide';
import { LAST_COURSE_KEY } from './useLastCourse';
import { readSaved, writeSaved } from './storage';
import { SETTINGS_PARAM } from './useSettingsAddress';

/**
 * Whether the first-visit guide is open: by itself on a first visit, or by its address
 * (`?guide=1`) when the settings ask for it again. Closing it, by any way, remembers it.
 */
export function useGuide(params: URLSearchParams, setParams: SetURLSearchParams) {
  // Read before the course page saves itself as the last course, which happens after render.
  const [first, setFirst] = useState(() =>
    isFirstVisit(readSaved(GUIDE_KEY), readSaved(LAST_COURSE_KEY)),
  );
  const open = first || params.get(GUIDE_PARAM) === '1';

  const close = useCallback(() => {
    writeSaved(GUIDE_KEY, '1');
    setFirst(false);
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete(GUIDE_PARAM);
        return next;
      },
      { replace: true },
    );
  }, [setParams]);

  // From the settings: one change of the address closes them and opens the guide.
  const show = useCallback(() => {
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete(SETTINGS_PARAM);
      next.set(GUIDE_PARAM, '1');
      return next;
    });
  }, [setParams]);

  return { open, close, show };
}
