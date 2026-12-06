import { describe, expect, it } from 'vitest';
import { chooseFrom, chooseTo, lastYears, yearChoices } from '../yearRange';

const YEARS = [2006, 2013, 2017, 2018, 2019, 2021];

describe('chooseFrom', () => {
  it('sets the first year, the course’s first being the open end', () => {
    expect(chooseFrom({ from: '', to: '' }, YEARS, 2017)).toEqual({ from: '2017', to: '' });
    expect(chooseFrom({ from: '2017', to: '2019' }, YEARS, 2006)).toEqual({ from: '', to: '2019' });
  });

  it('drops a last year it would pass', () => {
    expect(chooseFrom({ from: '', to: '2018' }, YEARS, 2019)).toEqual({ from: '2019', to: '' });
  });
});

describe('chooseTo', () => {
  it('sets the last year, the latest being the open end', () => {
    expect(chooseTo({ from: '2013', to: '' }, YEARS, 2018)).toEqual({ from: '2013', to: '2018' });
    expect(chooseTo({ from: '2013', to: '2018' }, YEARS, 2021)).toEqual({ from: '2013', to: '' });
  });

  it('drops a first year it would pass', () => {
    expect(chooseTo({ from: '2019', to: '' }, YEARS, 2017)).toEqual({ from: '', to: '2017' });
  });
});

describe('yearChoices', () => {
  it('offers each end the years up to the other, newest first', () => {
    expect(yearChoices({ from: '2017', to: '2019' }, YEARS)).toEqual({
      from: [2019, 2018, 2017, 2013, 2006],
      to: [2021, 2019, 2018, 2017],
    });
    expect(yearChoices({ from: '', to: '' }, YEARS).to).toEqual([...YEARS].reverse());
  });
});

describe('lastYears', () => {
  it('starts at the n-th latest year with exams', () => {
    expect(lastYears(YEARS, 3)).toEqual({ from: '2018', to: '' });
    expect(lastYears(YEARS, 10)).toEqual({ from: '2006', to: '' });
    expect(lastYears([], 5)).toEqual({ from: '', to: '' });
  });
});
