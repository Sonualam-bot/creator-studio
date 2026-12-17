import { CALL_STATUS } from '@/config';
import { callsMockAdapter as calls, resetMockCalls } from './calls.mock';

vi.mock('@/services/mock/simulateRequest', () => ({ simulateRequest: async (fn) => fn() }));

const userId = 'creator-1';
const statusOf = async (id) =>
  (await calls.getOverview({ userId })).calls.find((call) => call.id === id).status;

describe('calls mock adapter', () => {
  beforeEach(() => resetMockCalls());

  it('accepts a request and declines the others for the same time', async () => {
    const { calls: changed } = await calls.accept({ userId, callId: 'call-priya' });

    expect(changed.map((call) => [call.id, call.status])).toEqual([
      ['call-priya', CALL_STATUS.UPCOMING],
      ['call-zomato', CALL_STATUS.DECLINED],
    ]);
    expect(await statusOf('call-rohan')).toBe(CALL_STATUS.PENDING);
  });

  it('declines, undoes the decline, and cancels upcoming calls', async () => {
    await calls.decline({ userId, callId: 'call-rohan', reason: 'other', message: '' });
    expect(await statusOf('call-rohan')).toBe(CALL_STATUS.DECLINED);

    await calls.undoDecline({ userId, callId: 'call-rohan' });
    expect(await statusOf('call-rohan')).toBe(CALL_STATUS.PENDING);

    await calls.cancel({ userId, callIds: ['call-kabir', 'call-meera'] });
    expect(await statusOf('call-meera')).toBe(CALL_STATUS.CANCELLED);
  });

  it('keeps a declined request declined once its time is booked', async () => {
    await calls.decline({ userId, callId: 'call-priya', reason: 'other', message: '' });
    await calls.accept({ userId, callId: 'call-zomato' });

    await expect(calls.undoDecline({ userId, callId: 'call-priya' })).rejects.toMatchObject({
      code: 'CALL_SLOT_TAKEN',
    });
  });

  it('rejects a change to a call that is not in the right state', async () => {
    await expect(calls.undoDecline({ userId, callId: 'call-priya' })).rejects.toMatchObject({
      code: 'NOT_FOUND',
    });
  });
});
