/**
 * Where a key moves the focus in a list of `length` items from `at` (-1 for none): the arrows
 * step and wrap around, Home and End jump. Null for any other key.
 */
export function nextIndex(key: string, at: number, length: number): number | null {
  if (!length) return null;
  switch (key) {
    case 'ArrowDown':
      return (at + 1) % length;
    case 'ArrowUp':
      return at <= 0 ? length - 1 : at - 1;
    case 'Home':
      return 0;
    case 'End':
      return length - 1;
    default:
      return null;
  }
}
