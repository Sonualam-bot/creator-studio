import { callsService } from '@/services/calls';
import { createAsyncActionTypes, runAsyncAction } from '@/utils/state';

export const CALLS_ACTIONS = Object.freeze({
  NOTIFICATION_DISMISSED: 'calls/notificationDismissed',
  NOTIFICATION_SNOOZED: 'calls/notificationSnoozed',
});

/** Async operations tracked in state.requests, keyed by request name. */
export const CALLS_OPERATIONS = Object.freeze({
  load: createAsyncActionTypes('calls/load'),
  accept: createAsyncActionTypes('calls/accept'),
  decline: createAsyncActionTypes('calls/decline'),
  undoDecline: createAsyncActionTypes('calls/undoDecline'),
  cancel: createAsyncActionTypes('calls/cancel'),
});

/** Operations that change calls; each resolves to { calls } with the changed calls in full. */
export const CALL_CHANGE_OPERATIONS = Object.freeze([
  CALLS_OPERATIONS.accept,
  CALLS_OPERATIONS.decline,
  CALLS_OPERATIONS.undoDecline,
  CALLS_OPERATIONS.cancel,
]);

/**
 * Action functions for calls. Changes go through the service; `meta.callIds` marks the calls
 * that are busy while a change is in flight.
 * @param {{ dispatch: Function }} api
 */
export function createCallsActions({ dispatch }) {
  const change = (types, callIds, task) =>
    runAsyncAction({ dispatch, types, task, meta: { callIds } });

  return {
    /** @param {{ userId: string }} params */
    load: ({ userId }) =>
      runAsyncAction({
        dispatch,
        types: CALLS_OPERATIONS.load,
        task: () => callsService.getOverview({ userId }),
      }),
    /** @param {{ userId: string, callId: string }} params */
    accept: (params) =>
      change(CALLS_OPERATIONS.accept, [params.callId], () => callsService.accept(params)),
    /**
     * @param {{ userId: string, callId: string, reason: string, message: string,
     *           sendBookingLink: boolean }} params
     */
    decline: (params) =>
      change(CALLS_OPERATIONS.decline, [params.callId], () => callsService.decline(params)),
    /** @param {{ userId: string, callId: string }} params */
    undoDecline: (params) =>
      change(CALLS_OPERATIONS.undoDecline, [params.callId], () => callsService.undoDecline(params)),
    /** @param {{ userId: string, callIds: string[] }} params */
    cancel: (params) =>
      change(CALLS_OPERATIONS.cancel, params.callIds, () => callsService.cancel(params)),
    /** @param {{ callId: string, phase: string }} payload */
    dismissNotification: (payload) =>
      dispatch({ type: CALLS_ACTIONS.NOTIFICATION_DISMISSED, payload }),
    /** @param {{ callId: string, until: number }} payload */
    snoozeNotification: (payload) =>
      dispatch({ type: CALLS_ACTIONS.NOTIFICATION_SNOOZED, payload }),
  };
}
