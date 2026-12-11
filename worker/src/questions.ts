import { COURSE_REGISTRY } from '../../src/courses';
import { questionKey } from '../../src/utils/keys';

/**
 * Every question a report may name, by course id (as in the site's addresses): read from the site's own course data,
 * so a new exam is known the moment it is deployed, and nothing else is.
 */
const KNOWN = new Map(
  Object.entries(COURSE_REGISTRY).map(([id, course]) => [
    id,
    new Set(course.EXAMS.flatMap((exam) => exam.questions.map((q) => questionKey(exam, q)))),
  ]),
);

export const isKnownQuestion = (course: string, question: string): boolean =>
  KNOWN.get(course)?.has(question) ?? false;
