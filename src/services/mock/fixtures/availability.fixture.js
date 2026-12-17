import { BOOKINGS_CONFIG } from '@/config';
import { addDays, parseTime, todayISO } from '@/utils/time';

const slot = (start, end) => ({ start: parseTime(start), end: parseTime(end) });
const day = (...slots) => ({ enabled: slots.length > 0, slots });

/** Weekly hours shown in frame C5. */
export const SEED_SCHEDULE = Object.freeze({
  mon: day(slot('10:00', '13:00'), slot('15:00', '18:00')),
  tue: day(slot('10:00', '13:00'), slot('14:00', '18:00')),
  wed: day(slot('10:00', '18:00')),
  thu: day(slot('11:00', '13:00'), slot('14:00', '18:00')),
  fri: day(slot('10:00', '16:00')),
  sat: day(slot('11:00', '14:00')),
  sun: day(),
});

/** Built relative to today so the demo always shows upcoming days. */
export function createSeedAvailability() {
  const today = todayISO();
  return {
    timezone: BOOKINGS_CONFIG.DEFAULT_TIMEZONE,
    schedule: SEED_SCHEDULE,
    unavailableDays: [
      {
        id: 'seed-travelling',
        start: addDays(today, 10),
        end: addDays(today, 13),
        note: 'Travelling',
      },
    ],
    rules: { ...BOOKINGS_CONFIG.RECOMMENDED_RULES },
  };
}

/** Calls already booked, used to warn when new unavailable days cover them (C27). */
export function createSeedBookedCalls() {
  const today = todayISO();
  return [
    {
      id: 'call-ananya',
      name: 'Ananya Rao',
      date: addDays(today, 16),
      start: parseTime('18:00'),
      type: 'Voice',
    },
    {
      id: 'call-mamaearth',
      name: 'Mamaearth',
      date: addDays(today, 17),
      start: parseTime('14:00'),
      type: 'Video',
    },
  ];
}
