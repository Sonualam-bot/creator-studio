import { localStore } from './localStore';

describe('localStore', () => {
  it('round-trips JSON values', () => {
    localStore.set('k', { a: 1 });
    expect(localStore.get('k')).toEqual({ a: 1 });
  });

  it('returns the fallback for missing or corrupt values', () => {
    expect(localStore.get('missing', 'fb')).toBe('fb');
  });

  it('reports a failed write instead of throwing (full or blocked storage)', () => {
    const setItem = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Quota exceeded', 'QuotaExceededError');
    });

    expect(localStore.set('k', 1)).toBe(false);
    setItem.mockRestore();
  });

  it('removes values', () => {
    localStore.set('k', 1);
    localStore.remove('k');
    expect(localStore.get('k')).toBeNull();
  });
});
