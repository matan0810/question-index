import type { DataChanges } from '../../shared/account';

/**
 * What a device does with what the account holds (DESIGN.md, "Account"). The account is the
 * source: a name it holds is taken from it, and a name it does not hold leaves the device,
 * except what this device changed and has not sent yet, which goes up first. On the first
 * sign-in of a device, what it saved as a guest and the account lacks moves into the account.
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
  for (const [name, value] of Object.entries(server))
    if (!(name in pending) && local[name] !== value) write[name] = value;
  for (const [name, value] of Object.entries(local)) {
    if (name in server || name in pending) continue;
    if (moving) send[name] = value;
    else write[name] = null;
  }
  return { write, send };
}

/** Changes not yet sent, after a send of `sent`: what changed again meanwhile stays. */
export function afterSend(pending: Readonly<DataChanges>, sent: Readonly<DataChanges>) {
  return Object.fromEntries(
    Object.entries(pending).filter(([name, value]) => !(name in sent) || sent[name] !== value),
  );
}
