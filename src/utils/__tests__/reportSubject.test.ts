import { describe, expect, it } from 'vitest';
import { COURSE_REGISTRY } from '../../test/courses';
import { questionKey } from '../keys';
import { reportSubject } from '../reportSubject';

describe('the subject of a report', () => {
  it('finds every question of every course by its key', () => {
    for (const course of Object.values(COURSE_REGISTRY))
      for (const exam of course.EXAMS)
        for (const q of exam.questions)
          expect(reportSubject(course.EXAMS, questionKey(exam, q))?.exam).toBe(exam);
  });

  it('knows nothing of a key that is not there', () => {
    expect(reportSubject(COURSE_REGISTRY.discrete?.EXAMS ?? [], 'nope__1')).toBeUndefined();
  });
});
