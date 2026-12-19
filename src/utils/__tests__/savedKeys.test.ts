import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { COURSE_REGISTRY } from '../../test/courses';
import { type KeyStore, SAVED, SAVED_PREFIX, legacyKeys, moveLegacyKeys } from '../savedKeys';

const store = (entries: Record<string, string>): KeyStore & { all: Map<string, string> } => {
  const all = new Map(Object.entries(entries));
  return {
    all,
    getItem: (k) => all.get(k) ?? null,
    setItem: (k, v) => void all.set(k, v),
    removeItem: (k) => void all.delete(k),
  };
};

describe('saved keys', () => {
  it('starts every name with the site name', () => {
    const names = [SAVED.theme, SAVED.lastCourse, SAVED.guideSeen, SAVED.progress('x')];
    for (const name of names) expect(name.startsWith(SAVED_PREFIX)).toBe(true);
  });

  it('knows the bare names releases up to 1.9 used', () => {
    const old = legacyKeys(['80132']).map(([o]) => o);
    expect(old).toEqual([
      'theme',
      'lastCourse',
      'guideSeen',
      'progress_80132',
      'labels_80132',
      'plan_80132',
      'sim_80132',
      'reserved_80132',
      'yearFrom:80132',
      'yearTo:80132',
    ]);
  });

  it('moves old values to their new names and removes the old ones', () => {
    const s = store({ theme: 'dark', progress_80132: '["a__1"]', 'yearFrom:80132': '2020' });
    moveLegacyKeys(s, ['80132']);
    expect(Object.fromEntries(s.all)).toEqual({
      'pastpaper:theme': 'dark',
      'pastpaper:progress_80132': '["a__1"]',
      'pastpaper:yearFrom:80132': '2020',
    });
  });

  it('keeps a value already under the new name', () => {
    const s = store({ theme: 'dark', 'pastpaper:theme': 'light' });
    moveLegacyKeys(s, []);
    expect(Object.fromEntries(s.all)).toEqual({ 'pastpaper:theme': 'light' });
  });

  it('leaves names it does not know, and does nothing the second time', () => {
    const s = store({ 'live-video:theme': 'dark', progress_other: '[]', lastCourse: '80132' });
    moveLegacyKeys(s, ['80132']);
    const once = Object.fromEntries(s.all);
    moveLegacyKeys(s, ['80132']);
    expect(Object.fromEntries(s.all)).toEqual(once);
    expect(once).toEqual({
      'live-video:theme': 'dark',
      progress_other: '[]',
      'pastpaper:lastCourse': '80132',
    });
  });

  it('covers every course', () => {
    const numbers = Object.values(COURSE_REGISTRY).map((c) => c.COURSE.number);
    const old = new Set(legacyKeys(numbers).map(([o]) => o));
    for (const n of numbers) expect(old.has(`progress_${n}`)).toBe(true);
  });

  it('reads the theme before paint under the same name', () => {
    const script = readFileSync('public/theme-init.js', 'utf8');
    expect(script).toContain(`'${SAVED.theme}'`);
  });
});
