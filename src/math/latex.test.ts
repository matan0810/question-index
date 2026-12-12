import { describe, expect, it, vi } from 'vitest';
import { renderLatex, splitMath } from './latex';

describe('splitMath', () => {
  it('keeps prose and math islands in order', () => {
    expect(splitMath('הוכיחו כי $a_n \\to 0$ כאשר $n$ גדל')).toEqual([
      { math: false, text: 'הוכיחו כי ' },
      { math: true, text: 'a_n \\to 0' },
      { math: false, text: ' כאשר ' },
      { math: true, text: 'n' },
      { math: false, text: ' גדל' },
    ]);
  });

  it('treats a lone dollar sign as prose', () => {
    expect(splitMath('עלות 5$')).toEqual([{ math: false, text: 'עלות 5$' }]);
  });
});

describe('renderLatex', () => {
  it('takes Hebrew words inside \\text without a warning', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    expect(renderLatex('a<b\\ \\text{או}\\ a=b')?.__html).toContain('או');
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });
});
