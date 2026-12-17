/**
 * Inputs that make the mock API return specific outcomes, so every Figma error state can be
 * demoed without a backend.
 */
export const MOCK_TRIGGERS = Object.freeze({
  EXISTING_EMAILS: Object.freeze(['creator@example.com']),
  CORRECT_PASSWORD: 'Password@123',
  VALID_OTP: '123456',
  /** 'aanya' is the taken username shown in frame 3f (Error: Username Taken). */
  TAKEN_USERNAMES: Object.freeze(['aanya', 'taken', 'admin', 'creator']),
  FAIL_UPLOAD_FILENAME_PREFIX: 'fail',
});
