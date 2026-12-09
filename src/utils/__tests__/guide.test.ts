import { describe, expect, it } from 'vitest';
import { isFirstVisit, parseGuideSeen } from '../guide';

describe('guide', () => {
  it('counts only the exact saved value as seen', () => {
    expect(parseGuideSeen('1')).toBe(true);
    for (const raw of [null, '', '0', 'true', '1 '] as const)
      expect(parseGuideSeen(raw)).toBe(false);
  });

  it('opens by itself only for someone who has neither closed it nor opened a course', () => {
    expect(isFirstVisit(null, null)).toBe(true);
    expect(isFirstVisit('1', null)).toBe(false);
    expect(isFirstVisit(null, 'discrete')).toBe(false);
    expect(isFirstVisit('garbage', null)).toBe(true);
  });
});
