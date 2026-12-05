/**
 * A long list of filter values, shown short until asked: the first `limit`, then any chosen
 * one further down, in the list's own order so nothing jumps.
 */
export function shownValues<T>(
  values: readonly T[],
  chosen: readonly T[],
  limit: number,
  open: boolean,
): T[] {
  if (open || values.length <= limit + 1) return [...values];
  return values.filter((v, i) => i < limit || chosen.includes(v));
}
