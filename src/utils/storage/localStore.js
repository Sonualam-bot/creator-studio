import { STORAGE_NAMESPACE, STORAGE_VERSION } from '@/utils/constants';

const buildKey = (key) => `${STORAGE_NAMESPACE}:${STORAGE_VERSION}:${key}`;

/**
 * JSON-safe, namespaced wrapper around localStorage. It never throws: storage can be full or
 * blocked (private browsing), so writes report success instead.
 */
export const localStore = Object.freeze({
  get(key, fallback = null) {
    try {
      const raw = window.localStorage.getItem(buildKey(key));
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  },
  /** @returns {boolean} whether the value was stored */
  set(key, value) {
    try {
      window.localStorage.setItem(buildKey(key), JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },
  /** @returns {boolean} whether the value was removed */
  remove(key) {
    try {
      window.localStorage.removeItem(buildKey(key));
      return true;
    } catch {
      return false;
    }
  },
});
