import { describe, expect, it } from 'vitest';
import { reportAddress } from '../adminView';

describe('a report on the admin screen', () => {
  it('points at the exam of its question, or the course for a message', () => {
    expect(reportAddress('infi2', '2024_א__3')).toBe(
      `/course/infi2?tab=exams&exam=${encodeURIComponent('2024_א')}`,
    );
    expect(reportAddress('infi2', '')).toBe('/course/infi2');
  });
});
