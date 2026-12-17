import { createInitialRequests, createRequestsReducer } from '@/utils/state';
import { CALL_CHANGE_OPERATIONS, CALLS_ACTIONS, CALLS_OPERATIONS } from './callsActions';

export const initialCallsState = Object.freeze({
  /** Calls by id, in the order the service returned them. */
  byId: {},
  ids: [],
  stats: null,
  agentSummary: null,
  /** Calls with a change in flight, so their buttons can show progress. */
  busyCallIds: [],
  /** Per call: { dismissed: { [phase]: true }, snoozedUntil } for the call notifications. */
  notifications: {},
  requests: createInitialRequests(CALLS_OPERATIONS),
});

const reduceRequests = createRequestsReducer(CALLS_OPERATIONS);

const CHANGE_PHASES = new Map(
  CALL_CHANGE_OPERATIONS.flatMap((types) => [
    [types.REQUEST, 'request'],
    [types.SUCCESS, 'success'],
    [types.FAILURE, 'failure'],
  ]),
);

const mergeCalls = (state, calls) => ({
  ...state,
  byId: { ...state.byId, ...Object.fromEntries(calls.map((call) => [call.id, call])) },
});

function reduceChange(state, action, phase) {
  const callIds = action.meta?.callIds ?? [];
  if (phase === 'request') {
    return { ...state, busyCallIds: [...state.busyCallIds, ...callIds] };
  }
  const next = {
    ...state,
    busyCallIds: state.busyCallIds.filter((id) => !callIds.includes(id)),
  };
  return phase === 'success' ? mergeCalls(next, action.payload.calls) : next;
}

function updateNotification(state, callId, update) {
  const current = state.notifications[callId] ?? { dismissed: {}, snoozedUntil: null };
  return { ...state, notifications: { ...state.notifications, [callId]: update(current) } };
}

export function callsReducer(state, action) {
  const requests = reduceRequests(state.requests, action);
  const next = requests === state.requests ? state : { ...state, requests };

  const changePhase = CHANGE_PHASES.get(action.type);
  if (changePhase) return reduceChange(next, action, changePhase);

  switch (action.type) {
    case CALLS_OPERATIONS.load.SUCCESS: {
      const { calls, stats, agentSummary } = action.payload;
      return {
        ...mergeCalls({ ...next, byId: {} }, calls),
        ids: calls.map((call) => call.id),
        stats,
        agentSummary,
      };
    }
    case CALLS_ACTIONS.NOTIFICATION_DISMISSED: {
      const { callId, phase } = action.payload;
      return updateNotification(next, callId, (current) => ({
        ...current,
        dismissed: { ...current.dismissed, [phase]: true },
      }));
    }
    case CALLS_ACTIONS.NOTIFICATION_SNOOZED: {
      const { callId, until } = action.payload;
      return updateNotification(next, callId, (current) => ({ ...current, snoozedUntil: until }));
    }
    default:
      return next;
  }
}
