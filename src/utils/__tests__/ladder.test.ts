import { describe, expect, it } from 'vitest';
import { COURSE_LIST } from '../../test/courses';
import type { Exam, Trap } from '../../courses/types';
import { exam, question } from '../../test/fixtures';
import { questionKeysByTopic } from '../insights';
import { questionKey } from '../keys';
import {
  courseLadders,
  ladderSize,
  LADDER_MAX,
  LADDER_MIN,
  LADDER_SIZE,
  sizedLadder,
  topicQuestions,
  withMore,
  type Rung,
} from '../ladder';
import { topicPriority } from '../priority';
import { examOfKey, reservedCodes } from '../reserved';
import { practiceTopics } from '../studyPlan';

// Exams a year apart, newest last in the list as in the course files.
const EXAMS: Exam[] = [
  exam({
    code: '2019_א_I',
    year: 2019,
    questions: [
      question({ id: '1', number: 1, topic: 'sum', type: 'compute' }),
      question({ id: '2', number: 2, topic: 'sum', type: 'proof' }),
    ],
  }),
  exam({
    code: '2021_א_I',
    year: 2021,
    questions: [
      question({ id: '1', number: 1, topic: 'sum', type: 'compute' }),
      question({ id: '2', number: 2, topic: 'other', topics: ['sum'], type: 'tf' }),
    ],
  }),
  exam({
    code: '2023_א_I',
    year: 2023,
    questions: [
      question({ id: '1', number: 1, topic: 'sum', type: 'compute' }),
      question({ id: '2', number: 2, topic: 'other', topics: ['sum'], type: 'compute' }),
      { id: '3', number: 3, topic: 'sum', missing: true },
    ],
  }),
];
const FAMILY: Trap = { id: 'classic', t: '', n: '', questions: ['2019_א_I__1', '2021_א_I__1'] };

const ladderFor = (topic: string, traps: Trap[] = [FAMILY], reserved = new Set<string>()) => {
  const { keys } = practiceTopics([topic], questionKeysByTopic(EXAMS), reserved);
  return courseLadders(EXAMS, traps, keys).get(topic) ?? [];
};
const shape = (ladder: readonly Rung[]) => ladder.map((r) => `${r.role}:${r.key}`);

describe('courseLadders', () => {
  it('starts from the newest question of the family, then the newest, then another type', () => {
    expect(shape(ladderFor('sum'))).toEqual([
      'typical:2021_א_I__1',
      'newest:2023_א_I__1',
      'otherType:2019_א_I__2',
    ]);
  });

  it('prefers a question mainly about the topic to a newer one that only touches it', () => {
    expect(ladderFor('sum', [])[0]?.key).toBe('2023_א_I__1');
  });

  it('skips a family with too few questions mainly about the topic', () => {
    const thin: Trap = { id: 'thin', t: '', n: '', questions: ['2019_א_I__1', '2021_א_I__2'] };
    expect(ladderFor('sum', [thin]).map((r) => r.role)).toEqual(['newest', 'otherType', 'more']);
  });

  it('fills with more of the topic when no other type is left, and stays short when it must', () => {
    expect(shape(ladderFor('other'))).toEqual(['newest:2023_א_I__2', 'otherType:2021_א_I__2']);
    const oneType = EXAMS.map((e) => ({
      ...e,
      questions: e.questions.map((q) => ({ ...q, type: 'compute' })),
    }));
    const { keys } = practiceTopics(['sum'], questionKeysByTopic(oneType), new Set());
    const roles = courseLadders(oneType, [], keys)
      .get('sum')
      ?.map((r) => r.role);
    expect(roles).toEqual(['newest', 'more', 'more']);
  });

  it('never gives a reserved exam or a missing question, and a topic with none has no ladder', () => {
    const ladder = ladderFor('sum', [FAMILY], new Set(['2023_א_I']));
    expect(ladder.some((r) => r.exam.code === '2023_א_I')).toBe(false);
    expect(ladderFor('sum').some((r) => r.key === '2023_א_I__3')).toBe(false);
    const gone = courseLadders(EXAMS, [], new Map([['sum', ['2023_א_I__3']]]));
    expect(gone.has('sum')).toBe(false);
  });

  it('orders exams of the same date by their place in the course, the later first', () => {
    const twins = [
      exam({ code: 'a', year: 2020, questions: [question({ id: '1', topic: 't', type: 'x' })] }),
      exam({ code: 'b', year: 2020, questions: [question({ id: '1', topic: 't', type: 'x' })] }),
    ];
    const ladder = courseLadders(twins, [], new Map([['t', ['a__1', 'b__1']]])).get('t');
    expect(ladder?.map((r) => r.key)).toEqual(['b__1', 'a__1']);
  });
});

