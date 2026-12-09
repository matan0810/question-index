import { useEffect, useRef } from 'react';
import { useSettingsAddress } from '../../../hooks/useSettingsAddress';
import { STRINGS } from '../../../strings';
import Icon from '../../ui/Icon';
import About from './About';
import ProgressSettings, { type SettingsProgress } from './ProgressSettings';
import ReservedSettings, { type SettingsReserved } from './ReservedSettings';
import ThemeChoice from './ThemeChoice';

export type { SettingsProgress, SettingsReserved };

interface Props {
  /** In a course: what the student marked in it. Absent on the course picker. */
  progress?: SettingsProgress;
  /** In a course: opens the first-visit guide again. */
  showGuide?: () => void;
  /** In a course: the exams kept clean for a practice exam. */
  reserved?: SettingsReserved;
}

// The gear in the top bar and what it opens: a native modal dialog, so the focus stays inside,
// Escape closes it and the page behind is inert. It rises from the bottom of a phone and
// stands at the side of a wider screen.
export default function Settings({ progress, showGuide, reserved }: Props) {
  const { open, show, close } = useSettingsAddress();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="icon-button"
        onClick={show}
        aria-label={STRINGS.settingsLabel}
        title={STRINGS.settingsLabel}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <Icon name="settings" size={19} />
      </button>
      <dialog
        ref={ref}
        className="settings-sheet"
        aria-label={STRINGS.settingsLabel}
        onClose={() => open && close()}
        onClick={(e) => e.target === ref.current && close()}
      >
        <header className="settings-head">
          <h2>{STRINGS.settingsLabel}</h2>
          <button
            type="button"
            className="icon-button"
            onClick={close}
            aria-label={STRINGS.settingsClose}
          >
            <Icon name="close" size={16} />
          </button>
        </header>
        {open && (
          <>
            <section className="settings-section">
              <h3>{STRINGS.settingsLook}</h3>
              <ThemeChoice />
            </section>
            {reserved && <ReservedSettings reserved={reserved} />}
            {progress && <ProgressSettings progress={progress} />}
            <About {...(showGuide ? { showGuide } : {})} />
          </>
        )}
      </dialog>
    </>
  );
}
