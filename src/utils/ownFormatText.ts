import {
  STRINGS,
  formatAnswerText,
  formatChaptersText,
  formatPartName,
  formatTopicsText,
  formatTotalPoints,
} from '../strings';
import type { FormatBadge } from '../courses/types';
import type { OwnPart, OwnText } from './formatChoice';

/** The course's names for what a part may ask. */
export interface CourseNames {
  type: (key: string) => string;
  topic: (key: string) => string;
}

/** What a part asks beyond its size, in a few words each; empty when it asks anything. */
export function partAsks(part: OwnPart, names: CourseNames): string[] {
  return [
    part.types.map(names.type).join(' או '),
    part.form === 'open'
      ? STRINGS.formatFormOpen
      : part.form === 'choice'
        ? STRINGS.formatFormChoice
        : '',
    part.chapters.length ? formatChaptersText(part.chapters) : '',
    formatTopicsText(part.topics.map(names.topic)),
  ].filter(Boolean);
}

/** How the exam card shows an exam the student built. */
export const ownText = (names: CourseNames): OwnText => ({
  row: (part, index, only) => ({
    label: formatPartName(index + 1, only),
    description: [formatAnswerText(part.questions, part.answer), ...partAsks(part, names)].join(
      ' · ',
    ),
  }),
  badges: (own) => {
    const total = own.parts.reduce((n, p) => n + p.points, 0);
    const badges: FormatBadge[] =
      total === 100 ? [] : [{ label: formatTotalPoints(total), variant: 'accent' }];
    if (own.material === 'none')
      badges.push({ label: STRINGS.formatMaterialNone, variant: 'neutral' });
    if (own.material === 'allowed')
      badges.push({ label: STRINGS.formatMaterialAllowedBadge, variant: 'neutral' });
    return badges;
  },
});
