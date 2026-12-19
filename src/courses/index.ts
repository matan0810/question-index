// The course registry. A course is three modules in its own folder (config, topics, exams);
// `npm run scaffold:course` writes them and adds the course here at the @scaffold markers.

import type { CourseDoc } from '../../shared/courseDoc';
import type { CourseData, ExamEntry } from './types';
import { examsWithChapters } from '../utils/examChapters';

import * as infi2Config from './infi2/config';
import * as infi2Topics from './infi2/topics';
import * as infi2Exams from './infi2/exams';

import * as algebra2Config from './algebra2/config';
import * as algebra2Topics from './algebra2/topics';
import * as algebra2Exams from './algebra2/exams';

import * as discreteConfig from './discrete/config';
import * as discreteTopics from './discrete/topics';
import * as discreteExams from './discrete/exams';

// @scaffold:imports — new course imports are inserted above this line. Do not remove.

type Config = Pick<
  CourseData,
  | 'COURSE'
  | 'CHAPTERS'
  | 'EXCLUDED_TOPICS'
  | 'RECENT_FROM_YEAR'
  | 'TRAPS'
  | 'EXAM_FORMAT'
  | 'EXAM_FORMATS'
  | 'QUESTION_TYPES'
  | 'RENAMED'
>;

const assemble = (
  id: string,
  config: Config,
  topics: Pick<CourseData, 'TOPIC_HE' | 'isExcluded' | 'TOPIC_CHAPTER'>,
  exams: { EXAMS: readonly ExamEntry[] },
): CourseData => ({
  id,
  COURSE: config.COURSE,
  CHAPTERS: config.CHAPTERS,
  EXCLUDED_TOPICS: config.EXCLUDED_TOPICS,
  ...(config.RECENT_FROM_YEAR === undefined ? {} : { RECENT_FROM_YEAR: config.RECENT_FROM_YEAR }),
  TRAPS: config.TRAPS,
  EXAM_FORMAT: config.EXAM_FORMAT,
  ...(config.EXAM_FORMATS ? { EXAM_FORMATS: config.EXAM_FORMATS } : {}),
  QUESTION_TYPES: config.QUESTION_TYPES,
  ...(config.RENAMED ? { RENAMED: config.RENAMED } : {}),
  TOPIC_HE: topics.TOPIC_HE,
  ...(topics.TOPIC_CHAPTER ? { TOPIC_CHAPTER: topics.TOPIC_CHAPTER } : {}),
  isExcluded: topics.isExcluded,
  EXAMS: examsWithChapters(exams.EXAMS, topics.TOPIC_CHAPTER),
});

/**
 * A course as one document, the form the database keeps (`shared/courseDoc.ts`), answers and
 * notes included: what the exam loader publishes.
 */
const docOf = (
  id: string,
  position: number,
  config: Config,
  topics: Pick<CourseData, 'TOPIC_HE' | 'TOPIC_CHAPTER'>,
  exams: { EXAMS: readonly ExamEntry[] },
): CourseDoc => ({
  id,
  position,
  course: config.COURSE,
  chapters: config.CHAPTERS,
  topics: topics.TOPIC_HE,
  ...(topics.TOPIC_CHAPTER ? { topicChapter: topics.TOPIC_CHAPTER } : {}),
  excluded: [...config.EXCLUDED_TOPICS],
  ...(config.RECENT_FROM_YEAR === undefined ? {} : { recentFromYear: config.RECENT_FROM_YEAR }),
  traps: config.TRAPS,
  examFormat: config.EXAM_FORMAT,
  ...(config.EXAM_FORMATS ? { examFormats: config.EXAM_FORMATS } : {}),
  questionTypes: config.QUESTION_TYPES,
  ...(config.RENAMED ? { renamed: config.RENAMED } : {}),
  exams: [...exams.EXAMS],
});

export const COURSE_DOCS: CourseDoc[] = [
  docOf('infi2', 0, infi2Config, infi2Topics, infi2Exams),
  docOf('algebra2', 1, algebra2Config, algebra2Topics, algebra2Exams),
  docOf('discrete', 2, discreteConfig, discreteTopics, discreteExams),
];

// Order on the home page follows the order here.
export const COURSE_REGISTRY: Record<string, CourseData> = {
  infi2: assemble('infi2', infi2Config, infi2Topics, infi2Exams),
  algebra2: assemble('algebra2', algebra2Config, algebra2Topics, algebra2Exams),
  discrete: assemble('discrete', discreteConfig, discreteTopics, discreteExams),
  // @scaffold:registry — new course entries are inserted above this line. Do not remove.
};

export const COURSE_LIST = Object.values(COURSE_REGISTRY).filter((c) => !c.COURSE.hidden);

/** A course's own colour: its first chapter's, as on its page and its card. */
export const courseColor = (course: CourseData): string =>
  course.CHAPTERS[0]?.color ?? 'var(--ink)';
