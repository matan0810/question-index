import { describe, expect, it } from 'vitest';
import { COURSE_LIST } from '../../test/courses';
import { topicChapters } from '../insights';
import {
  calendar,
  chapterGroups,
  dayCount,
  startOn,
  startsToday,
  toggleDay,
  toggleWeekday,
} from '../planTuning';
import { isOffDay, NO_TUNING, planFor } from '../planSaved';
import { buildPlan } from '../studyPlan';
import { topicPriority } from '../priority';

// 2026-12-10 is a Thursday.
const TODAY = '2026-12-10';
const EXAM = '2026-12-22';
const EXAM_EVE = '2026-12-21';

describe('days off', () => {
  it('a weekday is off every week, and one of its days can be set back to study', () => {
    let t = toggleWeekday(NO_TUNING, 5);
    expect(isOffDay(t, '2026-12-11')).toBe(true);
    expect(isOffDay(t, '2026-12-18')).toBe(true);
    t = toggleDay(t, '2026-12-18');
    expect(isOffDay(t, '2026-12-11')).toBe(true);
    expect(isOffDay(t, '2026-12-18')).toBe(false);
  });

  it('a day of a study weekday can be kept free on its own', () => {
    const t = toggleDay(NO_TUNING, '2026-12-15');
    expect(isOffDay(t, '2026-12-15')).toBe(true);
    expect(isOffDay(toggleDay(t, '2026-12-15'), '2026-12-15')).toBe(false);
  });

  it('turning a weekday on or off makes its days follow it again', () => {
    const t = toggleDay(toggleDay(NO_TUNING, '2026-12-11'), '2026-12-15');
    const friday = toggleWeekday(t, 5);
    expect(friday.offDates).toEqual(['2026-12-15']);
    expect(isOffDay(friday, '2026-12-11')).toBe(true);
    expect(isOffDay(toggleWeekday(friday, 5), '2026-12-11')).toBe(false);
  });
});

describe('starting today or tomorrow', () => {
  it('keeps today free to start tomorrow, and gives it back to start today', () => {
    const tomorrow = startOn(NO_TUNING, TODAY, false);
    expect(startsToday(tomorrow, TODAY)).toBe(false);
    expect(startsToday(tomorrow, '2026-12-11')).toBe(true);
    expect(startOn(tomorrow, TODAY, false)).toBe(tomorrow);
    expect(startsToday(startOn(tomorrow, TODAY, true), TODAY)).toBe(true);
  });

  it("follows today's weekday when it is already a free one", () => {
    // Thursday off every week: starting today flips only today back to study.
    const thursdays = toggleWeekday(NO_TUNING, 4);
    expect(startOn(thursdays, TODAY, false)).toBe(thursdays);
    const today = startOn(thursdays, TODAY, true);
    expect(startsToday(today, TODAY)).toBe(true);
    expect(isOffDay(today, '2026-12-17')).toBe(true);
  });

  it('builds a plan with nothing for today when it starts tomorrow', () => {
    const saved = { ...planFor(EXAM, null, TODAY), ...startOn(NO_TUNING, TODAY, false) };
    const plan = buildPlan({ saved, today: TODAY, topics: ['a', 'b', 'c'] });
    expect(plan.kind === 'study' && plan.today).toEqual([]);
  });
});

