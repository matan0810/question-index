import { createContext, useContext } from 'react';
import type { FamilySummary } from '../utils/families';

/** The recurring-question families of the course, as seen through the header's filters. */
export interface Families {
  /** The family of a question that appeared in the most exams in view, if any. */
  familyOf: (questionKey: string) => FamilySummary | undefined;
  /** A family by its id, with its count among the exams in view. */
  summary: (id: string) => FamilySummary | undefined;
  /** Opens the search on a family's questions. */
  goToFamily: (id: string) => void;
}

const none: Families = {
  familyOf: () => undefined,
  summary: () => undefined,
  goToFamily: () => undefined,
};

export const FamiliesContext = createContext<Families>(none);

export const useFamilies = () => useContext(FamiliesContext);
