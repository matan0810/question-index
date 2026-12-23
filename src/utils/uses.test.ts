import { describe, expect, it } from 'vitest';
import { asksNotToCount, readCounted } from './uses';

const NOW = Date.UTC(2026, 11, 23, 10);
const DAY = '2026-12-23';

describe('what this device counted today', () => {
  it('reads today back, and only what can be counted', () => {
    const saved = JSON.stringify({ day: DAY, uses: ['visit', 'infi2/open', 7, '<b>'] });
    expect(readCounted(saved, NOW)).toEqual({ day: DAY, uses: ['visit', 'infi2/open'] });
  });

  it('starts over on another day, or when the saved text does not read', () => {
    for (const raw of [null, '{', '7', '{"day":"2026-12-22","uses":["visit"]}', `{"day":"${DAY}"}`])
      expect(readCounted(raw, NOW)).toEqual({ day: DAY, uses: [] });
  });

  it('heeds a browser that asks not to be followed', () => {
    expect(asksNotToCount({ globalPrivacyControl: true })).toBe(true);
    expect(asksNotToCount({ doNotTrack: '1' })).toBe(true);
    expect(asksNotToCount({ doNotTrack: null })).toBe(false);
  });
});
