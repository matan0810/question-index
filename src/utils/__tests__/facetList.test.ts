import { describe, expect, it } from 'vitest';
import { shownValues } from '../facetList';

const ALL = ['a', 'b', 'c', 'd', 'e', 'f'];

describe('shownValues', () => {
  it('shows the first ones, and a chosen one further down in its place', () => {
    expect(shownValues(ALL, [], 3, false)).toEqual(['a', 'b', 'c']);
    expect(shownValues(ALL, ['e'], 3, false)).toEqual(['a', 'b', 'c', 'e']);
  });

  it('shows all when open, or when only one would be hidden', () => {
    expect(shownValues(ALL, [], 3, true)).toEqual(ALL);
    expect(shownValues(ALL, [], 5, false)).toEqual(ALL);
  });
});
