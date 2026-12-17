import { CLOCK_HOURS, MINUTES_PER_DAY, MINUTES_PER_HOUR } from '@/utils/constants';
import { padTimeUnit as pad } from './padTimeUnit';

/** Times of day are minutes after midnight (0–1439) everywhere in the app. */

const TIME_PATTERN = /^(\d{1,2}):(\d{2})$/;
const MERIDIEM = Object.freeze({ AM: 'AM', PM: 'PM' });

/** @param {string} value  "HH:MM", 24-hour */
export function parseTime(value) {
  const [, hours, minutes] = TIME_PATTERN.exec(value);
  return Number(hours) * MINUTES_PER_HOUR + Number(minutes);
}

const clockParts = (minutes) => {
  const hours24 = Math.floor(minutes / MINUTES_PER_HOUR);
  return {
    hour: hours24 % CLOCK_HOURS || CLOCK_HOURS,
    minute: pad(minutes % MINUTES_PER_HOUR),
    meridiem: hours24 < CLOCK_HOURS ? MERIDIEM.AM : MERIDIEM.PM,
  };
};

/** 600 → "10:00 AM" */
export function formatTime(minutes) {
  const { hour, minute, meridiem } = clockParts(minutes);
  return `${hour}:${minute} ${meridiem}`;
}

/** "10:00 AM – 1:00 PM", or "3:00 – 6:00 PM" when both ends share AM/PM (as in the design). */
export function formatTimeRange(start, end) {
  const from = clockParts(start);
  const to = clockParts(end);
  const startLabel =
    from.meridiem === to.meridiem ? `${from.hour}:${from.minute}` : formatTime(start);
  return `${startLabel} – ${formatTime(end)}`;
}

/** "10:00 AM – 1:00 PM, 3:00 – 6:00 PM" */
export const formatSlots = (slots) =>
  slots.map((slot) => formatTimeRange(slot.start, slot.end)).join(', ');

/** Every time of day on a `step`-minute grid. */
export const listTimesOfDay = (step) =>
  Array.from({ length: MINUTES_PER_DAY / step }, (_, index) => index * step);

/** True when `minutes` falls inside, or on the edge of, one of `slots` (C25 "In use"). */
export const isTimeInUse = (minutes, slots) =>
  slots.some((slot) => minutes >= slot.start && minutes <= slot.end);

export const slotsOverlap = (a, b) => a.start < b.end && b.start < a.end;

export const sortSlots = (slots) => [...slots].sort((a, b) => a.start - b.start);

/** Same slots, in any order. */
export function haveSameSlots(a, b) {
  if (a.length !== b.length) return false;
  const left = sortSlots(a);
  const right = sortSlots(b);
  return left.every(
    (slot, index) => slot.start === right[index].start && slot.end === right[index].end,
  );
}

/**
 * The slot to suggest when adding hours to a day: `gap` after the last slot, `length` long,
 * kept inside the day. Falls back to `fallback` when the day is empty or full.
 */
export function suggestNextSlot(slots, { gap, length, step, fallback }) {
  if (!slots.length) return fallback;
  const lastEnd = Math.max(...slots.map((slot) => slot.end));
  const latestStart = MINUTES_PER_DAY - step;
  const start = Math.min(lastEnd + gap, latestStart - step);
  const end = Math.min(start + length, latestStart);
  return start > lastEnd ? { start, end } : fallback;
}
