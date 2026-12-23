import { useEffect, useMemo, useState } from 'react';
import type { CourseListing } from '../../shared/courseDoc';
import { onAccount } from '../account/sync';
import { loadCourseList, savedCourseList } from '../api/courses';
import { useLoaded, type Loaded } from './useLoaded';

/**
 * Every course, as the home page lists it; asked for again when the account changes. The list
 * this device has is shown until the server's comes, and stays when that one does not.
 */
export function useCourseList(): Loaded<CourseListing[]> {
  const [load, setLoad] = useState(() => () => loadCourseList());
  const [saved, setSaved] = useState(savedCourseList);
  useEffect(
    () =>
      onAccount(() => {
        setLoad(() => () => loadCourseList());
        setSaved(savedCourseList());
      }),
    [],
  );
  const loaded = useLoaded(load);
  return useMemo(
    () => (loaded.state !== 'ready' && saved ? { state: 'ready', value: saved } : loaded),
    [loaded, saved],
  );
}
