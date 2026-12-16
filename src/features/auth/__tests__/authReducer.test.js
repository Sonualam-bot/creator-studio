import { AUTH_METHODS } from '@/config';
import { REQUEST_STATUS } from '@/utils/constants';
import {
  AUTH_ACTIONS,
  AUTH_OPERATIONS,
  authReducer,
  createAuthInitializer,
  initialAuthState,
  selectErrorCode,
  selectPostAuthRoute,
} from '../state';

const SESSION = { token: 't', user: { id: '1', email: 'a@b.co', profileComplete: false } };

describe('authReducer', () => {
  it('stores the identifier and resets the account lookup', () => {
    const state = authReducer(
      { ...initialAuthState, accountExists: true },
      { type: AUTH_ACTIONS.IDENTIFIER_CHANGED, payload: 'a@b.co' },
    );
    expect(state.identifier).toBe('a@b.co');
    expect(state.accountExists).toBeNull();
  });

  it('clears the identifier when the sign-in method changes', () => {
    const state = authReducer(
      { ...initialAuthState, identifier: 'a@b.co' },
      { type: AUTH_ACTIONS.METHOD_CHANGED, payload: AUTH_METHODS.PHONE },
    );
    expect(state).toMatchObject({ method: AUTH_METHODS.PHONE, identifier: '' });
  });

  it('records whether the account exists', () => {
    const state = authReducer(initialAuthState, {
      type: AUTH_OPERATIONS.checkAccount.SUCCESS,
      payload: { exists: true },
    });
    expect(state.accountExists).toBe(true);
    expect(state.requests.checkAccount.status).toBe(REQUEST_STATUS.SUCCEEDED);
  });

  it.each(['signIn', 'signUp', 'verifyOtp', 'providerSignIn'])(
    'stores the session after %s',
    (operation) => {
      const state = authReducer(initialAuthState, {
        type: AUTH_OPERATIONS[operation].SUCCESS,
        payload: SESSION,
      });
      expect(state.session).toBe(SESSION);
    },
  );

  it('keeps failure codes until they are cleared', () => {
    const failed = authReducer(initialAuthState, {
      type: AUTH_OPERATIONS.signIn.FAILURE,
      payload: { code: 'INCORRECT_PASSWORD' },
    });
    expect(selectErrorCode('signIn')(failed)).toBe('INCORRECT_PASSWORD');

    const cleared = authReducer(failed, {
      type: AUTH_ACTIONS.REQUEST_ERROR_CLEARED,
      payload: 'signIn',
    });
    expect(selectErrorCode('signIn')(cleared)).toBeNull();
  });

  it('resets everything on sign out', () => {
    const state = authReducer(
      { ...initialAuthState, session: SESSION },
      { type: AUTH_ACTIONS.SIGNED_OUT },
    );
    expect(state).toBe(initialAuthState);
  });

  it('restores a persisted session on init', () => {
    expect(createAuthInitializer(() => SESSION)(initialAuthState).session).toBe(SESSION);
  });

  it('routes new profiles to onboarding', () => {
    expect(selectPostAuthRoute({ session: SESSION })).toMatch(/onboarding/);
  });
});
