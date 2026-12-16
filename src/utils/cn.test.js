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
