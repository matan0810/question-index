import type { Exam, Question } from '../courses/types';

// Builders for unit tests: a test states only the fields it is about, and the rest take
// neutral defaults. The input is deliberately loose, so a test can also feed the odd values
// real data might hold (an unknown session, a missing field) to check the code copes.

export const exam = (fields: Record<string, unknown> = {}): Exam =>
  ({ code: 'test', year: 2020, moed: 'א', questions: [], ...fields }) as Exam;

export const question = (fields: Record<string, unknown> = {}): Question =>
  ({ id: '1', chapter: 'א', type: '', topic: '', summary: '', ...fields }) as Question;
