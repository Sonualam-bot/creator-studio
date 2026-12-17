import { BOOKINGS_CONFIG } from '@/config';
import { SEED_SCHEDULE } from '@/services/mock/fixtures/availability.fixture';
import { parseTime } from '@/utils/time';
import {
  AVAILABILITY_ACTIONS as A,
  AVAILABILITY_OPERATIONS,
  AVAILABILITY_SECTIONS,
  availabilityReducer,
  COPY_TARGET_STATUS,
  initialAvailabilityState,
  selectBookedCallsIn,
  selectChangedSection,
  selectCopyTargets,
  selectIsDirty,
} from '../state';

const slot = (start, end) => ({ start: parseTime(start), end: parseTime(end) });
const availability = {
  timezone: 'Asia/Kolkata',
  schedule: SEED_SCHEDULE,
  unavailableDays: [{ id: 'trip', start: '2026-10-15', end: '2026-10-18', note: 'Travelling' }],
  rules: { ...BOOKINGS_CONFIG.RECOMMENDED_RULES },
};
const bookedCalls = [
  { id: 'call', name: 'Ananya Rao', date: '2026-10-21', start: 1080, type: 'Voice' },
];

const loaded = () =>
  availabilityReducer(initialAvailabilityState, {
    type: AVAILABILITY_OPERATIONS.load.SUCCESS,
    payload: { availability, isConfigured: false, bookedCalls },
  });
const run = (state, ...actions) => actions.reduce(availabilityReducer, state);

describe('availability reducer', () => {
  it('starts with the draft equal to what was saved', () => {
    const state = loaded();
    expect(state.draft).toBe(state.saved);
    expect(selectIsDirty(state)).toBe(false);
  });

  it('turns a day on with the default hours, and off keeping its hours', () => {
    const on = run(loaded(), { type: A.DAY_TOGGLED, payload: 'sun' });
    expect(on.draft.schedule.sun).toEqual({ enabled: true, slots: [slot('09:00', '17:00')] });

    const off = run(loaded(), { type: A.DAY_TOGGLED, payload: 'mon' });
    expect(off.draft.schedule.mon.enabled).toBe(false);
    expect(off.draft.schedule.mon.slots).toHaveLength(2);
  });

  it('keeps blocks in time order when adding and editing (C25)', () => {
    const state = run(
      loaded(),
      { type: A.SLOT_ADDED, payload: { dayId: 'mon', slot: slot('07:00', '09:00') } },
      { type: A.SLOT_UPDATED, payload: { dayId: 'mon', index: 2, slot: slot('19:00', '21:00') } },
    );
    expect(state.draft.schedule.mon.slots).toEqual([
      slot('07:00', '09:00'),
      slot('10:00', '13:00'),
      slot('19:00', '21:00'),
    ]);
  });

  it('turns a day off when its last block is removed', () => {
    const state = run(loaded(), { type: A.SLOT_REMOVED, payload: { dayId: 'sat', index: 0 } });
    expect(state.draft.schedule.sat).toEqual({ enabled: false, slots: [] });
  });

  it('copies hours to the picked days, turning off days on (C26)', () => {
    const state = run(loaded(), {
      type: A.HOURS_COPIED,
      payload: { fromDayId: 'mon', toDayIds: ['tue', 'sun'] },
    });
    expect(state.draft.schedule.tue).toEqual(SEED_SCHEDULE.mon);
    expect(state.draft.schedule.sun).toEqual(SEED_SCHEDULE.mon);
  });

  it('copying a day that is off turns the targets off but keeps their hours', () => {
    const state = run(loaded(), {
      type: A.HOURS_COPIED,
      payload: { fromDayId: 'sun', toDayIds: ['sat'] },
    });
    expect(state.draft.schedule.sat).toEqual({ ...SEED_SCHEDULE.sat, enabled: false });
  });

  it('resets rules to the recommended values', () => {
    const state = run(
      loaded(),
      { type: A.RULE_CHANGED, payload: { rule: 'noticeHours', value: 2 } },
      { type: A.RULES_RESET },
    );
    expect(state.draft.rules).toEqual(BOOKINGS_CONFIG.RECOMMENDED_RULES);
    expect(selectIsDirty(state)).toBe(false);
  });

  it('adds unavailable days in date order and removes them', () => {
    const added = run(loaded(), {
      type: A.UNAVAILABLE_DAYS_ADDED,
      payload: { id: 'early', start: '2026-10-01', end: '2026-10-02', note: '' },
    });
    expect(added.draft.unavailableDays.map((range) => range.id)).toEqual(['early', 'trip']);

    const removed = run(added, { type: A.UNAVAILABLE_DAYS_REMOVED, payload: 'trip' });
    expect(removed.draft.unavailableDays.map((range) => range.id)).toEqual(['early']);
  });

  it('saving makes the draft the saved copy; discarding restores it', () => {
    const edited = run(loaded(), { type: A.TIMEZONE_CHANGED, payload: 'Europe/London' });
    expect(selectChangedSection(edited)).toBe(AVAILABILITY_SECTIONS.TIMEZONE);

    const saved = run(edited, {
      type: AVAILABILITY_OPERATIONS.save.SUCCESS,
      payload: { availability: edited.draft },
    });
    expect(selectIsDirty(saved)).toBe(false);
    expect(saved.isConfigured).toBe(true);

    const discarded = run(edited, { type: A.CHANGES_DISCARDED });
    expect(discarded.draft.timezone).toBe('Asia/Kolkata');
  });

  it('reports weekly hours first when several sections changed', () => {
    const state = run(
      loaded(),
      { type: A.TIMEZONE_CHANGED, payload: 'Europe/London' },
      { type: A.DAY_TOGGLED, payload: 'sun' },
    );
    expect(selectChangedSection(state)).toBe(AVAILABILITY_SECTIONS.WEEKLY_HOURS);
  });
});

describe('copy targets', () => {
  const statusOf = (targets) => Object.fromEntries(targets.map((t) => [t.day.id, t.status]));
  const ticked = (targets) => targets.filter((t) => t.preselected).map((t) => t.day.id);

  it('pre-ticks work days with different hours (C26)', () => {
    const targets = selectCopyTargets('mon')(loaded());
    expect(statusOf(targets).sun).toBe(COPY_TARGET_STATUS.TURNS_ON);
    expect(ticked(targets)).toEqual(['tue', 'wed', 'thu', 'fri']);
  });

  it('marks days that already have the hours and pre-ticks the rest (C26b)', () => {
    const state = run(loaded(), {
      type: A.HOURS_COPIED,
      payload: { fromDayId: 'tue', toDayIds: ['mon', 'wed', 'thu', 'fri'] },
    });
    const targets = selectCopyTargets('tue')(state);
    expect(statusOf(targets)).toMatchObject({
      mon: COPY_TARGET_STATUS.SAME_HOURS,
      fri: COPY_TARGET_STATUS.SAME_HOURS,
      sat: COPY_TARGET_STATUS.DIFFERENT,
    });
    expect(ticked(targets)).toEqual(['sat']);
  });
});

describe('selectBookedCallsIn', () => {
  it('finds calls on the picked days (C27)', () => {
    const state = loaded();
    expect(selectBookedCallsIn({ start: '2026-10-20', end: '2026-10-22' })(state)).toHaveLength(1);
    expect(selectBookedCallsIn({ start: '2026-10-22', end: '2026-10-23' })(state)).toHaveLength(0);
    expect(selectBookedCallsIn(null)(state)).toEqual([]);
  });
});
