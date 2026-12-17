import { CALL_STATUS } from '@/config';
import { callsOverlap, isOpenRequest } from '@/utils/calls';
import { REQUEST_STATUS } from '@/utils/constants';
import { getRequestErrorCode, isRequestLoading } from '@/utils/state';
import { CALL_PHASES, getCallPhase } from './callPhase';

const byStart = (a, b) => a.startsAt - b.startsAt;

export const selectIsLoaded = (state) => state.requests.load.status === REQUEST_STATUS.SUCCEEDED;
export const selectIsLoading = (state) => isRequestLoading(state.requests, 'load');
export const selectLoadErrorCode = (state) => getRequestErrorCode(state.requests, 'load');
export const selectStats = (state) => state.stats;
export const selectAgentSummary = (state) => state.agentSummary;
export const selectCallById = (state, callId) => state.byId[callId] ?? null;
export const selectBusyCallIds = (state) => state.busyCallIds;
export const selectIsCallBusy = (state, callId) => state.busyCallIds.includes(callId);

const selectCalls = (state) => state.ids.map((id) => state.byId[id]);

/** Requests still waiting for an answer, soonest call first; optionally of one kind. */
export const selectPendingRequests = (state, now, kind) =>
  selectCalls(state)
    .filter((call) => isOpenRequest(call, now) && (!kind || call.kind === kind))
    .sort(byStart);

/** Other open requests for the same time; the first one accepted gets the slot. */
export const selectClashingRequestCount = (state, call, now) =>
  selectPendingRequests(state, now).filter(
    (other) => other.id !== call.id && callsOverlap(call, other),
  ).length;

/** Booked calls that have not ended, soonest first. */
export const selectUpcomingCalls = (state, now) =>
  selectCalls(state)
    .filter(
      (call) =>
        call.status === CALL_STATUS.UPCOMING && getCallPhase(call, now) !== CALL_PHASES.ENDED,
    )
    .sort(byStart);

export const selectNextCall = (state, now) => selectUpcomingCalls(state, now)[0] ?? null;

/**
 * The call notification to show on any page (C51, C51b): the next call once its join window
 * opens, unless the creator dismissed that phase or snoozed the reminder.
 * @returns {{ call: object, phase: string } | null}
 */
export function selectCallNotification(state, now) {
  const call = selectNextCall(state, now);
  if (!call) return null;
  const phase = getCallPhase(call, now);
  if (phase !== CALL_PHASES.JOIN_OPEN && phase !== CALL_PHASES.LIVE) return null;
  const notification = state.notifications[call.id];
  if (notification?.dismissed[phase]) return null;
  const isSnoozed = phase === CALL_PHASES.JOIN_OPEN && notification?.snoozedUntil > now;
  return isSnoozed ? null : { call, phase };
}
