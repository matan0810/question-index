import { createContext } from 'react';

/**
 * Whether a reserved exam's questions start covered: true unless the student chose in the
 * settings to see them openly. Read where a question or a paper decides to cover itself.
 */
export const CoveringContext = createContext(true);
