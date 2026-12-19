import type { CourseSummary } from '../../shared/courseDoc';
import type { CourseData } from './types';

// The courses themselves come from the server (`src/api/courses.ts`); this is what the site
// says about any of them.

/** A course's own colour: its first chapter's, as on its page and its card. */
export const courseColor = (course: CourseData | CourseSummary): string =>
  ('color' in course ? course.color : course.CHAPTERS[0]?.color) || 'var(--ink)';

/** The courses the home page and the course menu offer: every one but the hidden. */
export const listedCourses = (list: readonly CourseSummary[]): CourseSummary[] =>
  list.filter((c) => !c.course.hidden);
