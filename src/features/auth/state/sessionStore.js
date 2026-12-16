import { STORAGE_KEYS } from '@/utils/constants';
import { localStore } from '@/utils/storage';

/** Persists the signed-in session across reloads. */
export const sessionStore = Object.freeze({
  load: () => localStore.get(STORAGE_KEYS.SESSION),
  save: (session) => localStore.set(STORAGE_KEYS.SESSION, session),
  clear: () => localStore.remove(STORAGE_KEYS.SESSION),
});
