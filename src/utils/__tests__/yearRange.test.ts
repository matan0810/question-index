import { describe, expect, it } from 'vitest';
import { lastYears, pickYear, yearPlace } from '../yearRange';

const YEARS = [2006, 2013, 2017, 2018, 2019, 2021];

describe('pickYear', () => {
  it('starts a range open to the latest year', () => {
    expect(pickYear({ from: '2013', to: '2019' }, 2017, false)).toEqual({ from: '2017', to: '' });
  });

  it('ends it with a second pick, on either side', () => {
    expect(pickYear({ from: '2017', to: '' }, 2019, true)).toEqual({ from: '2017', to: '2019' });
    expect(pickYear({ from: '2017', to: '' }, 2013, true)).toEqual({ from: '2013', to: '2017' });
    expect(pickYear({ from: '2017', to: '' }, 2017, true)).toEqual({ from: '2017', to: '2017' });
  });
});

describe('lastYears', () => {
  it('starts at the n-th latest year with exams', () => {
    expect(lastYears(YEARS, 3)).toEqual({ from: '2018', to: '' });
    expect(lastYears(YEARS, 10)).toEqual({ from: '2006', to: '' });
    expect(lastYears([], 5)).toEqual({ from: '', to: '' });
  });
});

describe('yearPlace', () => {
  it('marks the ends and what lies between', () => {
    const range = { from: '2013', to: '' };
    expect(YEARS.map((y) => yearPlace(range, YEARS, y))).toEqual([
      'out',
      'end',
      'in',
      'in',
      'in',
      'end',
    ]);
    expect(yearPlace({ from: '', to: '' }, YEARS, 2017)).toBe('out');
  });
});
