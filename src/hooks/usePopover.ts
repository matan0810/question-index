import { useEffect, useRef, useState } from 'react';

/**
 * A small panel that opens from a button (a menu, a picker): it closes on a tap outside it
 * and on Escape, which returns the focus to its button. Escape closes only the innermost one
 * open (a menu inside a panel): it is heard on the panel itself first, as it bubbles up from the
 * focus, and on the document only when the focus is elsewhere. `startOpen` shows it at once.
 */
export function usePopover<Root extends HTMLElement>(startOpen = false) {
  const [open, setOpen] = useState(startOpen);
  const root = useRef<Root>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (e.target instanceof Node && !root.current?.contains(e.target)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      e.preventDefault();
      setOpen(false);
      button.current?.focus();
    };
    const panel = root.current;
    panel?.addEventListener('keydown', key);
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', key);
    return () => {
      panel?.removeEventListener('keydown', key);
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', key);
    };
  }, [open]);

  return { open, setOpen, root, button };
}
