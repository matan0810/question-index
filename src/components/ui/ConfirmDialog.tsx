import { useRef } from 'react';
import { STRINGS } from '../../strings';
import Dialog from './Dialog';

interface Props {
  title: string;
  body?: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

// Asks before something that cannot be undone. Cancel has the focus, and Escape cancels.
export default function ConfirmDialog({ title, body, confirmLabel, onConfirm, onCancel }: Props) {
  const cancelRef = useRef<HTMLButtonElement>(null);
  return (
    <Dialog title={title} role="alertdialog" focus={cancelRef} onClose={onCancel}>
      {body && <p>{body}</p>}
      <div className="dialog-actions">
        <button type="button" ref={cancelRef} className="dialog-cancel" onClick={onCancel}>
          {STRINGS.cancel}
        </button>
        <button type="button" className="dialog-confirm" onClick={onConfirm}>
          {confirmLabel}
        </button>
      </div>
    </Dialog>
  );
}
