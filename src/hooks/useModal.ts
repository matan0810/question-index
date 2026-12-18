import { useLayoutEffect, useRef } from 'react';

/**
 * A native `<dialog>` shown as modal while `open` is true: the focus stays inside, Escape
 * closes it and the page behind is inert. A layout effect, so a sheet opened by the address
 * together with a dialog inside it (`?settings=1&write=1`) reaches the top layer first and
 * does not cover that dialog.
 */
export function useModal(open: boolean) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return ref;
}
