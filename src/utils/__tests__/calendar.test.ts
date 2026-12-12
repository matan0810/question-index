import { describe, expect, it } from 'vitest';
import { compareMonths, monthCells, monthOf, shiftMonth, stepDay } from '../calendar';

describe('calendar', () => {
  it('lays a month out from Sunday', () => {
    // December 2026 starts on a Tuesday: two places before it.
    const cells = monthCells({ year: 2026, month: 12 });
    expect(cells.slice(0, 3)).toEqual([null, null, '2026-12-01']);
    expect(cells.at(-1)).toBe('2026-12-31');
    expect(cells.filter(Boolean)).toHaveLength(31);
    expect(monthCells({ year: 2028, month: 2 }).filter(Boolean)).toHaveLength(29);
    expect(monthCells({ year: 2026, month: 13 })).toEqual([]);
  });

  it('moves between months across years', () => {
    expect(shiftMonth({ year: 2026, month: 12 }, 1)).toEqual({ year: 2027, month: 1 });
    expect(shiftMonth({ year: 2026, month: 1 }, -1)).toEqual({ year: 2025, month: 12 });
    expect(monthOf('2026-03-09')).toEqual({ year: 2026, month: 3 });
    expect(compareMonths({ year: 2026, month: 12 }, { year: 2027, month: 1 })).toBe(-1);
    expect(compareMonths({ year: 2027, month: 1 }, { year: 2027, month: 1 })).toBe(0);
  });

  it('steps with the arrows, right to left, inside the bounds', () => {
    const [min, max] = ['2026-12-13', '2027-12-12'];
    expect(stepDay('2026-12-20', 'ArrowLeft', true, min, max)).toBe('2026-12-21');
    expect(stepDay('2026-12-20', 'ArrowRight', true, min, max)).toBe('2026-12-19');
    expect(stepDay('2026-12-20', 'ArrowDown', true, min, max)).toBe('2026-12-27');
    expect(stepDay('2026-12-15', 'ArrowUp', true, min, max)).toBe(min);
    expect(stepDay('2026-12-20', 'Enter', true, min, max)).toBeNull();
  });
});
