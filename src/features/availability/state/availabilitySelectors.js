import { WEEK_DAYS, WORK_DAY_IDS } from '@/config';
import { haveSameSlots, isDateInRange, rangesOverlap } from '@/utils/time';
import { isEqual } from '@/utils/equality';
import { getRequestErrorCode, isRequestLoading } from '@/utils/state';

/** Parts of the availability a creator can change, in the order changes are reported. */
export const AVAILABILITY_SECTIONS = Object.freeze({
  WEEKLY_HOURS: 'weeklyHours',
  UNAVAILABLE_DAYS: 'unavailableDays',
  BOOKING_RULES: 'bookingRules',
  TIMEZONE: 'timezone',
});

/** How a day relates to the day whose hours are being copied (C26). */
export const COPY_TARGET_STATUS = Object.freeze({
  SAME_HOURS: 'sameHours',
  TURNS_ON: 'turnsOn',
  DIFFERENT: 'different',
});

export const selectDraft = (state) => state.draft;
export const selectIsLoaded = (state) => state.draft !== null;
export const selectIsConfigured = (state) => state.isConfigured;
export const selectIsLoading = (state) => isRequestLoading(state.requests, 'load');
export const selectIsSaving = (state) => isRequestLoading(state.requests, 'save');
export const selectSaveErrorCode = (state) => getRequestErrorCode(state.requests, 'save');
export const selectLoadErrorCode = (state) => getRequestErrorCode(state.requests, 'load');

const SECTION_FIELDS = Object.freeze({
  [AVAILABILITY_SECTIONS.WEEKLY_HOURS]: 'schedule',
  [AVAILABILITY_SECTIONS.UNAVAILABLE_DAYS]: 'unavailableDays',
  [AVAILABILITY_SECTIONS.BOOKING_RULES]: 'rules',
  [AVAILABILITY_SECTIONS.TIMEZONE]: 'timezone',
});

/** The first section with unsaved changes, or null when nothing changed. */
export function selectChangedSection({ saved, draft }) {
  if (!saved || saved === draft) return null;
  const changed = Object.entries(SECTION_FIELDS).find(
    ([, field]) => !isEqual(saved[field], draft[field]),
  );
  return changed ? changed[0] : null;
}

export const selectIsDirty = (state) => selectChangedSection(state) !== null;

/**
 * The other days as copy targets for `fromDayId`: their status, and whether they start ticked.
 * Days with different hours are pre-ticked on work days; if none, every such day is (C26, C26b).
 */
export const selectCopyTargets = (fromDayId) => (state) => {
  const { schedule } = state.draft;
  const source = schedule[fromDayId];
  const targets = WEEK_DAYS.filter((day) => day.id !== fromDayId).map((day) => {
    const target = schedule[day.id];
    let status = COPY_TARGET_STATUS.DIFFERENT;
    if (!target.enabled) {
      status = source.enabled ? COPY_TARGET_STATUS.TURNS_ON : COPY_TARGET_STATUS.SAME_HOURS;
    } else if (source.enabled && haveSameSlots(target.slots, source.slots)) {
      status = COPY_TARGET_STATUS.SAME_HOURS;
    }
    return { day, status };
  });
  const different = targets.filter((t) => t.status === COPY_TARGET_STATUS.DIFFERENT);
  const workDays = different.filter((t) => WORK_DAY_IDS.includes(t.day.id));
  const preselected = new Set((workDays.length ? workDays : different).map((t) => t.day.id));
  return targets.map((target) => ({ ...target, preselected: preselected.has(target.day.id) }));
};

/** Booked calls on days inside `range`. */
export const selectBookedCallsIn = (range) => (state) =>
  range ? state.bookedCalls.filter((call) => isDateInRange(call.date, range)) : [];

/** Unavailable ranges that overlap `range`. */
export const selectOverlappingUnavailable = (range) => (state) =>
  range ? state.draft.unavailableDays.filter((day) => rangesOverlap(day, range)) : [];
