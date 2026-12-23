import { USE_MAX } from '../../shared/usage';
import { readAccount } from '../account/session';
import { readSaved, writeSaved } from '../hooks/storage';
import { SAVED } from '../utils/savedKeys';
import { asksNotToCount, readCounted } from '../utils/uses';
import { API_ORIGIN } from './server';

/**
 * Tells the server what this device did today for the first time (DESIGN.md, "Counting use"):
 * never who, and with no session. The admin's own visits are left out, and so is a device that
 * cannot save, which would count again on every visit.
 */
export async function reportUses(uses: readonly string[]): Promise<void> {
  if (!navigator.onLine || asksNotToCount(navigator) || readAccount()?.admin) return;
  const counted = readCounted(readSaved(SAVED.counted), Date.now());
  const fresh = uses.filter((use) => !counted.uses.includes(use)).slice(0, USE_MAX);
  if (!fresh.length) return;
  const text = JSON.stringify({ day: counted.day, uses: [...counted.uses, ...fresh] });
  writeSaved(SAVED.counted, text);
  if (readSaved(SAVED.counted) !== text) return;
  await fetch(`${API_ORIGIN}/uses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ uses: fresh }),
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    keepalive: true,
  });
}
