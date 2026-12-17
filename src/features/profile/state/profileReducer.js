import { PROFILE_ERRORS } from '@/utils/constants';
import { createInitialRequests, createRequestsReducer, createRequestState } from '@/utils/state';
import { PROFILE_ACTIONS, PROFILE_OPERATIONS } from './profileActions';

export const initialProfileState = Object.freeze({
  /** URL of the uploaded, cropped avatar. */
  avatarUrl: null,
  /**
   * Latest availability answer: { username, available, suggestions }. It records which username
   * it is for, so an answer for an older value is never shown for the current one.
   */
  usernameCheck: null,
  /** Username of the newest availability request still in flight; older answers are ignored. */
  pendingUsername: null,
  requests: createInitialRequests(PROFILE_OPERATIONS),
});

const reduceRequests = createRequestsReducer(PROFILE_OPERATIONS);

export function profileReducer(state, action) {
  const requests = reduceRequests(state.requests, action);
  const next = requests === state.requests ? state : { ...state, requests };

  switch (action.type) {
    case PROFILE_OPERATIONS.checkUsername.REQUEST:
      return { ...next, pendingUsername: action.meta.username };

    case PROFILE_OPERATIONS.checkUsername.SUCCESS:
      if (action.meta.username !== state.pendingUsername) return next;
      return { ...next, usernameCheck: action.payload, pendingUsername: null };

    case PROFILE_OPERATIONS.checkUsername.FAILURE:
      if (action.meta.username !== state.pendingUsername) return next;
      return { ...next, pendingUsername: null };

    case PROFILE_OPERATIONS.uploadAvatar.SUCCESS:
      return { ...next, avatarUrl: action.payload.url };

    case PROFILE_OPERATIONS.saveProfile.FAILURE:
      if (action.payload.code !== PROFILE_ERRORS.USERNAME_TAKEN) return next;
      return {
        ...next,
        usernameCheck: {
          username: action.meta.username,
          available: false,
          suggestions: action.payload.details?.suggestions ?? [],
        },
      };

    case PROFILE_ACTIONS.REQUEST_ERROR_CLEARED:
      return { ...next, requests: { ...next.requests, [action.payload]: createRequestState() } };

    default:
      return next;
  }
}
