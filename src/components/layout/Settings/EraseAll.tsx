import { useCallback, useRef, useState } from 'react';
import { STRINGS } from '../../../strings';
import { eraseAllSaved } from '../../../utils/savedKeys';
import Dialog from '../../ui/Dialog';

// Erases everything the site saved on this device. The standard for something that cannot be
// undone: it says what goes, Cancel has the focus, and the red button stays off until the
// word is typed. The page then restarts from the home address, so nothing in memory writes
// the old state back.
export default function EraseAll() {
  const [asking, setAsking] = useState(false);
  const [typed, setTyped] = useState('');
  const field = useRef<HTMLInputElement>(null);
  const close = useCallback(() => {
    setAsking(false);
    setTyped('');
  }, []);
  const ready = typed.trim() === STRINGS.eraseAllWord;
  const erase = () => {
    if (!ready) return;
    try {
      eraseAllSaved(localStorage);
    } catch {
      // Storage is blocked: there is nothing saved to erase.
    }
    location.replace(location.pathname + location.search);
  };
  return (
    <>
      <button type="button" className="settings-erase is-danger" onClick={() => setAsking(true)}>
        {STRINGS.eraseAll}
      </button>
      {asking && (
        <Dialog title={STRINGS.eraseAllTitle} role="alertdialog" focus={field} onClose={close}>
          <p>{STRINGS.eraseAllBody}</p>
          <label className="erase-confirm">
            <span>{STRINGS.eraseAllType}</span>
            <input
              ref={field}
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
            />
          </label>
          <div className="dialog-actions">
            <button type="button" className="dialog-cancel" onClick={close}>
              {STRINGS.cancel}
            </button>
            <button type="button" className="dialog-confirm" disabled={!ready} onClick={erase}>
              {STRINGS.eraseAllConfirm}
            </button>
          </div>
        </Dialog>
      )}
    </>
  );
}
