import type { ChapterGroup } from '../utils/planTuning';
import type { Rung } from '../utils/ladder';
import type { WalkStep } from '../utils/planWalk';
import type { Found } from '../utils/questionSearch';
import type { Day } from '../utils/days';
import type { Tuning } from '../utils/planSaved';
import type { Plan } from '../utils/studyPlan';
import type { TopicLink } from './useStudyGuide';

/** A topic of the plan, ready to show, with how often it is asked. */
export interface PlanTopic extends TopicLink {
  /** The student marked it finished. */
  finished: boolean;
  /** The share of the course's exams that asked it, the recent ones counting more. */
  examShare: number;
  /** How many days it takes: more than 1 for a topic over several days. */
  days: number;
}

export interface StudyPlanState {
  plan: Plan | null;
  exam: Day | null;
  today: Day;
  topic: (key: string) => PlanTopic;
  /** Every question of a topic the plan may give, in ladder order (practice by choice). */
  pool: (key: string) => readonly Found[];
  /** The questions a topic gives, in order, with those the student added; none outside the plan. */
  ladder: (key: string) => readonly Rung[];
  /**
   * Where a topic's ladder opens when nothing says otherwise: for a topic over several days,
   * the first question its earlier days did not give; else '' (the first).
   */
  ladderStart: (key: string) => string;
  /**
   * One more question on a topic's ladder, returning its key, while it has more to give; null
   * when it has not.
   */
  moreQuestion: (topic: string) => (() => string | null) | null;
  /** The topics of the days after today, which the student may bring into today. */
  upcoming: readonly string[];
  addTopic: (topic: string) => void;
  /** The days a topic may be put on: today to the last day of study. */
  studyDays: readonly Day[];
  /** Puts a topic on a day of the student's choosing; today brings it into today's. */
  moveTopic: (topic: string, day: Day) => void;
  /** The topics the student took out of the plan. */
  dropped: readonly string[];
  dropTopic: (topic: string) => void;
  /** A day more or less for a topic. */
  spreadTopic: (topic: string, by: 1 | -1) => void;
  restoreTopic: (topic: string) => void;
  /** The day's review question and its topic, from the middle of the plan on. */
  review: { topic: string; key: string } | null;
  /** The questions marked hard that come back today, each with its topic. */
  hardToday: readonly { topic: string; key: string }[];
  /** One question the plan may give for a topic, or null for one it may not. */
  reviewQuestion: (topic: string, key: string) => Found | null;
  /** A plan is running, so a topic can be marked finished. */
  canFinish: boolean;
  toggleFinished: (topic: string) => void;
  /** Today's questions one at a time: today's topics, then the review question. */
  walk: readonly WalkStep<Found>[];
  /** Where the walk stopped today: a question's key, or none. */
  walkAt: string;
  setWalkAt: (key: string) => void;
  /** Builds the plan, or changes it, with the student's settings and the topics they know. */
  setExam: (day: Day, tuning: Tuning, known: readonly string[]) => void;
  /** The settings now, the defaults before a plan. */
  tuning: Tuning;
  /** The plan's topics by chapter, in syllabus order. */
  groups: readonly ChapterGroup[];
  /** Every topic in syllabus order: what "up to a topic" counts in. */
  syllabus: readonly string[];
  /** What aiming to pass would have cost on past exams, or null with too few. */
  passCost: { mean: number; worst: number } | null;
  /** The student's last change to the plan, with what puts it back; null after an undo. */
  lastChange: { message: string; undo: () => void } | null;
  /** Deletes the plan and returns what puts it back as it was: the way to undo. */
  clearPlan: () => () => void;
}
