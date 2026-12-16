export const AUTH_METHODS = Object.freeze({ EMAIL: 'email', PHONE: 'phone' });

export const SOCIAL_PROVIDERS = Object.freeze({ GOOGLE: 'google', APPLE: 'apple' });

export const AUTH_CONFIG = Object.freeze({
  BRAND_NAME: 'Creators.app',
  /** Providers shown on the sign-in screen, in order. Remove one to hide its button. */
  ENABLED_SOCIAL_PROVIDERS: Object.freeze([SOCIAL_PROVIDERS.GOOGLE, SOCIAL_PROVIDERS.APPLE]),
  DEFAULT_METHOD: AUTH_METHODS.EMAIL,
  OTP_LENGTH: 6,
  OTP_RESEND_COOLDOWN_SECONDS: 30,
  RESET_LINK_RESEND_COOLDOWN_SECONDS: 60,
  DEFAULT_COUNTRY_CODE: '+91',
});
