import { STORAGE_NAMESPACE, STORAGE_VERSION } from '@/utils/constants';

const buildKey = (key) => `${STORAGE_NAMESPACE}:${STORAGE_VERSION}:${key}`;

/** JSON-safe, namespaced wrapper around localStorage. */
export const localStore = Object.freeze({
  get(key, fallback = null) {
    try {
      const raw = window.localStorage.getItem(buildKey(key));
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    window.localStorage.setItem(buildKey(key), JSON.stringify(value));
  },
  remove(key) {
    window.localStorage.removeItem(buildKey(key));
  },
});
