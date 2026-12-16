/** Namespaced localStorage keys. Bump STORAGE_VERSION to invalidate persisted data. */
export const STORAGE_NAMESPACE = 'creator-studio';
export const STORAGE_VERSION = 'v1';

export const STORAGE_KEYS = Object.freeze({
  SESSION: 'session',
  MOCK_DB: 'mock-db',
});
