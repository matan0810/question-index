import { createContext, useContext } from 'react';

export interface Theme {
  isDark: boolean;
  toggle: () => void;
}

export const ThemeContext = createContext<Theme>({ isDark: false, toggle: () => undefined });

export function useTheme() {
  return useContext(ThemeContext);
}
