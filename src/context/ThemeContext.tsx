import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { ThemeContext } from './theme';
import { SAVED } from '../utils/savedKeys';
import { readSaved, useOtherTabs, writeSaved } from '../hooks/storage';

/** Saved on the device under `theme`: exactly 'dark', anything else is the light theme. */
const STORAGE_KEY = SAVED.theme;
const readIsDark = () => readSaved(STORAGE_KEY) === 'dark';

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

// The theme is a manual toggle (`data-dark` on <html>), never the system setting alone.
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(readIsDark);
  useOtherTabs(
    [STORAGE_KEY],
    useCallback(() => setIsDark(readIsDark()), []),
  );

  useEffect(() => {
    document.documentElement.toggleAttribute('data-dark', isDark);
    writeSaved(STORAGE_KEY, isDark ? 'dark' : 'light');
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

  const toggle = () =>
    switchTheme(() => {
      document.documentElement.toggleAttribute('data-dark', !isDark);
      flushSync(() => setIsDark(!isDark));
    });

  return <ThemeContext.Provider value={{ isDark, toggle }}>{children}</ThemeContext.Provider>;
}
