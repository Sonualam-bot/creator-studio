import { formatCount, formatCountdown, formatList, formatMoney, getInitials } from '.';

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

describe('formatMoney, formatCount and formatList', () => {
  it('formats whole rupees, counts and lists of names', () => {
    expect(formatMoney(1500, 'INR')).toBe('₹1,500');
    expect(formatCount(1000)).toBe('1,000');
    expect(formatList(['Zomato', 'Lenskart'])).toBe('Zomato and Lenskart');
  });
});
