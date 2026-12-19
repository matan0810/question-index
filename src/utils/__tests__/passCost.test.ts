import { describe, expect, it } from 'vitest';
import { COURSE_LIST } from '../../test/courses';
import { passCost } from '../passCost';

describe('passCost, on every course', () => {
  for (const course of COURSE_LIST.filter((c) => c.EXAMS.length)) {
    it(`${course.id}: keeps most of an exam on average, less on the worst one`, () => {
      const cost = passCost(course.EXAMS, course.isExcluded);
      expect(cost).not.toBeNull();
      if (!cost) return;
      // On the data of December 2026: means of 87% to 92%, worst exams of 44% to 77%.
      expect(cost.mean).toBeGreaterThan(0.8);
      expect(cost.mean).toBeLessThan(1);
      expect(cost.worst).toBeLessThanOrEqual(cost.mean);
      expect(cost.worst).toBeGreaterThan(0.3);
    });
  }

  it('says nothing with too few exams', () => {
    expect(passCost([], () => false)).toBeNull();
  });
});
