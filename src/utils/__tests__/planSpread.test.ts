import { describe, expect, it } from 'vitest';
import { addDays } from '../days';
import { LADDER_SIZE } from '../ladder';
import { NO_TUNING, planFor, type SavedPlan } from '../planSaved';
import { autoSpreads, changeDays, doneBefore, parseSpreads, spreadsBefore } from '../planSpread';
import { buildPlan } from '../studyPlan';

const TODAY = '2026-12-06';
const EXAM = '2026-12-18';
const isName = (v: unknown): v is string => typeof v === 'string' && v.length > 0;

function study(saved: SavedPlan, today = TODAY, topics = ['a', 'b', 'c', 'd']) {
  const plan = buildPlan({ saved, today, topics });
  if (plan.kind !== 'study') throw new Error(`expected a study plan, got ${plan.kind}`);
  return plan;
}
const fresh = (spread: SavedPlan['spread']): SavedPlan => ({
  ...planFor(EXAM, null, TODAY),
  ...NO_TUNING,
  spread,
});

describe('a topic over several days', () => {
  it('comes back on the next open day after its first, as its second day', () => {
    // 10 days of study for 4 topics: 'a' over 3 days.
    const plan = study(fresh({ a: { days: 3, done: 0, shown: 0 } }));
    expect(plan.today).toContain('a');
    expect(plan.todayParts).toEqual({ a: 1 });
    const withA = plan.next.filter((d) => d.topics.includes('a'));
    expect(withA.map((d) => d.parts?.a)).toEqual([2, 3]);
    expect(withA[0]?.day).toBe(addDays(TODAY, 1));
  });

  it('skips a day kept free between its days', () => {
    const tomorrow = addDays(TODAY, 1);
    const plan = study({ ...fresh({ a: { days: 2, done: 0, shown: 0 } }), offDates: [tomorrow] });
    const second = plan.next.find((d) => d.parts?.a === 2);
    expect(second?.day).toBe(addDays(TODAY, 2));
  });

  it('goes on the next day, given once more, and ends after its last day', () => {
    const first = study(fresh({ a: { days: 2, done: 0, shown: 0 } }));
    // The day passes with 'a' given: the next day it goes on, its second day.
    const saved: SavedPlan = {
      ...fresh({ a: { days: 2, done: 0, shown: 0 } }),
      day: TODAY,
      today: first.today,
    };
    const tomorrow = addDays(TODAY, 1);
    expect(doneBefore(saved, tomorrow, 'a')).toBe(1);
    const next = study(saved, tomorrow);
    expect(next.today).toContain('a');
    expect(next.todayParts.a).toBe(2);
    // And the day after, it is done.
    const after = study(
      {
        ...saved,
        day: tomorrow,
        today: next.today,
        given: [...first.today],
        spread: { a: { days: 2, done: 1, shown: 3 } },
      },
      addDays(TODAY, 2),
    );
    expect(after.today).not.toContain('a');
    expect(after.next.some((d) => d.topics.includes('a'))).toBe(false);
  });

  it('waits on a free day and comes back on the next day of study', () => {
    const saved: SavedPlan = {
      ...fresh({ a: { days: 2, done: 1, shown: 3 } }),
      day: addDays(TODAY, -1),
      today: [],
      given: ['a'],
      offDates: [TODAY],
    };
    const plan = study(saved);
    expect(plan.today).not.toContain('a');
    expect(plan.next.find((d) => d.topics.includes('a'))?.parts?.a).toBe(2);
  });

  it('goes on the day the student moves it to, from the day it reached', () => {
    // 'a' began yesterday; today, its second day, the student moves it two days on.
    const later = addDays(TODAY, 2);
    const today = study({
      ...fresh({ a: { days: 3, done: 1, shown: 3 } }),
      day: TODAY,
      today: ['b'],
      given: ['a'],
      pinned: { a: later },
    });
    expect(today.today).not.toContain('a');
    const withA = today.next.filter((d) => d.topics.includes('a'));
    expect(withA.map((d) => [d.day, d.parts?.a])).toEqual([
      [later, 2],
      [addDays(TODAY, 3), 3],
    ]);
  });
});

describe('spreads, kept and changed', () => {
  it('count the last day as done on a new day, with the questions it gave', () => {
    const plan = {
      day: TODAY,
      today: ['a', 'b'],
      spread: { a: { days: 3, done: 0, shown: 0 } },
      more: { a: 1 },
    };
    const next = spreadsBefore(plan, addDays(TODAY, 1), 2, () => 10);
    expect(next.a).toEqual({ days: 3, done: 1, shown: 3 });
    expect(spreadsBefore(plan, TODAY, 2, () => 10)).toBe(plan.spread);
    // Never more than the topic has.
    expect(spreadsBefore(plan, addDays(TODAY, 1), 5, () => 4).a?.shown).toBe(4);
  });

  it('take a day more or less, from one to four, keeping what was done', () => {
    let s = changeDays({}, 'a', 1);
    expect(s.a).toEqual({ days: 2, done: 0, shown: 0 });
    s = changeDays(changeDays(changeDays(s, 'a', 1), 'a', 1), 'a', 1);
    expect(s.a?.days).toBe(4);
    s = changeDays({ a: { days: 2, done: 1, shown: 3 } }, 'a', -1);
    expect(s.a).toBeUndefined();
  });

  it('spread the most asked topics over the days to spare, those with questions enough', () => {
    expect(autoSpreads(['a', 'b', 'c'], 5, () => true)).toEqual({
      a: { days: 2, done: 0, shown: 0 },
      b: { days: 2, done: 0, shown: 0 },
    });
    expect(Object.keys(autoSpreads(['a', 'b', 'c'], 5, (t) => t !== 'a'))).toEqual(['b', 'c']);
    expect(autoSpreads(['a', 'b', 'c'], 3, () => true)).toEqual({});
  });

  it('are read back checked: days from 2 to 4, counts capped', () => {
    expect(
      parseSpreads(
        {
          a: { days: 2, done: 1, shown: 3 },
          b: { days: 1 },
          c: { days: 9 },
          d: 'x',
          e: { days: 3, done: -1, shown: 'x' },
        },
        isName,
      ),
    ).toEqual({ a: { days: 2, done: 1, shown: 3 }, e: { days: 3, done: 0, shown: 0 } });
    expect(parseSpreads([], isName)).toEqual({});
    expect(LADDER_SIZE).toBeGreaterThan(0);
  });
});
