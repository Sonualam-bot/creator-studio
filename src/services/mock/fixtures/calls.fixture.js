import { CALL_KINDS, CALL_MODES, CALL_STATUS } from '@/config';
import { MS_PER_MINUTE } from '@/utils/constants';
import { addDays, parseISODate, toISODateOf } from '@/utils/time';

const HOUR_MINUTES = 60;
const dayAt = (now, daysAhead, hour) => {
  const date = parseISODate(addDays(toISODateOf(now), daysAhead));
  date.setHours(hour);
  return date.getTime();
};
const hoursAgo = (now, hours) => now - hours * HOUR_MINUTES * MS_PER_MINUTE;
const startOfMinute = (instant) => Math.floor(instant / MS_PER_MINUTE) * MS_PER_MINUTE;

const fan = (name, handle, memberSince, pastBookings) => ({
  kind: CALL_KINDS.FAN,
  person: { name, handle, memberSince, pastBookings },
});

/**
 * Calls as in frames C1–C51b, placed relative to now so countdowns and join windows are live.
 * @param {{ now: number, nextCallInMinutes: number }} options
 */
export function createSeedCalls({ now, nextCallInMinutes }) {
  const nextCallStart = startOfMinute(now) + nextCallInMinutes * MS_PER_MINUTE;
  const at = (daysAhead, hour) => dayAt(now, daysAhead, hour);
  const priyaSlot = at(3, 16);
  return [
    {
      id: 'call-priya',
      ...fan('Priya Sharma', 'priya.wellness', '2026-08-01', 0),
      status: CALL_STATUS.PENDING,
      mode: CALL_MODES.VIDEO,
      durationMinutes: 30,
      startsAt: priyaSlot,
      price: 1500,
      requestedAt: hoursAgo(now, 26),
      message:
        'Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.',
    },
    {
      id: 'call-rohan',
      ...fan('Rohan Mehta', 'rohan.lifts', '2026-03-01', 2),
      status: CALL_STATUS.PENDING,
      mode: CALL_MODES.VOICE,
      durationMinutes: 15,
      startsAt: at(4, 11),
      price: 800,
      requestedAt: hoursAgo(now, 8),
      message: 'Quick fitness Q&A, following up on your last reel.',
    },
    {
      id: 'call-zomato',
      kind: CALL_KINDS.BRAND,
      person: { name: 'Zomato', handle: 'zomato', memberSince: '2026-06-01', pastBookings: 1 },
      status: CALL_STATUS.PENDING,
      mode: CALL_MODES.VIDEO,
      durationMinutes: 30,
      startsAt: priyaSlot,
      price: 12000,
      requestedAt: hoursAgo(now, 4),
      message: 'We’d love to talk about a festive-season collaboration.',
    },
    {
      id: 'call-kabir',
      ...fan('Kabir Singh', 'kabir.codes', '2026-05-01', 1),
      status: CALL_STATUS.UPCOMING,
      mode: CALL_MODES.VIDEO,
      durationMinutes: 30,
      startsAt: nextCallStart,
      price: 1500,
      requestedAt: hoursAgo(now, 30),
      message: 'Would love feedback on my portfolio before an interview.',
    },
    {
      id: 'call-ananya',
      ...fan('Ananya Rao', 'ananya.reads', '2026-07-01', 0),
      status: CALL_STATUS.UPCOMING,
      mode: CALL_MODES.VOICE,
      durationMinutes: 15,
      startsAt: at(2, 18),
      price: 800,
      requestedAt: hoursAgo(now, 20),
      message: 'Book recommendations for a reading slump, please!',
    },
    {
      id: 'call-meera',
      ...fan('Meera Iyer', 'meera.travels', '2026-02-01', 3),
      status: CALL_STATUS.UPCOMING,
      mode: CALL_MODES.VIDEO,
      durationMinutes: 30,
      startsAt: at(5, 12),
      price: 1500,
      requestedAt: hoursAgo(now, 40),
      message: 'Planning my first solo trip and would love your advice.',
    },
  ];
}

/** Totals for the stat cards (C1). */
export const SEED_CALL_STATS = Object.freeze({
  liveStreams: Object.freeze({ total: 1000, weekDelta: 12 }),
  videoCalls: Object.freeze({ total: 1000, weekDelta: 12 }),
  audioCalls: Object.freeze({ total: 1000, weekDelta: 12 }),
  bookings: Object.freeze({ total: 1000, weekDelta: 12 }),
});

/** What the AI agent did for the creator (C1). */
export const SEED_AGENT_SUMMARY = Object.freeze({ brands: Object.freeze(['Zomato', 'Lenskart']) });
