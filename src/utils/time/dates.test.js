import {
  addDays,
  countDays,
  formatLongRange,
  formatMonthYear,
  formatShortRange,
  getMonthCells,
  getRangeParts,
  rangesOverlap,
} from './dates';

describe('date helpers', () => {
  it('adds and counts days across month ends', () => {
    expect(addDays('2026-10-31', 1)).toBe('2026-11-01');
    expect(countDays('2026-10-20', '2026-10-22')).toBe(3);
  });

  it('builds a Monday-first month grid (October 2026 starts on a Thursday)', () => {
    const cells = getMonthCells(2026, 9);
    expect(cells.slice(0, 3)).toEqual([null, null, null]);
    expect(cells[3]).toBe('2026-10-01');
    expect(cells.filter(Boolean)).toHaveLength(31);
    expect(formatMonthYear(2026, 9)).toBe('October 2026');
  });

  it('formats ranges like the design', () => {
    const travelling = { start: '2026-10-15', end: '2026-10-18' };
    expect(getRangeParts(travelling)).toEqual({ month: 'OCT', days: '15–18' });
    expect(formatShortRange(travelling)).toBe('Oct 15–18');
    expect(formatShortRange({ start: '2026-10-30', end: '2026-11-02' })).toBe('Oct 30 – Nov 2');
    expect(formatLongRange({ start: '2026-10-20', end: '2026-10-22' })).toBe(
      'Tue, Oct 20 – Thu, Oct 22',
    );
  });

  it('detects overlapping ranges', () => {
    const a = { start: '2026-10-15', end: '2026-10-18' };
    expect(rangesOverlap(a, { start: '2026-10-18', end: '2026-10-20' })).toBe(true);
    expect(rangesOverlap(a, { start: '2026-10-19', end: '2026-10-20' })).toBe(false);
  });
});
