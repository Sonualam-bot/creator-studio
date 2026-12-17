import { CALL_KINDS, CALL_STATUS } from '@/config';
import { createSeedCalls } from '@/services/mock/fixtures/calls.fixture';
import { MS_PER_MINUTE } from '@/utils/constants';
import {
  CALL_PHASES,
  CALLS_ACTIONS,
  CALLS_OPERATIONS,
  callsReducer,
  getCallPhase,
  initialCallsState,
  selectCallNotification,
  selectClashingRequestCount,
  selectIsCallBusy,
  selectNextCall,
  selectPendingRequests,
  selectUpcomingCalls,
} from '../state';

const NOW = new Date(2026, 9, 5, 13, 45).getTime();
const minutes = (count) => count * MS_PER_MINUTE;

const loaded = (nextCallInMinutes = 135) =>
  callsReducer(initialCallsState, {
    type: CALLS_OPERATIONS.load.SUCCESS,
    payload: {
      calls: createSeedCalls({ now: NOW, nextCallInMinutes }),
      stats: {},
      agentSummary: { brands: [] },
    },
  });
const ids = (calls) => calls.map((call) => call.id);

describe('calls state', () => {
  it('lists open requests by kind and counts requests for the same time', () => {
    const state = loaded();
    const fans = selectPendingRequests(state, NOW, CALL_KINDS.FAN);

    expect(ids(fans)).toEqual(['call-priya', 'call-rohan']);
    expect(ids(selectPendingRequests(state, NOW, CALL_KINDS.BRAND))).toEqual(['call-zomato']);
    expect(selectClashingRequestCount(state, fans[0], NOW)).toBe(1);
    expect(selectClashingRequestCount(state, fans[1], NOW)).toBe(0);
  });

  it('drops requests once they expire', () => {
    const later = NOW + minutes(23 * 60);
    expect(ids(selectPendingRequests(loaded(), later, CALL_KINDS.FAN))).toEqual(['call-rohan']);
  });

  it('orders upcoming calls and moves each through its phases', () => {
    const state = loaded();
    const next = selectNextCall(state, NOW);

    expect(ids(selectUpcomingCalls(state, NOW))).toEqual([
      'call-kabir',
      'call-ananya',
      'call-meera',
    ]);
    expect(getCallPhase(next, NOW)).toBe(CALL_PHASES.SCHEDULED);
    expect(getCallPhase(next, next.startsAt - minutes(8))).toBe(CALL_PHASES.JOIN_OPEN);
    expect(getCallPhase(next, next.startsAt + minutes(2))).toBe(CALL_PHASES.LIVE);
    expect(selectNextCall(state, next.startsAt + minutes(30)).id).toBe('call-ananya');
  });

  it('merges changed calls and tracks which calls are busy', () => {
    const state = loaded();
    const meta = { callIds: ['call-priya'] };
    const busy = callsReducer(state, { type: CALLS_OPERATIONS.accept.REQUEST, meta });
    expect(selectIsCallBusy(busy, 'call-priya')).toBe(true);

    const done = callsReducer(busy, {
      type: CALLS_OPERATIONS.accept.SUCCESS,
      meta,
      payload: { calls: [{ ...state.byId['call-priya'], status: CALL_STATUS.UPCOMING }] },
    });
    expect(selectIsCallBusy(done, 'call-priya')).toBe(false);
    expect(ids(selectUpcomingCalls(done, NOW))).toContain('call-priya');
  });

  it('shows the notification per phase until it is dismissed or snoozed', () => {
    const state = loaded(8);
    const soon = selectCallNotification(state, NOW);
    expect(soon.phase).toBe(CALL_PHASES.JOIN_OPEN);
    expect(selectCallNotification(loaded(), NOW)).toBeNull();

    const snoozed = callsReducer(state, {
      type: CALLS_ACTIONS.NOTIFICATION_SNOOZED,
      payload: { callId: soon.call.id, until: NOW + minutes(5) },
    });
    expect(selectCallNotification(snoozed, NOW)).toBeNull();
    expect(selectCallNotification(snoozed, NOW + minutes(5))).not.toBeNull();

    const dismissed = callsReducer(state, {
      type: CALLS_ACTIONS.NOTIFICATION_DISMISSED,
      payload: { callId: soon.call.id, phase: CALL_PHASES.JOIN_OPEN },
    });
    expect(selectCallNotification(dismissed, NOW)).toBeNull();
    const live = selectCallNotification(dismissed, soon.call.startsAt);
    expect(live.phase).toBe(CALL_PHASES.LIVE);
  });
});
