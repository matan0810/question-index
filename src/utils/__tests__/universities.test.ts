import { describe, expect, it } from 'vitest';
import { COURSE_LIST } from '../../test/courses';
import { byUniversity } from '../universities';

describe('byUniversity', () => {
  it('keeps the first order of universities and of courses within each', () => {
    const list = [
      { id: 'a', u: 'x' },
      { id: 'b', u: 'y' },
      { id: 'c', u: 'x' },
    ];
    expect(byUniversity(list, (c) => c.u)).toEqual([
      { university: 'x', courses: [list[0], list[2]] },
      { university: 'y', courses: [list[1]] },
    ]);
  });

  it('places every real course once', () => {
    const groups = byUniversity(COURSE_LIST, (c) => c.COURSE.university);
    expect(groups.flatMap((g) => g.courses)).toHaveLength(COURSE_LIST.length);
    for (const g of groups) expect(g.university.trim()).not.toBe('');
  });
});
