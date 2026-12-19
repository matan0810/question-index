export type Moed = 'א' | 'ב' | 'ג' | 'מיוחד';
export type Semester = 'winter' | 'spring' | 'summer' | 'annual';
/** How a closed question is answered: one answer of a few, or a verdict on each statement. */
export type ClosedForm = 'american' | 'multi';
/** How a question is answered: written out, or one of the closed forms. */
export type AnswerForm = 'open' | ClosedForm;

export type QuestionKind = 'proof' | 'theorem' | 'ts' | 'calc' | 'mixed';

/** One part of a question: what it asks is tagged here, and the question's tags follow. */
export interface Subpart {
  id: string;
  points?: number;
  type: string;
  /** The topic the part is graded on: a key of the course's TOPIC_HE. */
  topic: string;
  summary?: string;
  /**
   * Struck out on the exam day: shown struck through, and left out of the question's topics,
   * types and points (DESIGN.md, "A cancelled part").
   */
  cancelled?: true;
}

/** One part of a question as the paper words it: "א", or "א.i" for an item under a part. */
export interface WordedPart {
  id: string;
  text: string;
}

/**
 * A question as the paper words it, copied from the source PDF: its opening, then each part.
 * `summary` stays the short form the lists show.
 */
export interface Wording {
  text?: string;
  parts?: WordedPart[];
  /** The paper's drawing, redrawn; it stands where `text` has the line `@figure`. */
  figure?: Figure;
}

/** A point of a figure in its own units: x to the right, y down. */
export type FigurePoint = readonly [number, number];

/** One mark of a figure (DESIGN.md, "Figures"). */
export type FigureMark =
  /** A vertex: a ring, with a label inside, or a filled dot. */
  | { kind: 'node'; id: string; at: FigurePoint; label?: string; dot?: boolean }
  /** A line between two nodes, cut at their rims, bent by `bend` units to its left. */
  | { kind: 'edge'; from: string; to: string; dashed?: boolean; arrow?: boolean; bend?: number }
  /** A free line through points: an axis, a graph, the lines of a board. */
  | { kind: 'line'; points: FigurePoint[]; dashed?: boolean }
  /** A label centred on its point, Hebrew and formulas as in the text (`$…$`). */
  | { kind: 'text'; at: FigurePoint; text: string };

/** A drawing of the paper, redrawn as marks so it is sharp and follows the theme. */
export interface Figure {
  /** Its size in its own units; it is drawn as wide as the text allows, up to this. */
  width: number;
  height: number;
  /** What it shows, in words: read aloud in place of the drawing. */
  label: string;
  marks: FigureMark[];
}

export interface FullQuestion {
  id: string;
  number?: number;
  chapter: string;
  /** Set when the question spans more than one chapter. */
  chapters?: string[];
  /** Its type: its own, or its first part's when it has parts (`examChapters`). */
  type: string;
  /**
   * The paper asks to choose, without a justification (open when unset): one answer of a few
   * (`american`), or a verdict on each statement (`multi`: mark every true one, true or false,
   * yes or no). Its type still says what the question asks.
   */
  closed?: ClosedForm;
  /** Its topic, a key of TOPIC_HE: its own, or its first part's when it has parts. */
  topic: string;
  topics?: string[];
  points?: number;
  summary: string;
  /** The full wording of the paper, when it was copied (DESIGN.md, "Full wording"). */
  wording?: Wording;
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
  closed?: undefined;
  topic?: string;
  topics?: undefined;
  summary?: undefined;
  wording?: undefined;
  answer?: undefined;
  check?: undefined;
  subparts?: undefined;
}

export type Question = FullQuestion | MissingQuestion;

type FullEntry = Omit<FullQuestion, 'chapter' | 'type' | 'topic' | 'subparts'> & {
  chapter?: string;
};

/**
 * A question as a course's exams.ts writes it. Its type and topic are written once: on the
 * question when it has no parts, on every part when it has (DESIGN.md, "A question's tags").
 * A course whose topics each name their chapter (`TOPIC_CHAPTER`) leaves the chapters out:
 * they follow from the topics.
 */
