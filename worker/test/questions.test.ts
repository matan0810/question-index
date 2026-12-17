import { describe, expect, it } from 'vitest';
import { isKnownQuestion } from '../src/questions';

describe('isKnownQuestion', () => {
  it('knows a question by its key', () => {
    expect(isKnownQuestion('algebra2', '2024w_א_I__Q1')).toBe(true);
  });

  it('knows a question of a renamed exam by its old key, which an older page still sends', () => {
    expect(isKnownQuestion('algebra2', '2024_א_I__Q1')).toBe(true);
  });

  it('knows a course by an empty question, as a report of its exam format names it', () => {
    expect(isKnownQuestion('infi2', '')).toBe(true);
    expect(isKnownQuestion('nope', '')).toBe(false);
  });

  it('refuses a question that never was', () => {
    expect(isKnownQuestion('algebra2', '2024_א_I__Q99')).toBe(false);
    expect(isKnownQuestion('nope', '2024w_א_I__Q1')).toBe(false);
  });
});
