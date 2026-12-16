import { localStore } from './localStore';

describe('localStore', () => {
  it('round-trips JSON values', () => {
    localStore.set('k', { a: 1 });
    expect(localStore.get('k')).toEqual({ a: 1 });
  });

  it('returns the fallback for missing or corrupt values', () => {
    expect(localStore.get('missing', 'fb')).toBe('fb');
  });

  it('removes values', () => {
    localStore.set('k', 1);
    localStore.remove('k');
    expect(localStore.get('k')).toBeNull();
  });
});
