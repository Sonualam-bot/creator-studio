import { BOOKINGS_CONFIG } from '@/config';
import { parseTime, sortSlots } from '@/utils/time';
import { createInitialRequests, createRequestsReducer } from '@/utils/state';
import { AVAILABILITY_ACTIONS as A, AVAILABILITY_OPERATIONS } from './availabilityActions';

export const initialAvailabilityState = Object.freeze({
  /** Last saved availability; null until loaded. */
  saved: null,
  /** What the creator is editing. Unsaved changes = draft differs from saved. */
  draft: null,
  isConfigured: false,
  bookedCalls: [],
  requests: createInitialRequests(AVAILABILITY_OPERATIONS),
});

const DEFAULT_SLOT = Object.freeze({
  start: parseTime(BOOKINGS_CONFIG.DEFAULT_SLOT.start),
  end: parseTime(BOOKINGS_CONFIG.DEFAULT_SLOT.end),
});

const reduceRequests = createRequestsReducer(AVAILABILITY_OPERATIONS);

const withDraft = (state, update) => ({
  ...state,
  draft: { ...state.draft, ...update(state.draft) },
});

const withDay = (state, dayId, update) =>
  withDraft(state, (draft) => ({
    schedule: { ...draft.schedule, [dayId]: update(draft.schedule[dayId]) },
  }));

function toggleDay(day) {
  if (day.enabled) return { ...day, enabled: false };
  return { enabled: true, slots: day.slots.length ? day.slots : [DEFAULT_SLOT] };
}

function reduceDraft(state, { type, payload }) {
  switch (type) {
    case A.DAY_TOGGLED:
      return withDay(state, payload, toggleDay);
    case A.SLOT_ADDED:
      return withDay(state, payload.dayId, (day) => ({
        enabled: true,
        slots: sortSlots([...day.slots, payload.slot]),
      }));
    case A.SLOT_UPDATED:
      return withDay(state, payload.dayId, (day) => ({
        ...day,
        slots: sortSlots(day.slots.map((slot, i) => (i === payload.index ? payload.slot : slot))),
      }));
    case A.SLOT_REMOVED:
      return withDay(state, payload.dayId, (day) => {
        const slots = day.slots.filter((_, i) => i !== payload.index);
        return { enabled: day.enabled && slots.length > 0, slots };
      });
    case A.HOURS_COPIED:
      return withDraft(state, (draft) => {
        const source = draft.schedule[payload.fromDayId];
        // Copying a day that is off turns the targets off but keeps their hours for later.
        const copyTo = (dayId) =>
          source.enabled
            ? { enabled: true, slots: source.slots }
            : { ...draft.schedule[dayId], enabled: false };
        const copies = Object.fromEntries(payload.toDayIds.map((dayId) => [dayId, copyTo(dayId)]));
        return { schedule: { ...draft.schedule, ...copies } };
      });
    case A.TIMEZONE_CHANGED:
      return withDraft(state, () => ({ timezone: payload }));
    case A.RULE_CHANGED:
      return withDraft(state, (draft) => ({
        rules: { ...draft.rules, [payload.rule]: payload.value },
      }));
    case A.RULES_RESET:
      return withDraft(state, () => ({ rules: { ...BOOKINGS_CONFIG.RECOMMENDED_RULES } }));
    case A.UNAVAILABLE_DAYS_ADDED:
      return withDraft(state, (draft) => ({
        unavailableDays: [...draft.unavailableDays, payload].sort((a, b) =>
          a.start.localeCompare(b.start),
        ),
      }));
    case A.UNAVAILABLE_DAYS_REMOVED:
      return withDraft(state, (draft) => ({
        unavailableDays: draft.unavailableDays.filter((range) => range.id !== payload),
      }));
    case A.CHANGES_DISCARDED:
      return { ...state, draft: state.saved };
    default:
      return state;
  }
}

export function availabilityReducer(state, action) {
  const requests = reduceRequests(state.requests, action);
  const next = requests === state.requests ? state : { ...state, requests };

  switch (action.type) {
    case AVAILABILITY_OPERATIONS.load.SUCCESS: {
      const { availability, isConfigured, bookedCalls } = action.payload;
      return { ...next, saved: availability, draft: availability, isConfigured, bookedCalls };
    }
    case AVAILABILITY_OPERATIONS.save.SUCCESS:
      return { ...next, saved: action.payload.availability, isConfigured: true };
    default:
      return next.draft ? reduceDraft(next, action) : next;
  }
}
