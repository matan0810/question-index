import { describe, it, expect } from 'vitest';
import { STRINGS, examCountText, yearSpanText } from './strings';

describe('STRINGS', () => {
  it.each(Object.entries(STRINGS))('%s has a text', (_key, text) => {
    expect(text.trim()).not.toBe('');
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
