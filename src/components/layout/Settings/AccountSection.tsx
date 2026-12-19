import { Link } from 'react-router';
import { signOut } from '../../../account/sync';
import type { Account } from '../../../account/session';
import { STRINGS } from '../../../strings';
import CopyCode from '../../ui/CopyCode';

// At the top of the settings, for a signed-in student: their first name and the way out;
// under it the account code, which they send the operator to be let into a private course,
// and for the admin the way to the admin screen. Signing out leaves the progress in the
// account and takes it off this device.
export default function AccountSection({ account }: { account: Account }) {
  return (
    <section className="settings-account">
      <div className="settings-account-row">
        <span className="settings-account-name">{account.name}</span>
        <button type="button" className="settings-link" onClick={() => void signOut()}>
          {STRINGS.signOut}
        </button>
      </div>
      {account.code && (
        <div className="settings-account-code">
          <span>{STRINGS.accountCode}</span>
          <CopyCode code={account.code} label={STRINGS.accountCode} />
          <p className="settings-note">{STRINGS.accountCodeHint}</p>
        </div>
      )}
      {account.admin && (
        <Link to="/admin" className="settings-link">
          {STRINGS.adminLink}
        </Link>
      )}
    </section>
  );
}
