import { expect, it } from 'vitest';
import { COURSE_REGISTRY } from '../../test/courses';

// `Exam.code` names an exam's year, semester and session, so a code never has to change
// meaning. Algebra 2 and Discrete Mathematics follow it in full; the other courses keep the codes they were entered
// with until their own review.
const STRICT = ['algebra2', 'discrete', 'infi2'];
const SEMESTER: Record<string, string> = { w: 'winter', s: 'spring' };

it.each(STRICT)('%s names each exam by its year, semester and session', (id) => {
  for (const exam of COURSE_REGISTRY[id]?.EXAMS ?? []) {
    const match = /^(\d{4})(w|s)_([אבג])_I$/.exec(exam.code);
    expect(match, exam.code).not.toBeNull();
    const [, year = '', season = '', moed] = match ?? [];
    expect([Number(year), SEMESTER[season], moed], exam.code).toEqual([
      exam.year,
      exam.semester,
      exam.moed,
    ]);
  }
});
