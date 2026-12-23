import { describe, expect, it, vi } from 'vitest';
import { closeFormulas, loadMath, renderLatex, splitMath } from './latex';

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

describe('closeFormulas', () => {
  const long = 'x+'.repeat(25) + 'x';
  it('joins the full stop to a long formula alone', () => {
    expect(closeFormulas(splitMath(`א $${long}$. ב $n$.`))).toEqual([
      { math: false, text: 'א ' },
      { math: true, text: long, closing: '.' },
      { math: false, text: ' ב ' },
      { math: true, text: 'n' },
      { math: false, text: '.' },
    ]);
  });
  it('leaves nothing behind when the punctuation ends the text', () => {
    expect(closeFormulas(splitMath(`$${long}$?`))).toEqual([
      { math: true, text: long, closing: '?' },
    ]);
  });
});

describe('renderLatex', () => {
  it('gives nothing until KaTeX is here, and the formula from then on', async () => {
    expect(renderLatex('x^2')).toBeNull();
    await loadMath();
    expect(renderLatex('x^2')?.__html).toContain('katex');
  });

  it('takes Hebrew words inside \\text without a warning', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    expect(renderLatex('a<b\\ \\text{או}\\ a=b')?.__html).toContain('או');
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });
});
