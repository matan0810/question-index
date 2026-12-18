import { useCallback, useState, type ReactNode } from 'react';
import { WordingContext, type WordingMode } from './wording';
import { SAVED } from '../utils/savedKeys';
import { readSaved, useOtherTabs, writeSaved } from '../hooks/storage';

// Saved on the device under `wording`; a missing or unknown value is the default, full.
const read = (): WordingMode => (readSaved(SAVED.wording) === 'short' ? 'short' : 'full');

export function WordingProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<WordingMode>(read);
  useOtherTabs(
    [SAVED.wording],
    useCallback(() => setModeState(read()), []),
  );
  const setMode = useCallback((next: WordingMode) => {
    writeSaved(SAVED.wording, next === 'short' ? 'short' : null);
    setModeState(next);
  }, []);
  return <WordingContext.Provider value={{ mode, setMode }}>{children}</WordingContext.Provider>;
}
