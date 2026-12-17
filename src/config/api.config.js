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
  PROFILE: Object.freeze({
    CHECK_USERNAME: '/profile/username-availability',
    UPLOAD_AVATAR: '/profile/avatar',
    SAVE: '/profile',
  }),
  AVAILABILITY: Object.freeze({
    LOAD: '/availability',
    SAVE: '/availability',
  }),
  CALLS: Object.freeze({
    OVERVIEW: '/calls/overview',
    ACCEPT: '/calls/accept',
    DECLINE: '/calls/decline',
    UNDO_DECLINE: '/calls/undo-decline',
    CANCEL: '/calls/cancel',
  }),
  INBOX: Object.freeze({
    COUNTS: '/inbox/counts',
  }),
  WEBSITE: Object.freeze({
    SAVE_THEME: '/website/theme',
  }),
});
