import { useEffect, useState } from 'react';
import type { CourseListing } from '../../shared/courseDoc';
import { onAccount } from '../account/sync';
import { loadCourseList } from '../api/courses';
import { useLoaded, type Loaded } from './useLoaded';

/** Every course, as the home page lists it; asked for again when the account changes. */
export function useCourseList(): Loaded<CourseListing[]> {
  const [load, setLoad] = useState(() => () => loadCourseList());
  useEffect(() => onAccount(() => setLoad(() => () => loadCourseList())), []);
  return useLoaded(load);
}
