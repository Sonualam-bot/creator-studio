import { BOOKINGS_CONFIG, CALL_KINDS, CALLS_CONFIG } from '@/config';
import { callEndsAt, getRespondBy } from '@/utils/calls';
import { formatMoney } from '@/utils/formatters';
import {
  addMinutes,
  dayOfMonthOf,
  formatDuration,
  formatHoursLeft,
  formatInstantTime,
  formatMonthYearOf,
  formatTimeRange,
  formatWeekdayDate,
  formatWeekdayShort,
  isSameDay,
  minuteOfDay,
  minutesSince,
  minutesUntil,
  parseISODate,
  toISODateOf,
} from '@/utils/time';
import { CALLS_COPY as COPY } from '../copy';
import { CALL_PHASES } from '../state';

const SEPARATOR = ' · ';
/** Joins parts with the design's middle dot: "Video · 30 min". */
const join = (...parts) => parts.join(SEPARATOR);

export const formatPrice = (call) => formatMoney(call.price, CALLS_CONFIG.CURRENCY);
/** Call avatars show the first letter only (C1, C23). */
export const personInitials = (call) => call.person.name.charAt(0).toUpperCase();

/** "Video · 30 min" */
export const formatModeSummary = (call) =>
  join(COPY.MODES[call.mode], COPY.MINUTES(call.durationMinutes));

/** "4:00 – 4:30 PM" */
export const formatCallTimeRange = (call) =>
  formatTimeRange(minuteOfDay(call.startsAt), minuteOfDay(callEndsAt(call)));

const formatCallDate = (call) => formatWeekdayDate(toISODateOf(call.startsAt));

/** "Thu, Oct 8 · 4:00 – 4:30 PM" */
export const formatCallWhen = (call) => join(formatCallDate(call), formatCallTimeRange(call));

/** "Today · 4:00 PM · Video · 30 min" (next-call card) */
export const formatNextCallMeta = (call, now) =>
  join(
    isSameDay(call.startsAt, now) ? COPY.TODAY : formatCallDate(call),
    formatInstantTime(call.startsAt),
    formatModeSummary(call),
  );

/** "4:00 – 4:30 PM · Video · 30 min · ₹1,500" (upcoming list) */
export const formatUpcomingMeta = (call) =>
  join(
    formatCallTimeRange(call),
    COPY.MODES[call.mode],
    COPY.MINUTES(call.durationMinutes),
    formatPrice(call),
  );

/** "Thu, Oct 8 · 4:00 PM · Video · 30 min · ₹1,500" (decline dialog) */
export const formatDeclineSummary = (call) =>
  join(
    formatCallDate(call),
    formatInstantTime(call.startsAt),
    formatModeSummary(call),
    formatPrice(call),
  );

/** "First-time booking" / "Booked 2 calls before" */
export const formatBookingHistory = (call) =>
  call.person.pastBookings
    ? COPY.REQUESTS.BOOKED_BEFORE(call.person.pastBookings)
    : COPY.REQUESTS.FIRST_TIME;

/** "@priya.wellness · First-time booking" */
export const formatPersonLine = (call) =>
  join(`@${call.person.handle}`, formatBookingHistory(call));

/** "Video call · 30 min" (details panel) */
export const formatCallKind = (call) =>
  join(COPY.MODE_CALLS[call.mode], COPY.MINUTES(call.durationMinutes));

/** "Kabir Singh · Video · 30 min" (call reminder) */
export const formatReminderMeta = (call) => join(call.person.name, formatModeSummary(call));

/** "@priya.wellness · Fan since Aug 2026" (details panel) */
export function formatMemberLine(call) {
  const since = formatMonthYearOf(parseISODate(call.person.memberSince).getTime());
  const membership =
    call.kind === CALL_KINDS.BRAND ? COPY.DETAILS.BRAND : COPY.DETAILS.MEMBER_SINCE(since);
  return join(`@${call.person.handle}`, membership);
}

/** "Respond in 22h" */
export const formatRespondIn = (call, now) =>
  COPY.REQUESTS.RESPOND_IN(formatHoursLeft(minutesUntil(getRespondBy(call), now)));

/** Weekday and day of month for the date tile, and whether the call is today. */
export const getDateTile = (call, now) => ({
  isToday: isSameDay(call.startsAt, now),
  weekday: formatWeekdayShort(call.startsAt),
  day: dayOfMonthOf(call.startsAt),
});

/** "2h 15m" until the call */
export const formatTimeUntil = (call, now) => formatDuration(minutesUntil(call.startsAt, now));

/** The next-call card's timing ("in 2h 15m" / "Started 2 min ago") for a phase. */
export const formatNextCallTiming = (call, phase, now) =>
  phase === CALL_PHASES.LIVE
    ? COPY.NEXT.STARTED(formatDuration(minutesSince(call.startsAt, now)))
    : COPY.NEXT.IN(formatTimeUntil(call, now));

/** "3:50 PM", when the join window opens */
export const formatJoinOpensAt = (call) =>
  formatInstantTime(addMinutes(call.startsAt, -BOOKINGS_CONFIG.JOIN_WINDOW_MINUTES));