describe('withMore', () => {
  it('adds the next questions in ladder order that are not on the ladder, as many as there are', () => {
    const { keys } = practiceTopics(['sum'], questionKeysByTopic(EXAMS), new Set());
    const all = topicQuestions(EXAMS, keys).get('sum') ?? [];
    const ladder = ladderFor('sum');
    const one = withMore(ladder, all, 1);
    expect(one).toHaveLength(ladder.length + 1);
    expect(one.slice(0, ladder.length)).toEqual(ladder);
    expect(new Set(one.map((r) => r.key)).size).toBe(one.length);
    expect(one.at(-1)?.role).toBe('more');
    expect(withMore(ladder, all, 99)).toHaveLength(all.length);
    expect(withMore(ladder, all, 0)).toEqual(ladder);
  });
});

describe('ladderSize', () => {
  it('gives more questions to a topic the more days it has', () => {
    expect(ladderSize(18, 3)).toBe(LADDER_MIN);
    expect(ladderSize(12, 6)).toBe(4);
    expect(ladderSize(5, 10)).toBe(LADDER_MAX);
    expect(ladderSize(10, 4)).toBeGreaterThan(ladderSize(10, 2));
  });
  it('falls back to the usual ladder with no topics or no days', () => {
    expect(ladderSize(0, 4)).toBe(LADDER_SIZE);
    expect(ladderSize(4, 0)).toBe(LADDER_SIZE);
  });
});

describe('sizedLadder', () => {
  it('cuts the ladder or grows it in ladder order, then adds what was asked', () => {
    const { keys } = practiceTopics(['sum'], questionKeysByTopic(EXAMS), new Set());
    const all = topicQuestions(EXAMS, keys).get('sum') ?? [];
    const ladder = ladderFor('sum');
    expect(sizedLadder(ladder, all, 1, 0)).toEqual(ladder.slice(0, 1));
    expect(sizedLadder(ladder, all, 1, 1)).toHaveLength(2);
    expect(sizedLadder(ladder, all, ladder.length, 0)).toEqual(ladder);
    expect(sizedLadder(ladder, all, 99, 0)).toHaveLength(all.length);
  });
});

describe('courseLadders, on every course', () => {
  for (const course of COURSE_LIST.filter((c) => c.EXAMS.length)) {
    const reserved = new Set(reservedCodes(course.EXAMS, null));
    const ranked = topicPriority(course.EXAMS, course.isExcluded).map((t) => t.topic);
    const practice = practiceTopics(ranked, questionKeysByTopic(course.EXAMS), reserved);
    const ladders = courseLadders(course.EXAMS, course.TRAPS, practice.keys);
    const solvable = (topic: string) =>
      (practice.keys.get(topic) ?? []).filter((k) => {
        const e = course.EXAMS.find((x) => x.code === examOfKey(k));
        return e?.questions.some((q) => questionKey(e, q) === k && !q.missing);
      });

    it(`${course.id}: each topic gives up to ${LADDER_SIZE} of its own questions, none reserved`, () => {
      for (const topic of practice.topics) {
        const ladder = ladders.get(topic) ?? [];
        const keys = ladder.map((r) => r.key);
        expect(keys.length).toBe(Math.min(LADDER_SIZE, new Set(solvable(topic)).size));
        expect(new Set(keys).size).toBe(keys.length);
        for (const k of keys) {
          expect(practice.keys.get(topic)).toContain(k);
          expect(reserved.has(examOfKey(k))).toBe(false);
        }
      }
    });

    it(`${course.id}: a typical question belongs to a family`, () => {
      const typical = [...ladders.values()].flatMap((l) => l.filter((r) => r.role === 'typical'));
      for (const r of typical)
        expect(course.TRAPS.some((t) => t.questions?.includes(r.key))).toBe(true);
      if (course.TRAPS.some((t) => t.questions?.length)) expect(typical.length).toBeGreaterThan(0);
    });
  }
});
