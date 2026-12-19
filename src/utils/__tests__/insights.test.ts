import { describe, it, expect } from 'vitest';
import {
  pointsByTopic,
  pointsCoverage,
  questionKeysByTopic,
  rareTopics,
  splitPeriods,
  studyStanding,
  topicChapters,
  topicChanges,
  topicTrends,
  topTopics,
  typeMix,
} from '../insights';
import { exam, question } from '../../test/fixtures';
import { questionKey } from '../keys';
import type { Question } from '../../courses/types';
import { COURSE_REGISTRY } from '../../test/courses';

const none = () => false;
// Eight exams a year apart: topic "a" in every one, "b" only in the last three, "c" only
// in the first five.
const series = Array.from({ length: 8 }, (_, i) =>
  exam({
    code: `e${i}`,
    year: 2010 + i,
    questions: [
      question({ id: 'q1', topic: 'a', type: 'proof', points: 20 }),
      question({
        id: 'q2',
        topic: i >= 5 ? 'b' : 'c',
        type: i >= 5 ? 'calc' : 'proof',
        points: 10,
      }),
    ],
  }),
);

describe('splitPeriods', () => {
  it('splits off the last three years', () => {
    const { recent, earlier, from } = splitPeriods(series);
    expect(recent.map((e) => e.year)).toEqual([2015, 2016, 2017]);
    expect(earlier).toHaveLength(5);
    // Three recent exams are too few to compare.
    expect(from).toBeNull();
  });

  it('compares once both sides hold enough exams', () => {
    const more = [...series, exam({ code: 'x', year: 2017 })];
    expect(splitPeriods(more).from).toBe(2015);
  });

  it('copes with no exams', () => {
    expect(splitPeriods([]).from).toBeNull();
  });

  it("starts recent at the course's own year when it has one", () => {
    const { recent, earlier, from } = splitPeriods(series, 2014);
    expect(recent.map((e) => e.year)).toEqual([2014, 2015, 2016, 2017]);
    expect(earlier).toHaveLength(4);
    expect(from).toBe(2014);
  });

  it('marks trends from that year too', () => {
    // From 2015, b is in all 3 recent exams and none before: still too few to compare.
    expect(topicTrends(series, none, 2015).get('b')?.trend).toBeNull();
    // From 2014, b is in 3 of 4 recent exams against none of 4 before.
    expect(topicTrends(series, none, 2014).get('b')?.trend).toBe('up');
  });
});

describe('topicTrends', () => {
  const more = [...series, exam({ code: 'x', year: 2017 })];
  const trends = topicTrends(more, none);

  it('marks a topic that grew as rising and one that faded as falling', () => {
    expect(trends.get('b')).toMatchObject({ recent: 3, earlier: 0, trend: 'up' });
    expect(trends.get('c')).toMatchObject({ recent: 0, earlier: 5, trend: 'down' });
  });

  it('leaves a steady topic unmarked', () => {
    expect(trends.get('a')?.trend).toBeNull();
  });

  it('skips excluded topics', () => {
    expect(topicTrends(more, (t) => t === 'b').has('b')).toBe(false);
  });
});

describe('topicChanges', () => {
  const more = [...series, exam({ code: 'x', year: 2017 })];

  it('lists the risers and the fallers apart', () => {
    const { ups, downs } = topicChanges(more, none, 6);
    expect(ups.map((t) => t.topic)).toEqual(['b']);
    expect(downs.map((t) => t.topic)).toEqual(['c']);
  });

  it('keeps at most n of each', () => {
    expect(topicChanges(more, none, 0)).toEqual({ ups: [], downs: [] });
  });
});

describe('pointsByTopic', () => {
  it('gives a subpart with its own topic its points, and the rest to the main topic', () => {
    const e = exam({
      questions: [
        question({
          topic: 'a',
          points: 25,
          subparts: [
            { id: 'א', topic: 'b', points: 10 },
            { id: 'ב', topic: 'a', points: 15 },
          ],
        }),
        { id: 'm', missing: true, points: 20 },
      ],
    });
    expect(Object.fromEntries(pointsByTopic([e], none))).toEqual({ a: 15, b: 10 });
  });
});

