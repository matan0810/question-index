import { useEffect, useId, type ReactNode, type RefObject } from 'react';

interface Props {
  title: ReactNode;
  /** `alertdialog` for a question that needs an answer before anything else. */
  role?: 'dialog' | 'alertdialog';
  className?: string;
  /** What has the focus when the dialog opens. */
  focus: RefObject<HTMLElement | null>;
  onClose: () => void;
  children: ReactNode;
}

// A modal dialog over the page: Escape and a tap outside close it, the focus starts on the
// control given and goes back to where it was. `onClose` should keep its identity between
// renders (useCallback), or the focus would jump back on every render.
export default function Dialog({
  title,
  role = 'dialog',
  className,
  focus,
  onClose,
  children,
}: Props) {
  const titleId = useId();

  // The focus goes back where it was when the dialog closes, as a keyboard user expects.
  useEffect(() => {
    const opener = document.activeElement;
    return () => {
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
  }, []);

  useEffect(() => {
    focus.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      // Inside another modal dialog (the settings), Escape would close that one too.
      e.preventDefault();
      onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [focus, onClose]);

  return (
    <div className="dialog-backdrop" onClick={onClose}>
      <div
        className={className ? `dialog ${className}` : 'dialog'}
        role={role}
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id={titleId}>{title}</h2>
        {children}
      </div>
    </div>
  );
}
