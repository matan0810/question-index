import { useEffect, useState, type ReactNode } from 'react';
import { ThemeContext } from './theme';

/** Saved on the device under `theme`: exactly 'dark', anything else is the light theme. */
const STORAGE_KEY = 'theme';
const readIsDark = () => localStorage.getItem(STORAGE_KEY) === 'dark';

// The theme is a manual toggle (`data-dark` on <html>), never the system setting alone.
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(readIsDark);

  useEffect(() => {
    document.documentElement.toggleAttribute('data-dark', isDark);
    localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light');
  }, [isDark]);

  return (
    <ThemeContext.Provider value={{ isDark, toggle: () => setIsDark((d) => !d) }}>
      {children}
    </ThemeContext.Provider>
  );
}
