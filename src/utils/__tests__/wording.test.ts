import { describe, expect, it } from 'vitest';
import { splitAtFigure, wordingLayout } from '../wording';

describe('wordingLayout', () => {
  it('lays out the opening and each part with its topic', () => {
    const layout = wordingLayout(
      {
        text: 'תהי $f$ רציפה.',
        parts: [
          { id: 'א', text: 'הוכיחו.' },
          { id: 'ב', text: 'חשבו.' },
        ],
      },
      [
        { id: 'א', topic: 't1' },
        { id: 'ב', topic: 't2' },
      ],
    );
    expect(layout).toEqual({
      stem: 'תהי $f$ רציפה.',
      parts: [
        { label: 'א', text: 'הוכיחו.', topic: 't1', subs: [] },
        { label: 'ב', text: 'חשבו.', topic: 't2', subs: [] },
      ],
    });
  });

  it('puts an item under its part, and makes the part when the wording has no text for it', () => {
    const layout = wordingLayout(
      {
        parts: [
          { id: 'א.i', text: 'ראשון' },
          { id: 'א.ii', text: 'שני' },
          { id: 'ב', text: 'אחר' },
        ],
      },
      [{ id: 'א.ii', topic: 't2' }],
    );
    expect(layout.stem).toBe('');
    expect(layout.parts).toEqual([
      {
        label: 'א',
        text: '',
        subs: [
          { label: 'i', text: 'ראשון' },
          { label: 'ii', text: 'שני', topic: 't2' },
        ],
      },
      { label: 'ב', text: 'אחר', subs: [] },
    ]);
  });

  it('keeps a question without parts as its opening alone', () => {
    expect(wordingLayout({ text: 'חשבו את הגבול.' }, [])).toEqual({
      stem: 'חשבו את הגבול.',
      parts: [],
    });
  });
});

describe('the figure of a wording', () => {
  const figure = { width: 10, height: 10, label: 'ציור', marks: [] };

  it('goes with the layout', () => {
    expect(wordingLayout({ text: 'א\n@figure\nב', figure }, []).figure).toBe(figure);
    expect(wordingLayout({ text: 'א' }, [])).not.toHaveProperty('figure');
  });

  it('splits the opening at its line', () => {
    expect(splitAtFigure('one\ntwo\n@figure\nthree')).toEqual({
      before: 'one\ntwo',
      after: 'three',
    });
    expect(splitAtFigure('no figure')).toEqual({ before: 'no figure', after: '' });
  });
});

describe('a part cancelled on the exam day', () => {
  it('is laid out, marked cancelled', () => {
    const layout = wordingLayout(
      {
        text: '',
        parts: [
          { id: 'א', text: 'a' },
          { id: 'ב', text: 'b' },
        ],
      },
      [
        { id: 'א', topic: 't' },
        { id: 'ב', topic: 'u', cancelled: true },
      ],
    );
    expect(layout.parts.map((p) => p.cancelled ?? false)).toEqual([false, true]);
  });
});
