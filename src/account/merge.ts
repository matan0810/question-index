import { MAX_VALUE_CHARS, type DataChanges } from '../../shared/account';
import { isRecord } from '../../shared/check';

/**
 * What a device does with what the account holds (DESIGN.md, "Account"). The account is the
 * source: a name it holds is taken from it, and a name it does not hold leaves the device,
 * except what this device changed and has not sent yet, which goes up first. On the first
 * sign-in of a device, what it saved as a guest moves into the account: a name the account
 * lacks as it is, and one it holds too joined with it (`combine`), so nothing is lost.
 *
 * `local` and `server` map account names to saved text; the result says what to write on the
 * device (null: remove) and what to send.
 */
export function mergeWithAccount(
  local: Readonly<Record<string, string>>,
  server: Readonly<Record<string, string>>,
  pending: Readonly<DataChanges>,
  moving: boolean,
): { write: DataChanges; send: DataChanges } {
  const write: DataChanges = {};
  const send: DataChanges = { ...pending };
  for (const [name, theirs] of Object.entries(server)) {
    if (name in pending) continue;
    const mine = local[name];
    const value = moving && mine !== undefined ? combine(name, mine, theirs) : theirs;
    if (value !== theirs) send[name] = value;
    if (mine !== value) write[name] = value;
  }
  for (const [name, value] of Object.entries(local)) {
    if (name in server || name in pending) continue;
    if (moving) send[name] = value;
    else write[name] = null;
  }
  return { write, send };
}

const isString = (value: unknown): value is string => typeof value === 'string';

/** The strings of both lists, the account's first, each once. */
const union = (theirs: unknown[], mine: unknown[]): string[] => [
  ...new Set([...theirs, ...mine].filter(isString)),
];

/** The entries of both lists, the account's first, each once. */
const entries = (theirs: unknown, mine: unknown): unknown[] => {
  const all = [theirs, mine].flatMap((list: unknown): unknown[] =>
    Array.isArray(list) ? list : [],
  );
  return [...new Map(all.map((one) => [JSON.stringify(one), one])).values()];
};

/**
 * A name saved both as a guest and in the account, at the first sign-in: the questions
 * marked done, each question's labels and the history are joined; any other value (a plan, a
 * simulation, the reserved exams, the exam format, the years) is a choice, and the account's
 * stands. A value that does not read is left to the account's too.
 */
export function combine(name: string, mine: string, theirs: string): string {
  const kind = name.split(/[_:]/)[0];
  let a: unknown;
  let b: unknown;
  try {
    a = JSON.parse(mine);
    b = JSON.parse(theirs);
  } catch {
    return theirs;
  }
  // Only put together here: the history's own reader orders it, and drops what does not read.
  if (kind === 'history' && isRecord(a) && isRecord(b)) {
    const text = JSON.stringify({
      ...b,
      sims: entries(b.sims, a.sims),
      plans: entries(b.plans, a.plans),
    });
    return text.length > MAX_VALUE_CHARS ? theirs : text;
  }
  if (kind === 'progress' && Array.isArray(a) && Array.isArray(b)) {
    const joined = union(b, a);
    return joined.length === b.length ? theirs : JSON.stringify(joined);
  }
  if (kind === 'labels' && isRecord(a) && isRecord(b)) {
    const joined: Record<string, string[]> = {};
    for (const key of new Set([...Object.keys(b), ...Object.keys(a)])) {
      const both = union(Array.isArray(b[key]) ? b[key] : [], Array.isArray(a[key]) ? a[key] : []);
      if (both.length) joined[key] = both;
    }
    const text = JSON.stringify(joined);
    return text === JSON.stringify(b) ? theirs : text;
  }
  return theirs;
}

/** Changes not yet sent, after a send of `sent`: what changed again meanwhile stays. */
export function afterSend(pending: Readonly<DataChanges>, sent: Readonly<DataChanges>) {
  return Object.fromEntries(
    Object.entries(pending).filter(([name, value]) => !(name in sent) || sent[name] !== value),
  );
}
