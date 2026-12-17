import { APP_CONFIG } from '@/config';
import { MINUTES_PER_HOUR, MS_PER_MINUTE } from '@/utils/constants';
import { formatTime } from './clock';
import { toISODate } from './dates';

/** Instants (points in time, e.g. when a call starts) are epoch milliseconds everywhere. */

export const addMinutes = (instant, minutes) => instant + minutes * MS_PER_MINUTE;

/** Whole minutes left until `target`, rounded up, so a countdown never reads 0 too early. */
export const minutesUntil = (target, now) => Math.ceil((target - now) / MS_PER_MINUTE);

/** Whole minutes since `start`, rounded down. */
export const minutesSince = (start, now) => Math.floor((now - start) / MS_PER_MINUTE);

/** Minutes after local midnight, the unit of the clock helpers. */
export function minuteOfDay(instant) {
  const date = new Date(instant);
  return date.getHours() * MINUTES_PER_HOUR + date.getMinutes();
}

export const toISODateOf = (instant) => toISODate(new Date(instant));
export const isSameDay = (a, b) => toISODateOf(a) === toISODateOf(b);

/** "4:00 PM" */
export const formatInstantTime = (instant) => formatTime(minuteOfDay(instant));

const weekdayShort = new Intl.DateTimeFormat(APP_CONFIG.LOCALE, { weekday: 'short' });
/** "Wed" */
export const formatWeekdayShort = (instant) => weekdayShort.format(new Date(instant));
/** "7" */
export const dayOfMonthOf = (instant) => new Date(instant).getDate();

const monthYear = new Intl.DateTimeFormat(APP_CONFIG.LOCALE, { month: 'short', year: 'numeric' });
/** "Aug 2026" */
export const formatMonthYearOf = (instant) => monthYear.format(new Date(instant));

/** "8 min", "2h", "2h 15m" */
export function formatDuration(minutes) {
  if (minutes < MINUTES_PER_HOUR) return `${minutes} min`;
  const hours = Math.floor(minutes / MINUTES_PER_HOUR);
  const rest = minutes % MINUTES_PER_HOUR;
  return rest ? `${hours}h ${rest}m` : `${hours}h`;
}

/** Whole hours left, rounded down so time is never overstated ("22h"); under an hour, minutes. */
export const formatHoursLeft = (minutes) =>
  minutes < MINUTES_PER_HOUR ? `${minutes} min` : `${Math.floor(minutes / MINUTES_PER_HOUR)}h`;
