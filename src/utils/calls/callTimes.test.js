import { MS_PER_MINUTE } from '@/utils/constants';
import { callEndsAt, callsOverlap, getRespondBy } from './callTimes';

const HOUR = 60 * MS_PER_MINUTE;
const call = (startsAt, durationMinutes = 30, requestedAt = 0) => ({
  startsAt,
  durationMinutes,
  requestedAt,
});

describe('call times', () => {
  it('ends after its duration and overlaps only calls it shares time with', () => {
    expect(callEndsAt(call(0))).toBe(30 * MS_PER_MINUTE);
    expect(callsOverlap(call(0), call(15 * MS_PER_MINUTE))).toBe(true);
    expect(callsOverlap(call(0), call(30 * MS_PER_MINUTE))).toBe(false);
  });

  it('expires 48h after the request, or 2h before the call when that is sooner', () => {
    expect(getRespondBy(call(100 * HOUR))).toBe(48 * HOUR);
    expect(getRespondBy(call(10 * HOUR))).toBe(8 * HOUR);
  });
});
