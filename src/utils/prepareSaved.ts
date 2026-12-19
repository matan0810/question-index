import type { CourseData } from '../courses/types';
import { renameSaved, renamer } from './renames';
import { courseSavedKeys, moveLegacyKeys } from './savedKeys';

/**
 * Before a course's saved data is read: names saved by releases up to 1.9 move to their new
 * ones, and the course's renamed exams, topics and types are renamed in what it saved. Both
 * are safe to run again: once done, there is nothing left to do.
 */
export function prepareSaved(numbers: readonly string[], course?: CourseData): void {
  try {
    moveLegacyKeys(localStorage, numbers);
    if (course?.RENAMED)
      renameSaved(localStorage, courseSavedKeys(course.COURSE.number), renamer(course.RENAMED));
  } catch {
    // Storage blocked: nothing saved to move.
  }
}
