import { describe, expect, it } from 'vitest';
import { COURSE_LIST } from '../../test/courses';
import { walkIndex, walkResume, walkSteps } from '../planWalk';
import { planLadders } from '../studyPlan';
import { topTopics } from '../insights';

const q = (key: string) => ({ key });
const LADDERS: Record<string, string[]> = { a: ['a1', 'a2', 'a3'], b: ['b1', 'a2'], c: [] };
const ladder = (topic: string) => (LADDERS[topic] ?? []).map(q);
const shape = (steps: ReturnType<typeof walkSteps<{ key: string }>>) =>
  steps.map(
    (s) => `${s.topic}:${s.found.key}${s.lastOfTopic ? '.' : ''}${s.tag ? `!${s.tag}` : ''}`,
  );

describe('walkSteps', () => {
  it("walks today's topics in order, each question once, then the review and hard ones", () => {
    const extras = [
      { topic: 'd', found: q('d4'), tag: 'review' as const },
      { topic: 'e', found: q('e1'), tag: 'hard' as const },
    ];
    expect(shape(walkSteps(['a', 'b', 'c'], ladder, extras))).toEqual([
      'a:a1',
      'a:a2',
      'a:a3.',
      'b:b1.',
      'd:d4!review',
      'e:e1!hard',
    ]);
  });

  it('walks a question already walked only once', () => {
    expect(shape(walkSteps(['b'], ladder, []))).toEqual(['b:b1', 'b:a2.']);
    const twice = [
      { topic: 'a', found: q('a2'), tag: 'review' as const },
      { topic: 'e', found: q('e1'), tag: 'hard' as const },
      { topic: 'e', found: q('e1'), tag: 'hard' as const },
    ];
    expect(walkSteps(['a'], ladder, twice)).toHaveLength(4);
  });
});

describe('walkIndex and walkResume', () => {
  const steps = walkSteps(['a', 'b'], ladder, []);

  it('finds a question by its key, the first for an unknown one', () => {
    expect(walkIndex(steps, 'b1')).toBe(3);
    expect(walkIndex(steps, 'zz')).toBe(0);
  });

  it('resumes where the walk stopped, from the start when it did not, nowhere without steps', () => {
    expect(walkResume(steps, 'a3')).toBe(2);
    expect(walkResume(steps, '')).toBe(0);
    expect(walkResume([], 'a3')).toBeNull();
  });
});

describe('walkSteps, on every course', () => {
  for (const course of COURSE_LIST.filter((c) => c.EXAMS.length)) {
    it(`${course.COURSE.number}: a walk over the first topics has unique keys and every topic ends once`, () => {
      const topics = topTopics(course.EXAMS, course.isExcluded, 10).map((t) => t.topic);
      const { ladders } = planLadders(topics, course.EXAMS, course.TRAPS, new Set());
      const steps = walkSteps(topics, (t) => ladders.get(t) ?? [], []);
      const keys = steps.map((s) => s.found.key);
      expect(new Set(keys).size).toBe(keys.length);
      const ends = steps.filter((s) => s.lastOfTopic).map((s) => s.topic);
      expect(new Set(ends).size).toBe(ends.length);
      expect(steps.length).toBeGreaterThan(0);
    });
  }
});
