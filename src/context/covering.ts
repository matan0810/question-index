import { createContext } from 'react';
import type { ReservedView } from '../utils/reserved';

/**
 * Whether a reserved exam's questions start covered: true unless the student chose in the
 * settings to see them openly. Read where a question or a paper decides to cover itself.
 */
export const CoveringContext = createContext(true);

/**
 * How the Questions tab shows the reserved exams: the view in force, the settings' default, and
 * the change for this view alone ('' back to the default); null when no exam is reserved.
 */
export const ReservedViewContext = createContext<{
  view: ReservedView;
  setting: ReservedView;
  setView: (view: ReservedView | '') => void;
} | null>(null);
