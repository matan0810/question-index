import type { Exam, Question } from '../courses/types';

// The one way a question is named across the site: in saved progress and labels, in
// families of recurring questions, and in addresses. No imports beyond types, so the
// scripts can load it with plain Node.

/** `<exam code>__<question id>` */
export const questionKey = (exam: Pick<Exam, 'code'>, question: Pick<Question, 'id'>): string =>
  `${exam.code}__${question.id}`;

/** A family's id is its address (`?family=<id>`): lowercase words joined by hyphens. */
export const FAMILY_ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
