import { MOCK_TRIGGERS } from '@/config';

/** Seed accounts for the mock API. Sign in with these to reach the "existing account" flow. */
export const SEED_USERS = MOCK_TRIGGERS.EXISTING_EMAILS.map((email, index) => ({
  id: `seed-user-${index + 1}`,
  email,
  phone: null,
  password: MOCK_TRIGGERS.CORRECT_PASSWORD,
  profileComplete: false,
}));
