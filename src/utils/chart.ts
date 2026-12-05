/**
 * The step of a curve of `n` steps nearest a point, given how far the point lies along the plot
 * from its first step (0) to its last (1), clamped to the plot.
 */
export function nearestStep(along: number, n: number): number {
  if (n <= 1 || !Number.isFinite(along)) return 1;
  return Math.round(Math.min(1, Math.max(0, along)) * (n - 1)) + 1;
}
