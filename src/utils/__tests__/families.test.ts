import { describe, it, expect } from 'vitest';
import {
  bestFamily,
  familiesByQuestion,
  familyMembers,
  orderFamilies,
  questionKey,
  summariseFamily,
} from '../families';
import { exam, question } from '../../test/fixtures';
import type { Trap } from '../../courses/types';

const e2010 = exam({ code: 'e2010', year: 2010, questions: [question({ id: 'q1' })] });
const e2015 = exam({
  code: 'e2015',
  year: 2015,
  questions: [question({ id: 'q1' }), question({ id: 'q2' }), { id: 'q3', missing: true }],
});
const e2020 = exam({ code: 'e2020', year: 2020, questions: [question({ id: 'q4' })] });
const exams = [e2020, e2010, e2015];

const family = (id: string, questions?: string[]): Trap => ({ id, t: id, n: '', questions });

describe('questionKey', () => {
  it('joins the exam code and the question id', () => {
    expect(questionKey(e2010, { id: 'q1' })).toBe('e2010__q1');
  });
});

describe('familyMembers', () => {
  it('finds the listed questions, oldest exam first', () => {
    const members = familyMembers(family('f', ['e2020__q4', 'e2010__q1']), exams);
    expect(members.map((m) => questionKey(m.exam, m.question))).toEqual(['e2010__q1', 'e2020__q4']);
  });

  it('skips keys that are not among the exams, and missing questions', () => {
    expect(familyMembers(family('f', ['nope__q1', 'e2015__q3']), exams)).toEqual([]);
  });

  it('is empty for a trap without questions', () => {
    expect(familyMembers(family('f'), exams)).toEqual([]);
  });
});

describe('summariseFamily', () => {
  it('counts exams, not questions, and spans the years', () => {
    const s = summariseFamily(family('f', ['e2015__q1', 'e2015__q2', 'e2020__q4']), exams);
    expect(s).toMatchObject({ examCount: 2, questionCount: 3, firstYear: 2015, lastYear: 2020 });
    expect(s.years).toEqual([2015, 2020]);
  });

  it('has no years when nothing matches', () => {
    expect(summariseFamily(family('f', ['x__y']), exams)).toMatchObject({
      examCount: 0,
      firstYear: null,
      lastYear: null,
    });
  });
});

describe('orderFamilies', () => {
  it('puts the most frequent family first, the most recent on a tie, pitfalls last', () => {
    const traps = [
      family('pitfall'),
      family('old', ['e2010__q1']),
      family('recent', ['e2020__q4']),
      family('big', ['e2010__q1', 'e2015__q1']),
    ];
    expect(orderFamilies(traps, exams).map((s) => s.trap.id)).toEqual([
      'big',
      'recent',
      'old',
      'pitfall',
    ]);
  });

  it('leaves out a family with no question among the given exams', () => {
    expect(orderFamilies([family('gone', ['e2010__q1'])], [e2020])).toEqual([]);
  });
});

describe('familiesByQuestion', () => {
  it('indexes every family a question belongs to', () => {
    const a = family('a', ['e2010__q1']);
    const b = family('b', ['e2010__q1', 'e2020__q4']);
    const index = familiesByQuestion([a, b]);
    expect(index.get('e2010__q1')).toEqual([a, b]);
    expect(index.get('e2020__q4')).toEqual([b]);
    expect(index.get('e2015__q1')).toBeUndefined();
  });
});

describe('bestFamily', () => {
  const twice = summariseFamily(family('twice', ['e2010__q1', 'e2015__q1']), exams);
  const thrice = summariseFamily(family('thrice', ['e2010__q1', 'e2015__q1', 'e2020__q4']), exams);
  const once = summariseFamily(family('once', ['e2010__q1']), exams);

  it('picks the family seen in the most exams', () => {
    expect(bestFamily([twice, thrice])?.trap.id).toBe('thrice');
  });

  it('ignores families seen in a single exam, and unknown ones', () => {
    expect(bestFamily([once, undefined])).toBeUndefined();
  });
});
