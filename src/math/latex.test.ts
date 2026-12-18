import { describe, expect, it, vi } from 'vitest';
import { allowBreaks, renderLatex, splitMath } from './latex';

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

describe('allowBreaks', () => {
  it('lets a line break after a comma in the open', () => {
    expect(allowBreaks('\\{1,2\\}')).toBe('\\{1,\\allowbreak 2\\}');
  });

  it('leaves commas inside groups, subscripts, matrices and sized delimiters alone', () => {
    for (const latex of ['a_{i,j}', '\\begin{pmatrix}1,2\\end{pmatrix}', '\\left(1,2\\right)'])
      expect(allowBreaks(latex), latex).toBe(latex);
  });

  it('does not take an escaped brace for a group', () => {
    expect(allowBreaks('\\{a\\},b')).toBe('\\{a\\},\\allowbreak b');
  });

  it('keeps every formula it changes renderable', () => {
    expect(renderLatex('V=\\{0000,0001,0010\\}')).not.toBeNull();
  });
});
