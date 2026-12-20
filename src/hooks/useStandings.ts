import { useEffect, useMemo, useState } from 'react';
import type { CourseListing } from '../../shared/courseDoc';
import { courseStanding, type Standing } from '../utils/courseStanding';
import { readSaved } from './storage';
import { useToday } from './useToday';

/**
 * Where the student stands in each open course, by its id; read again when what is saved
 * changes (another tab, or an account's data arriving after sign-in).
 */
export function useStandings(courses: readonly CourseListing[]): ReadonlyMap<string, Standing> {
  const today = useToday();
  const [version, setVersion] = useState(0);
  useEffect(() => {
    const reread = () => setVersion((v) => v + 1);
    window.addEventListener('storage', reread);
    return () => window.removeEventListener('storage', reread);
  }, []);
  return useMemo(() => {
    void version;
    const map = new Map<string, Standing>();
    for (const c of courses)
      if (!c.lock) map.set(c.id, courseStanding(c.course.number, c.questions, today, readSaved));
    return map;
  }, [courses, today, version]);
}
