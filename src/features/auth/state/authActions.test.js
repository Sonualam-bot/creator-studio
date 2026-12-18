import { AUTH_ACTIONS, createAuthActions } from './authActions';
import { sessionStore } from './sessionStore';

vi.mock('@/services/auth', () => ({
  authService: { signOut: () => Promise.reject(new Error('offline')) },
}));

describe('auth actions', () => {
  it('signs out on this device even when the server call fails', async () => {
    sessionStore.save({ token: 't', user: { id: 'u' } });
    const dispatch = vi.fn();

    await createAuthActions({ dispatch, getState: () => ({}) }).signOut();

    expect(sessionStore.load()).toBeNull();
    expect(dispatch).toHaveBeenCalledWith({ type: AUTH_ACTIONS.SIGNED_OUT });
  });
});
