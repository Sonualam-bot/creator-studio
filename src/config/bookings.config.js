export const WEEK_DAYS = Object.freeze([
  Object.freeze({ id: 'mon', label: 'Monday', short: 'Mon', calendar: 'Mo' }),
  Object.freeze({ id: 'tue', label: 'Tuesday', short: 'Tue', calendar: 'Tu' }),
  Object.freeze({ id: 'wed', label: 'Wednesday', short: 'Wed', calendar: 'We' }),
  Object.freeze({ id: 'thu', label: 'Thursday', short: 'Thu', calendar: 'Th' }),
  Object.freeze({ id: 'fri', label: 'Friday', short: 'Fri', calendar: 'Fr' }),
  Object.freeze({ id: 'sat', label: 'Saturday', short: 'Sat', calendar: 'Sa' }),
  Object.freeze({ id: 'sun', label: 'Sunday', short: 'Sun', calendar: 'Su' }),
]);

/** Days a copy is pre-selected for when they have different hours (C26). */
export const WORK_DAY_IDS = Object.freeze(['mon', 'tue', 'wed', 'thu', 'fri']);

const option = (value, label) => Object.freeze({ value, label });

export const BOOKINGS_CONFIG = Object.freeze({
  /** Granularity of every time picker, in minutes. */
  SLOT_STEP_MINUTES: 30,
  /** A new slot starts this long after the day's last slot ends... */
  NEW_SLOT_GAP_MINUTES: 60,
  /** ...and lasts this long (C25: after 3–6 PM comes 7–9 PM). */
  NEW_SLOT_LENGTH_MINUTES: 120,
  /** New slot when a day has none yet. */
  DEFAULT_SLOT: Object.freeze({ start: '09:00', end: '17:00' }),
  JOIN_WINDOW_MINUTES: 10,
  TOAST_DURATION_MS: 4000,

  TIMEZONES: Object.freeze([
    option('Asia/Kolkata', 'Asia/Kolkata (IST)'),
    option('Asia/Dubai', 'Asia/Dubai (GST)'),
    option('Asia/Singapore', 'Asia/Singapore (SGT)'),
    option('Europe/London', 'Europe/London (GMT)'),
    option('America/New_York', 'America/New_York (ET)'),
    option('America/Los_Angeles', 'America/Los_Angeles (PT)'),
  ]),
  DEFAULT_TIMEZONE: 'Asia/Kolkata',

  RULES: Object.freeze({
    BREAK_MINUTES: Object.freeze([
      option(0, 'No break'),
      option(10, '10 min'),
      option(15, '15 min'),
      option(30, '30 min'),
      option(60, '1 hour'),
    ]),
    NOTICE_HOURS: Object.freeze([
      option(2, '2 hours'),
      option(12, '12 hours'),
      option(24, '24 hours'),
      option(48, '48 hours'),
    ]),
    BOOK_AHEAD_DAYS: Object.freeze([
      option(7, '7 days ahead'),
      option(14, '14 days ahead'),
      option(30, '30 days ahead'),
      option(60, '60 days ahead'),
      option(90, '90 days ahead'),
    ]),
  }),
  RECOMMENDED_RULES: Object.freeze({ breakMinutes: 15, noticeHours: 24, bookAheadDays: 30 }),

  /** Brands may offer barter deals to creators below this Instagram follower count. */
  BARTER_FOLLOWER_LIMIT: 10000,
  /** Unanswered requests expire after this long, or this long before the call. */
  REQUEST_EXPIRY_HOURS: 48,
  REQUEST_EXPIRY_BEFORE_CALL_HOURS: 2,
  /** How long the booking link pill shows "Copied". */
  COPIED_FEEDBACK_MS: 2000,
});

export const CALL_KINDS = Object.freeze({ FAN: 'fan', BRAND: 'brand' });
export const CALL_MODES = Object.freeze({ VIDEO: 'video', VOICE: 'voice' });
export const CALL_STATUS = Object.freeze({
  PENDING: 'pending',
  UPCOMING: 'upcoming',
  DECLINED: 'declined',
  CANCELLED: 'cancelled',
});

/** Reasons offered when declining a request (C36), in order; the first is pre-selected. */
export const DECLINE_REASON_IDS = Object.freeze([
  'unavailable',
  'not-offered',
  'fully-booked',
  'other',
]);

export const CALLS_CONFIG = Object.freeze({
  CURRENCY: 'INR',
  /** "Remind me in 5 min" */
  SNOOZE_MINUTES: 5,
  /** How often countdowns and call phases refresh. */
  CLOCK_TICK_MS: 15000,
  DECLINE_MESSAGE_MAX_LENGTH: 300,
  /** A shared booking link shows open times this far ahead (C36). */
  BOOKING_LINK_DAYS: 30,
  /** The "request declined" toast stays longer than others, so Undo can be reached (C32). */
  UNDO_TOAST_MS: 6000,
});
