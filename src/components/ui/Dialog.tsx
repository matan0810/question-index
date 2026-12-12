import { useEffect, useId, useRef, type ReactNode, type RefObject } from 'react';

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

// A modal dialog over the page, native, so the page behind is inert and Tab stays inside.
// Escape and a tap outside close it, the focus starts on the control given and goes back to
// where it was. `onClose` should keep its identity between renders (useCallback), or the
// focus would jump back on every render.
export default function Dialog({
  title,
  role = 'dialog',
  className,
  focus,
  onClose,
  children,
}: Props) {
  const titleId = useId();
  const ref = useRef<HTMLDialogElement>(null);

  // The focus goes back where it was when the dialog closes, as a keyboard user expects.
  useEffect(() => {
    const opener = document.activeElement;
    ref.current?.showModal();
    return () => {
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
  }, []);

  useEffect(() => {
    focus.current?.focus();
  }, [focus]);

  // The card is inside the dialog's frame, so a click on the frame itself is outside the card.
  return (
    <dialog
      ref={ref}
      className="dialog-frame"
      role={role === 'alertdialog' ? role : undefined}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <div className={className ? `dialog ${className}` : 'dialog'}>
        <h2 id={titleId}>{title}</h2>
        {children}
      </div>
    </dialog>
  );
}
