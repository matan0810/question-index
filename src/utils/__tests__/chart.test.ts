import { describe, expect, it } from 'vitest';
import { nearestStep } from '../chart';

describe('nearestStep', () => {
  it('maps the plot onto steps 1 … n', () => {
    expect(nearestStep(0, 45)).toBe(1);
    expect(nearestStep(1, 45)).toBe(45);
    expect(nearestStep(0.5, 45)).toBe(23);
  });

  it('clamps a point outside the plot, and a curve of one step', () => {
    expect(nearestStep(-0.2, 10)).toBe(1);
    expect(nearestStep(1.3, 10)).toBe(10);
    expect(nearestStep(0.7, 1)).toBe(1);
    expect(nearestStep(Number.NaN, 10)).toBe(1);
  });
});
