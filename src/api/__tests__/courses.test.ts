import { beforeEach, describe, expect, it, vi } from 'vitest';
import { courseSummary, publicDoc } from '../../../shared/courseDoc';
import { COURSE_DOCS } from '../../test/courses';
import { forgetCourses, loadCourse, loadCourseList } from '../courses';

const ORIGIN = 'https://api.test';
const [doc] = COURSE_DOCS;
if (!doc) throw new Error('no course');

/** A server that answers every path from a table, and 404 to the rest. */
const server = (paths: Record<string, unknown>) =>
  vi.fn<typeof fetch>(async (input) => {
    const path = String(input).slice(ORIGIN.length);
    return path in paths
      ? new Response(JSON.stringify(paths[path]), { status: 200 })
      : new Response(null, { status: 404 });
  });

beforeEach(forgetCourses);

describe('loading the courses', () => {
  it('reads the list, without cookies or a referrer, once per page', async () => {
    const send = server({ '/courses': COURSE_DOCS.map(courseSummary) });
    const list = await loadCourseList(ORIGIN, send);
    expect(list.map((c) => c.id)).toEqual(COURSE_DOCS.map((d) => d.id));
    await loadCourseList(ORIGIN, send);
    expect(send).toHaveBeenCalledTimes(1);
    expect(send.mock.calls[0]?.[1]).toMatchObject({
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    });
  });

  it('reads a course as the site uses it', async () => {
    const send = server({ [`/courses/${doc.id}`]: publicDoc(doc) });
    const course = await loadCourse(doc.id, ORIGIN, send);
    expect(course?.COURSE.number).toBe(doc.course.number);
    expect(course?.EXAMS.length).toBe(doc.exams.length);
  });

  it('answers undefined for a course the server does not have', async () => {
    expect(await loadCourse('nosuch', ORIGIN, server({}))).toBeUndefined();
  });

  it('refuses a malformed answer, and asks again on the next try', async () => {
    const bad = server({ '/courses': [{ id: '../x' }] });
    await expect(loadCourseList(ORIGIN, bad)).rejects.toThrow();
    const good = server({ '/courses': [] });
    expect(await loadCourseList(ORIGIN, good)).toEqual([]);
  });

  it('fails when the server fails, or cannot be reached', async () => {
    const down = vi.fn<typeof fetch>(async () => new Response(null, { status: 503 }));
    await expect(loadCourse(doc.id, ORIGIN, down)).rejects.toThrow(/503/);
    const offline = vi.fn<typeof fetch>(async () => {
      throw new TypeError('offline');
    });
    await expect(loadCourse(doc.id, ORIGIN, offline)).rejects.toThrow();
  });
});
