import type { ReactNode } from 'react';
import type { Account } from '../../../account/session';
import { useMediaQuery, PHONE_QUERY } from '../../../hooks/useMediaQuery';
import { useModal } from '../../../hooks/useModal';
import {
  SETTINGS_SECTIONS,
  settingsSection,
  useSettingsAddress,
  type SettingsSection,
} from '../../../hooks/useSettingsAddress';
import { STRINGS } from '../../../strings';
import Icon, { type IconName } from '../../ui/Icon';
import About from './About';
import DownloadData from './DownloadData';
import EraseProgress from './EraseProgress';
import ProgressSettings, { type SettingsProgress } from './ProgressSettings';
import ReservedSettings, { type SettingsReserved } from './ReservedSettings';
import AccountSettings from './AccountSettings';
import ThemeChoice from './ThemeChoice';
import WordingChoice from './WordingChoice';

export type { SettingsProgress, SettingsReserved };

interface Props {
  /** In a course: what the student marked in it. Absent on the course picker. */
  progress?: SettingsProgress;
  /** In a course: opens the first-visit guide again. */
  showGuide?: () => void;
  /** In a course: the exams kept clean for a practice exam. */
  reserved?: SettingsReserved;
  /** In a course: its id, as in its address, to write to the site about it. */
  courseId?: string;
  account?: Account;
}

const PARTS: Record<SettingsSection, { label: string; icon: IconName }> = {
  account: { label: STRINGS.settingsAccount, icon: 'user' },
  look: { label: STRINGS.settingsLook, icon: 'sun' },
  reserved: { label: STRINGS.reservedTitle, icon: 'lock' },
  progress: { label: STRINGS.settingsProgressNav, icon: 'check' },
  data: { label: STRINGS.settingsData, icon: 'document' },
  about: { label: STRINGS.settingsAbout, icon: 'info' },
};

// The settings window (the owner, 2026-12-19: option B): a list of its parts beside the part
// chosen; on a phone the list alone, and a part over it. A native modal dialog, so the focus
// stays inside, Escape closes it and the page behind is inert. Its address names the part.
export default function Settings({ progress, showGuide, reserved, courseId, account }: Props) {
  const { open, value, close, pick } = useSettingsAddress();
  const ref = useModal(open);
  const phone = useMediaQuery(PHONE_QUERY);
  const offered = SETTINGS_SECTIONS.filter(
    (s) =>
      (s !== 'account' || account) &&
      (s !== 'reserved' || reserved) &&
      (s !== 'progress' || progress),
  );
  const chosen = settingsSection(value, offered);
  // A wide window always shows a part, the look unless one is named (the account is a step
  // away, not what the settings are opened for).
  const shown = chosen ?? (phone ? null : 'look');
  const signedIn = !!account;

  const part: Record<SettingsSection, () => ReactNode> = {
    account: () => account && <AccountSettings account={account} />,
    look: () => (
      <section className="settings-section">
        <h3>{STRINGS.settingsLook}</h3>
        <ThemeChoice />
        <WordingChoice />
      </section>
    ),
    reserved: () => reserved && <ReservedSettings reserved={reserved} />,
    progress: () => progress && <ProgressSettings progress={progress} signedIn={signedIn} />,
    data: () => (
      <section className="settings-section">
        <h3>{STRINGS.settingsData}</h3>
        <p className="settings-note">
          {signedIn ? STRINGS.settingsDataNoteAccount : STRINGS.settingsDataNote}
        </p>
        <div className="settings-data-actions">
          <DownloadData />
          <EraseProgress signedIn={signedIn} />
          {signedIn && <EraseProgress signedIn account />}
        </div>
      </section>
    ),
    about: () => (
      <About {...(showGuide ? { showGuide } : {})} {...(courseId ? { course: courseId } : {})} />
    ),
  };

  return (
    <dialog
      ref={ref}
      className="settings-sheet"
      aria-label={STRINGS.settingsLabel}
      onClose={() => open && close()}
      onClick={(e) => e.target === ref.current && close()}
    >
      <div className="settings-head">
        {phone && shown && (
          <button
            type="button"
            className="icon-button"
            onClick={() => pick(null)}
            aria-label={STRINGS.settingsBack}
          >
            <Icon name="chevronStart" size={16} />
          </button>
        )}
        <h2>{phone && shown ? PARTS[shown].label : STRINGS.settingsLabel}</h2>
        <button
          type="button"
          className="icon-button"
          onClick={close}
          aria-label={STRINGS.settingsClose}
        >
          <Icon name="close" size={16} />
        </button>
      </div>
      {open && (
        <div className="settings-body">
          {(!phone || !shown) && (
            <nav className="settings-parts" aria-label={STRINGS.settingsParts}>
              {offered.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-current={s === shown ? 'page' : undefined}
                  onClick={() => pick(s)}
                >
                  <Icon name={PARTS[s].icon} size={17} />
                  <span>{PARTS[s].label}</span>
                  {phone && <Icon name="chevronEnd" size={15} />}
                </button>
              ))}
            </nav>
          )}
          {shown && <div className="settings-part">{part[shown]()}</div>}
        </div>
      )}
    </dialog>
  );
}
