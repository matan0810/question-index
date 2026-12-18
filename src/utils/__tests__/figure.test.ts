import { describe, expect, it } from 'vitest';
import { DOT_RADIUS, NODE_RADIUS, edgePath, linePath } from '../figure';

const node = (at: readonly [number, number], dot = false) =>
  ({ kind: 'node', id: 'n', at, dot }) as const;

describe('edgePath', () => {
  it('cuts a straight edge at both rings', () => {
    expect(edgePath(node([0, 0]), node([100, 0]))).toBe(`M${NODE_RADIUS} 0L${100 - NODE_RADIUS} 0`);
  });

  it('cuts at a dot by its own radius', () => {
    expect(edgePath(node([0, 0], true), node([0, 50], true))).toBe(
      `M0 ${DOT_RADIUS}L0 ${50 - DOT_RADIUS}`,
    );
  });

  it('bends to the left of the walk, so a positive bend from left to right goes up', () => {
    const d = edgePath(node([0, 100]), node([100, 100]), 20);
    expect(d).toMatch(/^M.*Q50 60 /);
  });
});

describe('linePath', () => {
  it('walks through its points', () => {
    expect(
      linePath([
        [0, 0],
        [10, 5],
        [20, 0],
      ]),
    ).toBe('M0 0L10 5L20 0');
  });
});
