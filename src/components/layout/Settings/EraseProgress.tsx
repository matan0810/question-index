import { useCallback, useRef, useState } from 'react';
import { eraseProgress } from '../../../account/sync';
import { STRINGS } from '../../../strings';
import Dialog from '../../ui/Dialog';

// Signed in, "מחיקת החשבון וההתקדמות שלי": the account and all it holds, from the server and
// this device, every device signed out. As a guest, "מחיקת ההתקדמות שלי": this browser's
// progress in every course. The settings stay either way. The standard for something
// that cannot be undone: it says what goes, and the red button stays off until the word is
// typed. The page then restarts from the home address, so nothing in memory writes it back.
export default function EraseProgress({ signedIn }: { signedIn: boolean }) {
  const [asking, setAsking] = useState(false);
  const [typed, setTyped] = useState('');
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  const close = useCallback(() => {
    setAsking(false);
    setTyped('');
    setFailed(false);
  }, []);
  const ready = typed.trim() === STRINGS.eraseProgressWord && !busy;
  const erase = async () => {
    if (!ready) return;
    setBusy(true);
    const done = await eraseProgress();
    setBusy(false);
    if (done) location.replace(location.pathname + location.search);
    else setFailed(true);
  };
  return (
    <>
      <button type="button" className="settings-erase is-danger" onClick={() => setAsking(true)}>
        {signedIn ? STRINGS.deleteAccount : STRINGS.eraseProgress}
      </button>
      {asking && (
        <Dialog
          title={signedIn ? STRINGS.deleteAccountTitle : STRINGS.eraseProgressTitle}
          role="alertdialog"
          focus={field}
          onClose={close}
        >
          <p>{signedIn ? STRINGS.deleteAccountBody : STRINGS.eraseProgressBody}</p>
          <label className="erase-confirm">
            <span>{STRINGS.eraseProgressType}</span>
            <input
              ref={field}
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
            />
          </label>
          {failed && <p role="alert">{STRINGS.eraseProgressFailed}</p>}
          <div className="dialog-actions">
            <button type="button" className="dialog-cancel" onClick={close}>
              {STRINGS.cancel}
            </button>
            <button type="button" className="dialog-confirm" disabled={!ready} onClick={erase}>
              {STRINGS.eraseProgressConfirm}
            </button>
          </div>
        </Dialog>
      )}
    </>
  );
}
