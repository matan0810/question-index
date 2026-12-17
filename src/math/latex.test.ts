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

  it('turns an implication arrow in prose to point the way a right-to-left line reads', () => {
    // Neither arrow is mirrored by the bidi algorithm, so "A ⟹ B" in a Hebrew line would point
    // from B back to A.
    expect(splitMath('$f\\ge0$ רציפה ⟹ $f\\equiv0$')).toEqual([
      { math: true, text: 'f\\ge0' },
      { math: false, text: ' רציפה ⟸ ' },
      { math: true, text: 'f\\equiv0' },
    ]);
    expect(splitMath('$a$ ⟸ $b$, $c$ ⟺ $d$')[1]).toEqual({ math: false, text: ' ⟹ ' });
    expect(splitMath('$a\\implies b$')).toEqual([{ math: true, text: 'a\\implies b' }]);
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
