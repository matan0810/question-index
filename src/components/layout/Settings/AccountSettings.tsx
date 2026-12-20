import type { Account } from '../../../account/session';
import { STRINGS } from '../../../strings';
import CopyCode from '../../ui/CopyCode';

// The account's own part of the settings (the owner, 2026-12-19: the code is not in the
// menu): the name, and the code sent to the operator to be let into a course.
export default function AccountSettings({ account }: { account: Account }) {
  return (
    <section className="settings-section">
      <h3>{STRINGS.settingsAccount}</h3>
      <p className="settings-account-name">{account.name}</p>
      {account.code && (
        <>
          <h4 className="settings-label">{STRINGS.accountCode}</h4>
          <CopyCode code={account.code} label={STRINGS.accountCode} />
          <p className="settings-note settings-account-note">{STRINGS.accountCodeNote}</p>
        </>
      )}
    </section>
  );
}