describe('topTopics', () => {
  it('ranks by exams, then points, with points per exam', () => {
    const top = topTopics(series, none, 2);
    expect(top.map((t) => t.topic)).toEqual(['a', 'c']);
    expect(top[0]?.pointsPerExam).toBe(20);
    expect(top[0]?.chapter).toBe('א');
  });

  it('is empty without exams', () => {
    expect(topTopics([], none, 5)).toEqual([]);
  });
});

describe('rareTopics', () => {
  it('lists topics in two exams or fewer, the rarest first', () => {
    const e = [
      exam({ code: '1', questions: [question({ topic: 'x' }), question({ topic: 'y' })] }),
      exam({ code: '2', questions: [question({ topic: 'x' })] }),
      exam({ code: '3', questions: [question({ topic: 'x' })] }),
    ];
    expect(rareTopics(e, none)).toEqual([{ topic: 'y', exams: 1 }]);
    // One already listed as rising or falling is not said again.
    expect(rareTopics(e, none, new Set(['y']))).toEqual([]);
  });
});

describe('pointsCoverage', () => {
  it('climbs to one, the most valuable topic first', () => {
    expect(pointsCoverage(series, none).map((s) => s.share)).toEqual([160 / 240, 210 / 240, 1]);
  });

  it('names its topics in that order', () => {
    expect(pointsCoverage(series, none).map((s) => s.topic)).toEqual(['a', 'c', 'b']);
  });

  it('is empty without points', () => {
    expect(pointsCoverage([exam()], none)).toEqual([]);
  });
});

describe('topicChapters', () => {
  it('takes the chapter of most of the topic’s questions', () => {
    const e = exam({
      questions: [
        question({ topic: 't', chapter: 'א' }),
        question({ topic: 't', chapter: 'ב' }),
        question({ topic: 't', chapter: 'ב' }),
      ],
    });
    expect(topicChapters([e]).get('t')).toBe('ב');
  });

  it('places a topic that is never a main topic by the questions it appears in', () => {
    const e = exam({
      questions: [
        question({ topic: 't', chapter: 'א', topics: ['side'] }),
        question({ topic: 'u', chapter: 'ג', subparts: [{ id: 'א', topic: 'side' }] }),
        question({ topic: 'v', chapter: 'ג', topics: ['side', 't'] }),
      ],
    });
    expect(topicChapters([e]).get('side')).toBe('ג');
    expect(topicChapters([e]).get('t')).toBe('א');
  });
});

describe('typeMix', () => {
  it('compares the types of recent and earlier exams', () => {
    const more = [...series, exam({ code: 'x', year: 2017 })];
    const mix = typeMix(more, 1);
    expect(mix?.types).toEqual(['proof']);
    expect(mix?.recent).toEqual([0.5]);
    expect(mix?.earlier).toEqual([1]);
    expect(mix?.otherRecent).toBe(0.5);
  });

  it('is null when there is nothing to compare', () => {
    expect(typeMix(series, 5)).toBeNull();
  });
});

describe('studyStanding', () => {
  const keys = new Map([
    ['a', ['e0__q1']],
    ['b', ['e5__q2']],
    ['c', ['e0__q2']],
  ]);
  it('counts practised topics and skips hard ones for next up', () => {
    const s = studyStanding(
      ['a', 'b', 'c'],
      keys,
      (k) => k === 'e0__q1',
      (k) => k === 'e5__q2',
    );
    expect(s).toEqual({ practised: ['a'], next: 'c' });
  });

  it('keys questions as the saved progress does', () => {
    const first = series[0];
    const q = first?.questions[0];
    if (!first || !q) throw new Error('fixture');
    expect(questionKey(first, q)).toBe('e0__q1');
    expect(questionKeysByTopic(series).get('b')).toEqual(['e5__q2', 'e6__q2', 'e7__q2']);
  });
});

