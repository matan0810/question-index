import { describe, it, expect } from 'vitest';
import {
  PRIVACY,
  STRINGS,
  examCountText,
  planDayName,
  planPassCost,
  yearSpanText,
} from './strings';

describe('STRINGS', () => {
  it.each(Object.entries(STRINGS))('%s has a text', (_key, text) => {
    expect(text.trim()).not.toBe('');
  });
});

describe('PRIVACY', () => {
  it('has a text in every part', () => {
    const texts = [
      PRIVACY.title,
      PRIVACY.summaryHeading,
      PRIVACY.summary,
      PRIVACY.updated,
      ...PRIVACY.sections.flatMap((s) => [
        s.heading,
        ...s.blocks.flatMap((b) =>
          b.kind === 'table'
            ? [...b.head, ...b.rows.flat()]
            : b.kind === 'list'
              ? b.items.flatMap((i) => [i.text, ...(i.sub ?? [])])
              : [b.text],
        ),
      ]),
    ];
    for (const text of texts) expect(text.trim()).not.toBe('');
  });

  it('gives every table row a cell under each heading', () => {
    for (const block of PRIVACY.sections.flatMap((s) => s.blocks))
      if (block.kind === 'table')
        for (const row of block.rows) expect(row).toHaveLength(block.head.length);
  });
});

describe('examCountText', () => {
  it('says one exam in words and counts the rest', () => {
    expect(examCountText(1)).toBe('במבחן אחד');
    expect(examCountText(7)).toBe('ב-7 מבחנים');
  });
});

describe('yearSpanText', () => {
  it('shows a range, a single year, or nothing', () => {
    expect(yearSpanText(2006, 2025)).toBe('\u20662006–2025\u2069');
    expect(yearSpanText(2020, 2020)).toBe('2020');
    expect(yearSpanText(null, null)).toBe('');
  });
});

describe('planDayName', () => {
  it('names tomorrow by its date, not by its place in a list', () => {
    expect(planDayName('2026-12-08', '2026-12-07')).toBe('מחר');
    // 2026-12-17 is a Thursday: a review day ten days off is not "tomorrow".
    expect(planDayName('2026-12-17', '2026-12-07')).toBe('יום ה׳ 17.12');
  });
});

describe('planPassCost', () => {
  it('says how many topics are left out, in words for one', () => {
    const cost = { mean: 0.88, worst: 0.77 };
    expect(planPassCost(1, null)).toBe('מדלגים על הנושא שנשאל הכי מעט.');
    expect(planPassCost(3, cost)).toMatch(/^מדלגים על 3 הנושאים שנשאלים הכי מעט\. .*88%.*77%/);
  });
});
