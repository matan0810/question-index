import { describe, it, expect } from 'vitest';
import { parseLastCourse } from './useLastCourse';

describe('parseLastCourse', () => {
  const known = new Set(['discrete', 'infi2']);
  it('keeps a known course and ignores anything else', () => {
    expect(parseLastCourse('discrete', known)).toBe('discrete');
    expect(parseLastCourse('gone', known)).toBeNull();
    expect(parseLastCourse('<img src=x>', known)).toBeNull();
    expect(parseLastCourse(null, known)).toBeNull();
  });
});
