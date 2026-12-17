import {
  addMinutes,
  formatDuration,
  formatHoursLeft,
  formatInstantTime,
  isSameDay,
  minutesSince,
  minutesUntil,
} from './instants';

const at = (hours, minutes = 0, day = 8) => new Date(2026, 9, day, hours, minutes).getTime();

describe('instants', () => {
  it('counts minutes up to a time and since it', () => {
    const now = at(13, 45);
    expect(minutesUntil(at(16), now)).toBe(135);
    expect(minutesUntil(addMinutes(now, 0.5), now)).toBe(1);
    expect(minutesSince(at(13, 43), now)).toBe(2);
  });

  it('formats durations and hours left', () => {
    expect(formatDuration(8)).toBe('8 min');
    expect(formatDuration(120)).toBe('2h');
    expect(formatDuration(135)).toBe('2h 15m');
    expect(formatHoursLeft(22 * 60)).toBe('22h');
    expect(formatHoursLeft(22 * 60 + 59)).toBe('22h');
    expect(formatHoursLeft(45)).toBe('45 min');
  });

  it('formats a time and compares days', () => {
    expect(formatInstantTime(at(16))).toBe('4:00 PM');
    expect(isSameDay(at(1), at(23))).toBe(true);
    expect(isSameDay(at(23), at(1, 0, 9))).toBe(false);
  });
});
