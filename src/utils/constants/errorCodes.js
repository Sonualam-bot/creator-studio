/** Error codes shared across features. Feature-specific codes live in features/<name>/constants.js. */
export const COMMON_ERRORS = Object.freeze({
  NETWORK: 'NETWORK_ERROR',
  TIMEOUT: 'TIMEOUT',
  UNKNOWN: 'UNKNOWN_ERROR',
  UNAUTHORIZED: 'UNAUTHORIZED',
  NOT_FOUND: 'NOT_FOUND',
});

/** Error codes returned by the auth service (mock and http adapters). */
export const AUTH_ERRORS = Object.freeze({
  INCORRECT_PASSWORD: 'INCORRECT_PASSWORD',
  INCORRECT_OTP: 'INCORRECT_OTP',
  ACCOUNT_EXISTS: 'ACCOUNT_EXISTS',
  ACCOUNT_NOT_FOUND: 'ACCOUNT_NOT_FOUND',
});

/** Error codes returned by the profile service. */
export const PROFILE_ERRORS = Object.freeze({
  USERNAME_TAKEN: 'USERNAME_TAKEN',
  UPLOAD_FAILED: 'UPLOAD_FAILED',
});

/** Error codes returned by the calls service (mock and http adapters). */
export const CALLS_ERRORS = Object.freeze({
  /** The request expired before it was answered. */
  EXPIRED: 'CALL_REQUEST_EXPIRED',
  /** Another call is already booked for that time. */
  SLOT_TAKEN: 'CALL_SLOT_TAKEN',
});
