import { describe, expect, it } from 'vitest';
import { DataError } from '../../../shared/check';
import { parseCourseDoc, publicDoc } from '../../../shared/courseDoc';
import { courseFromDoc } from '../fromDoc';
import { COURSE_DOCS, COURSE_REGISTRY } from '../index';

// The database keeps each course as one JSON document: every real course goes there and back
// unchanged, and anything malformed is refused with where it went wrong.
describe.each(COURSE_DOCS.map((d) => [d.id, d] as const))('course %s as a document', (id, doc) => {
  const sent = JSON.parse(JSON.stringify(doc)) as unknown;

  it('passes the shared checks', () => {
    expect(() => parseCourseDoc(sent)).not.toThrow();
  });

  it('comes back as the same course', () => {
    const back = courseFromDoc(parseCourseDoc(sent));
    const was = COURSE_REGISTRY[id];
    expect({ ...back, isExcluded: null }).toEqual({ ...was, isExcluded: null });
    expect(back.isExcluded('no_such_topic')).toBe(false);
  });

  it('keeps answers and notes out of what students get', () => {
    const shown = JSON.stringify(publicDoc(doc));
    expect(shown).not.toMatch(/"answer":|"check":/);
  });
});

describe('a malformed document', () => {
  const [doc] = COURSE_DOCS;
  if (!doc) throw new Error('no course');
  const copy = (): Record<string, unknown> =>
    JSON.parse(JSON.stringify(doc)) as Record<string, unknown>;
  const refused = (value: unknown, where: RegExp) => {
    expect(() => parseCourseDoc(value)).toThrow(DataError);
    expect(() => parseCourseDoc(value)).toThrow(where);
  };

  it('is refused for an unexpected field', () => refused({ ...copy(), extra: 1 }, /extra/));
  it('is refused for a wrong type', () => refused({ ...copy(), position: 'x' }, /position/));
  it('is refused for a bad id', () => refused({ ...copy(), id: '../x' }, /id/));
  it('is refused for an unknown topic', () => {
    const bad = copy();
    const exams = bad.exams as { questions: Record<string, unknown>[] }[];
    const q = exams[0]?.questions.find((x) => typeof x.topic === 'string');
    if (q) q.topic = 'no_such_topic';
    else
      exams[0]?.questions.push({ id: 'zz', summary: 's', type: 'compute', topic: 'no_such_topic' });
    refused(bad, /no_such_topic/);
  });
  it('is refused when it is not an object', () => refused('nope', /not an object/));
});
