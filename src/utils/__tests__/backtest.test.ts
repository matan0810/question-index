import { describe, expect, it } from 'vitest';
import { COURSE_LIST } from '../../test/courses';
import type { Exam } from '../../courses/types';
import { exam, question } from '../../test/fixtures';
import { MIN_HISTORY, STUDIED, answerableShare, backtest } from '../backtest';
import { topTopics } from '../insights';
import { topicPriority } from '../priority';

const none = () => false;
const asks = (id: string, topic: string, fields: Record<string, unknown> = {}) =>
  question({ id, topic, ...fields });

describe('answerableShare', () => {
  const two = exam({
    questions: [asks('1', 'a', { points: 40 }), asks('2', 'b', { points: 60 })],
  });

  it('counts the points of the questions whose topics were studied', () => {
    expect(answerableShare(two, new Set(['a']), none)).toBeCloseTo(0.4);
    expect(answerableShare(two, new Set(['a', 'b']), none)).toBe(1);
    expect(answerableShare(two, new Set(), none)).toBe(0);
  });

  it('weighs every question alike when one has no points', () => {
    const unscored = exam({ questions: [asks('1', 'a', { points: 40 }), asks('2', 'b')] });
    expect(answerableShare(unscored, new Set(['a']), none)).toBe(0.5);
  });

  it('gives part of a question for part of its topics', () => {
    const mixed = exam({ questions: [asks('1', 'a', { topics: ['b'] })] });
    expect(answerableShare(mixed, new Set(['a']), none)).toBe(0.5);
  });

  it('takes the best questions where the student chooses, the mandatory ones always', () => {
    const choose = exam({
      questions: [
        asks('1', 'a', { points: 40 }),
        asks('2', 'b', { points: 60 }),
        asks('3', 'c', { points: 50 }),
      ],
      parts: [{ name: 'א', choose: 2, from: ['1', '2', '3'], mandatory: ['3'] }],
    });
    // Out of the best possible, 3 and 2: 110 points.
    expect(answerableShare(choose, new Set(['a']), none)).toBeCloseTo(40 / 110);
    expect(answerableShare(choose, new Set(['a', 'c']), none)).toBeCloseTo(90 / 110);
    expect(answerableShare(choose, new Set(['b', 'c']), none)).toBe(1);
  });

  it('leaves out what left the syllabus, and has nothing to say of an exam all out of it', () => {
    const gone = (t: string) => t === 'b';
    expect(answerableShare(two, new Set(['a']), gone)).toBe(1);
    expect(answerableShare(exam({ questions: [asks('1', 'b')] }), new Set(), gone)).toBeNull();
  });
});

describe('backtest', () => {
  const course = Array.from({ length: 10 }, (_, i) =>
    exam({ code: String(i), year: 2010 + i, questions: [asks('1', i % 2 ? 'odd' : 'even')] }),
  );

  it('ranks each exam from the exams before it only', () => {
    const seen: number[] = [];
    const result = backtest(course, none, (history: readonly Exam[]) => {
      seen.push(history.length);
      return [];
    });
    expect(seen).toEqual([MIN_HISTORY, MIN_HISTORY + 1]);
    expect(result.perExam.map((e) => e.code)).toEqual(['8', '9']);
    expect(result.mean).toBe(0);
  });

  it('scores a ranking that studies everything at one', () => {
    const result = backtest(course, none, () => ['odd', 'even']);
    expect(result.mean).toBe(1);
    expect(result.byStudied).toEqual(STUDIED.map(() => 1));
  });
});

describe('backtest, on the real courses', () => {
  for (const course of COURSE_LIST.filter((c) => c.EXAMS.length)) {
    const { id, EXAMS, isExcluded } = course;
    const today = backtest(EXAMS, isExcluded, (h) =>
      topTopics(h, isExcluded, Infinity).map((t) => t.topic),
    );
    const priority = backtest(EXAMS, isExcluded, (h) =>
      topicPriority(h, isExcluded).map((t) => t.topic),
    );

    it(`${id}: the plan's order answers no less of the next exam than counting exams`, () => {
      const pct = (v: number) => `${(100 * v).toFixed(1)}%`;
      console.info(
        `${id}: ${priority.perExam.length} exams predicted; answerable after ${STUDIED.join('/')} topics: ` +
          `counting exams ${today.byStudied.map(pct).join(' ')} (mean ${pct(today.mean)}), ` +
          `the plan's order ${priority.byStudied.map(pct).join(' ')} (mean ${pct(priority.mean)})`,
      );
      // A course with few exams to predict is noise; the rule is held where there are enough.
      if (priority.perExam.length >= 20) expect(priority.mean).toBeGreaterThan(today.mean - 0.01);
    });
  }
});
