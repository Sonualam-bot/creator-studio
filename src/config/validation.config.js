import { BYTES_PER_MB } from '@/utils/constants';

export const VALIDATION_CONFIG = Object.freeze({
  EMAIL: Object.freeze({ PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/ }),
  PHONE: Object.freeze({ MIN_DIGITS: 10, MAX_DIGITS: 15 }),
  PASSWORD: Object.freeze({
    MIN_LENGTH: 8,
    REQUIRE_UPPERCASE: false,
    REQUIRE_NUMBER: true,
    REQUIRE_SYMBOL: true,
  }),
  USERNAME: Object.freeze({
    MIN_LENGTH: 3,
    MAX_LENGTH: 30,
    PATTERN: /^[a-z0-9._]+$/,
    AVAILABILITY_DEBOUNCE_MS: 400,
  }),
  AVATAR: Object.freeze({
    MAX_SIZE_MB: 5,
    MAX_SIZE_BYTES: 5 * BYTES_PER_MB,
    /** The design asks for PNG or JPG only. */
    ACCEPTED_TYPES: Object.freeze(['image/jpeg', 'image/png']),
  }),
  NAME: Object.freeze({ MAX_LENGTH: 50 }),
});
