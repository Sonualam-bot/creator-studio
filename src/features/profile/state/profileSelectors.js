import { getRequestErrorCode, isRequestLoading } from '@/utils/state';

/** Availability of the username currently in the field. */
export const USERNAME_STATUS = Object.freeze({
  UNKNOWN: 'unknown',
  CHECKING: 'checking',
  AVAILABLE: 'available',
  TAKEN: 'taken',
});

export const selectAvatarUrl = (state) => state.avatarUrl;

export const selectIsLoading = (operation) => (state) =>
  isRequestLoading(state.requests, operation);

export const selectErrorCode = (operation) => (state) =>
  getRequestErrorCode(state.requests, operation);

const checkFor = (state, username) =>
  state.usernameCheck?.username === username ? state.usernameCheck : null;

/** @param {string} username  the value in the field */
export const selectUsernameStatus = (username) => (state) => {
  const check = checkFor(state, username);
  if (check) return check.available ? USERNAME_STATUS.AVAILABLE : USERNAME_STATUS.TAKEN;
  return state.pendingUsername === username ? USERNAME_STATUS.CHECKING : USERNAME_STATUS.UNKNOWN;
};

const NO_SUGGESTIONS = Object.freeze([]);

/** @param {string} username  the value in the field */
export const selectUsernameSuggestions = (username) => (state) =>
  checkFor(state, username)?.suggestions ?? NO_SUGGESTIONS;
