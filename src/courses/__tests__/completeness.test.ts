import { describe, it, expect } from 'vitest';
import { dataGaps, formatGap } from '../completeness';
import { COURSE_REGISTRY } from '../../test/courses';
import { exam, question } from '../../test/fixtures';

describe('dataGaps', () => {
  it('names each recommended field that is not filled, with how much is missing', () => {
    const gaps = dataGaps({
      EXAMS: [
        exam({
          code: 'a',
          date: '01.02.20',
          lecturers: ['x'],
          verified: true,
          parts: [{ name: 'כל המבחן' }],
          questions: [question({ points: 10 }), question({ id: '2' }), { id: '3', missing: true }],
        }),
      ],
      TRAPS: [],
    });
    expect(gaps.map((g) => [g.field, g.missing, g.of])).toEqual([
      ['question points', 1, 2],
      ['question text', 1, 3],
      ['families of recurring questions', 1, 1],
      ['exams to compare recent years with', 1, 1],
    ]);
    const [first] = gaps;
    if (!first) throw new Error('expected a gap');
    expect(formatGap(first)).toMatch(/^question points: 1 of 2 missing\. Enables/);
  });
});

// The report itself: `npm run data:report` shows it, and CI prints it on every run. It never
// fails; what the site needs to work is enforced in courseData.test.ts.
describe('data report', () => {
  for (const [id, course] of Object.entries(COURSE_REGISTRY)) {
    it(id, () => {
      const gaps = dataGaps(course);
      const lines = gaps.length ? gaps.map(formatGap) : ['complete'];
      for (const line of lines)
        console.info(
          process.env.GITHUB_ACTIONS ? `::notice title=Data, ${id}::${line}` : `${id}: ${line}`,
        );
      expect(gaps.every((g) => g.missing <= g.of)).toBe(true);
    });
  }
});
