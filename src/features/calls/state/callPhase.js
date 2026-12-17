import { BOOKINGS_CONFIG } from '@/config';
import { callEndsAt } from '@/utils/calls';
import { minutesUntil } from '@/utils/time';

/** Where an upcoming call stands at a given moment (C1, C48, C50). */
export const CALL_PHASES = Object.freeze({
  SCHEDULED: 'scheduled',
  /** The join window is open, shortly before the start (C48, C51). */
  JOIN_OPEN: 'joinOpen',
  LIVE: 'live',
  ENDED: 'ended',
});

export function getCallPhase(call, now) {
  if (now >= callEndsAt(call)) return CALL_PHASES.ENDED;
  if (now >= call.startsAt) return CALL_PHASES.LIVE;
  if (minutesUntil(call.startsAt, now) <= BOOKINGS_CONFIG.JOIN_WINDOW_MINUTES) {
    return CALL_PHASES.JOIN_OPEN;
  }
  return CALL_PHASES.SCHEDULED;
}
