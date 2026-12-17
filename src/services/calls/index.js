import { createService } from '@/services/createService';
import { callsHttpAdapter } from './calls.http';
import { callsMockAdapter } from './calls.mock';

/**
 * Calls service contract. Instants are epoch milliseconds; amounts are whole currency units.
 *   Call = { id, kind: 'fan'|'brand', person: { name, handle, memberSince, pastBookings },
 *            status: 'pending'|'upcoming'|'declined'|'cancelled', mode: 'video'|'voice',
 *            durationMinutes, startsAt, price, requestedAt, message, decline? }
 *   getOverview({ userId }) → { calls: Call[], stats: { [statId]: { total, weekDelta } },
 *                               agentSummary: { brands: string[] } }
 *   accept({ userId, callId }) → { calls }  the accepted call, plus requests for the same time,
 *                                           which are declined and refunded
 *   decline({ userId, callId, reason, message, sendBookingLink }) → { calls }
 *   undoDecline({ userId, callId }) → { calls }
 *   cancel({ userId, callIds }) → { calls }
 * Every change returns the calls it changed, in full. accept fails with CALLS_ERRORS.EXPIRED for an
 * expired request; undoDecline fails with CALLS_ERRORS.SLOT_TAKEN once that time is booked.
 * The stats are totals kept by the backend; the mock serves fixed numbers.
 */
export const callsService = createService({ mock: callsMockAdapter, http: callsHttpAdapter });
