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

/** Default start of the next booked call in the mock data: 135 min = "in 2h 15m" (C1). */
const DEFAULT_NEXT_CALL_IN_MINUTES = 135;

/**
 * Mock calls are seeded relative to now. Set VITE_MOCK_NEXT_CALL_IN_MINUTES to 8 to demo the
 * join window (C48, C51) or to -2 for a call that has started (C50, C51b).
 */
const nextCallFromEnv = Number.parseInt(import.meta.env.VITE_MOCK_NEXT_CALL_IN_MINUTES, 10);

export const MOCK_CALLS = Object.freeze({
  NEXT_CALL_IN_MINUTES: Number.isNaN(nextCallFromEnv)
    ? DEFAULT_NEXT_CALL_IN_MINUTES
    : nextCallFromEnv,
});
