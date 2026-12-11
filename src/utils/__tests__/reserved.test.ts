import { describe, expect, it } from 'vitest';
import { COURSE_REGISTRY } from '../../courses';
import {
  examOfKey,
  reservedViewParam,
  MAX_RESERVED,
  parseReservedSetting,
  RESERVED_DEFAULT,
  reservedCodes,
  reservedView,
  viewSetting,
} from '../reserved';

describe('reservedCodes, on the real courses', () => {
  // The newest two of each course, read off its source PDFs' dates.
  const expected: Record<string, string[]> = {
    discrete: ['2025_קיץ_ב_I', '2025_קיץ_א_I'],
    algebra2: ['2026_ב_I', '2026_א_I'],
    infi2: ['2026_א_I', '2023_ב_II'],
  };
  for (const [id, codes] of Object.entries(expected)) {
    it(`${id}: the newest ${RESERVED_DEFAULT} by default`, () => {
      const course = COURSE_REGISTRY[id];
      expect(course).toBeDefined();
      expect(reservedCodes(course?.EXAMS ?? [], null)).toEqual(codes);
    });
  }

  it('takes a count, a hand-picked list, or none', () => {
    const exams = COURSE_REGISTRY.discrete?.EXAMS ?? [];
    expect(reservedCodes(exams, { count: 0 })).toEqual([]);
    expect(reservedCodes(exams, { count: 3 })).toHaveLength(3);
    expect(reservedCodes(exams, { codes: ['2024_א_I', 'gone'] })).toEqual(['2024_א_I']);
    expect(reservedCodes(exams, { hide: true })).toEqual(reservedCodes(exams, null));
  });
});

describe('parseReservedSetting', () => {
  it('reads a count from the offered ones, or a list of codes', () => {
    expect(parseReservedSetting({ count: 3 })).toEqual({ count: 3 });
    expect(parseReservedSetting({ codes: ['a', 4, 'b', 'a'] })).toEqual({ codes: ['a', 'b'] });
    expect(parseReservedSetting({ codes: [] })).toEqual({ codes: [] });
  });

  it('reads the choice to leave them out, alone or with the rest', () => {
    expect(parseReservedSetting({ count: 1, hide: true })).toEqual({ count: 1, hide: true });
    expect(parseReservedSetting({ codes: ['a'], hide: true })).toEqual({
      codes: ['a'],
      hide: true,
    });
    expect(parseReservedSetting({ hide: true })).toEqual({ hide: true });
    expect(parseReservedSetting({ count: 2, hide: 'yes' })).toEqual({ count: 2 });
    expect(parseReservedSetting({ hide: 1 })).toBeUndefined();
  });

  it('reads the choice to see them openly; leaving them out wins over it', () => {
    expect(parseReservedSetting({ count: 1, open: true })).toEqual({ count: 1, open: true });
    expect(parseReservedSetting({ open: true })).toEqual({ open: true });
    expect(parseReservedSetting({ hide: true, open: true })).toEqual({ hide: true });
    expect(parseReservedSetting({ open: 'yes' })).toBeUndefined();
    expect(reservedView(null)).toBe('covered');
    expect(reservedView({ open: true })).toBe('open');
    expect(reservedView({ hide: true })).toBe('hidden');
    for (const view of ['covered', 'open', 'hidden'] as const)
      expect(reservedView(viewSetting(view))).toBe(view);
  });

  it('refuses what it does not know', () => {
    expect(parseReservedSetting({ count: 7 })).toBeUndefined();
    expect(parseReservedSetting({ count: '2' })).toBeUndefined();
    expect(parseReservedSetting('2')).toBeUndefined();
    expect(parseReservedSetting(null)).toBeUndefined();
  });

  it('caps a list and the length of each code', () => {
    const many = Array.from({ length: 80 }, (_, i) => `c${i}`);
    expect(parseReservedSetting({ codes: many })).toEqual({ codes: many.slice(0, MAX_RESERVED) });
    expect(parseReservedSetting({ codes: ['x'.repeat(65)] })).toEqual({ codes: [] });
  });
});

describe('examOfKey', () => {
  it('reads the exam out of a question key', () => {
    expect(examOfKey('2025_קיץ_ב_I__q3')).toBe('2025_קיץ_ב_I');
    expect(examOfKey('no-key')).toBe('no-key');
  });
});

describe('reservedViewParam', () => {
  it("reads this view's own choice, else the old plan link, else follows the settings", () => {
    expect(reservedViewParam('open', false)).toBe('open');
    expect(reservedViewParam('covered', true)).toBe('covered');
    expect(reservedViewParam(null, true)).toBe('hidden');
    expect(reservedViewParam(null, false)).toBe('');
  });

  it('ignores a value it does not know', () => {
    expect(reservedViewParam('everything', false)).toBe('');
    expect(reservedViewParam('constructor', false)).toBe('');
  });
});
