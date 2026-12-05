import { describe, expect, it } from 'vitest';
import { courseOfPagePath } from '../coursePage';

describe('courseOfPagePath', () => {
  const base = '/question-index/';
  it('finds the course of its shared page', () => {
    expect(courseOfPagePath('/question-index/c/discrete/', base)).toBe('discrete');
    expect(courseOfPagePath('/question-index/c/infi2', base)).toBe('infi2');
  });
  it('ignores every other address', () => {
    for (const path of ['/question-index/', '/question-index/c/', '/other/c/discrete/'])
      expect(courseOfPagePath(path, base)).toBeNull();
    expect(courseOfPagePath('/question-index/c/../x/', base)).toBeNull();
    expect(courseOfPagePath('/question-index/c/Discrete/', base)).toBeNull();
  });
});
