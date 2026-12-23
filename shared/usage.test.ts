import { describe, expect, it } from 'vitest';
import { USE_MAX, USE_PARTS, courseUse, parseUses, dayOfUse } from './usage';

describe('what a device counts', () => {
  it('reads a visit, an account and a part of a course, each once', () => {
    const all = ['visit', 'account', ...USE_PARTS.map((p) => courseUse('infi2', p))];
    expect(parseUses({ uses: [...all, 'visit'] })).toEqual(all);
  });

  it('refuses anything else, whole', () => {
    for (const bad of [
      null,
      {},
      { uses: [] },
      { uses: 'visit' },
      { uses: ['visit', 'infi2/secret'] },
      { uses: ['infi2'] },
      { uses: ['visit\n'] },
      { uses: ['visit'], user: 'me' },
      { uses: Array.from({ length: USE_MAX + 1 }, () => 'visit') },
    ])
      expect(parseUses(bad), JSON.stringify(bad)).toBeUndefined();
  });

  it('names a day', () => expect(dayOfUse(Date.UTC(2026, 11, 23, 23, 59))).toBe('2026-12-23'));
});
