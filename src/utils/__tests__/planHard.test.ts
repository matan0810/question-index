import { describe, expect, it } from 'vitest';
import { addDays } from '../days';
import { HARD_GAPS, MAX_HARD_A_DAY, hardDue, hardRecords, parseHard } from '../planHard';

const DAY = '2026-12-06';
const on = (n: number) => addDays(DAY, n);
const any = () => true;

describe('hardRecords', () => {
  it('starts a new mark today, drops a mark taken off, keeps the rest', () => {
    const records = { a: { since: on(-3), times: 1 }, b: { since: on(-1), times: 0 } };
    expect(hardRecords(records, ['a', 'c'], [], '', DAY)).toEqual({
      a: { since: on(-3), times: 1 },
      c: { since: DAY, times: 0 },
    });
  });

  it('counts a return on a new day, from the day it came back, and only once', () => {
    const records = { a: { since: on(-3), times: 0 } };
    const next = hardRecords(records, ['a'], ['a'], on(-1), DAY);
    expect(next).toEqual({ a: { since: on(-1), times: 1 } });
    expect(hardRecords(next, ['a'], ['a'], DAY, DAY)).toEqual(next);
  });
});

describe('hardDue', () => {
  const far = on(60);

  it('brings a question back 1, 3, 7 and 14 days after it was last given, then never', () => {
    HARD_GAPS.forEach((gap, times) => {
      const records = { a: { since: on(-gap), times } };
      expect(hardDue(records, DAY, far, any)).toEqual(['a']);
      expect(hardDue({ a: { since: on(1 - gap), times } }, DAY, far, any)).toEqual([]);
    });
    expect(hardDue({ a: { since: on(-30), times: HARD_GAPS.length } }, DAY, far, any)).toEqual([]);
  });

  it('brings a return due after the last day of study on that day, and none with no room', () => {
    const records = { a: { since: on(-1), times: 2 } };
    expect(hardDue(records, DAY, on(3), any)).toEqual([]);
    expect(hardDue(records, on(3), on(3), any)).toEqual(['a']);
    expect(hardDue({ a: { since: DAY, times: 0 } }, DAY, DAY, any)).toEqual([]);
  });

  it(`brings at most ${MAX_HARD_A_DAY} a day, the longest waiting first`, () => {
    const records = Object.fromEntries(
      [5, 2, 9, 4, 1].map((n) => [`q${n}`, { since: on(-n - 1), times: 0 }]),
    );
    expect(hardDue(records, DAY, far, any)).toEqual(['q9', 'q5', 'q4']);
    expect(hardDue(records, DAY, far, (k) => k !== 'q9')).toEqual(['q5', 'q4', 'q2']);
  });
});

describe('parseHard', () => {
  it('keeps only records with a real day and a count in range', () => {
    expect(
      parseHard({
        a: { since: DAY, times: 2 },
        b: { since: '2026-02-30', times: 1 },
        c: { since: DAY, times: -1 },
        d: { since: DAY, times: 1.5 },
        e: 'x',
        f: { since: DAY, times: HARD_GAPS.length + 1 },
      }),
    ).toEqual({ a: { since: DAY, times: 2 } });
    expect(parseHard([])).toEqual({});
    expect(parseHard(null)).toEqual({});
  });
});
