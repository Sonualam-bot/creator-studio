import { MOCK_TRIGGERS } from '@/config';
import { AUTH_ERRORS } from '@/utils/constants';
import { ApiError } from '@/utils/errors';
import { mockDb } from '@/services/mock/mockDb';
import { simulateRequest } from '@/services/mock/simulateRequest';

const createSession = (user) => ({
  token: `mock-token-${crypto.randomUUID()}`,
  user: {
    id: user.id,
    email: user.email,
    phone: user.phone,
    profileComplete: user.profileComplete,
  },
});

const createUser = (fields) =>
  mockDb.insertUser({
    id: crypto.randomUUID(),
    email: null,
    phone: null,
    profileComplete: false,
    ...fields,
  });

/** Mock implementation of the auth service contract. See config/mock.config.js for triggers. */
export const authMockAdapter = Object.freeze({
  checkAccount: ({ email }) =>
    simulateRequest(() => ({ exists: Boolean(mockDb.findUserBy('email', email)) })),

  signInWithPassword: ({ email, password }) =>
    simulateRequest(() => {
      const user = mockDb.findUserBy('email', email);
      if (!user) throw new ApiError({ code: AUTH_ERRORS.ACCOUNT_NOT_FOUND });
      if (user.password !== password) throw new ApiError({ code: AUTH_ERRORS.INCORRECT_PASSWORD });
      return createSession(user);
    }),

  signUp: ({ email, password }) =>
    simulateRequest(() => {
      if (mockDb.findUserBy('email', email))
        throw new ApiError({ code: AUTH_ERRORS.ACCOUNT_EXISTS });
      return createSession(createUser({ email, password }));
    }),

  sendOtp: ({ phone }) => simulateRequest(() => ({ sentTo: phone })),

  verifyOtp: ({ phone, code }) =>
    simulateRequest(() => {
      if (code !== MOCK_TRIGGERS.VALID_OTP) throw new ApiError({ code: AUTH_ERRORS.INCORRECT_OTP });
      const user = mockDb.findUserBy('phone', phone) ?? createUser({ phone });
      return createSession(user);
    }),

  requestPasswordReset: ({ email }) => simulateRequest(() => ({ sentTo: email })),

  signInWithProvider: ({ provider }) =>
    simulateRequest(() => {
      const email = `${provider}.creator@example.com`;
      const user = mockDb.findUserBy('email', email) ?? createUser({ email });
      return createSession(user);
    }),

  signOut: () => simulateRequest(() => ({ ok: true }), 0),
});
