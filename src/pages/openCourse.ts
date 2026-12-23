import { loadCourse, loadCourseList, onRefused, savedCourseList } from '../api/courses';
import { readAccount } from '../account/session';
import { tabOfHash } from '../utils/coursePage';
import { prepareSaved } from '../utils/prepareSaved';
import { bringTab } from './tabFiles';

/**
 * A course, whole or locked, with its name from the list; a whole one's saved data made ready
 * before anything reads it.
 */
async function bring(id: string) {
  const [list, page] = await Promise.all([
    savedCourseList() ?? loadCourseList(),
    import('./CourseApp'),
    // The tab the address opens, drawn at once with the course.
    bringTab(tabOfHash(window.location.hash)),
    loadCourse(id),
  ]);
  // Asked for last: a refusal that came meanwhile has taken its copy's place.
  const loaded = await loadCourse(id);
  if (loaded && 'course' in loaded)
    prepareSaved(
      list.map((c) => c.course.number),
      loaded.course,
    );
  return {
    loaded,
    CourseApp: page.default,
    name: list.find((c) => c.id === id)?.course.name ?? id,
  };
}

export type OpenedCourse = Awaited<ReturnType<typeof bring>>;

let opened: { id: string; token: string | undefined; value: OpenedCourse } | undefined;
onRefused(() => (opened = undefined));

/** Brings all a course's page needs, and keeps it for `openedCourse`. */
export async function openCourse(id: string): Promise<OpenedCourse> {
  const token = readAccount()?.token;
  const value = await bring(id);
  opened = { id, token, value };
  return value;
}

/** The course when all of it is already here for this session, so it is drawn with no wait. */
export const openedCourse = (id: string): OpenedCourse | undefined =>
  opened?.id === id && opened.token === readAccount()?.token ? opened.value : undefined;
