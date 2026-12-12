import { describe, expect, it } from 'vitest';
import { untilMidnight } from './useToday';

describe('untilMidnight', () => {
  it('counts to the start of the next day on the device clock', () => {
    expect(untilMidnight(new Date(2026, 11, 12, 23, 59, 0))).toBe(60_000);
    expect(untilMidnight(new Date(2026, 11, 31, 0, 0, 0))).toBe(24 * 60 * 60 * 1000);
  });
});
