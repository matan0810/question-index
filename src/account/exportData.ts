import { dayOf } from '../utils/days';
import { SAVED, SAVED_PREFIX } from '../utils/savedKeys';
import { parseAccount } from './session';

// "הורדת הנתונים שלי" (DESIGN.md, "My data"): everything the site keeps of the student, as
// one JSON file they can read. The session token is left out, since the file may be passed
// on and the token would sign in as them; the course list is the site's; the queue of changes not yet sent is the same data
// again, and a sign-in's secret is no one's data. Values saved as JSON are shown as JSON, anything else as its text.

const bare = (key: string) => key.slice(SAVED_PREFIX.length);
const LEFT_OUT = new Set([
  bare(SAVED.account),
  bare(SAVED.pending),
  bare(SAVED.signIn),
  bare(SAVED.courses),
]);

function readable(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

/** The file's text, from what is saved under the site's names (without the prefix). */
export function buildExport(
  saved: Readonly<Record<string, string>>,
  version: string,
  at: Date,
): string {
  const account = parseAccount(readable(saved[bare(SAVED.account)] ?? ''));
  const kept = Object.keys(saved)
    .filter((name) => !LEFT_OUT.has(name))
    .sort()
    .map((name) => [name, readable(saved[name] ?? '')]);
  const file = {
    site: 'Pastpaper',
    version,
    exportedAt: at.toISOString(),
    signedIn: account !== undefined,
    ...(account?.name ? { name: account.name } : {}),
    saved: Object.fromEntries(kept),
  };
  return `${JSON.stringify(file, null, 2)}\n`;
}

/** The file's name, by the day it was made on the device's clock. */
export const exportFileName = (at: Date): string => `pastpaper-data-${dayOf(at)}.json`;
