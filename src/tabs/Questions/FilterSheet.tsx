import { useEffect, useRef, type ReactNode } from 'react';
import { STRINGS } from '../../strings';

interface Props {
  open: boolean;
  onClose: () => void;
  /** The button at the bottom, which closes the sheet: "show N questions". */
  action: string;
  children: ReactNode;
}

// A sheet that rises from the bottom of a phone. A native modal dialog, so the focus stays
// inside it, Escape closes it and the page behind is inert.
export default function FilterSheet({ open, onClose, action, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="filter-sheet"
      aria-label={STRINGS.questionsFilters}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <div className="filter-sheet-body">{children}</div>
      <button type="button" className="pill-button filter-sheet-action" onClick={onClose}>
        {action}
      </button>
    </dialog>
  );
}
