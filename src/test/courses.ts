import { pulledCourses } from '../../scripts/pulledCourses';
import type { CourseDoc } from '../../shared/courseDoc';
import { courseFromDoc } from '../courses/fromDoc';
import type { CourseData } from '../courses/types';

// The real courses, for the tests: as the server serves them, pulled into .data by
// `npm run data:pull` (`npm test` pulls them when they are missing, and always from the exam
// loader's own file when COURSES_FILE names one, before it publishes).

/** Every course as the database keeps it, in the home page's order. */
export const COURSE_DOCS: CourseDoc[] = pulledCourses();
/** Every course as the site uses it, by id. */
export const COURSE_REGISTRY: Record<string, CourseData> = Object.fromEntries(
  COURSE_DOCS.map((doc) => [doc.id, courseFromDoc(doc)]),
);

/** The courses the home page lists. */
export const COURSE_LIST: CourseData[] = Object.values(COURSE_REGISTRY).filter(
  (c) => !c.COURSE.hidden,
);
