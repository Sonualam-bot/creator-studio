import { COMMON_ERRORS, STORAGE_KEYS } from '@/utils/constants';
import { ApiError } from '@/utils/errors';
import { localStore } from '@/utils/storage';
import { SEED_USERS } from './fixtures/users.fixture';

/**
 * Tiny persistent "database" for the mock adapters, so accounts created in one session
 * still exist after a reload.
 */
const readDb = () => localStore.get(STORAGE_KEYS.MOCK_DB, { users: SEED_USERS });
/** A write the browser refused (storage full) fails the request, like a backend error would. */
const writeDb = (db) => {
  if (!localStore.set(STORAGE_KEYS.MOCK_DB, db))
    throw new ApiError({ code: COMMON_ERRORS.UNKNOWN });
};

export const mockDb = Object.freeze({
  findUserBy(field, value) {
    return readDb().users.find((user) => user[field] === value) ?? null;
  },
  insertUser(user) {
    const db = readDb();
    writeDb({ ...db, users: [...db.users, user] });
    return user;
  },
  updateUser(id, patch) {
    const db = readDb();
    const users = db.users.map((user) => (user.id === id ? { ...user, ...patch } : user));
    writeDb({ ...db, users });
    return users.find((user) => user.id === id) ?? null;
  },
});
