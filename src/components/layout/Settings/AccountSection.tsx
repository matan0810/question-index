import { signOut } from '../../../account/sync';
import type { Account } from '../../../account/session';
import { STRINGS } from '../../../strings';
import CopyCode from '../../ui/CopyCode';

// At the top of the settings, for a signed-in student: their first name, under it a quiet
// line with the account code (sent to the operator to be let into a course), and the way
// out. The admin's way to the admin screen is in the top bar. Signing out leaves the progress in the
// account and takes it off this device.
export default function AccountSection({ account }: { account: Account }) {
  return (
    <section className="settings-account">
      <div className="settings-account-who">
        <span className="settings-account-name">{account.name}</span>
        {account.code && (
          <span className="settings-account-code">
            {STRINGS.accountCodeShort}
            <CopyCode code={account.code} label={STRINGS.accountCode} quiet />
          </span>
        )}
      </div>
      <button type="button" className="settings-link" onClick={() => void signOut()}>
        {STRINGS.signOut}
      </button>
    </section>
  );
}
