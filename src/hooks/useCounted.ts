import { useEffect } from 'react';

/**
 * Counts what the screen shows (src/api/uses.ts), each thing once a day for this device. The
 * code that counts comes after the screen, so it never slows it; quiet however it goes. Only
 * the built site: work on it is not use.
 */
export function useCounted(uses: readonly string[]): void {
  const all = uses.join('\n');
  useEffect(() => {
    if (!import.meta.env.PROD) return;
    import('../api/uses').then((m) => m.reportUses(all.split('\n'))).catch(() => undefined);
  }, [all]);
}
