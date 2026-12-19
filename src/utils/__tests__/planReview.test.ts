import { describe, expect, it } from 'vitest';
import { COURSE_LIST } from '../../test/courses';
import { topTopics } from '../insights';
import { pickReview } from '../planReview';
import { reservedCodes } from '../reserved';
import { planLadders } from '../studyPlan';

// Only keys matter to the pick.
const q = (key: string) => ({ key });
const rung = q;

// Topic a: 4 questions, 2 on its ladder; topic b: 3 questions, 1 on its ladder.
const QUESTIONS = new Map([
  ['a', ['a1', 'a2', 'a3', 'a4'].map(q)],
  ['b', ['b1', 'b2', 'b3'].map(q)],
  ['c', ['c1'].map(q)],
]);
const LADDERS = new Map([
  ['a', ['a1', 'a2'].map(rung)],
  ['b', ['b1'].map(rung)],
  ['c', ['c1'].map(rung)],
]);
const pick = (finished: string[], reviewed: string[] = []) => {
  const r = pickReview(finished, reviewed, QUESTIONS, LADDERS, new Set(QUESTIONS.keys()));
  return r && `${r.topic}:${r.found.key}`;
};

describe('pickReview', () => {
  it('gives the first question of a finished topic that is not on its ladder', () => {
    expect(pick(['a'])).toBe('a:a3');
  });

  it('takes the topic given the fewest reviews, then the one finished first', () => {
    expect(pick(['b', 'a'])).toBe('b:b2');
    expect(pick(['b', 'a'], ['b2'])).toBe('a:a3');
    expect(pick(['b', 'a'], ['b2', 'a3'])).toBe('b:b3');
  });

  it('never gives a question twice, and gives none when nothing is left or finished', () => {
    expect(pick(['a'], ['a3'])).toBe('a:a4');
    expect(pick(['a'], ['a3', 'a4'])).toBeNull();
    expect(pick(['c'])).toBeNull();
    expect(pick([])).toBeNull();
    expect(pick(['gone'])).toBeNull();
  });

  it('never gives a topic the exam no longer covers, though it was marked finished', () => {
    // A topic known while the whole course was the exam, then left out of a midterm.
    const r = pickReview(['a', 'b'], [], QUESTIONS, LADDERS, new Set(['b', 'c']));
    expect(r && `${r.topic}:${r.found.key}`).toBe('b:b2');
    expect(pickReview(['a'], [], QUESTIONS, LADDERS, new Set(['b']))).toBeNull();
  });
});

describe('pickReview, on every course', () => {
  for (const course of COURSE_LIST.filter((c) => c.EXAMS.length)) {
    it(`${course.id}: a review question belongs to its topic, off its ladder, never reserved`, () => {
      const { EXAMS, TRAPS, isExcluded } = course;
      const reserved = new Set(reservedCodes(EXAMS, null));
      const ranked = topTopics(EXAMS, isExcluded, Infinity).map((t) => t.topic);
      const { topics, ladders, questions } = planLadders(ranked, EXAMS, TRAPS, reserved);
      let given = 0;
      for (const topic of topics) {
        const r = pickReview([topic], [], questions, ladders, new Set(topics));
        if (!r) continue;
        given++;
        expect(r.topic).toBe(topic);
        expect(r.found.question.missing).toBeFalsy();
        expect(reserved.has(r.found.exam.code)).toBe(false);
        expect(questions.get(topic)?.some((c) => c.key === r.found.key)).toBe(true);
        expect(ladders.get(topic)?.some((c) => c.key === r.found.key)).toBe(false);
      }
      // Most topics have more questions than their ladder holds.
      expect(given).toBeGreaterThan(topics.length / 2);
    });
  }
});
