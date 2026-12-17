import { MOCK_TRIGGERS, PROFILE_CONFIG } from '@/config';
import { PROFILE_ERRORS } from '@/utils/constants';
import { ApiError } from '@/utils/errors';
import { normalizeUsername } from '@/utils/formatters';
import { mockDb } from '@/services/mock/mockDb';
import { simulateRequest } from '@/services/mock/simulateRequest';
import { toSessionUser } from '@/services/mock/sessionUser';

const isTaken = (username, userId) => {
  if (MOCK_TRIGGERS.TAKEN_USERNAMES.includes(username)) return true;
  const owner = mockDb.findUserBy('username', username);
  return Boolean(owner) && owner.id !== userId;
};

/**
 * Free alternatives built from the creator's name, e.g. aanya + Kapoor →
 * aanya.kapoor, aanya_k, itsaanya (the suggestions shown in frame 3f).
 */
function suggestUsernames({ username, firstName, lastName, userId }) {
  const first = normalizeUsername(firstName) || username;
  const last = normalizeUsername(lastName);
  const candidates = [
    last && `${first}.${last}`,
    last && `${first}_${last[0]}`,
    `its${first}`,
    `${first}.creator`,
    `the${first}`,
  ];
  return [...new Set(candidates.filter(Boolean))]
    .filter((candidate) => candidate !== username && !isTaken(candidate, userId))
    .slice(0, PROFILE_CONFIG.USERNAME_SUGGESTION_COUNT);
}

/** Mock implementation of the profile service contract. See config/mock.config.js for triggers. */
export const profileMockAdapter = Object.freeze({
  checkUsername: (params) =>
    simulateRequest(() => {
      const available = !isTaken(params.username, params.userId);
      return {
        username: params.username,
        available,
        suggestions: available ? [] : suggestUsernames(params),
      };
    }),

  uploadAvatar: ({ dataUrl, fileName }) =>
    simulateRequest(() => {
      if (fileName.toLowerCase().startsWith(MOCK_TRIGGERS.FAIL_UPLOAD_FILENAME_PREFIX)) {
        throw new ApiError({ code: PROFILE_ERRORS.UPLOAD_FAILED });
      }
      return { url: dataUrl };
    }),

  saveProfile: ({ userId, firstName, lastName, username, avatarUrl }) =>
    simulateRequest(() => {
      if (isTaken(username, userId)) {
        throw new ApiError({
          code: PROFILE_ERRORS.USERNAME_TAKEN,
          details: { suggestions: suggestUsernames({ username, firstName, lastName, userId }) },
        });
      }
      const user = mockDb.updateUser(userId, {
        firstName,
        lastName,
        username,
        avatarUrl,
        profileComplete: true,
      });
      return { user: toSessionUser(user) };
    }),
});
