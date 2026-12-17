import { BOOKINGS_CONFIG } from '@/config';
import {
  dayOfMonth,
  formatLongRange,
  formatShortRange,
  formatTime,
  getMonthCells,
  isDateInRange,
  isTimeInUse,
  listTimesOfDay,
  parseISODate,
  slotsOverlap,
} from '@/utils/time';
import { RANGE_POSITIONS } from '../components';

const STEP = BOOKINGS_CONFIG.SLOT_STEP_MINUTES;
const TIMES = listTimesOfDay(STEP);
const LAST_TIME = TIMES.at(-1);

const toOption = (others) => (value) => ({
  value,
  label: formatTime(value),
  inUse: isTimeInUse(value, others),
});

/** Start times for a block: any step of the day but the last (a block needs an end). */
export const getStartOptions = (others) =>
  TIMES.filter((time) => time < LAST_TIME).map(toOption(others));

/** End times for a block: any step after `start`. */
export const getEndOptions = (others, start) =>
  TIMES.filter((time) => time > start).map(toOption(others));

/** Keeps the end after the start when the start moves past it. */
export const clampEnd = (start, end) => (end > start ? end : Math.min(start + STEP, LAST_TIME));

/** The day's other blocks, i.e. without the one being edited (null when adding). */
export const otherSlots = (slots, editingIndex) =>
  slots.filter((_, index) => index !== editingIndex);

export const overlapsAny = (slot, others) => others.some((other) => slotsOverlap(slot, other));

function rangePosition(iso, { start, end }) {
  if (!start) return RANGE_POSITIONS.NONE;
  if (!end) return iso === start ? RANGE_POSITIONS.SINGLE : RANGE_POSITIONS.NONE;
  if (start === end && iso === start) return RANGE_POSITIONS.SINGLE;
  if (iso === start) return RANGE_POSITIONS.START;
  if (iso === end) return RANGE_POSITIONS.END;
  return iso > start && iso < end ? RANGE_POSITIONS.MIDDLE : RANGE_POSITIONS.NONE;
}

/**
 * Cells for the C27 calendar. Past days and days already unavailable can't be picked.
 * @param {{ year: number, month: number, today: string, selection: { start: string|null, end: string|null }, unavailableDays: Array<{ start: string, end: string }> }} params
 */
export function buildCalendarCells({ year, month, today, selection, unavailableDays }) {
  return getMonthCells(year, month).map((iso) =>
    iso
      ? {
          iso,
          day: dayOfMonth(iso),
          label: formatLongRange({ start: iso, end: iso }),
          disabled: iso < today || unavailableDays.some((range) => isDateInRange(iso, range)),
          position: rangePosition(iso, selection),
        }
      : null,
  );
}

/**
 * Next selection after clicking `iso`: the first click starts a range, the second ends it.
 * A second click before the start, or one that would swallow days already off, starts over.
 */
export function pickRangeDay(selection, iso, unavailableDays) {
  const { start, end } = selection;
  if (!start || end || iso < start) return { start: iso, end: null };
  const crossesOff = unavailableDays.some((range) => range.start > start && range.start <= iso);
  return crossesOff ? { start: iso, end: null } : { start, end: iso };
}

/** Existing unavailable ranges that touch the shown month, as "Oct 15–18 … (Travelling)". */
export function describeExistingInMonth(unavailableDays, monthCells, untitled, describe) {
  const days = monthCells.filter(Boolean);
  const [first, last] = [days[0], days.at(-1)];
  return unavailableDays
    .filter((range) => range.start <= last && range.end >= first)
    .map((range) => describe(formatShortRange(range), range.note || untitled))
    .join(' · ');
}

/** Calendar month after `offset` months. */
export function shiftMonth({ year, month }, offset) {
  const date = new Date(year, month + offset, 1);
  return { year: date.getFullYear(), month: date.getMonth() };
}

/** True when month `a` comes after month `b`. */
export const isLaterMonth = (a, b) => a.year > b.year || (a.year === b.year && a.month > b.month);

/** The month a date falls in. */
export function monthOf(iso) {
  const date = parseISODate(iso);
  return { year: date.getFullYear(), month: date.getMonth() };
}
