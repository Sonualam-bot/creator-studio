import { APP_CONFIG, PROFILE_CONFIG } from '@/config';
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

const moneyFormats = new Map();
/** 1500 → "₹1,500" (whole units, no decimals) */
export function formatMoney(amount, currency) {
  if (!moneyFormats.has(currency)) {
    moneyFormats.set(
      currency,
      new Intl.NumberFormat(APP_CONFIG.LOCALE, {
        style: 'currency',
        currency,
        maximumFractionDigits: 0,
      }),
    );
  }
  return moneyFormats.get(currency).format(amount);
}

const counts = new Intl.NumberFormat(APP_CONFIG.LOCALE);
/** 1000 → "1,000" */
export const formatCount = (value) => counts.format(value);

const lists = new Intl.ListFormat(APP_CONFIG.LOCALE, { type: 'conjunction' });
/** ['Zomato', 'Lenskart'] → "Zomato and Lenskart" */
export const formatList = (items) => lists.format(items);
