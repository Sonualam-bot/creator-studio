import { APP_CONFIG } from '@/config';
import { DAYS_PER_WEEK } from '@/utils/constants';
import { padTimeUnit as pad } from './padTimeUnit';

/** Calendar dates are local "YYYY-MM-DD" strings everywhere in the app. */

const MONTH_INDEX_OFFSET = 1;

export const toISODate = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + MONTH_INDEX_OFFSET)}-${pad(date.getDate())}`;

export function parseISODate(iso) {
  const [year, month, day] = iso.split('-').map(Number);
  return new Date(year, month - MONTH_INDEX_OFFSET, day);
}

export const todayISO = () => toISODate(new Date());

export function addDays(iso, days) {
  const date = parseISODate(iso);
  date.setDate(date.getDate() + days);
  return toISODate(date);
}

/** Inclusive count of days from `start` to `end`. */
export function countDays(start, end) {
  let count = 0;
  for (let day = start; day <= end; day = addDays(day, 1)) count += 1;
  return count;
}

export const isDateInRange = (iso, range) => iso >= range.start && iso <= range.end;
export const rangesOverlap = (a, b) => a.start <= b.end && b.start <= a.end;

/** Monday = 0 … Sunday = 6 */
const mondayIndex = (date) => (date.getDay() + DAYS_PER_WEEK - 1) % DAYS_PER_WEEK;

/**
 * Cells of a month calendar starting on Monday: `null` pads the first week, then one ISO date
 * per day of the month.
 * @param {number} year
 * @param {number} month  0–11
 */
export function getMonthCells(year, month) {
  const first = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const padding = Array.from({ length: mondayIndex(first) }, () => null);
  const days = Array.from({ length: daysInMonth }, (_, index) =>
    toISODate(new Date(year, month, index + 1)),
  );
  return [...padding, ...days];
}

const format = (options) => new Intl.DateTimeFormat(APP_CONFIG.LOCALE, options);
const monthYear = format({ month: 'long', year: 'numeric' });
const shortMonth = format({ month: 'short' });
const weekdayMonthDay = format({ weekday: 'short', month: 'short', day: 'numeric' });

/** "October 2026" */
export const formatMonthYear = (year, month) => monthYear.format(new Date(year, month, 1));

export const dayOfMonth = (iso) => parseISODate(iso).getDate();

/** List label parts: { month: "OCT", days: "15–18" }; across months { "OCT–NOV", "30–2" }. */
export function getRangeParts({ start, end }) {
  const [from, to] = [parseISODate(start), parseISODate(end)];
  const months = [shortMonth.format(from), shortMonth.format(to)];
  const month = months[0] === months[1] ? months[0] : months.join('–');
  const days = start === end ? `${from.getDate()}` : `${from.getDate()}–${to.getDate()}`;
  return { month: month.toUpperCase(), days };
}

/** "Oct 15–18", "Oct 30 – Nov 2" or "Oct 15" */
export function formatShortRange({ start, end }) {
  const { month, days } = getRangeParts({ start, end });
  if (!month.includes('–')) return `${month.charAt(0)}${month.slice(1).toLowerCase()} ${days}`;
  const [from, to] = [parseISODate(start), parseISODate(end)];
  return `${shortMonth.format(from)} ${from.getDate()} – ${shortMonth.format(to)} ${to.getDate()}`;
}

/** "Tue, Oct 20 – Thu, Oct 22", or "Tue, Oct 20" for one day */
export function formatLongRange({ start, end }) {
  const from = weekdayMonthDay.format(parseISODate(start));
  return start === end ? from : `${from} – ${weekdayMonthDay.format(parseISODate(end))}`;
}

/** "Wed, Oct 21" */
export const formatWeekdayDate = (iso) => weekdayMonthDay.format(parseISODate(iso));
