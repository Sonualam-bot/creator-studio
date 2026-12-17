import { PROFILE_CONFIG } from '@/config';
import { SECONDS_PER_MINUTE } from '@/utils/constants';
import { padTimeUnit as pad } from '@/utils/time/padTimeUnit';

/** Usernames are lowercase with no whitespace; normalise while the user types. */
export const normalizeUsername = (value) => String(value).toLowerCase().replace(/\s+/g, '');

/**
 * Format seconds as mm:ss, e.g. 30 → "00:30".
 * @param {number} totalSeconds
 */
export const formatCountdown = (totalSeconds) => {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  return `${pad(Math.floor(safeSeconds / SECONDS_PER_MINUTE))}:${pad(safeSeconds % SECONDS_PER_MINUTE)}`;
};

/** Avatars show at most this many initials. */
const MAX_INITIALS = 2;

/** "Karina Dang" → "KD", "aanya" → "A" */
export const getInitials = (name) =>
  String(name)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, MAX_INITIALS)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');

/** "aanya" → "creators.app/aanya" */
export const formatPublicUrl = (username) => `${PROFILE_CONFIG.PUBLIC_URL_BASE}/${username}`;
