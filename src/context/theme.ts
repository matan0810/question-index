import { createContext, useContext } from 'react';

/** What the visitor chose; null until they do, and the device's own setting decides. */
export type ThemeChoice = 'dark' | 'light' | null;

export interface Theme {
  isDark: boolean;
  choice: ThemeChoice;
  choose: (choice: ThemeChoice) => void;
}

export const ThemeContext = createContext<Theme>({
  isDark: false,
  choice: null,
  choose: () => undefined,
});

export function useTheme() {
  return useContext(ThemeContext);
}
