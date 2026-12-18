import { describe, expect, it } from 'vitest';
import { SAVED, eraseAllSaved, type WalkableStore } from '../savedKeys';

const walkable = (entries: Record<string, string>): WalkableStore & { names: () => string[] } => {
  const all = new Map(Object.entries(entries));
  return {
    get length() {
      return all.size;
    },
    key: (i) => [...all.keys()][i] ?? null,
    getItem: (k) => all.get(k) ?? null,
    setItem: (k, v) => void all.set(k, v),
    removeItem: (k) => void all.delete(k),
    names: () => [...all.keys()],
  };
};

describe('eraseAllSaved', () => {
  it("removes every name of the site's own and leaves other projects' alone", () => {
    const store = walkable({
      [SAVED.theme]: 'dark',
      [SAVED.progress('80132')]: '{}',
      [SAVED.plan('80135')]: '{}',
      [SAVED.wording]: 'short',
      'other-project:theme': 'dark',
      theme: 'light',
    });
    expect(eraseAllSaved(store)).toBe(4);
    expect(store.names().sort()).toEqual(['other-project:theme', 'theme']);
  });
  it('is quiet when there is nothing to remove', () => {
    expect(eraseAllSaved(walkable({}))).toBe(0);
  });
});
