// What this device already counted today (src/api/uses.ts), read back and checked.
import { USE_EVENT, dayOfUse } from '../../shared/usage';

export interface Counted {
  day: string;
  uses: string[];
}

/** The saved list, or an empty one when it is another day's or does not read. */
export function readCounted(raw: string | null, now: number): Counted {
  const day = dayOfUse(now);
  try {
    const saved: unknown = JSON.parse(raw ?? 'null');
    if (typeof saved === 'object' && saved !== null && Reflect.get(saved, 'day') === day) {
      const uses: unknown = Reflect.get(saved, 'uses');
      if (Array.isArray(uses))
        return {
          day,
          uses: uses.filter((u): u is string => typeof u === 'string' && USE_EVENT.test(u)),
        };
    }
  } catch {
    // Read as nothing counted.
  }
  return { day, uses: [] };
}

/** Whether the browser asks sites not to follow its user: then nothing is counted. */
export const asksNotToCount = (browser: object): boolean =>
  Reflect.get(browser, 'globalPrivacyControl') === true ||
  Reflect.get(browser, 'doNotTrack') === '1';
