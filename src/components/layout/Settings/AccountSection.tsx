import { signOut } from '../../../account/sync';
import type { Account } from '../../../account/session';
import { STRINGS } from '../../../strings';

// At the top of the settings, for a signed-in student: their first name and the way out.
// Signing out leaves the progress in the account and takes it off this device.
export default function AccountSection({ account }: { account: Account }) {
  return (
    <section className="settings-account">
      <span className="settings-account-name">{account.name}</span>
      <button type="button" className="settings-link" onClick={() => void signOut()}>
        {STRINGS.signOut}
      </button>
    </section>
  );
}
