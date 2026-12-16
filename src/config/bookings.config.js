export const WEEK_DAYS = Object.freeze([
  Object.freeze({ id: 'mon', label: 'Monday', short: 'Mon' }),
  Object.freeze({ id: 'tue', label: 'Tuesday', short: 'Tue' }),
  Object.freeze({ id: 'wed', label: 'Wednesday', short: 'Wed' }),
  Object.freeze({ id: 'thu', label: 'Thursday', short: 'Thu' }),
  Object.freeze({ id: 'fri', label: 'Friday', short: 'Fri' }),
  Object.freeze({ id: 'sat', label: 'Saturday', short: 'Sat' }),
  Object.freeze({ id: 'sun', label: 'Sunday', short: 'Sun' }),
]);

export const BOOKINGS_CONFIG = Object.freeze({
  SLOT_STEP_MINUTES: 30,
  DAY_START: '00:00',
  DAY_END: '23:30',
  DEFAULT_SLOT: Object.freeze({ start: '09:00', end: '17:00' }),
  JOIN_WINDOW_MINUTES: 10,
  TOAST_DURATION_MS: 4000,
});
