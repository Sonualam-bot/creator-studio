import { availabilityService } from '@/services/availability';
import { createAsyncActionTypes, runAsyncAction } from '@/utils/state';

export const AVAILABILITY_ACTIONS = Object.freeze({
  DAY_TOGGLED: 'availability/dayToggled',
  SLOT_ADDED: 'availability/slotAdded',
  SLOT_UPDATED: 'availability/slotUpdated',
  SLOT_REMOVED: 'availability/slotRemoved',
  HOURS_COPIED: 'availability/hoursCopied',
  TIMEZONE_CHANGED: 'availability/timezoneChanged',
  RULE_CHANGED: 'availability/ruleChanged',
  RULES_RESET: 'availability/rulesReset',
  UNAVAILABLE_DAYS_ADDED: 'availability/unavailableDaysAdded',
  UNAVAILABLE_DAYS_REMOVED: 'availability/unavailableDaysRemoved',
  CHANGES_DISCARDED: 'availability/changesDiscarded',
});

/** Async operations tracked in state.requests, keyed by request name. */
export const AVAILABILITY_OPERATIONS = Object.freeze({
  load: createAsyncActionTypes('availability/load'),
  save: createAsyncActionTypes('availability/save'),
});

const newId = () => `off-${globalThis.crypto.randomUUID()}`;

/**
 * Action functions for availability. Edits change the draft; `save` makes it the saved copy.
 * @param {{ dispatch: Function, getState: Function }} api
 */
export function createAvailabilityActions({ dispatch, getState }) {
  const act = (type) => (payload) => dispatch({ type, payload });
  return {
    load: ({ userId }) =>
      runAsyncAction({
        dispatch,
        types: AVAILABILITY_OPERATIONS.load,
        task: () => availabilityService.load({ userId }),
      }),

    save: ({ userId }) =>
      runAsyncAction({
        dispatch,
        types: AVAILABILITY_OPERATIONS.save,
        task: () => availabilityService.save({ userId, availability: getState().draft }),
      }),

    /** @param {string} dayId */
    toggleDay: act(AVAILABILITY_ACTIONS.DAY_TOGGLED),
    /** @param {{ dayId: string, slot: { start: number, end: number } }} payload */
    addSlot: act(AVAILABILITY_ACTIONS.SLOT_ADDED),
    /** @param {{ dayId: string, index: number, slot: { start: number, end: number } }} payload */
    updateSlot: act(AVAILABILITY_ACTIONS.SLOT_UPDATED),
    /** @param {{ dayId: string, index: number }} payload */
    removeSlot: act(AVAILABILITY_ACTIONS.SLOT_REMOVED),
    /** @param {{ fromDayId: string, toDayIds: string[] }} payload */
    copyHours: act(AVAILABILITY_ACTIONS.HOURS_COPIED),
    /** @param {string} timezone */
    setTimezone: act(AVAILABILITY_ACTIONS.TIMEZONE_CHANGED),
    /** @param {{ rule: string, value: number }} payload */
    setRule: act(AVAILABILITY_ACTIONS.RULE_CHANGED),
    resetRules: () => dispatch({ type: AVAILABILITY_ACTIONS.RULES_RESET }),
    /** @param {{ start: string, end: string, note: string }} range */
    addUnavailableDays: (range) =>
      dispatch({
        type: AVAILABILITY_ACTIONS.UNAVAILABLE_DAYS_ADDED,
        payload: { ...range, id: newId() },
      }),
    /** @param {string} id */
    removeUnavailableDays: act(AVAILABILITY_ACTIONS.UNAVAILABLE_DAYS_REMOVED),
    discardChanges: () => dispatch({ type: AVAILABILITY_ACTIONS.CHANGES_DISCARDED }),
  };
}
