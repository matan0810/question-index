import { COURSE_REGISTRY } from '../../src/courses';
import { questionKey } from '../../src/utils/keys';

/**
 * Every question a report may name, by course id (as in the site's addresses): read from the site's own course data,
 * so a new exam is known the moment it is deployed, and nothing else is. A question of a
 * renamed exam is known by its old key too, which a page opened before the rename still sends.
 */
const KNOWN = new Map(
  Object.entries(COURSE_REGISTRY).map(([id, course]) => {
    const keys = course.EXAMS.flatMap((exam) => exam.questions.map((q) => questionKey(exam, q)));
    const now = new Map(Object.entries(course.RENAMED?.exams ?? {}).map(([o, n]) => [n, o]));
    const old = keys.flatMap((key) => {
      const [code = '', question = ''] = key.split('__');
      const was = now.get(code);
      return was === undefined ? [] : [`${was}__${question}`];
    });
    return [id, new Set([...keys, ...old])];
  }),
);

/** Whether a question exists; for an empty question, whether the course does. */
export const isKnownQuestion = (course: string, question: string): boolean =>
  question === '' ? KNOWN.has(course) : (KNOWN.get(course)?.has(question) ?? false);
