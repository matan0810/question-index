export type Moed = 'א' | 'ב' | 'ג' | 'מיוחד';
export type Semester = 'winter' | 'spring' | 'summer' | 'annual';
export type QuestionKind = 'proof' | 'theorem' | 'ts' | 'calc' | 'mixed';

export interface Subpart {
  id: string;
  points?: number;
  type?: string;
  topic?: string;
  summary?: string;
}

export interface FullQuestion {
  id: string;
  number?: number;
  chapter: string;
  /** Set when the question spans more than one chapter. */
  chapters?: string[];
  type: string;
  /** The primary topic: a key of the course's TOPIC_HE. */
  topic: string;
  topics?: string[];
  points?: number;
  summary: string;
  /** The answer, kept with the data and never shown, so practice is not spoiled. */
  answer?: string;
  /** A doubt about this entry, to check against the source PDF; never shown. */
  check?: string;
  subparts?: Subpart[];
  missing?: false;
}

/** A question known to exist whose text was not recovered from the source. */
export interface MissingQuestion {
  id: string;
  number?: number;
  points?: number;
  missing: true;
  chapter?: string;
  chapters?: undefined;
  type?: string;
  topic?: string;
  topics?: undefined;
  summary?: undefined;
  answer?: undefined;
  check?: undefined;
  subparts?: undefined;
}

export type Question = FullQuestion | MissingQuestion;

export interface ExamPart {
  name: string;
  points?: number;
  choose?: number;
  /** Question ids of this part. */
  from?: string[];
  mandatory?: string[];
  note?: string;
}

export interface Exam {
  /** Unique in the course: `<year>[w]_[קיץ_]<session>_<form>`, such as `2024_א_I`. */
  code: string;
  year: number;
  moed: Moed;
  semester?: Semester;
  /** dd.mm.yy, or empty when unknown. */
  date?: string;
  lecturers?: string[];
  duration_hours?: number;
  total_points?: number;
  /** Its file in the HUJI exam library, without `.pdf`, such as `80181_2024_2_1_1`. */
  source?: string;
  /** Checked page by page against the source PDF. */
  verified?: boolean;
  chapter_structure?: string;
  parts?: ExamPart[];
  questions: Question[];
}

export interface Course {
  name: string;
  shortName: string;
  number: string;
  university: string;
  teacher?: string;
  hidden?: boolean;
}

export interface Chapter {
  key: string;
  label: string;
  color: string;
}

/**
 * A recurring question: the same question in different costumes over the years, or a
 * recurring pitfall. With its questions listed it is a family, shown with its years and
 * linked from each of its questions (DESIGN.md, "Questions that keep coming back").
 */
export interface Trap {
  /** Stable and URL-safe: the search address of the family is `?family=<id>`. */
  id: string;
  /** The pattern; may hold $LaTeX$. */
  t: string;
  /** How to solve it and what to watch for. */
  n: string;
  /** Its questions, as `<exam code>__<question id>`, checked by hand against the exams. */
  questions?: string[];
}

export interface QuestionType {
  label: string;
  kind: QuestionKind;
}

export interface FormatChapter {
  key: string;
  points: number;
  description: string;
  warning?: string;
}

export interface FormatBadge {
  label: string;
  variant: 'accent' | 'neutral';
}

/** One part of the exam's shape: its questions by chapter, and how many to answer. */
export interface ShapePart {
  /** How many of the part's questions are answered; all of them when unset. */
  choose?: number;
  /** What the part is worth: each question is worth this over `choose` (or over all). */
  points: number;
  chapters: { chapter: string; questions: number }[];
}

/**
 * The exam as it is set now, for a simulation: written once per course, and the only place
 * to change when the format changes (README, "A new exam format").
 */
export interface ExamShape {
  hours: number;
  parts: ShapePart[];
}

export interface ExamFormat {
  latestSession?: string;
  latestDate?: string;
  lecturer?: string;
  chapters: FormatChapter[];
  /** The rules of the exam; its length comes from `shape`. */
  badges: FormatBadge[];
  shape: ExamShape;
}

export interface CourseData {
  id: string;
  COURSE: Course;
  CHAPTERS: Chapter[];
  EXCLUDED_TOPICS: ReadonlySet<string>;
  /**
   * The year the course took its present form (a new syllabus or lecturer): its exams from
   * this year on are the recent ones in Insights and the heat map's trends. Without it, the
   * last three years in view are.
   */
  RECENT_FROM_YEAR?: number;
  TRAPS: Trap[];
  EXAM_FORMAT: ExamFormat;
  QUESTION_TYPES: Record<string, QuestionType>;
  TOPIC_HE: Record<string, string>;
  isExcluded: (topic: string) => boolean;
  EXAMS: Exam[];
}
