import { describe, expect, it } from 'vitest';
import { COURSE_REGISTRY } from '../../test/courses';
import { chapterColorOf, chapterShortName } from '../chapters';

describe('chapterShortName', () => {
  it('drops the syllabus reference and turns the dash into a dot', () => {
    expect(chapterShortName('פרק א — פולינומים, ע"ע, לכסינות (פרקים 1+2)')).toBe(
      'פרק א · פולינומים, ע"ע, לכסינות',
    );
    expect(chapterShortName('פרק ג — תורת הגרפים')).toBe('פרק ג · תורת הגרפים');
  });

  it('keeps a name that is only brackets', () => {
    expect(chapterShortName('(הכול)')).toBe('(הכול)');
  });

  it('shortens every real chapter to "פרק X · name", without brackets', () => {
    for (const c of Object.values(COURSE_REGISTRY))
      for (const ch of c.CHAPTERS) expect(chapterShortName(ch.label)).toMatch(/^פרק \S+ · [^()]+$/);
  });
});

describe('chapterColorOf', () => {
  const color = chapterColorOf([{ key: 'a', color: '#123' }]);
  it("gives a chapter's colour, and the text colour for an unknown one", () => {
    expect(color('a')).toBe('#123');
    expect(color('b')).toBe('var(--dark)');
    expect(color(undefined)).toBe('var(--dark)');
  });
});
