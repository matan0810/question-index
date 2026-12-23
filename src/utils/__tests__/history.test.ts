import { describe, expect, it } from 'vitest';
import { MAX_VALUE_CHARS } from '../../../shared/account';
import { joinHistories, parseHistory, planId, simId, withoutEntry } from '../history';
import type { PastPlan } from '../history';
import { pastPlan } from '../pastPlan';
import { parsePlan } from '../planSaved';
import type { RunningSim } from '../simulation';

const sim = (startedAt: number, questions = 2): RunningSim => ({
  source: 'mix',
  parts: [
    { questions: Array.from({ length: questions }, (_, i) => ({ key: `e__${i}`, points: 10 })) },
  ],
  minutes: 180,
  startedAt,
  endedAt: startedAt + 60_000,
  overtime: false,
  results: { e__0: 'full' },
});
const plan = (endedAt: number): PastPlan => ({
  endedAt,
  exam: '2026-07-28',
  since: '2026-07-02',
  topics: ['a', 'b'],
  finished: ['a'],
});

describe('the history', () => {
  it('reads back what it saved, the newest first and each entry once', () => {
    const saved = { sims: [sim(1), sim(3), sim(1)], plans: [plan(2), plan(5)] };
    const read = parseHistory(JSON.parse(JSON.stringify(saved)));
    expect(read).toEqual({ sims: [sim(3), sim(1)], plans: [plan(5), plan(2)] });
  });

  it('leaves out what does not read, and a simulation still running', () => {
    expect(
      parseHistory({
        sims: [{ ...sim(1), endedAt: 0 }, 'x', { ...sim(2), parts: [] }],
        plans: [
          { ...plan(1), exam: '2026-02-30' },
          { ...plan(2), endedAt: 'x' },
          { ...plan(3), topics: [] },
          { ...plan(4), since: 'x', finished: ['a', 'z'] },
        ],
      }),
    ).toEqual({ sims: [], plans: [{ ...plan(4), since: '' }] });
    expect(parseHistory('x')).toBeUndefined();
    expect(parseHistory({})).toEqual({ sims: [], plans: [] });
  });

  it('keeps every entry, and only past what an account takes drops the oldest', () => {
    const many = Array.from({ length: 60 }, (_, i) => sim(i + 1));
    expect(joinHistories({ sims: many, plans: [] }, { sims: [], plans: [] }).sims).toHaveLength(60);
    const long = Array.from({ length: 80 }, (_, i) => sim(i + 10, 60));
    const kept = joinHistories({ sims: long, plans: [plan(1)] }, { sims: [], plans: [] });
    expect(JSON.stringify(kept).length).toBeLessThanOrEqual(MAX_VALUE_CHARS);
    expect(kept.plans, 'the oldest of all').toEqual([]);
    expect(kept.sims[0]?.startedAt).toBe(89);
    expect(kept.sims.length).toBeGreaterThan(20);
  });

  it('takes one entry out', () => {
    const all = { sims: [sim(3), sim(1)], plans: [plan(3)] };
    expect(withoutEntry(all, simId(sim(3)))).toEqual({ sims: [sim(1)], plans: [plan(3)] });
    expect(withoutEntry(all, planId(plan(3)))).toEqual({ sims: all.sims, plans: [] });
  });
});

describe('what a plan leaves behind', () => {
  const now = new Date(2026, 6, 20, 12);
  const saved = (more: object) => {
    const read = parsePlan({ exam: '2026-07-28', day: '2026-07-20', since: '2026-07-02', ...more });
    if (!read) throw new Error('no plan');
    return read;
  };

  it('has the topics it aimed for, without those taken out, and those finished', () => {
    const past = pastPlan(
      saved({ given: ['a', 'b'], finished: ['a', 'd'], dropped: ['c', 'd'] }),
      ['a', 'b', 'c', 'd'],
      now,
    );
    expect(past).toEqual({
      endedAt: now.getTime(),
      exam: '2026-07-28',
      since: '2026-07-02',
      topics: ['a', 'b', 'd'],
      finished: ['a', 'd'],
    });
  });

  it('is nothing for a plan never followed', () => {
    expect(pastPlan(saved({ today: ['a'] }), ['a'], now)).toBeNull();
    expect(pastPlan(saved({ day: '2026-07-19', today: ['a'] }), ['a'], now)).not.toBeNull();
  });
});
