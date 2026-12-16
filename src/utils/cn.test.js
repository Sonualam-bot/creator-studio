import { cn } from './cn';

describe('cn', () => {
  it('joins truthy classes and drops falsy ones', () => {
    const isActive = false;
    expect(cn('a', isActive && 'b', null, 'c')).toBe('a c');
  });

  it('lets the later Tailwind class win on conflict', () => {
    expect(cn('p-2 text-sm', 'p-4')).toBe('text-sm p-4');
  });
});

describe('cn with custom tokens', () => {
  it('keeps a custom font size and a text color together', () => {
    expect(cn('text-on-primary', 'text-body')).toBe('text-on-primary text-body');
  });

  it('still resolves two custom font sizes', () => {
    expect(cn('text-xs', 'text-body')).toBe('text-body');
  });
});
