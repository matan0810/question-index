import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { ThemeContext, type ThemeChoice as Choice } from './theme';
import { SAVED } from '../utils/savedKeys';
import { readSaved, useOtherTabs, writeSaved } from '../hooks/storage';

/**
 * Saved on the device under `theme` once the visitor chooses: 'dark' or 'light'. Until then
 * there is no choice, and the device's own setting decides.
 */
const STORAGE_KEY = SAVED.theme;
const readChoice = (): Choice => {
  const saved = readSaved(STORAGE_KEY);
  return saved === 'dark' || saved === 'light' ? saved : null;
};
const DEVICE_DARK = '(prefers-color-scheme: dark)';

/**
 * Turns the theme over in one step: a short cross-fade of the whole page where the browser
 * can, with every element's own colour transition held back, so no button lags behind the
 * rest. Without motion when the user asked for less.
 */
function switchTheme(apply: () => void) {
  const root = document.documentElement;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const run = () => {
    root.classList.add('theme-switching');
    apply();
    requestAnimationFrame(() =>
      requestAnimationFrame(() => root.classList.remove('theme-switching')),
    );
  };
  if (still || typeof document.startViewTransition !== 'function') run();
  else document.startViewTransition(run);
}

// The theme follows the device until the visitor chooses, and the choice then stays
// (`data-dark` on <html>; `theme-init.js` sets it before the first paint).
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [choice, setChoice] = useState<Choice>(readChoice);
  const [device, setDevice] = useState(() => window.matchMedia(DEVICE_DARK).matches);
  const isDark = choice ? choice === 'dark' : device;
  useOtherTabs(
    [STORAGE_KEY],
    useCallback(() => setChoice(readChoice()), []),
  );
  useEffect(() => {
    const query = window.matchMedia(DEVICE_DARK);
    const follow = () => setDevice(query.matches);
    query.addEventListener('change', follow);
    return () => query.removeEventListener('change', follow);
  }, []);

  useEffect(() => {
    document.documentElement.toggleAttribute('data-dark', isDark);
  }, [isDark]);

  // A page is printed in the light theme, whatever is shown, and returns to it after.
  useEffect(() => {
    const root = document.documentElement;
    const light = () => root.removeAttribute('data-dark');
    const back = () => root.toggleAttribute('data-dark', isDark);
    window.addEventListener('beforeprint', light);
    window.addEventListener('afterprint', back);
    return () => {
      window.removeEventListener('beforeprint', light);
      window.removeEventListener('afterprint', back);
    };
  }, [isDark]);

  const choose = (next: Choice) =>
    switchTheme(() => {
      const dark = next ? next === 'dark' : device;
      document.documentElement.toggleAttribute('data-dark', dark);
      writeSaved(STORAGE_KEY, next);
      flushSync(() => setChoice(next));
    });

  return (
    <ThemeContext.Provider value={{ isDark, choice, choose }}>{children}</ThemeContext.Provider>
  );
}
