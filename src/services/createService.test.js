import { API_MODES } from '@/config';
import { createService } from './createService';

describe('createService', () => {
  const adapters = { mock: { name: 'mock' }, http: { name: 'http' } };

  it('returns the adapter for the requested mode', () => {
    expect(createService(adapters, API_MODES.HTTP).name).toBe('http');
    expect(createService(adapters, API_MODES.MOCK).name).toBe('mock');
  });

  it('throws when the adapter is missing', () => {
    expect(() => createService({ mock: null }, API_MODES.MOCK)).toThrow();
  });
});
