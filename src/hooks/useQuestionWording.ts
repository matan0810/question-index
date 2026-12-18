import { useState } from 'react';
import { useWording } from '../context/wording';

export interface QuestionWording {
  /** Shown in the paper's full wording rather than as its summary. */
  full: boolean;
  toggle: () => void;
}

/**
 * Whether a question shows its full wording: as the settings say, or as its exam's switch
 * says (`forced`), and turned by hand from its own menu until either changes. Null when the
 * question has no wording to turn to.
 */
export function useQuestionWording(has: boolean, forced?: boolean): QuestionWording | null {
  const { mode } = useWording();
  const start = forced ?? mode === 'full';
  const [full, setFull] = useState(start);
  const [seen, setSeen] = useState(start);
  if (seen !== start) {
    setSeen(start);
    setFull(start);
  }
  return has ? { full, toggle: () => setFull(!full) } : null;
}
