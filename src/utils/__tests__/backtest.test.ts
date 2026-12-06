import { describe, expect, it } from 'vitest';
import { COURSE_REGISTRY } from '../../courses';
import { exam, question } from '../../test/fixtures';
import { coverageBacktest } from '../backtest';

const none = () => false;
const year = (y: number, topics: string[]) =>
  exam({
    code: String(y),
    year: y,
    questions: topics.map((t, i) => question({ id: String(i), topic: t })),
  });

describe('coverageBacktest', () => {
  // Four years of "a" and "b", then a year asking "a" and "c": the top topic covers half.
  const exams = [2001, 2002, 2003, 2004]
    .map((y) => year(y, ['a', 'a', 'b']))
    .concat(year(2005, ['a', 'c']));

  it('tests a year against the topics most frequent before it', () => {
    expect(coverageBacktest(exams, none, 1)).toEqual({
      topics: 1,
      share: 0.5,
      forEnough: null,
      years: 1,
    });
  });

  it('leaves out topics that left the syllabus', () => {
    expect(coverageBacktest(exams, (t) => t === 'a', 1)?.share).toBe(0);
  });

  it('says nothing with too few years before', () => {
    expect(coverageBacktest(exams.slice(1), none, 1)).toBeNull();
  });

  // The real data, as recorded in issue #8 on 2026-12-06.
  it.each([
    ['infi2', 0.8, 10],
    ['algebra2', 0.6, 19],
    ['discrete', 0.52, 23],
  ] as const)(
    '%s: the 10 most frequent topics, and the topics for 80%%',
    (id, share, forEnough) => {
      const course = COURSE_REGISTRY[id];
      if (!course) throw new Error(id);
      const result = coverageBacktest(course.EXAMS, course.isExcluded, 10);
      expect(result?.share).toBeCloseTo(share, 1);
      expect(result?.forEnough).toBe(forEnough);
    },
  );
});
