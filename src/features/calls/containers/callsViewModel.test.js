import { createSeedCalls } from '@/services/mock/fixtures/calls.fixture';
import { MS_PER_MINUTE } from '@/utils/constants';
import { CALL_PHASES } from '../state';
import {
  formatCallWhen,
  formatDeclineSummary,
  formatJoinOpensAt,
  formatMemberLine,
  formatNextCallMeta,
  formatNextCallTiming,
  formatPersonLine,
  formatRespondIn,
  formatUpcomingMeta,
  getDateTile,
} from './callsViewModel';

const NOW = new Date(2026, 9, 5, 13, 45).getTime();
const calls = Object.fromEntries(
  createSeedCalls({ now: NOW, nextCallInMinutes: 135 }).map((call) => [call.id, call]),
);
const { 'call-priya': priya, 'call-rohan': rohan, 'call-kabir': kabir } = calls;

describe('calls view model', () => {
  it('describes a request card (C1)', () => {
    expect(formatPersonLine(priya)).toBe('@priya.wellness · First-time booking');
    expect(formatPersonLine(rohan)).toBe('@rohan.lifts · Booked 2 calls before');
    expect(formatCallWhen(priya)).toBe('Thu, Oct 8 · 4:00 – 4:30 PM');
    expect(formatRespondIn(priya, NOW)).toBe('Respond in 22h');
    expect(formatRespondIn(rohan, NOW)).toBe('Respond in 40h');
  });

  it('describes the next call and the upcoming list (C1)', () => {
    expect(formatNextCallMeta(kabir, NOW)).toBe('Today · 4:00 PM · Video · 30 min');
    expect(formatUpcomingMeta(kabir)).toBe('4:00 – 4:30 PM · Video · 30 min · ₹1,500');
    expect(formatNextCallTiming(kabir, CALL_PHASES.SCHEDULED, NOW)).toBe('in 2h 15m');
    expect(formatJoinOpensAt(kabir)).toBe('3:50 PM');
    expect(getDateTile(kabir, NOW)).toEqual({ isToday: true, weekday: 'Mon', day: 5 });
    expect(getDateTile(calls['call-ananya'], NOW).isToday).toBe(false);
  });

  it('describes a live call, the details panel and the decline dialog', () => {
    const twoMinutesIn = kabir.startsAt + 2 * MS_PER_MINUTE;
    expect(formatNextCallTiming(kabir, CALL_PHASES.LIVE, twoMinutesIn)).toBe('Started 2 min ago');
    expect(formatMemberLine(priya)).toBe('@priya.wellness · Fan since Aug 2026');
    expect(formatDeclineSummary(priya)).toBe('Thu, Oct 8 · 4:00 PM · Video · 30 min · ₹1,500');
  });
});