// A course just scaffolded has no exams yet, and nothing to check.
const coursesWithExams = Object.entries(COURSE_REGISTRY).filter(([, c]) => c.EXAMS.length);

describe('on the real data', () => {
  for (const [id, course] of coursesWithExams) {
    describe(id, () => {
      const { EXAMS, isExcluded, TOPIC_HE, CHAPTERS, QUESTION_TYPES } = course;
      const chapterKeys = new Set(CHAPTERS.map((c) => c.key));
      // A course entered without points (infi2) shows no points, coverage or curve.
      const hasPoints = EXAMS.some((e) => e.questions.some((q) => q.points));

      it('ranks known topics, each with a chapter and plausible points', () => {
        const top = topTopics(EXAMS, isExcluded, 8);
        expect(top).toHaveLength(8);
        for (const t of top) {
          expect(TOPIC_HE[t.topic]).toBeDefined();
          expect(isExcluded(t.topic)).toBe(false);
          expect(t.chapter !== undefined && chapterKeys.has(t.chapter)).toBe(true);
          expect(t.exams).toBeLessThanOrEqual(EXAMS.length);
          if (hasPoints) expect(t.pointsPerExam).toBeGreaterThan(0);
          expect(t.pointsPerExam).toBeLessThanOrEqual(100);
        }
      });

      it('has points that add up to the exams’ points, less those of cancelled parts', () => {
        const total = [...pointsByTopic(EXAMS, () => false).values()].reduce((s, v) => s + v, 0);
        const cancelled = (q: Question) =>
          (q.subparts ?? []).reduce((s, sp) => s + (sp.cancelled ? (sp.points ?? 0) : 0), 0);
        const expected = EXAMS.flatMap((e) => e.questions).reduce(
          (s, q) => s + (q.missing || !q.topic ? 0 : (q.points ?? 0) - cancelled(q)),
          0,
        );
        expect(total).toBeCloseTo(expected);
      });

      it('has a coverage curve that rises to one', () => {
        const curve = pointsCoverage(EXAMS, isExcluded).map((s) => s.share);
        if (!hasPoints) return expect(curve).toEqual([]);
        expect(curve.at(-1)).toBeCloseTo(1);
        curve.forEach((v, i) => i && expect(v).toBeGreaterThanOrEqual(curve[i - 1] ?? 0));
      });

      it('orders what rose and fell by how far it moved', () => {
        const { recent, earlier } = splitPeriods(EXAMS);
        const moved = (t: { recent: number; earlier: number }) =>
          t.recent / recent.length - t.earlier / earlier.length;
        const { ups, downs } = topicChanges(EXAMS, isExcluded, 6);
        for (const [list, trend] of [
          [ups, 'up'],
          [downs, 'down'],
        ] as const) {
          expect(list.length).toBeLessThanOrEqual(6);
          for (const t of list) expect(t.trend).toBe(trend);
          const shifts = list.map((t) => Math.abs(moved(t)));
          expect(shifts).toEqual([...shifts].sort((a, b) => b - a));
        }
      });

      it('has enough exams on both sides of its recent year to compare', () => {
        expect(splitPeriods(EXAMS, course.RECENT_FROM_YEAR).from).not.toBeNull();
      });

      it('compares question types that the course defines', () => {
        const mix = typeMix(EXAMS, 5);
        // Without enough recent exams there is nothing to compare.
        if (splitPeriods(EXAMS).from === null) return expect(mix).toBeNull();
        for (const t of mix?.types ?? []) expect(QUESTION_TYPES[t]).toBeDefined();
        const sum = (mix?.recent ?? []).reduce((s, v) => s + v, 0) + (mix?.otherRecent ?? 0);
        expect(sum).toBeCloseTo(1);
      });
    });
  }
});
