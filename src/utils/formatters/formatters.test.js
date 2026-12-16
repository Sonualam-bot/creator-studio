import { formatCountdown } from '.';

describe('formatCountdown', () => {
  it.each([
    [30, '00:30'],
    [90, '01:30'],
    [0, '00:00'],
    [-5, '00:00'],
  ])('formats %i seconds as %s', (seconds, expected) => {
    expect(formatCountdown(seconds)).toBe(expected);
  });
});
