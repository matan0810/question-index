import { useModal } from '../../../hooks/useModal';
import { useSettingsAddress } from '../../../hooks/useSettingsAddress';
import { STRINGS } from '../../../strings';
import Icon from '../../ui/Icon';
import About from './About';
import ProgressSettings, { type SettingsProgress } from './ProgressSettings';
import ReservedSettings, { type SettingsReserved } from './ReservedSettings';
import type { Account } from '../../../account/session';
import { initial } from '../../../account/session';
import AccountSection from './AccountSection';
import DownloadData from './DownloadData';
import EraseProgress from './EraseProgress';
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
  /** The signed-in account: its letter stands in for the gear, its name tops the settings. */
  account?: Account;
}

// The gear in the top bar and what it opens: a native modal dialog, so the focus stays inside,
// Escape closes it and the page behind is inert. It rises from the bottom of a phone and
// stands at the side of a wider screen.
export default function Settings({ progress, showGuide, reserved, courseId, account }: Props) {
  const { open, show, close } = useSettingsAddress();
  const ref = useModal(open);

  return (
    <>
      <button
        type="button"
        className={account ? 'icon-button account-button' : 'icon-button'}
        onClick={show}
        aria-label={account ? STRINGS.accountLabel : STRINGS.settingsLabel}
        title={account ? STRINGS.accountLabel : STRINGS.settingsLabel}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        {account ? (
          <span aria-hidden="true">{initial(account.name)}</span>
        ) : (
          <Icon name="settings" size={19} />
        )}
      </button>
      <dialog
        ref={ref}
        className="settings-sheet"
        aria-label={STRINGS.settingsLabel}
        onClose={() => open && close()}
        onClick={(e) => e.target === ref.current && close()}
      >
        <div className="settings-head">
          <h2>{STRINGS.settingsLabel}</h2>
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
          <>
            {account && <AccountSection account={account} />}
            <section className="settings-section">
              <h3>{STRINGS.settingsLook}</h3>
              <ThemeChoice />
              <WordingChoice />
            </section>
            {reserved && <ReservedSettings reserved={reserved} />}
            {progress && <ProgressSettings progress={progress} signedIn={!!account} />}
            <section className="settings-section">
              <h3>{STRINGS.settingsData}</h3>
              <p className="settings-note">
                {account ? STRINGS.settingsDataNoteAccount : STRINGS.settingsDataNote}
              </p>
              <div className="settings-data-actions">
                <DownloadData />
                <EraseProgress signedIn={!!account} />
                {account && <EraseProgress signedIn account />}
              </div>
            </section>
            <About
              {...(showGuide ? { showGuide } : {})}
              {...(courseId ? { course: courseId } : {})}
            />
          </>
        )}
      </dialog>
    </>
  );
}
