import { CALL_STATUS, MOCK_CALLS } from '@/config';
import {
  createSeedCalls,
  SEED_AGENT_SUMMARY,
  SEED_CALL_STATS,
} from '@/services/mock/fixtures/calls.fixture';
import { simulateRequest } from '@/services/mock/simulateRequest';
import { callsOverlap, isOpenRequest } from '@/utils/calls';
import { CALLS_ERRORS, COMMON_ERRORS } from '@/utils/constants';
import { ApiError } from '@/utils/errors';

/** Calls per creator. Kept in memory on purpose: seeded times are relative to the page load. */
const store = new Map();
let seedOptions = { nextCallInMinutes: MOCK_CALLS.NEXT_CALL_IN_MINUTES };

/**
 * Forget all calls, so the next load seeds them again (tests, and demos of other call phases).
 * @param {{ nextCallInMinutes?: number }} [options]
 */
export function resetMockCalls(options = {}) {
  store.clear();
  seedOptions = { nextCallInMinutes: MOCK_CALLS.NEXT_CALL_IN_MINUTES, ...options };
}

const callsOf = (userId) => {
  if (!store.has(userId)) {
    store.set(userId, createSeedCalls({ now: Date.now(), ...seedOptions }));
  }
  return store.get(userId);
};

/** Replace calls by id and return the new versions. */
const update = (userId, changes) => {
  const byId = new Map(changes.map((change) => [change.id, change]));
  const calls = callsOf(userId).map((call) =>
    byId.has(call.id) ? { ...call, ...byId.get(call.id) } : call,
  );
  store.set(userId, calls);
  return { calls: calls.filter((call) => byId.has(call.id)) };
};

const findCall = (userId, callId, status) => {
  const call = callsOf(userId).find((item) => item.id === callId);
  if (!call || call.status !== status) throw new ApiError({ code: COMMON_ERRORS.NOT_FOUND });
  return call;
};

/** Mock implementation of the calls service contract. */
export const callsMockAdapter = Object.freeze({
  getOverview: ({ userId }) =>
    simulateRequest(() => ({
      calls: callsOf(userId),
      stats: SEED_CALL_STATS,
      agentSummary: SEED_AGENT_SUMMARY,
    })),

  accept: ({ userId, callId }) =>
    simulateRequest(() => {
      const now = Date.now();
      const call = findCall(userId, callId, CALL_STATUS.PENDING);
      if (!isOpenRequest(call, now)) throw new ApiError({ code: CALLS_ERRORS.EXPIRED });
      // The first accepted request gets the slot; the other open requests for it are declined.
      const clashing = callsOf(userId).filter(
        (other) => other.id !== callId && isOpenRequest(other, now) && callsOverlap(call, other),
      );
      return update(userId, [
        { id: callId, status: CALL_STATUS.UPCOMING },
        ...clashing.map((other) => ({
          id: other.id,
          status: CALL_STATUS.DECLINED,
          decline: { slotTaken: true },
        })),
      ]);
    }),

  decline: ({ userId, callId, reason, message, sendBookingLink }) =>
    simulateRequest(() => {
      findCall(userId, callId, CALL_STATUS.PENDING);
      return update(userId, [
        { id: callId, status: CALL_STATUS.DECLINED, decline: { reason, message, sendBookingLink } },
      ]);
    }),

  undoDecline: ({ userId, callId }) =>
    simulateRequest(() => {
      const call = findCall(userId, callId, CALL_STATUS.DECLINED);
      const isBooked = callsOf(userId).some(
        (other) => other.status === CALL_STATUS.UPCOMING && callsOverlap(call, other),
      );
      if (isBooked) throw new ApiError({ code: CALLS_ERRORS.SLOT_TAKEN });
      return update(userId, [{ id: callId, status: CALL_STATUS.PENDING, decline: null }]);
    }),

  cancel: ({ userId, callIds }) =>
    simulateRequest(() => {
      callIds.forEach((callId) => findCall(userId, callId, CALL_STATUS.UPCOMING));
      return update(
        userId,
        callIds.map((id) => ({ id, status: CALL_STATUS.CANCELLED })),
      );
    }),
});
