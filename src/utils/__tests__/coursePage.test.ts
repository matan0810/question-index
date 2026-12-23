import { describe, expect, it } from 'vitest';
import { courseAddress, courseOfHash, courseOfPagePath, tabOf } from '../coursePage';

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

describe('courseOfHash', () => {
  it('finds the course an address opens, whatever follows it', () => {
    expect(courseOfHash('#/course/infi2')).toBe('infi2');
    expect(courseOfHash('#/course/infi2?tab=exams&exam=x')).toBe('infi2');
  });
  it('finds none in any other address', () => {
    for (const hash of ['', '#/', '#/course/', '#/admin', '#/course/Infi2', '#/signed-in/a.b'])
      expect(courseOfHash(hash)).toBeUndefined();
  });
});

describe('courseAddress', () => {
  it('keeps the open tab, and nothing else', () => {
    expect(courseAddress('discrete', 'insights')).toBe('/course/discrete?tab=insights');
    expect(courseAddress('discrete', 'overview')).toBe('/course/discrete');
    expect(courseAddress('discrete', null)).toBe('/course/discrete');
  });

  it('sends a merged tab to its new home', () => {
    expect(courseAddress('discrete', 'heatmap')).toBe('/course/discrete?tab=insights');
    expect(tabOf('heatmap')).toBe('insights');
    expect(tabOf('constructor')).toBe('constructor');
    expect(tabOf(null)).toBe('overview');
  });

  it('drops a tab it does not know', () => {
    expect(courseAddress('discrete', 'x&exam=1')).toBe('/course/discrete');
  });
});
