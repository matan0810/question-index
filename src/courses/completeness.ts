import type { CourseData } from './types';
import { splitPeriods } from '../utils/insights';

// How complete a course's data is, against the standard in DESIGN.md ("Course data"). The
// required fields are enforced by courseData.test.ts; these are the recommended ones, which
// the site does without, at the cost of what each enables. `npm run data:report` prints them.

export interface Gap {
  field: string;
  missing: number;
  of: number;
  /** What the site shows once it is filled. */
  enables: string;
}

type CourseInput = Pick<CourseData, 'EXAMS' | 'TRAPS' | 'RECENT_FROM_YEAR'>;

export function dataGaps({ EXAMS, TRAPS, RECENT_FROM_YEAR }: CourseInput): Gap[] {
  const questions = EXAMS.flatMap((e) => e.questions);
  const present = questions.filter((q) => !q.missing);
  const subparts = present.flatMap((q) => q.subparts ?? []);
  const families = TRAPS.filter((t) => t.questions?.length).length;
  const gaps: Gap[] = [
    {
      field: 'question points',
      missing: present.filter((q) => q.points === undefined).length,
      of: present.length,
      enables: 'points per topic, the coverage curve, chapter weights by points',
    },
    {
      field: 'subpart topic',
      missing: subparts.filter((s) => !s.topic).length,
      of: subparts.length,
      enables: "a subpart's own topic, its points counted under it",
    },
    {
      field: 'question text',
      missing: questions.length - present.length,
      of: questions.length,
      enables: 'the question in every view (missing ones show a note)',
    },
    {
      field: 'exam lecturers',
      missing: EXAMS.filter((e) => !e.lecturers?.length).length,
      of: EXAMS.length,
      enables: 'the lecturer filter',
    },
    {
      field: 'exam date',
      missing: EXAMS.filter((e) => !e.date).length,
      of: EXAMS.length,
      enables: 'the order of exams within a year',
    },
    {
      field: 'exam parts',
      missing: EXAMS.filter((e) => !e.parts?.length).length,
      of: EXAMS.length,
      enables: 'the exam paper by parts, "answer N of M"',
    },
    {
      field: 'entries to check against the source',
      missing: present.filter((q) => q.check).length,
      of: present.length,
      enables: 'trust in those questions (each says what to check, in `check`)',
    },
    {
      field: 'verified against the source',
      missing: EXAMS.filter((e) => !e.verified).length,
      of: EXAMS.length,
      enables: 'the "checked" mark; trust in every number',
    },
    {
      field: 'families of recurring questions',
      missing: families ? 0 : 1,
      of: 1,
      enables: 'recurring questions in Insights and on each question',
    },
    {
      field: 'exams to compare recent years with',
      missing: splitPeriods(EXAMS, RECENT_FROM_YEAR).from === null ? 1 : 0,
      of: 1,
      enables: 'what rose and fell, and how questions are asked now (4+ exams each side)',
    },
  ];
  return gaps.filter((g) => g.missing > 0);
}

/** One line per gap, for a person reading the report. */
export const formatGap = (g: Gap) =>
  g.of === 1
    ? `${g.field}: none yet. Enables ${g.enables}.`
    : `${g.field}: ${g.missing} of ${g.of} missing. Enables ${g.enables}.`;
