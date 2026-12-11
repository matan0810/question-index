/**
 * The first-visit guide: three short steps shown once, the first time a student opens a
 * course, and again only when asked for from the settings (DESIGN.md, "First-visit guide").
 */

import { SAVED } from './savedKeys';

/** Saved on the device once the guide was closed, so it never comes back by itself. */
export const GUIDE_KEY = SAVED.guideSeen;

/** The address parameter that opens it (`?guide=1`), so the settings can link to it. */
export const GUIDE_PARAM = 'guide';

/** Whether the guide was closed on this device; only the exact value written counts. */
export const parseGuideSeen = (raw: string | null): boolean => raw === '1';

/**
 * Shown by itself on a first visit only: never closed here, and no course opened before.
 * Students from before the guide existed have a last course, so it does not ambush them.
 */
export const isFirstVisit = (seen: string | null, lastCourse: string | null): boolean =>
  !parseGuideSeen(seen) && lastCourse === null;
