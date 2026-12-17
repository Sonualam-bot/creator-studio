import { parseTime } from '@/utils/time';
import { RANGE_POSITIONS } from '../components';
import {
  buildCalendarCells,
  clampEnd,
  getEndOptions,
  getStartOptions,
  isLaterMonth,
  pickRangeDay,
  shiftMonth,
} from '../containers/availabilityViewModel';

const slot = (start, end) => ({ start: parseTime(start), end: parseTime(end) });
const trip = [{ start: '2026-10-15', end: '2026-10-18' }];

describe('time options (C25)', () => {
  it('greys out times inside the other blocks of the day', () => {
    const others = [slot('10:00', '13:00'), slot('15:00', '18:00')];
    const end = getEndOptions(others, parseTime('19:00'));
    expect(end[0]).toMatchObject({ label: '7:30 PM', inUse: false });

    const start = getStartOptions(others);
    expect(start.find((o) => o.label === '6:00 PM').inUse).toBe(true);
    expect(start.find((o) => o.label === '6:30 PM').inUse).toBe(false);
    expect(start.at(-1).label).toBe('11:00 PM');
  });

  it('moves the end past a later start', () => {
    expect(clampEnd(parseTime('20:00'), parseTime('19:00'))).toBe(parseTime('20:30'));
    expect(clampEnd(parseTime('18:00'), parseTime('19:00'))).toBe(parseTime('19:00'));
  });
});

describe('range calendar (C27)', () => {
  it('disables past days and days already off', () => {
    const cells = buildCalendarCells({
      year: 2026,
      month: 9,
      today: '2026-10-12',
      selection: { start: '2026-10-20', end: '2026-10-22' },
      unavailableDays: trip,
    });
    const byDay = Object.fromEntries(cells.filter(Boolean).map((cell) => [cell.day, cell]));
    expect(byDay[11].disabled).toBe(true);
    expect(byDay[12].disabled).toBe(false);
    expect(byDay[16].disabled).toBe(true);
    expect([byDay[20], byDay[21], byDay[22]].map((cell) => cell.position)).toEqual([
      RANGE_POSITIONS.START,
      RANGE_POSITIONS.MIDDLE,
      RANGE_POSITIONS.END,
    ]);
  });

  it('picks a start, then an end; restarts on an earlier day or across days off', () => {
    const empty = { start: null, end: null };
    const started = pickRangeDay(empty, '2026-10-20', trip);
    expect(started).toEqual({ start: '2026-10-20', end: null });
    expect(pickRangeDay(started, '2026-10-22', trip)).toEqual({
      start: '2026-10-20',
      end: '2026-10-22',
    });
    expect(pickRangeDay(started, '2026-10-19', trip)).toEqual({ start: '2026-10-19', end: null });
    expect(pickRangeDay({ start: '2026-10-12', end: null }, '2026-10-20', trip)).toEqual({
      start: '2026-10-20',
      end: null,
    });
  });

  it('moves between months', () => {
    expect(shiftMonth({ year: 2026, month: 11 }, 1)).toEqual({ year: 2027, month: 0 });
    expect(isLaterMonth({ year: 2027, month: 0 }, { year: 2026, month: 11 })).toBe(true);
    expect(isLaterMonth({ year: 2026, month: 11 }, { year: 2026, month: 11 })).toBe(false);
  });
});
