import type { CourseListing, CourseSummary } from '../../shared/courseDoc';
import type { CourseData } from './types';

// The courses themselves come from the server (`src/api/courses.ts`); this is what the site
// says about any of them.

/** A course's own colour: its first chapter's, as on its page and its card. */
export const courseColor = (course: CourseData | CourseListing): string =>
  ('color' in course ? course.color : course.CHAPTERS[0]?.color) || 'var(--ink)';

/** Whether a course of the list opens for this student (not locked). */
export const isOpenCourse = (course: CourseListing): course is CourseSummary => !course.lock;
