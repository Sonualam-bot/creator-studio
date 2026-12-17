import {
  formatSlots,
  formatTime,
  formatTimeRange,
  haveSameSlots,
  isTimeInUse,
  listTimesOfDay,
  parseTime,
  slotsOverlap,
  suggestNextSlot,
} from './clock';

const slot = (start, end) => ({ start: parseTime(start), end: parseTime(end) });

describe('clock helpers', () => {
  it('parses and formats 12-hour times', () => {
    expect(parseTime('09:30')).toBe(570);
    expect(formatTime(0)).toBe('12:00 AM');
    expect(formatTime(parseTime('12:00'))).toBe('12:00 PM');
    expect(formatTime(parseTime('19:30'))).toBe('7:30 PM');
  });

  it('drops the first AM/PM when both ends share it, as in the design', () => {
    expect(formatTimeRange(parseTime('15:00'), parseTime('18:00'))).toBe('3:00 – 6:00 PM');
    expect(formatTimeRange(parseTime('10:00'), parseTime('13:00'))).toBe('10:00 AM – 1:00 PM');
    expect(formatSlots([slot('10:00', '13:00'), slot('15:00', '18:00')])).toBe(
      '10:00 AM – 1:00 PM, 3:00 – 6:00 PM',
    );
  });

  it('lists a whole day on the step grid', () => {
    const times = listTimesOfDay(30);
    expect(times).toHaveLength(48);
    expect(times.at(-1)).toBe(parseTime('23:30'));
  });

  it('marks times inside or on the edge of a slot as in use (C25)', () => {
    const slots = [slot('15:00', '18:00')];
    expect(isTimeInUse(parseTime('18:00'), slots)).toBe(true);
    expect(isTimeInUse(parseTime('18:30'), slots)).toBe(false);
  });

  it('detects overlap and equal slot sets', () => {
    expect(slotsOverlap(slot('10:00', '13:00'), slot('12:00', '14:00'))).toBe(true);
    expect(slotsOverlap(slot('10:00', '13:00'), slot('13:00', '14:00'))).toBe(false);
    expect(
      haveSameSlots(
        [slot('15:00', '18:00'), slot('10:00', '13:00')],
        [slot('10:00', '13:00'), slot('15:00', '18:00')],
      ),
    ).toBe(true);
  });

  it('suggests the next slot an hour after the last one, two hours long', () => {
    const options = { gap: 60, length: 120, step: 30, fallback: slot('09:00', '17:00') };
    expect(suggestNextSlot([slot('10:00', '13:00'), slot('15:00', '18:00')], options)).toEqual(
      slot('19:00', '21:00'),
    );
    expect(suggestNextSlot([], options)).toEqual(options.fallback);
    expect(suggestNextSlot([slot('09:00', '23:30')], options)).toEqual(options.fallback);
  });
});
