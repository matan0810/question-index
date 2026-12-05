import { describe, it, expect } from 'vitest';
import { chapterWeights, examProgress, groupExams, nextExam, paperSections } from '../examPaper';
import { exam, question } from '../../test/fixtures';
import { COURSE_REGISTRY } from '../../courses';

const q = (id: string, number: number, fields: Record<string, unknown> = {}) =>
  question({ id, number, ...fields });

describe('paperSections', () => {
  it('keeps an exam in one piece when it has one part or none, by question number', () => {
    const e = exam({
      parts: [{ name: 'כל המבחן', choose: 2, points: 100 }],
      questions: [q('b', 2), q('a', 1)],
    });
    const [only, ...rest] = paperSections(e);
    expect(rest).toEqual([]);
    expect(only?.name).toBeNull();
    expect(only?.choose).toBe(2);
    expect(only?.questions.map((x) => x.id)).toEqual(['a', 'b']);
  });

  it('follows the parts, normalises their names and puts the unplaced last', () => {
    const e = exam({
      parts: [
        { name: "חלק ב'", from: ['3', '1'], choose: 1 },
        { name: 'חלק (א)', from: ['2'] },
      ],
      questions: [q('1', 1), q('2', 2), q('3', 3), q('4', 4)],
    });
    const sections = paperSections(e);
    expect(sections.map((s) => s.name)).toEqual(['חלק ב', 'חלק א', null]);
    expect(sections.map((s) => s.questions.map((x) => x.id))).toEqual([['1', '3'], ['2'], ['4']]);
  });
});

describe('chapterWeights', () => {
  it('weighs chapters by points', () => {
    const e = exam({
      questions: [
        q('1', 1, { chapter: 'א', points: 10 }),
        q('2', 2, { chapter: 'ב', points: 30 }),
        { id: '3', missing: true, points: 20 },
      ],
    });
    expect(Object.fromEntries(chapterWeights(e))).toEqual({ א: 10, ב: 30 });
  });

  it('counts questions when the exam has no points', () => {
    const e = exam({ questions: [q('1', 1, { chapter: 'א' }), q('2', 2, { chapter: 'א' })] });
    expect(Object.fromEntries(chapterWeights(e))).toEqual({ א: 2 });
  });
});

describe('examProgress', () => {
  it('counts marks on the exam’s questions, skipping missing ones', () => {
    const e = exam({ code: 'x', questions: [q('1', 1), q('2', 2), { id: '3', missing: true }] });
    const p = examProgress(
      e,
      (k) => k === 'x__1',
      (k, l) => k === 'x__2' && l === 'hard',
    );
    expect(p).toEqual({ total: 2, done: 1, hard: 1, later: 0, marks: ['done', 'hard'] });
  });
});

describe('groupExams and nextExam', () => {
  const list = [
    exam({ code: 'a', year: 2025, lecturers: ['x'] }),
    exam({ code: 'b', year: 2025, lecturers: ['y'] }),
    exam({ code: 'c', year: 2024, lecturers: ['y'] }),
  ];
  it('groups consecutive exams', () => {
    expect(groupExams(list, 'year').map((g) => [g.label, g.exams.length])).toEqual([
      ['2025', 2],
      ['2024', 1],
    ]);
    expect(groupExams(list, 'lecturer').map((g) => g.exams.length)).toEqual([1, 2]);
  });
  it('finds the next exam in the list', () => {
    expect(nextExam(list, 'a')?.code).toBe('b');
    expect(nextExam(list, 'c')).toBeNull();
    expect(nextExam(list, 'nope')).toBeNull();
  });
});

describe('on the real data', () => {
  for (const [id, course] of Object.entries(COURSE_REGISTRY)) {
    it(`${id}: every question lands in exactly one section, every chapter is known`, () => {
      const chapters = new Set(course.CHAPTERS.map((c) => c.key));
      for (const e of course.EXAMS) {
        const placed = paperSections(e).flatMap((s) => s.questions.map((x) => x.id));
        expect([...placed].sort()).toEqual(e.questions.map((x) => x.id).sort());
        for (const ch of chapterWeights(e).keys()) expect(chapters.has(ch)).toBe(true);
      }
    });
  }
});
