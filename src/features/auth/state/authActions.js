import { authService } from '@/services/auth';
import { createAsyncActionTypes, runAsyncAction } from '@/utils/state';
import { sessionStore } from './sessionStore';

export const AUTH_ACTIONS = Object.freeze({
  METHOD_CHANGED: 'auth/methodChanged',
  IDENTIFIER_CHANGED: 'auth/identifierChanged',
  REQUEST_ERROR_CLEARED: 'auth/requestErrorCleared',
  SIGNED_OUT: 'auth/signedOut',
  SESSION_USER_UPDATED: 'auth/sessionUserUpdated',
});

/** Async operations tracked in state.requests, keyed by request name. */
export const AUTH_OPERATIONS = Object.freeze({
  checkAccount: createAsyncActionTypes('auth/checkAccount'),
  signIn: createAsyncActionTypes('auth/signIn'),
  signUp: createAsyncActionTypes('auth/signUp'),
  sendOtp: createAsyncActionTypes('auth/sendOtp'),
  verifyOtp: createAsyncActionTypes('auth/verifyOtp'),
  resetPassword: createAsyncActionTypes('auth/resetPassword'),
  providerSignIn: createAsyncActionTypes('auth/providerSignIn'),
});

/** Operations whose success payload is a session. */
export const SESSION_OPERATIONS = Object.freeze([
  AUTH_OPERATIONS.signIn,
  AUTH_OPERATIONS.signUp,
  AUTH_OPERATIONS.verifyOtp,
  AUTH_OPERATIONS.providerSignIn,
]);

/**
 * Action functions for the auth feature. Async ones resolve to { ok, data | error } so containers
 * can decide where to navigate without try/catch.
 * @param {{ dispatch: Function, getState: Function }} api
 */
export function createAuthActions({ dispatch, getState }) {
  const run = (operation, task) =>
    runAsyncAction({ dispatch, types: AUTH_OPERATIONS[operation], task });

  const runSessionOperation = async (operation, task) => {
    const result = await run(operation, task);
    if (result.ok) sessionStore.save(result.data);
    return result;
  };

  return {
    setMethod: (method) => dispatch({ type: AUTH_ACTIONS.METHOD_CHANGED, payload: method }),
    setIdentifier: (identifier) =>
      dispatch({ type: AUTH_ACTIONS.IDENTIFIER_CHANGED, payload: identifier }),
    clearRequestError: (operation) =>
      dispatch({ type: AUTH_ACTIONS.REQUEST_ERROR_CLEARED, payload: operation }),

    /** Stores the email as the identifier, then asks whether an account exists. */
    checkAccount: (email) => {
      dispatch({ type: AUTH_ACTIONS.IDENTIFIER_CHANGED, payload: email });
      return run('checkAccount', () => authService.checkAccount({ email }));
    },

    signIn: (password) =>
      runSessionOperation('signIn', () =>
        authService.signInWithPassword({ email: getState().identifier, password }),
      ),

    signUp: (password) =>
      runSessionOperation('signUp', () =>
        authService.signUp({ email: getState().identifier, password }),
      ),

    /** Stores the phone as the identifier and sends a code. Without an argument it resends. */
    sendOtp: (phone = getState().identifier) => {
      dispatch({ type: AUTH_ACTIONS.IDENTIFIER_CHANGED, payload: phone });
      return run('sendOtp', () => authService.sendOtp({ phone }));
    },

    verifyOtp: (code) =>
      runSessionOperation('verifyOtp', () =>
        authService.verifyOtp({ phone: getState().identifier, code }),
      ),

    requestPasswordReset: () =>
      run('resetPassword', () =>
        authService.requestPasswordReset({ email: getState().identifier }),
      ),

    signInWithProvider: (provider) =>
      runSessionOperation('providerSignIn', () => authService.signInWithProvider({ provider })),

    /** Replace the signed-in user (e.g. after the profile is completed) and persist it. */
    updateSessionUser: (user) => {
      dispatch({ type: AUTH_ACTIONS.SESSION_USER_UPDATED, payload: user });
      const { session } = getState();
      if (session) sessionStore.save({ ...session, user });
    },

    /**
     * Signs out on this device even if the server call fails, so the button always works; the
     * server session expires on its own.
     */
    signOut: async () => {
      await authService.signOut().catch(() => {});
      sessionStore.clear();
      dispatch({ type: AUTH_ACTIONS.SIGNED_OUT });
    },
  };
}
