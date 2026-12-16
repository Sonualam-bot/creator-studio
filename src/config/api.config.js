/** REST endpoints used by the http adapters. */
export const API_ENDPOINTS = Object.freeze({
  AUTH: Object.freeze({
    CHECK_ACCOUNT: '/auth/check-account',
    SIGN_IN: '/auth/sign-in',
    SIGN_UP: '/auth/sign-up',
    SEND_OTP: '/auth/otp/send',
    VERIFY_OTP: '/auth/otp/verify',
    PASSWORD_RESET: '/auth/password-reset',
    PROVIDER_SIGN_IN: '/auth/provider',
    SIGN_OUT: '/auth/sign-out',
  }),
});