describe('calendar', () => {
  const t = toggleDay(toggleWeekday(NO_TUNING, 5), '2026-12-15');
  const weeks = calendar(t, TODAY, EXAM);
  const cells = weeks.flat();
  const kind = (day: string) => cells.find((c) => c.kind !== 'blank' && c.day === day)?.kind;

  it('starts on Sunday of this week and ends on the exam', () => {
    expect(weeks.every((w) => w.length <= 7)).toBe(true);
    expect(cells.slice(0, 4).every((c) => c.kind === 'blank')).toBe(true);
    expect(cells[4]).toEqual({ kind: 'study', day: TODAY, today: true });
    expect(cells.at(-1)).toEqual({ kind: 'exam', day: EXAM, today: false });
  });

  it('marks the days free, the last 2 for review, and counts as the plan does', () => {
    expect(kind('2026-12-11')).toBe('off');
    expect(kind('2026-12-15')).toBe('off');
    expect(kind('2026-12-18')).toBe('off');
    expect(kind('2026-12-20')).toBe('review');
    expect(kind('2026-12-21')).toBe('review');
    expect(dayCount(weeks)).toEqual({ study: 7, review: 2 });
  });

  it('a review day stays review whatever its weekday', () => {
    expect(kind('2026-12-20')).toBe('review');
    expect(calendar(toggleWeekday(NO_TUNING, 0), TODAY, EXAM).flat().at(-3)).toMatchObject({
      kind: 'review',
    });
  });

  it('a review day is freed by a tap of its own, and a second tap brings it back', () => {
    const freed = toggleDay(t, '2026-12-21');
    const day = calendar(freed, TODAY, EXAM)
      .flat()
      .find((c) => c.kind !== 'blank' && c.day === '2026-12-21');
    expect(day).toMatchObject({ kind: 'off', review: true });
    expect(dayCount(calendar(freed, TODAY, EXAM))).toEqual({ study: 7, review: 1 });
    expect(kind('2026-12-21')).toBe('review');
  });

  it('a freed review day frees the plan on it', () => {
    const saved = { ...planFor(EXAM, null, TODAY), ...toggleDay(NO_TUNING, EXAM_EVE) };
    expect(buildPlan({ saved, today: EXAM_EVE, topics: [] })).toMatchObject({
      kind: 'review',
      off: true,
    });
    expect(buildPlan({ saved, today: '2026-12-20', topics: [] })).toMatchObject({ off: false });
  });

  it('every day free counts every day', () => {
    const all = [0, 1, 2, 3, 4, 5, 6].reduce(toggleWeekday, NO_TUNING);
    expect(dayCount(calendar(all, TODAY, EXAM))).toEqual({ study: 10, review: 2 });
  });

  it('with no exam day, shows the next two weeks', () => {
    const days = calendar(NO_TUNING, TODAY, null)
      .flat()
      .filter((c) => c.kind !== 'blank');
    expect(days).toHaveLength(14);
    expect(days.every((c) => c.kind === 'study')).toBe(true);
  });

  it('gives topics on the same days the plan does', () => {
    const topics = Array.from({ length: 21 }, (_, i) => `t${i}`);
    const saved = { ...planFor(EXAM, null, TODAY), ...t };
    const plan = buildPlan({ saved, today: TODAY, topics });
    if (plan.kind !== 'study') throw new Error('not a study plan');
    const planned = [...(plan.today.length ? [TODAY] : []), ...plan.next.map((d) => d.day)];
    const studied = cells.flatMap((c) => (c.kind === 'study' ? [c.day] : []));
    expect(planned).toEqual(studied);
  });
});

describe('chapter groups', () => {
  const chapters = [
    { key: 'a', label: 'A', color: 'red' },
    { key: 'b', label: 'B', color: 'blue' },
  ];
  const chapterOf = new Map([
    ['x', 'b'],
    ['y', 'a'],
    ['z', 'a'],
  ]);

  it('groups by chapter in syllabus order, the topics with no chapter last', () => {
    const groups = chapterGroups(['x', 'z', 'w', 'y'], ['y', 'z', 'x', 'w'], chapterOf, chapters);
    expect(groups.map((g) => [g.key, g.topics])).toEqual([
      ['a', ['y', 'z']],
      ['b', ['x']],
      ['', ['w']],
    ]);
  });

  it('leaves out an empty chapter', () => {
    expect(chapterGroups(['y'], ['y'], chapterOf, chapters).map((g) => g.key)).toEqual(['a']);
  });

  it.each(COURSE_LIST.map((c) => [c.COURSE.number, c] as const))(
    'puts every topic of %s in exactly one group',
    (_, c) => {
      const topics = topicPriority(c.EXAMS, c.isExcluded).map((t) => t.topic);
      const groups = chapterGroups(
        topics,
        Object.keys(c.TOPIC_HE),
        topicChapters(c.EXAMS),
        c.CHAPTERS,
      );
      expect(groups.flatMap((g) => g.topics).sort()).toEqual([...topics].sort());
    },
  );
});
