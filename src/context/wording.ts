import { createContext, useContext } from 'react';

/** How a question opens: in the paper's own wording or as its short summary. */
export type WordingMode = 'full' | 'short';

export interface WordingChoice {
  mode: WordingMode;
  setMode: (mode: WordingMode) => void;
}

export const WordingContext = createContext<WordingChoice>({
  mode: 'full',
  setMode: () => undefined,
});

export function useWording() {
  return useContext(WordingContext);
}
