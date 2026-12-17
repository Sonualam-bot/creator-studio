import { mockDb } from '@/services/mock/mockDb';
import { SEED_SCHEDULE } from '@/services/mock/fixtures/availability.fixture';
import { availabilityMockAdapter } from './availability.mock';

vi.mock('@/services/mock/simulateRequest', () => ({
  simulateRequest: async (resolver) => resolver(),
}));

describe('availability mock adapter', () => {
  beforeEach(() => mockDb.insertUser({ id: 'creator-1', email: 'creator@example.com' }));

  it('starts a new creator from the seed schedule, not yet configured', async () => {
    const result = await availabilityMockAdapter.load({ userId: 'creator-1' });
    expect(result.isConfigured).toBe(false);
    expect(result.availability.schedule).toEqual(SEED_SCHEDULE);
    expect(result.bookedCalls.length).toBeGreaterThan(0);
  });

  it('returns what was saved', async () => {
    const { availability } = await availabilityMockAdapter.load({ userId: 'creator-1' });
    const changed = { ...availability, timezone: 'Europe/London' };
    await availabilityMockAdapter.save({ userId: 'creator-1', availability: changed });

    const reloaded = await availabilityMockAdapter.load({ userId: 'creator-1' });
    expect(reloaded.isConfigured).toBe(true);
    expect(reloaded.availability.timezone).toBe('Europe/London');
  });
});
