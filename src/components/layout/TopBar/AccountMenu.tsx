import { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { signOut } from '../../../account/sync';
import { initial, type Account } from '../../../account/session';
import { useSettingsAddress } from '../../../hooks/useSettingsAddress';
import { STRINGS } from '../../../strings';
import CopyCode from '../../ui/CopyCode';
import Icon from '../../ui/Icon';

// The signed-in student's letter, and what it opens (the owner, 2026-12-19, like a browser's
// profile menu): the name and the account code, the settings, the admin screen for the admin,
// and the way out. Escape, a press outside or a choice closes it.
export default function AccountMenu({ account }: { account: Account }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const settings = useSettingsAddress();
  const onAdmin = useLocation().pathname === '/admin';

  useEffect(() => {
    if (!open) return;
    root.current?.querySelector<HTMLElement>('.account-menu-item')?.focus();
    const outside = (e: PointerEvent) => {
      if (e.target instanceof Node && !root.current?.contains(e.target)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <div className="account" ref={root}>
      <button
        ref={button}
        type="button"
        className="icon-button account-button"
        onClick={() => setOpen((o) => !o)}
        aria-label={STRINGS.accountLabel}
        title={STRINGS.accountLabel}
        aria-expanded={open}
        aria-controls={menuId}
      >
        <span aria-hidden="true">{initial(account.name)}</span>
      </button>
      {open && (
        <div className="account-menu" id={menuId}>
          <div className="account-menu-who">
            <span className="account-menu-letter" aria-hidden="true">
              {initial(account.name)}
            </span>
            <div>
              <b>{account.name}</b>
              {account.code && (
                <span className="account-menu-code">
                  {STRINGS.accountCodeShort}
                  <CopyCode code={account.code} label={STRINGS.accountCode} quiet />
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            className="account-menu-item"
            onClick={() => {
              setOpen(false);
              settings.show();
            }}
          >
            <Icon name="settings" size={18} />
            {STRINGS.settingsLabel}
          </button>
          {account.admin && !onAdmin && (
            <Link to="/admin" className="account-menu-item" onClick={() => setOpen(false)}>
              <Icon name="shield" size={18} />
              {STRINGS.adminLink}
            </Link>
          )}
          <button
            type="button"
            className="account-menu-item"
            onClick={() => {
              setOpen(false);
              void signOut();
            }}
          >
            <Icon name="signOut" size={18} />
            {STRINGS.signOut}
          </button>
        </div>
      )}
    </div>
  );
}
