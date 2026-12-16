import { AUTH_CONFIG, SOCIAL_PROVIDERS, VALIDATION_CONFIG } from '@/config';
import { AUTH_ERRORS } from '@/utils/constants';
import { VALIDATION_ERRORS } from '@/utils/validators';

const { BRAND_NAME, OTP_LENGTH } = AUTH_CONFIG;
const { MIN_LENGTH } = VALIDATION_CONFIG.PASSWORD;

/** All user-facing text for the auth flow (frames 3a–3e). Values derive from config. */
export const AUTH_COPY = Object.freeze({
  WELCOME_TITLE: `Welcome to ${BRAND_NAME}`,
  WELCOME_SUBTITLE: 'Please sign in or sign up below.',
  EMAIL_LABEL: 'Email',
  EMAIL_PLACEHOLDER: 'you@email.com',
  PHONE_LABEL: 'Mobile number',
  PHONE_PLACEHOLDER: `${AUTH_CONFIG.DEFAULT_COUNTRY_CODE} 00000 00000`,
  USE_PHONE: 'Use Mobile Number',
  USE_EMAIL: 'Use Email',
  CONTINUE_WITH_EMAIL: 'Continue with Email',
  SEND_CODE: 'Send Code',
  PROVIDER_LABELS: Object.freeze({
    [SOCIAL_PROVIDERS.GOOGLE]: 'Sign in with Google',
    [SOCIAL_PROVIDERS.APPLE]: 'Sign in with Apple',
  }),

  BACK: 'Back',
  EDIT: 'Edit',

  PASSWORD_TITLE: 'Enter your password',
  PASSWORD_SUBTITLE: 'Welcome back! Enter your password to continue.',
  PASSWORD_PLACEHOLDER: 'Enter your password',
  PASSWORD_LABEL: 'Password',
  FORGOT_PASSWORD: 'Forgot password?',
  LOG_IN: 'Log In',

  CREATE_PASSWORD_TITLE: 'Create a password',
  CREATE_PASSWORD_SUBTITLE: `You're creating a new ${BRAND_NAME} account.`,
  CREATE_PASSWORD_PLACEHOLDER: 'Create a password',
  PASSWORD_HINT: `Use ${MIN_LENGTH}+ characters with a mix of letters, numbers & symbols.`,
  CREATE_ACCOUNT: 'Create Account',

  OTP_TITLE: 'Enter verification code',
  OTP_SUBTITLE: (destination) => `We sent a ${OTP_LENGTH}-digit code to ${destination}.`,
  OTP_GROUP_LABEL: 'Verification code',
  OTP_RESEND_PROMPT: "Didn't get a code?",
  OTP_RESEND_IN: (time) => `Resend in ${time}`,
  OTP_RESEND: 'Resend code',
  VERIFY: 'Verify',

  RESET_TITLE: 'Reset your password',
  RESET_SUBTITLE: "We'll send a reset link to the email above.",
  SEND_RESET_LINK: 'Send Reset Link',
  INBOX_TITLE: 'Check your inbox',
  INBOX_SUBTITLE: (email) => `We've sent a password reset link to ${email}.`,
  BACK_TO_LOG_IN: 'Back to Log In',
  INBOX_RESEND_PROMPT: "Didn't get it?",
  INBOX_RESEND: 'Resend link',
});

/** Maps validation and service error codes to the messages shown in the design. */
export const AUTH_ERROR_MESSAGES = Object.freeze({
  [VALIDATION_ERRORS.INVALID_EMAIL]: 'Please enter a valid email address.',
  [VALIDATION_ERRORS.INVALID_PHONE]: 'Please enter a valid mobile number.',
  [VALIDATION_ERRORS.WEAK_PASSWORD]: `Password must be ${MIN_LENGTH}+ characters and include a letter, a number, and a symbol.`,
  [AUTH_ERRORS.INCORRECT_PASSWORD]: 'Incorrect password. Try again or reset it.',
  [AUTH_ERRORS.INCORRECT_OTP]: "That code didn't match. Try again.",
  [AUTH_ERRORS.ACCOUNT_EXISTS]: 'An account with this email already exists. Try logging in.',
  [AUTH_ERRORS.ACCOUNT_NOT_FOUND]: 'No account found for this email.',
});

export const FALLBACK_ERROR_MESSAGE = 'Something went wrong. Please try again.';

/** Resolve an error code to display text; null in → null out. */
export const getAuthErrorMessage = (code) =>
  code ? (AUTH_ERROR_MESSAGES[code] ?? FALLBACK_ERROR_MESSAGE) : null;
