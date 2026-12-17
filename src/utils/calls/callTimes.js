import { BOOKINGS_CONFIG, CALL_STATUS } from '@/config';
import { MINUTES_PER_HOUR } from '@/utils/constants';
import { addMinutes } from '@/utils/time';

/** A call's time span. Calls carry `startsAt` (epoch ms) and `durationMinutes`. */
export const callEndsAt = (call) => addMinutes(call.startsAt, call.durationMinutes);

export const callsOverlap = (a, b) => a.startsAt < callEndsAt(b) && b.startsAt < callEndsAt(a);

/**
 * When an unanswered request expires: a fixed time after it was made, or shortly before the
 * call, whichever comes first.
 */
export const getRespondBy = (call) =>
  Math.min(
    addMinutes(call.requestedAt, BOOKINGS_CONFIG.REQUEST_EXPIRY_HOURS * MINUTES_PER_HOUR),
    addMinutes(call.startsAt, -BOOKINGS_CONFIG.REQUEST_EXPIRY_BEFORE_CALL_HOURS * MINUTES_PER_HOUR),
  );

/** A request still waiting for an answer: pending and not expired. */
export const isOpenRequest = (call, now) =>
  call.status === CALL_STATUS.PENDING && getRespondBy(call) > now;
