import { AUTH_CONFIG } from '@/config';
import { createInitialRequests, createRequestsReducer, createRequestState } from '@/utils/state';
import { AUTH_ACTIONS, AUTH_OPERATIONS, SESSION_OPERATIONS } from './authActions';

export const initialAuthState = Object.freeze({
  method: AUTH_CONFIG.DEFAULT_METHOD,
  /** Email or phone number the user is signing in with. */
  identifier: '',
  /** Result of checkAccount: true → password step, false → create-password step. */
  accountExists: null,
  session: null,
  requests: createInitialRequests(AUTH_OPERATIONS),
});

/** Lazy initialiser: restore a persisted session. Called once by the Provider. */
export const createAuthInitializer = (loadSession) => (state) => ({
  ...state,
  session: loadSession() ?? null,
});

const reduceRequests = createRequestsReducer(AUTH_OPERATIONS);
const SESSION_SUCCESS_TYPES = new Set(SESSION_OPERATIONS.map((types) => types.SUCCESS));

export function authReducer(state, action) {
  const requests = reduceRequests(state.requests, action);
  const next = requests === state.requests ? state : { ...state, requests };

  if (SESSION_SUCCESS_TYPES.has(action.type)) {
    return { ...next, session: action.payload };
  }

  switch (action.type) {
    case AUTH_OPERATIONS.checkAccount.SUCCESS:
      return { ...next, accountExists: action.payload.exists };

    case AUTH_ACTIONS.METHOD_CHANGED:
      return { ...next, method: action.payload, identifier: '', accountExists: null };

    case AUTH_ACTIONS.IDENTIFIER_CHANGED:
      return { ...next, identifier: action.payload, accountExists: null };

    case AUTH_ACTIONS.REQUEST_ERROR_CLEARED:
      return { ...next, requests: { ...next.requests, [action.payload]: createRequestState() } };

    case AUTH_ACTIONS.SESSION_USER_UPDATED:
      return next.session ? { ...next, session: { ...next.session, user: action.payload } } : next;

    case AUTH_ACTIONS.SIGNED_OUT:
      return initialAuthState;

    default:
      return next;
  }
}
