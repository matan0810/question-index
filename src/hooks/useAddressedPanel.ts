import { useCallback, useEffect, useRef } from 'react';
import { useLocation, useNavigate, useNavigationType, useSearchParams } from 'react-router';

/**
 * A panel over the page with an address of its own (`?<param>=1`): the settings, the phone's
 * filter sheet. Opening adds a history entry, so Back closes it, as on any phone, and a link
 * can open it. Closing goes back over that entry when it is there, and otherwise (a reload,
 * a link) drops the parameter in place.
 *
 * What the panel changes in the address while open (a filter chosen in the sheet) replaces
 * the entry it added; going back would lose it, so it is put back on the entry before.
 */
export function useAddressedPanel(param: string) {
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const navigation = useNavigationType();
  const open = params.get(param) === '1';
  const state: unknown = location.state;
  // Opened by `show` on this page, so there is an entry of ours to go back over. The state
  // marker says the same for an entry opened by another copy of this hook (a link elsewhere).
  const pushed = useRef(false);
  const lastOpen = useRef<string | null>(null);

  useEffect(() => {
    if (open) {
      lastOpen.current = params.toString();
      return;
    }
    const last = lastOpen.current;
    lastOpen.current = null;
    pushed.current = false;
    // Only Back restores: a panel that sends the student elsewhere means to go there.
    if (last === null || navigation !== 'POP') return;
    const kept = new URLSearchParams(last);
    kept.delete(param);
    if (kept.toString() !== params.toString()) setParams(kept, { replace: true });
  }, [open, params, param, navigation, setParams]);

  const show = useCallback(() => {
    pushed.current = true;
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set(param, '1');
        return next;
      },
      { state: { [param]: true } },
    );
  }, [param, setParams]);

  const close = useCallback(() => {
    const ours = typeof state === 'object' && state !== null && param in state;
    if (pushed.current || ours) {
      void navigate(-1);
      return;
    }
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete(param);
        return next;
      },
      { replace: true },
    );
  }, [navigate, param, setParams, state]);

  return { open, show, close };
}
