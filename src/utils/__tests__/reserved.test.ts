import { describe, expect, it } from 'vitest';
import { COURSE_REGISTRY } from '../../courses';
import {
  settingForScope,
  examOfKey,
  pickByYear,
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
    algebra2: ['2026w_ב_I', '2026w_א_I'],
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
    // Left out unless the student asked to see them (the owner, 2026-12-12).
    expect(reservedView(null)).toBe('hidden');
    expect(reservedView({ count: 2 })).toBe('hidden');
    expect(reservedView({ open: true })).toBe('open');
    expect(reservedView({ cover: true })).toBe('covered');
    expect(reservedView({ hide: true })).toBe('hidden');
    expect(parseReservedSetting({ count: 1, cover: true })).toEqual({ count: 1, cover: true });
    expect(parseReservedSetting({ cover: 1 })).toBeUndefined();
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

describe('settingForScope', () => {
  it('keeps no exam aside for part of the course, by itself, and brings the default back after', () => {
    const midterm = settingForScope(null, true);
    expect(midterm).toEqual({ count: 0, midterm: true });
    expect(parseReservedSetting(midterm)).toEqual(midterm);
    expect(settingForScope(midterm ?? null, true)).toBeUndefined();
    // The final: the whole course again, so the newest are kept again, the view staying.
    expect(settingForScope({ count: 0, midterm: true, cover: true }, false)).toEqual({
      cover: true,
    });
    expect(settingForScope(null, false)).toBeUndefined();
  });

  it('never changes what the student chose', () => {
    expect(settingForScope({ count: 2 }, true)).toBeUndefined();
    expect(settingForScope({ count: 0 }, false)).toBeUndefined();
    expect(settingForScope({ codes: ['x'] }, true)).toBeUndefined();
    // Only the view chosen: the exams kept are still the default.
    expect(settingForScope({ open: true }, true)).toEqual({ count: 0, midterm: true, open: true });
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

describe('pickByYear', () => {
  const e = (code: string, year: number, session: string, semester: string, date = '') => ({
    code,
    year,
    session,
    semester,
    name: `${year} · ${session} · ${semester}`,
    date,
  });

  it('puts the exams in a row per year, in their order', () => {
    const rows = pickByYear([
      e('a', 2026, 'מועד ב', 'חורף', '19.03.26'),
      e('b', 2026, 'מועד א', 'חורף'),
      e('c', 2025, 'מועד א', 'חורף'),
    ]);
    expect(rows.map((r) => r.year)).toEqual([2026, 2025]);
    expect(rows[0]?.exams.map((x) => x.label)).toEqual(['מועד ב', 'מועד א']);
    expect(rows[0]?.exams[0]?.title).toBe('2026 · מועד ב · חורף · 19.03.26');
    expect(rows[0]?.exams[1]?.title).toBe('2026 · מועד א · חורף');
  });

  it('names the semester only where a year has the same session twice', () => {
    const rows = pickByYear([
      e('a', 2022, 'מועד א', 'אביב'),
      e('b', 2022, 'מועד ב', 'חורף'),
      e('c', 2022, 'מועד א', 'חורף'),
    ]);
    expect(rows[0]?.exams.map((x) => x.label)).toEqual([
      'מועד א · אביב',
      'מועד ב',
      'מועד א · חורף',
    ]);
  });

  it('numbers two exams of a year that are alike even so', () => {
    const rows = pickByYear([e('a', 2006, 'מועד ב', ''), e('b', 2006, 'מועד ב', '')]);
    expect(rows[0]?.exams.map((x) => x.label)).toEqual(['מועד ב (1)', 'מועד ב (2)']);
  });

  it('names every exam of the real courses apart within its year', () => {
    for (const course of Object.values(COURSE_REGISTRY)) {
      const exams = course.EXAMS.map((x) =>
        e(x.code, x.year, `מועד ${x.moed}`, x.semester ?? '', x.date ?? ''),
      );
      for (const row of pickByYear(exams)) {
        const labels = row.exams.map((x) => x.label);
        expect(new Set(labels).size, `${course.id} ${row.year}`).toBe(labels.length);
      }
    }
  });
});
