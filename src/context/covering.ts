import { createContext } from 'react';
import type { ReservedView } from '../utils/reserved';

/**
 * Whether a reserved exam's questions start covered: true unless the student chose in the
 * settings to see them openly. Read where a question or a paper decides to cover itself.
 */
export const CoveringContext = createContext(true);

/**
 * How the reserved exams are shown, and its change, for a control beside the questions as well
 * as in the settings; null when no exam is reserved.
 */
export const ReservedViewContext = createContext<{
  view: ReservedView;
  setView: (view: ReservedView) => void;
} | null>(null);
