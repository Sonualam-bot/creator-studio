import { MOCK_TRIGGERS } from '@/config';
import { AUTH_ERRORS } from '@/utils/constants';
import { authMockAdapter } from './auth.mock';

vi.mock('@/services/mock/simulateRequest', () => ({
  simulateRequest: async (resolver) => resolver(),
}));

const [EXISTING_EMAIL] = MOCK_TRIGGERS.EXISTING_EMAILS;

describe('authMockAdapter', () => {
  it('reports whether an account exists', async () => {
    await expect(authMockAdapter.checkAccount({ email: EXISTING_EMAIL })).resolves.toEqual({
      exists: true,
    });
    await expect(authMockAdapter.checkAccount({ email: 'new@example.com' })).resolves.toEqual({
      exists: false,
    });
  });

  it('rejects a wrong password with INCORRECT_PASSWORD', async () => {
    await expect(
      authMockAdapter.signInWithPassword({ email: EXISTING_EMAIL, password: 'nope' }),
    ).rejects.toMatchObject({ code: AUTH_ERRORS.INCORRECT_PASSWORD });
  });

  it('signs up a new user who can then sign in', async () => {
    const credentials = { email: 'fresh@example.com', password: 'Secret@123' };
    const session = await authMockAdapter.signUp(credentials);
    expect(session.user.email).toBe(credentials.email);
    await expect(authMockAdapter.signInWithPassword(credentials)).resolves.toHaveProperty('token');
  });

  it('only accepts the configured OTP', async () => {
    const phone = '+91 98765 43210';
    await expect(authMockAdapter.verifyOtp({ phone, code: '000000' })).rejects.toMatchObject({
      code: AUTH_ERRORS.INCORRECT_OTP,
    });
    await expect(
      authMockAdapter.verifyOtp({ phone, code: MOCK_TRIGGERS.VALID_OTP }),
    ).resolves.toHaveProperty('user.phone', phone);
  });
});