export type QuestionEntry =
  | (FullEntry & { type: string; topic: string; subparts?: undefined })
  | (FullEntry & { type?: undefined; topic?: undefined; subparts: [Subpart, ...Subpart[]] })
  | MissingQuestion;

/** An exam as a course's exams.ts writes it (`QuestionEntry`). */
export interface ExamEntry extends Omit<Exam, 'questions'> {
  questions: QuestionEntry[];
}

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
  /**
   * Unique in the course and never reused: `<year>[w|s]_[קיץ_]<session>_<form>`, such as
   * `2024w_א_I`. `w` marks a winter exam, `s` a spring one, `קיץ_` a summer one; a course
   * names the semester whenever it has exams of more than one. Saved progress and addresses
   * name questions by it, so a change goes into the course's `RENAMED`.
   */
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
  /**
   * A row that is a part of the paper rather than a chapter of the course (a course whose
   * chapters follow the syllabus): shown under this name, without a chapter's colour.
   */
  label?: string;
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
  /** Only questions of these types (`QUESTION_TYPES` keys); any type when unset. */
  types?: string[];
  /** Only questions answered in this form; any form when unset. */
  form?: AnswerForm;
  /** Only questions on one of these topics (`TOPIC_HE` keys); any topic when unset. */
  topics?: string[];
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
  /** Who sets this format, as the card names them; the latest exam's lecturers when chosen. */
  lecturer?: string;
  /**
   * For a course whose format depends on who sets the exam (`EXAM_FORMATS`): a part of the
   * lecturer's name as the exams write it, looked for among the latest exam's lecturers.
   */
  lecturerMatch?: string;
  /** The year of the first exam in this format (`Exam.year`); the latest that fits is chosen. */
  fromYear?: number;
  /** Only the lecturer's exams of this semester, for one who sets another exam in another. */
  semester?: Semester;
  /** This format in one line, shown where the student chooses their lecturer. */
  summary?: string;
  chapters: FormatChapter[];
  /** The rules of the exam; its length comes from `shape`. */
  badges: FormatBadge[];
  shape: ExamShape;
}

/**
 * Old names and the names they have now, so what students saved and the addresses they shared
 * keep working (`src/utils/renames.ts`). Kept for good: an old address can come back any time.
 */
export interface Renamed {
  /** Exam codes. A question's key (`<code>__<id>`) follows its exam's code. */
  exams?: Record<string, string>;
  /**
   * Question keys whose id changed (`<old code>__<old id>` → `<new code>__<new id>`), such as a
   * question renumbered to match the paper. Checked before the exam codes.
   */
  questions?: Record<string, string>;
  topics?: Record<string, string>;
  types?: Record<string, string>;
  /**
   * Old question types that became an answer format (`closed`): an address that filters by
   * such a type filters by the format instead (`type=multiple_choice` → `format=choice`, which
   * stands for every closed form).
   */
  typeFormats?: Record<string, string>;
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
  /** The format when the course has one, or when none of `EXAM_FORMATS` fits the latest exam. */
  EXAM_FORMAT: ExamFormat;
  /**
   * Formats by lecturer and year, for a course whose format depends on who sets the exam: the
   * one whose lecturer set the latest exam, from the latest year that fits, is shown and
   * simulated (`src/utils/examFormat.ts`). Data only: a new format is a new entry here.
   */
  EXAM_FORMATS?: ExamFormat[];
  QUESTION_TYPES: Record<string, QuestionType>;
  RENAMED?: Renamed;
  TOPIC_HE: Record<string, string>;
  /**
   * Each topic's chapter, where the chapters are parts of the syllabus: then a question's
   * chapter is its main topic's, and it is in every chapter its main topic and its parts'
   * topics belong to. Without it, each question names its chapter.
   */
  TOPIC_CHAPTER?: Record<string, string>;
  isExcluded: (topic: string) => boolean;
  EXAMS: Exam[];
}
