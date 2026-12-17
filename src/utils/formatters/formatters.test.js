import { formatCountdown, getInitials } from '.';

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

describe('getInitials', () => {
  it.each([
    ['Karina Dang', 'KD'],
    ['aanya', 'A'],
    ['  Mary  Jane  Watson ', 'MJ'],
  ])('%s → %s', (name, expected) => {
    expect(getInitials(name)).toBe(expected);
  });
});
