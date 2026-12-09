import { useCallback } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router';

export const SETTINGS_PARAM = 'settings';

// Whether the history entry is the one opening the settings pushed.
const openedHere = (state: unknown): boolean =>
  typeof state === 'object' && state !== null && SETTINGS_PARAM in state;

/**
 * The settings have an address of their own (`?settings=1`), so Back closes them and a link
 * can open them. Opening adds a history entry; closing goes back over it when it is there,
 * and otherwise drops the parameter in place.
 */
export function useSettingsAddress() {
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const open = params.get(SETTINGS_PARAM) === '1';
  const state: unknown = location.state;

  const show = useCallback(() => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set(SETTINGS_PARAM, '1');
        return next;
      },
      { state: { [SETTINGS_PARAM]: true } },
    );
  }, [setParams]);

  const close = useCallback(() => {
    if (openedHere(state)) {
      void navigate(-1);
      return;
    }
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete(SETTINGS_PARAM);
        return next;
      },
      { replace: true },
    );
  }, [navigate, setParams, state]);

  return { open, show, close };
}
