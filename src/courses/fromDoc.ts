import type { CourseDoc } from '../../shared/courseDoc';
import { examsWithChapters } from '../utils/examChapters';
import type { CourseData } from './types';

/** A course as the site uses it, from its stored document (`shared/courseDoc.ts`). */
export function courseFromDoc(doc: CourseDoc): CourseData {
  const excluded: ReadonlySet<string> = new Set(doc.excluded);
  // The course's own format is one of its lecturers' formats in the source, and the site
  // tells them apart by identity; JSON makes it a copy, so it is matched back to its entry.
  const own = JSON.stringify(doc.examFormat);
  const examFormat = doc.examFormats?.find((f) => JSON.stringify(f) === own) ?? doc.examFormat;
  return {
    id: doc.id,
    COURSE: doc.course,
    CHAPTERS: doc.chapters,
    EXCLUDED_TOPICS: excluded,
    ...(doc.recentFromYear === undefined ? {} : { RECENT_FROM_YEAR: doc.recentFromYear }),
    TRAPS: doc.traps,
    EXAM_FORMAT: examFormat,
    ...(doc.examFormats ? { EXAM_FORMATS: doc.examFormats } : {}),
    QUESTION_TYPES: doc.questionTypes,
    ...(doc.renamed ? { RENAMED: doc.renamed } : {}),
    TOPIC_HE: doc.topics,
    ...(doc.topicChapter ? { TOPIC_CHAPTER: doc.topicChapter } : {}),
    isExcluded: (topic) => excluded.has(topic),
    EXAMS: examsWithChapters(doc.exams, doc.topicChapter),
  };
}
