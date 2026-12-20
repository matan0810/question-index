import { describe, expect, it } from 'vitest';
import { courseStanding, started } from './courseStanding';
import { SAVED } from './savedKeys';

const store = (entries: Record<string, unknown>) => (key: string) =>
  key in entries ? JSON.stringify(entries[key]) : null;

describe('courseStanding', () => {
  it('counts the questions done and the days to the planned exam', () => {
    const read = store({
      [SAVED.progress('80181')]: ['a', 'b', 'c'],
      [SAVED.plan('80181')]: { exam: '2027-01-01' },
    });
    expect(courseStanding('80181', 653, '2026-12-20', read)).toEqual({ done: 3, examIn: 12 });
  });

  it('is nothing for a course never opened', () => {
    const s = courseStanding('80135', 402, '2026-12-20', store({}));
    expect(s).toEqual({ done: 0, examIn: null });
    expect(started(s)).toBe(false);
  });

  it('drops an exam gone by, and keeps one today', () => {
    const past = store({ [SAVED.plan('1')]: { exam: '2026-12-19' } });
    expect(courseStanding('1', 10, '2026-12-20', past).examIn).toBeNull();
    const today = store({ [SAVED.plan('1')]: { exam: '2026-12-20' } });
    expect(courseStanding('1', 10, '2026-12-20', today).examIn).toBe(0);
  });

  it('never counts more done than the course has, and ignores what it cannot read', () => {
    const read = (key: string) =>
      key === SAVED.progress('1') ? JSON.stringify(['a', 'b', 'c', 7]) : '{not json';
    expect(courseStanding('1', 2, '2026-12-20', read)).toEqual({ done: 2, examIn: null });
  });
});
