import { afterEach, describe, expect, it, vi } from 'vitest';
import { readStored, writeStored } from './storage';

const whole = (v: unknown) => (typeof v === 'number' && Number.isInteger(v) ? v : undefined);

describe('reading saved values', () => {
  it('returns a value that passes its check', () => {
    expect(readStored('12', null, whole)).toBe(12);
  });

  it('falls back on nothing saved, broken JSON or the wrong shape', () => {
    expect(readStored(null, null, whole)).toBeNull();
    expect(readStored('{oops', null, whole)).toBeNull();
    expect(readStored('"12"', null, whole)).toBeNull();
    expect(readStored('{"__proto__":{"x":1}}', null, whole)).toBeNull();
    expect(readStored('1.5', 7, whole)).toBe(7);
  });
});

describe('saving values', () => {
  const store = new Map<string, string>();
  const storage = {
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
  };
  afterEach(() => {
    store.clear();
    vi.unstubAllGlobals();
  });

  it('saves JSON, and removes the key for undefined', () => {
    vi.stubGlobal('localStorage', storage);
    writeStored('k', ['a']);
    expect(store.get('k')).toBe('["a"]');
    writeStored('k', undefined);
    expect(store.has('k')).toBe(false);
  });

  it('survives a storage that refuses to write', () => {
    vi.stubGlobal('localStorage', {
      setItem: () => {
        throw new Error('QuotaExceededError');
      },
      removeItem: storage.removeItem,
    });
    expect(() => writeStored('k', 1)).not.toThrow();
  });
});
